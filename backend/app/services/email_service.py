import logging

from app.core.config import Settings
from app.db.models.enquiry import Enquiry

logger = logging.getLogger(__name__)


class EmailService:
    """Optional email notification adapter.

    Notifications are best-effort after DB commit so provider outages never erase
    stored enquiries. No PII or credentials are logged.
    """

    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    def send_enquiry_notification(self, enquiry: Enquiry) -> str:
        if not self._settings.email_enabled:
            return 'skipped'

        if (
            not self._settings.email_provider
            or not self._settings.email_from
            or not self._settings.email_to
            or not self._settings.email_api_key
        ):
            logger.warning(
                'Email notification skipped for enquiry_id=%s: provider settings incomplete.',
                enquiry.id,
            )
            return 'unconfigured'

        try:
            # Provider SDK/HTTP call is wired here once a company-approved provider
            # (e.g. Resend, Postmark, or SES) and verified sender domain are confirmed.
            self._dispatch_provider_message(enquiry)
            logger.info(
                'Email notification queued/sent for enquiry_id=%s.',
                enquiry.id,
            )
            return 'sent'
        except Exception:
            logger.exception(
                'Email notification failed for enquiry_id=%s (enquiry remains saved).',
                enquiry.id,
            )
            return 'failed'

    def _dispatch_provider_message(self, enquiry: Enquiry) -> None:
        raise NotImplementedError(
            f'Unsupported email provider configured: {self._settings.email_provider}'
        )
