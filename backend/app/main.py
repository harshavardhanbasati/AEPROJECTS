import logging

from fastapi import FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routes import api_router
from app.core.config import get_settings
from app.core.logging import configure_logging

logger = logging.getLogger(__name__)


def create_app() -> FastAPI:
    """Create and configure the FastAPI application instance."""
    settings = get_settings()
    configure_logging(debug=settings.debug)

    app = FastAPI(
        title=settings.app_name,
        version='1.0.0',
        docs_url='/docs' if settings.app_env != 'production' else None,
        redoc_url='/redoc' if settings.app_env != 'production' else None,
        openapi_url='/openapi.json' if settings.app_env != 'production' else None,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.frontend_origins,
        allow_credentials=False,
        allow_methods=['GET', 'POST', 'OPTIONS'],
        allow_headers=['Content-Type', 'Accept'],
    )

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(
        _request: Request,
        exc: RequestValidationError,
    ) -> JSONResponse:
        errors = [
            {
                'field': '.'.join(str(part) for part in err.get('loc', []) if part != 'body'),
                'message': err.get('msg', 'Invalid value.'),
            }
            for err in exc.errors()
        ]
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            content={
                'error': {
                    'code': 'validation_error',
                    'message': 'Please check the highlighted enquiry fields.',
                    'details': errors,
                }
            },
        )

    @app.exception_handler(HTTPException)
    async def http_exception_handler(
        _request: Request,
        exc: HTTPException,
    ) -> JSONResponse:
        code_map = {
            429: 'rate_limit_exceeded',
            503: 'service_unavailable',
        }
        return JSONResponse(
            status_code=exc.status_code,
            content={
                'error': {
                    'code': code_map.get(exc.status_code, 'request_error'),
                    'message': str(exc.detail),
                }
            },
        )

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(
        _request: Request,
        _exc: Exception,
    ) -> JSONResponse:
        logger.exception('Unhandled application error.')
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={
                'error': {
                    'code': 'internal_error',
                    'message': 'An unexpected error occurred. Please try again later.',
                }
            },
        )

    @app.get('/', tags=['root'])
    def api_root():
        return {
            'name': settings.app_name,
            'company': 'ABHYSHIV Engineering & Projects Pvt. Ltd.',
            'status': 'ok',
        }

    app.include_router(api_router, prefix=settings.api_v1_prefix)
    return app


app = create_app()
