from collections.abc import Generator
from pathlib import Path
import sys

from fastapi.testclient import TestClient
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

BACKEND_ROOT = Path(__file__).resolve().parents[1]
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from app.api.routes.enquiries import get_rate_limiter  # noqa: E402
from app.core.config import get_settings  # noqa: E402
from app.db.base import Base  # noqa: E402
import app.db.models  # noqa: E402, F401
from app.db.session import get_db, reset_engine  # noqa: E402
from app.main import create_app  # noqa: E402


@pytest.fixture()
def test_db_path(tmp_path: Path) -> Path:
    return tmp_path / 'test_enquiries.db'


@pytest.fixture()
def db_session_factory(test_db_path: Path, monkeypatch: pytest.MonkeyPatch):
    db_url = f'sqlite:///{test_db_path.as_posix()}'
    monkeypatch.setenv('DATABASE_URL', db_url)
    monkeypatch.setenv('FRONTEND_ORIGINS', 'http://localhost:5173,https://aeprojects.in')
    monkeypatch.setenv('RATE_LIMIT_MAX_REQUESTS', '5')
    monkeypatch.setenv('RATE_LIMIT_WINDOW_SECONDS', '60')
    monkeypatch.setenv('EMAIL_ENABLED', 'false')

    get_settings.cache_clear()
    reset_engine()

    engine = create_engine(db_url, connect_args={'check_same_thread': False})
    Base.metadata.create_all(bind=engine)
    factory = sessionmaker(bind=engine, autocommit=False, autoflush=False, expire_on_commit=False)

    yield factory

    engine.dispose()
    reset_engine()
    get_settings.cache_clear()


@pytest.fixture()
def db_session(db_session_factory) -> Generator[Session, None, None]:
    session = db_session_factory()
    try:
        yield session
    finally:
        session.close()


@pytest.fixture()
def client(db_session_factory) -> Generator[TestClient, None, None]:
    app = create_app()
    limiter = get_rate_limiter(get_settings())
    limiter.reset()

    def override_get_db() -> Generator[Session, None, None]:
        session = db_session_factory()
        try:
            yield session
        finally:
            session.close()

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()
