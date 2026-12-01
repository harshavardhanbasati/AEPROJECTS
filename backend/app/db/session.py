from collections.abc import Generator

from fastapi import HTTPException, status
from sqlalchemy import create_engine
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import get_settings

_engine: Engine | None = None
_session_factory: sessionmaker[Session] | None = None


def get_engine() -> Engine | None:
    """Create and cache the synchronous SQLAlchemy engine when DATABASE_URL is set."""
    global _engine, _session_factory
    settings = get_settings()
    if not settings.database_url:
        return None

    if _engine is None:
        connect_args: dict[str, object] = {}
        if settings.database_url.startswith('sqlite'):
            connect_args['check_same_thread'] = False

        _engine = create_engine(
            settings.database_url,
            pool_pre_ping=True,
            connect_args=connect_args,
        )
        _session_factory = sessionmaker(
            bind=_engine,
            autocommit=False,
            autoflush=False,
            expire_on_commit=False,
        )
    return _engine


def reset_engine() -> None:
    """Dispose cached engine (used by tests when switching database URLs)."""
    global _engine, _session_factory
    if _engine is not None:
        _engine.dispose()
    _engine = None
    _session_factory = None


def get_db() -> Generator[Session, None, None]:
    """Yield a synchronous database session or 503 if the database is not configured."""
    engine = get_engine()
    if engine is None or _session_factory is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail='Database service is not configured.',
        )

    session = _session_factory()
    try:
        yield session
    finally:
        session.close()
