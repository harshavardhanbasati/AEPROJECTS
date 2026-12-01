import logging

from sqlalchemy.orm import Session

from app.core.config import Settings
from app.db.models.enquiry import Enquiry
from app.repositories.enquiry_repository import EnquiryRepository
from app.schemas.enquiry import EnquiryCreate
from app.services.email_service import EmailService

logger = logging.getLogger(__name__)


class EnquiryService:
    """Coordinates enquiry persistence and optional post-commit notification."""

    def __init__(self, db: Session, settings: Settings) -> None:
        self._repository = EnquiryRepository(db)
        self._email_service = EmailService(settings)

    def submit_enquiry(self, payload: EnquiryCreate) -> Enquiry:
        enquiry = self._repository.create(payload)
        logger.info(
            'Enquiry committed id=%s category=%s',
            enquiry.id,
            enquiry.area_of_interest,
        )
        # Best-effort post-commit notification; never rolls back or fails saved enquiry
        self._email_service.send_enquiry_notification(enquiry)
        return enquiry
