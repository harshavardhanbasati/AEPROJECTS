import logging

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.core.config import Settings, get_settings
from app.core.rate_limit import SlidingWindowRateLimiter
from app.db.session import get_db
from app.schemas.enquiry import EnquiryCreate, EnquiryCreatedResponse
from app.services.enquiry_service import EnquiryService

logger = logging.getLogger(__name__)

router = APIRouter()

_rate_limiter: SlidingWindowRateLimiter | None = None


def get_rate_limiter(
    settings: Settings = Depends(get_settings),
) -> SlidingWindowRateLimiter:
    global _rate_limiter
    if (
        _rate_limiter is None
        or _rate_limiter.max_requests != settings.rate_limit_max_requests
        or _rate_limiter.window_seconds != settings.rate_limit_window_seconds
    ):
        _rate_limiter = SlidingWindowRateLimiter(
            max_requests=settings.rate_limit_max_requests,
            window_seconds=settings.rate_limit_window_seconds,
        )
    return _rate_limiter


def _get_client_ip(request: Request) -> str:
    forwarded = request.headers.get('x-forwarded-for')
    if forwarded:
        first_ip = forwarded.split(',')[0].strip()
        if first_ip:
            return first_ip
    if request.client and request.client.host:
        return request.client.host
    return 'unknown'


@router.post(
    '/enquiries',
    response_model=EnquiryCreatedResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_enquiry(
    payload: EnquiryCreate,
    request: Request,
    db: Session = Depends(get_db),
    settings: Settings = Depends(get_settings),
    limiter: SlidingWindowRateLimiter = Depends(get_rate_limiter),
) -> EnquiryCreatedResponse:
    """Validate and store a customer enquiry in PostgreSQL."""
    client_ip = _get_client_ip(request)
    if not limiter.is_allowed(client_ip):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail='Too many enquiry requests. Please wait a moment and try again.',
        )

    service = EnquiryService(db=db, settings=settings)
    try:
        enquiry = service.submit_enquiry(payload)
    except SQLAlchemyError:
        logger.error('Database write failed while storing enquiry.')
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail='Unable to record your enquiry right now. Please try again later.',
        ) from None

    return EnquiryCreatedResponse(id=str(enquiry.id))
