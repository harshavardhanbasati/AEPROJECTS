import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { COMPANY, OFFICE_CONTACTS, buildMailtoHref } from '../data/company';

const INTEREST_OPTIONS = [
  'Instrumentation & Calibration',
  'Process & Factory Automation',
  'Electrical & Power Systems',
  'Turnkey Laboratory Solutions',
  'Laboratory Equipment',
  'Online Analyzers & Monitoring',
  'AMC & Service Support',
  'Other',
] as const;

const API_BASE_URL = (
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? ''
)
  .trim()
  .replace(/\/+$/, '');

function resolveInitialInterest(topic: string): string {
  if (!topic) return INTEREST_OPTIONS[0];
  const lower = topic.toLowerCase();
  if (lower.includes('instrumentation')) return 'Instrumentation & Calibration';
  if (lower.includes('automation')) return 'Process & Factory Automation';
  if (lower.includes('electrical') || lower.includes('power')) {
    return 'Electrical & Power Systems';
  }
  if (lower.includes('turnkey')) return 'Turnkey Laboratory Solutions';
  if (lower.includes('online') || lower.includes('swas')) {
    return 'Online Analyzers & Monitoring';
  }
  if (
    lower.includes('water') ||
    lower.includes('oil') ||
    lower.includes('coal') ||
    lower.includes('bacteriology') ||
    lower.includes('lab')
  ) {
    return 'Laboratory Equipment';
  }
  if (lower.includes('amc') || lower.includes('maintenance')) {
    return 'AMC & Service Support';
  }
  const exact = INTEREST_OPTIONS.find((opt) => opt === topic);
  return exact ?? 'Other';
}

interface FormErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  message?: string;
  privacyConsent?: string;
}

interface SubmissionSuccess {
  id: string;
  message: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') ?? '';
  const initialInterest = resolveInitialInterest(initialTopic);

  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(initialInterest);
  const [message, setMessage] = useState(
    initialTopic && initialInterest === 'Other'
      ? `Requirement regarding: ${initialTopic}\n\n`
      : ''
  );
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiSuccess, setApiSuccess] = useState<SubmissionSuccess | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = `Contact | ${COMPANY.shortName} — ${COMPANY.legalName}`;
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!API_BASE_URL && !companyName.trim()) {
      next.company = 'Please enter your company name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (phone.trim() && !/^[0-9+\-\s()]{5,30}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid telephone number.';
    }
    if (message.trim().length < 10) {
      next.message =
        'Please describe your engineering requirement (at least 10 characters).';
    }
    if (API_BASE_URL && !privacyConsent) {
      next.privacyConsent =
        'Please confirm consent so we can process your enquiry.';
    }
    return next;
  };

  const buildEnquiryText = () =>
    [
      `Name: ${name.trim()}`,
      companyName.trim() ? `Company: ${companyName.trim()}` : null,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Area of Interest: ${interest}`,
      '',
      'Requirement Details:',
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setApiError(null);
    setApiSuccess(null);

    if (Object.keys(nextErrors).length > 0) {
      setDraftReady(false);
      return;
    }

    if (!API_BASE_URL) {
      const subject = `Enquiry: ${interest}${companyName.trim() ? ` — ${companyName.trim()}` : ''}`;
      setDraftReady(true);
      setCopied(false);
      window.location.href = buildMailtoHref(subject, buildEnquiryText());
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          company: companyName.trim() || null,
          email: email.trim(),
          phone: phone.trim() || null,
          area_of_interest: interest,
          message: message.trim(),
          privacy_consent: privacyConsent,
          source_page: '/contact',
          website: honeypot || null,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.status === 201 && data?.id) {
        setApiSuccess({
          id: String(data.id),
          message:
            typeof data.message === 'string'
              ? data.message
              : 'Your enquiry has been received.',
        });
        setName('');
        setCompanyName('');
        setEmail('');
        setPhone('');
        setMessage('');
        setPrivacyConsent(false);
        return;
      }

      if (response.status === 422 && Array.isArray(data?.error?.details)) {
        const fieldErrors: FormErrors = {};
        for (const item of data.error.details as Array<{
          field?: string;
          message?: string;
        }>) {
          if (item.field === 'name') fieldErrors.name = item.message;
          if (item.field === 'company') fieldErrors.company = item.message;
          if (item.field === 'email') fieldErrors.email = item.message;
          if (item.field === 'phone') fieldErrors.phone = item.message;
          if (item.field === 'message') fieldErrors.message = item.message;
          if (item.field === 'privacy_consent') {
            fieldErrors.privacyConsent = item.message;
          }
        }
        setErrors(fieldErrors);
        setApiError(
          data?.error?.message ?? 'Please review the highlighted fields.'
        );
        return;
      }

      setApiError(
        data?.error?.message ??
          `Unable to submit your enquiry right now (HTTP ${response.status}). You can retry or email ${COMPANY.email} directly.`
      );
    } catch {
      setApiError(
        `Could not reach the enquiry service. Your entered details have been preserved—please retry or email ${COMPANY.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const fullDraft = `To: ${COMPANY.email}\nSubject: Enquiry: ${interest}${companyName.trim() ? ` — ${companyName.trim()}` : ''}\n\n${buildEnquiryText()}`;
    try {
      await navigator.clipboard.writeText(fullDraft);
      setCopied(true);
      setDraftReady(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner__inner">
          <span className="eyebrow">Contact Us</span>
          <h1 className="h1">Discuss your engineering or equipment requirement.</h1>
          <p className="body-lg">
            Reach our sales and engineering desk directly by email or phone, or
            {API_BASE_URL
              ? ' submit your requirement using the enquiry form below.'
              : ' prepare an enquiry draft below.'}
          </p>
        </div>
      </section>

      <section className="section section--warm">
        <div
          className="container"
          style={{
            display: 'grid',
            gap: '36px',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <article className="card" style={{ padding: '28px' }}>
              <span className="eyebrow" style={{ marginBottom: '10px' }}>
                Direct Email
              </span>
              <h2 className="h3" style={{ marginBottom: '8px' }}>
                Sales &amp; Technical Enquiries
              </h2>
              <p className="body-md" style={{ marginBottom: '14px' }}>
                Send technical specifications, BOQs, or turnkey scope requests to:
              </p>
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-link"
                style={{ fontSize: '16px' }}
              >
                <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                {COMPANY.email}
              </a>
            </article>

            <article className="card" style={{ padding: '28px' }}>
              <span className="eyebrow" style={{ marginBottom: '10px' }}>
                Regional Contacts
              </span>
              <h2 className="h3" style={{ marginBottom: '16px' }}>
                Phone &amp; Regional References
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {OFFICE_CONTACTS.map((office) => (
                  <div
                    key={office.id}
                    style={{
                      paddingBottom: '14px',
                      borderBottom: '1px solid var(--color-border)',
                    }}
                  >
                    <strong
                      style={{
                        display: 'block',
                        fontSize: '15px',
                        color: 'var(--color-ink)',
                        marginBottom: '6px',
                      }}
                    >
                      {office.region}
                    </strong>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        fontSize: '14.5px',
                        color: 'var(--color-body)',
                      }}
                    >
                      <a
                        href={office.phoneHref}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          minHeight: '36px',
                          fontWeight: 600,
                          color: 'var(--color-navy)',
                        }}
                      >
                        <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
                        {office.phoneDisplay}
                      </a>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
                        {office.locationLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p
                style={{
                  marginTop: '14px',
                  fontSize: '13px',
                  color: 'var(--color-muted)',
                  lineHeight: 1.5,
                }}
              >
                Contact details above reflect the published company brochure.
                Full street addresses are shared directly upon enquiry.
              </p>
            </article>
          </div>

          <article className="card" style={{ padding: 'clamp(24px, 3.5vw, 36px)' }}>
            <span className="eyebrow" style={{ marginBottom: '10px' }}>
              {API_BASE_URL ? 'Enquiry Form' : 'Enquiry Draft'}
            </span>
            <h2 className="h2" style={{ fontSize: '26px', marginBottom: '8px' }}>
              {API_BASE_URL
                ? 'Send an engineering enquiry'
                : 'Prepare an email enquiry'}
            </h2>
            <p className="body-md" style={{ marginBottom: '24px' }}>
              {API_BASE_URL ? (
                <>
                  Share your project or equipment requirement below. Direct
                  enquiries can also be emailed to{' '}
                  <strong>{COMPANY.email}</strong>.
                </>
              ) : (
                <>
                  Submitting this form opens a prefilled draft in your email
                  client addressed to <strong>{COMPANY.email}</strong>.
                </>
              )}
            </p>

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              {/* Hidden honeypot input for automated spam protection */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-10000px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="enquiry-website">Website</label>
                <input
                  id="enquiry-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="enquiry-name" className="form-label">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    required
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-company" className="form-label">
                    Company {!API_BASE_URL && <span aria-hidden="true">*</span>}
                  </label>
                  <input
                    id="enquiry-company"
                    name="company"
                    type="text"
                    className="form-input"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? 'error-company' : undefined}
                    required={!API_BASE_URL}
                  />
                  {errors.company && (
                    <span id="error-company" className="form-error" role="alert">
                      {errors.company}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="enquiry-email" className="form-label">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-phone" className="form-label">
                    Phone (optional)
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    className="form-input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                  />
                  {errors.phone && (
                    <span id="error-phone" className="form-error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-interest" className="form-label">
                  Area of Interest
                </label>
                <select
                  id="enquiry-interest"
                  name="interest"
                  className="form-select"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                >
                  {INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-message" className="form-label">
                  Requirement Details <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Briefly describe your plant application, equipment category, or project scope..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  required
                />
                {errors.message && (
                  <span id="error-message" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {API_BASE_URL && (
                <div className="form-field">
                  <label
                    htmlFor="enquiry-consent"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      fontSize: '14px',
                      lineHeight: 1.5,
                      color: 'var(--color-body)',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      id="enquiry-consent"
                      name="privacy_consent"
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                      aria-invalid={Boolean(errors.privacyConsent)}
                      aria-describedby={
                        errors.privacyConsent ? 'error-consent' : undefined
                      }
                      style={{
                        width: '18px',
                        height: '18px',
                        marginTop: '3px',
                        accentColor: 'var(--color-navy)',
                        flexShrink: 0,
                      }}
                    />
                    <span>
                      I consent to ABHYSHIV Engineering &amp; Projects Pvt. Ltd.
                      using these details to respond to this engineering enquiry.
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <span id="error-consent" className="form-error" role="alert">
                      {errors.privacyConsent}
                    </span>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={isSubmitting}
                >
                  {API_BASE_URL ? (
                    <>
                      <Send size={16} strokeWidth={1.75} aria-hidden="true" />
                      {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                    </>
                  ) : (
                    <>
                      <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                      Open in Email Client
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleCopyDraft}
                  disabled={isSubmitting}
                >
                  {copied ? (
                    <>
                      <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                      Draft Copied
                    </>
                  ) : (
                    <>
                      <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                      Copy Enquiry Text
                    </>
                  )}
                </button>
              </div>

              {apiSuccess && (
                <div className="form-notice" role="status">
                  <strong>{apiSuccess.message}</strong> Reference ID:{' '}
                  <code>{apiSuccess.id}</code>.
                </div>
              )}

              {apiError && (
                <div
                  className="form-notice"
                  role="alert"
                  style={{ borderColor: '#b42318', color: '#7a271a' }}
                >
                  {apiError}
                </div>
              )}

              {draftReady && (
                <div className="form-notice" role="status">
                  Your enquiry is prepared for <strong>{COMPANY.email}</strong>.
                  If your email app did not open automatically, use{' '}
                  <strong>Copy Enquiry Text</strong> or email{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    style={{ textDecoration: 'underline', fontWeight: 600 }}
                  >
                    {COMPANY.email}
                  </a>{' '}
                  directly.
                </div>
              )}
            </form>
          </article>
        </div>
      </section>
    </>
  );
}
