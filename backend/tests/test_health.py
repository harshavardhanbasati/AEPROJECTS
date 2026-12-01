from pathlib import Path

from alembic import command
from alembic.config import Config
from fastapi.testclient import TestClient
import pytest
from sqlalchemy import create_engine, inspect

from app.core.config import get_settings
from app.db.session import reset_engine
from app.main import create_app


def test_root_identity(client: TestClient) -> None:
    response = client.get('/')
    assert response.status_code == 200
    payload = response.json()
    assert payload['status'] == 'ok'
    assert payload['company'] == 'ABHYSHIV Engineering & Projects Pvt. Ltd.'


def test_health_check_connected(client: TestClient) -> None:
    response = client.get('/api/v1/health')
    assert response.status_code == 200
    assert response.json()['status'] == 'ok'
    assert response.json()['database'] == 'connected'


def test_health_check_unconfigured(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv('DATABASE_URL', '')
    get_settings.cache_clear()
    reset_engine()

    with TestClient(create_app()) as local_client:
        response = local_client.get('/api/v1/health')
        assert response.status_code == 200
        assert response.json()['database'] == 'unconfigured'

    reset_engine()
    get_settings.cache_clear()


def test_alembic_upgrade_from_empty_database(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    db_file = tmp_path / 'alembic_clean.db'
    db_url = f'sqlite:///{db_file.as_posix()}'
    monkeypatch.setenv('DATABASE_URL', db_url)
    get_settings.cache_clear()

    alembic_ini = Path(__file__).resolve().parents[1] / 'alembic.ini'
    alembic_cfg = Config(str(alembic_ini))
    alembic_cfg.set_main_option('script_location', str(alembic_ini.parent / 'migrations'))
    alembic_cfg.set_main_option('sqlalchemy.url', db_url)

    command.upgrade(alembic_cfg, 'head')

    engine = create_engine(db_url)
    inspector = inspect(engine)
    assert 'enquiries' in inspector.get_table_names()
    columns = {col['name'] for col in inspector.get_columns('enquiries')}
    assert {
        'id',
        'name',
        'company',
        'email',
        'phone',
        'area_of_interest',
        'message',
        'privacy_consent',
        'source_page',
        'status',
        'created_at',
        'updated_at',
    }.issubset(columns)
    engine.dispose()
    get_settings.cache_clear()
