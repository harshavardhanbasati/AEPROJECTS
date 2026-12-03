from enum import Enum
import re

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class AreaOfInterest(str, Enum):
    """Enquiry categories from the company brochure.

    Must match ENQUIRY_INTERESTS in Frontend/src/data/site.ts.
    """

    INSTRUMENTATION_CALIBRATION = 'Industrial Instrumentation & Calibration'
    PROCESS_AUTOMATION = 'Process & Factory Automation'
    ELECTRICAL_POWER = 'Electrical Installations, Power Systems & Fabrication Works'
    TURNKEY_LABORATORY = 'Turnkey Laboratory Setup & Equipment Integration'
    LABORATORY_EQUIPMENT = 'Laboratory Equipment'
    ONLINE_ANALYZERS = 'Online Analyzers'
    AMC_SERVICE = 'Annual Maintenance Contracts (AMC) & Service Support'
    CUSTOMIZED_ENGINEERING = 'Customized Engineering Solutions'
    OTHER = 'Other'


_PHONE_PATTERN = re.compile(r'^[0-9+\-\s()]{5,30}$')


def _normalize_whitespace(value: str) -> str:
    return ' '.join(value.strip().split())


class EnquiryCreate(BaseModel):
    """Schema for incoming website enquiry submissions."""

    model_config = ConfigDict(str_strip_whitespace=True, extra='forbid')

    name: str = Field(..., min_length=1, max_length=120)
    company: str | None = Field(default=None, max_length=160)
    email: EmailStr = Field(..., max_length=254)
    phone: str | None = Field(default=None, max_length=30)
    area_of_interest: AreaOfInterest
    message: str = Field(..., min_length=10, max_length=5000)
    privacy_consent: bool
    source_page: str | None = Field(default=None, max_length=255)
    # Optional hidden honeypot field; legitimate clients leave it empty.
    website: str | None = Field(default=None, max_length=120)

    @field_validator('name')
    @classmethod
    def validate_name(cls, value: str) -> str:
        cleaned = _normalize_whitespace(value)
        if not cleaned:
            raise ValueError('Name cannot be empty.')
        return cleaned

    @field_validator('company')
    @classmethod
    def validate_company(cls, value: str | None) -> str | None:
        if value is None:
            return None
        cleaned = _normalize_whitespace(value)
        return cleaned or None

    @field_validator('phone')
    @classmethod
    def validate_phone(cls, value: str | None) -> str | None:
        if value is None:
            return None
        cleaned = _normalize_whitespace(value)
        if not cleaned:
            return None
        if not _PHONE_PATTERN.match(cleaned):
            raise ValueError('Enter a valid telephone number.')
        return cleaned

    @field_validator('message')
    @classmethod
    def validate_message(cls, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 10:
            raise ValueError('Message must be at least 10 characters.')
        return cleaned

    @field_validator('privacy_consent')
    @classmethod
    def validate_consent(cls, value: bool) -> bool:
        if value is not True:
            raise ValueError('Privacy consent must be accepted to submit an enquiry.')
        return value

    @field_validator('source_page')
    @classmethod
    def validate_source_page(cls, value: str | None) -> str | None:
        if value is None:
            return None
        cleaned = value.strip()
        return cleaned or None

    @field_validator('website')
    @classmethod
    def validate_honeypot(cls, value: str | None) -> str | None:
        if value is not None and value.strip() != '':
            raise ValueError('Invalid submission.')
        return None


class EnquiryCreatedResponse(BaseModel):
    """Response returned after persisting an enquiry."""

    id: str
    message: str = (
        'Your enquiry has been received. Our team will contact you if further '
        'information is required.'
    )
