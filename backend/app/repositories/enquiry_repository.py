from sqlalchemy.orm import Session

from app.db.models.enquiry import Enquiry
from app.schemas.enquiry import EnquiryCreate


class EnquiryRepository:
    """Handles persistence of Enquiry records."""

    def __init__(self, db: Session) -> None:
        self._db = db

    def create(self, payload: EnquiryCreate) -> Enquiry:
        enquiry = Enquiry(
            name=payload.name,
            company=payload.company,
            email=str(payload.email).lower(),
            phone=payload.phone,
            area_of_interest=payload.area_of_interest.value,
            message=payload.message,
            privacy_consent=payload.privacy_consent,
            source_page=payload.source_page,
            status='new',
        )
        try:
            self._db.add(enquiry)
            self._db.commit()
            self._db.refresh(enquiry)
            return enquiry
        except Exception:
            self._db.rollback()
            raise
