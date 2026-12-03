from fastapi.testclient import TestClient
from pydantic import ValidationError
import pytest
from sqlalchemy import select
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session

from app.db.models.enquiry import Enquiry
from app.repositories.enquiry_repository import EnquiryRepository
from app.schemas.enquiry import EnquiryCreate
from app.services.email_service import EmailService


def _valid_payload(**overrides: object) -> dict[str, object]:
    base: dict[str, object] = {
        'name': 'Asha Kumar',
        'company': 'Example Industries',
        'email': 'asha@example.com',
        'phone': '+91 09876543210',
        'area_of_interest': 'Industrial Instrumentation & Calibration',
        'message': 'We need an instrumentation and calibration solution for our facility.',
        'privacy_consent': True,
        'source_page': '/contact',
    }
    base.update(overrides)
    return base


def test_schema_accepts_valid_enquiry_and_preserves_phone_text() -> None:
    model = EnquiryCreate(**_valid_payload())
    assert model.name == 'Asha Kumar'
    assert model.phone == '+91 09876543210'
    assert model.privacy_consent is True


@pytest.mark.parametrize(
    'override',
    [
        {'name': '   '},
        {'email': 'not-an-email'},
        {'privacy_consent': False},
        {'area_of_interest': 'Unsupported Category'},
        {'message': 'short'},
        {'message': '   \n\t   '},
        {'name': 'A' * 121},
        {'website': 'http://spam.example.com'},
    ],
)
def test_schema_rejects_invalid_inputs(override: dict[str, object]) -> None:
    with pytest.raises(ValidationError):
        EnquiryCreate(**_valid_payload(**override))


def test_create_enquiry_persists_and_returns_201(
    client: TestClient,
    db_session: Session,
) -> None:
    response = client.post('/api/v1/enquiries', json=_valid_payload())
    assert response.status_code == 201
    body = response.json()
    assert body['id']
    assert 'received' in body['message'].lower()

    rows = db_session.execute(select(Enquiry)).scalars().all()
    assert len(rows) == 1
    assert str(rows[0].id) == body['id']
    assert rows[0].phone == '+91 09876543210'
    assert rows[0].status == 'new'


def test_public_get_enquiries_is_not_exposed(client: TestClient) -> None:
    response = client.get('/api/v1/enquiries')
    assert response.status_code == 405


def test_invalid_payload_returns_422_structured_error(client: TestClient) -> None:
    response = client.post(
        '/api/v1/enquiries',
        json=_valid_payload(privacy_consent=False, email='bad'),
    )
    assert response.status_code == 422
    payload = response.json()
    assert payload['error']['code'] == 'validation_error'
    assert len(payload['error']['details']) >= 2


def test_database_failure_returns_500_without_leaking_internals(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def broken_create(self, payload):
        raise OperationalError('SELECT 1', {}, Exception('secret db host leak'))

    monkeypatch.setattr(EnquiryRepository, 'create', broken_create)
    response = client.post('/api/v1/enquiries', json=_valid_payload())
    assert response.status_code == 500
    body = response.json()
    assert 'secret db host leak' not in str(body)
    assert body['error']['message']


def test_email_failure_does_not_lose_committed_enquiry(
    client: TestClient,
    db_session: Session,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv('EMAIL_ENABLED', 'true')
    monkeypatch.setenv('EMAIL_PROVIDER', 'mock')
    monkeypatch.setenv('EMAIL_FROM', 'noreply@aeprojects.in')
    monkeypatch.setenv('EMAIL_TO', 'sales@aeprojects.in')
    monkeypatch.setenv('EMAIL_API_KEY', 'test-key')

    from app.core.config import get_settings

    get_settings.cache_clear()

    def failing_dispatch(self, enquiry):
        raise RuntimeError('SMTP / API outage')

    monkeypatch.setattr(EmailService, '_dispatch_provider_message', failing_dispatch)

    response = client.post('/api/v1/enquiries', json=_valid_payload())
    assert response.status_code == 201

    rows = db_session.execute(select(Enquiry)).scalars().all()
    assert len(rows) == 1
    get_settings.cache_clear()


def test_cors_allows_configured_origin_and_blocks_unknown_origin(
    client: TestClient,
) -> None:
    allowed = client.options(
        '/api/v1/enquiries',
        headers={
            'Origin': 'https://aeprojects.in',
            'Access-Control-Request-Method': 'POST',
        },
    )
    assert allowed.status_code == 200
    assert allowed.headers.get('access-control-allow-origin') == 'https://aeprojects.in'

    blocked = client.options(
        '/api/v1/enquiries',
        headers={
            'Origin': 'https://untrusted.example.org',
            'Access-Control-Request-Method': 'POST',
        },
    )
    assert 'access-control-allow-origin' not in blocked.headers


def test_rate_limiting_returns_429_at_threshold(client: TestClient) -> None:
    for _ in range(5):
        ok_resp = client.post('/api/v1/enquiries', json=_valid_payload())
        assert ok_resp.status_code == 201

    limited = client.post('/api/v1/enquiries', json=_valid_payload())
    assert limited.status_code == 429
    assert limited.json()['error']['code'] == 'rate_limit_exceeded'


def test_enquiry_categories_match_frontend() -> None:
    """The form's category list and the API enum must stay identical."""
    import re
    from pathlib import Path

    from app.schemas.enquiry import AreaOfInterest

    site_ts = Path(__file__).resolve().parents[2] / 'Frontend' / 'src' / 'data' / 'site.ts'
    source = site_ts.read_text(encoding='utf-8')
    block = re.search(r'ENQUIRY_INTERESTS = \[(.*?)\] as const', source, re.S)
    assert block is not None
    frontend = re.findall(r"'([^']+)'", block.group(1))
    assert frontend == [item.value for item in AreaOfInterest]
