import logging

from fastapi import APIRouter, status
from fastapi.responses import JSONResponse
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import get_settings
from app.db.session import get_engine

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get('/health', status_code=status.HTTP_200_OK)
def health_check():
    """Verify API liveness and database connectivity when configured."""
    settings = get_settings()
    engine = get_engine()

    if engine is None:
        return {
            'status': 'ok',
            'environment': settings.app_env,
            'database': 'unconfigured',
        }

    try:
        with engine.connect() as connection:
            connection.execute(text('SELECT 1'))
        return {
            'status': 'ok',
            'environment': settings.app_env,
            'database': 'connected',
        }
    except SQLAlchemyError:
        logger.error('Health check failed: database connectivity error.')
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={
                'error': {
                    'code': 'database_unavailable',
                    'message': 'Database dependency is unavailable.',
                }
            },
        )
