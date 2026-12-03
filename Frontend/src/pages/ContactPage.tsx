import { useState, type FormEvent } from 'react';
import { Check, Copy, Globe, Mail, MapPin, Phone, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { Reveal, RevealGroup, RevealItem } from '../components/motion/Reveal';
import { PageHero } from '../components/ui/PageHero';
import { COMPANY, ENQUIRY_INTERESTS, OFFICES, buildMailtoHref, type EnquiryInterest } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

const API_BASE_URL = ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '').trim().replace(/\/+$/, '');

function resolveInitialInterest(topic: string): EnquiryInterest {
  const exact = ENQUIRY_INTERESTS.find((option) => option.toLowerCase() === topic.toLowerCase());
  if (exact) return exact;
  const lower = topic.toLowerCase();
  if (!lower) return ENQUIRY_INTERESTS[0];
  if (lower.includes('online') || lower.includes('swas') || lower.includes('analy')) return 'Online Analyzers';
  if (lower.includes('turnkey') || lower.includes('mobile')) return 'Turnkey Laboratory Setup & Equipment Integration';
  if (['lab', 'water', 'oil', 'coal', 'bacteriology'].some((k) => lower.includes(k))) return 'Laboratory Equipment';
  if (lower.includes('automation')) return 'Process & Factory Automation';
  if (lower.includes('electrical') || lower.includes('power')) {
    return 'Electrical Installations, Power Systems & Fabrication Works';
  }
  if (lower.includes('instrumentation') || lower.includes('calibration')) {
    return 'Industrial Instrumentation & Calibration';
  }
  if (lower.includes('amc') || lower.includes('service')) {
    return 'Annual Maintenance Contracts (AMC) & Service Support';
  }
  return 'Other';
}

interface FormErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  message?: string;
  privacyConsent?: string;
}

const FIELD_MAP: Record<string, keyof FormErrors> = {
  name: 'name',
  company: 'company',
  email: 'email',
  phone: 'phone',
  message: 'message',
  privacy_consent: 'privacyConsent',
};

export function ContactPage() {
  usePageMeta(
    'Contact Us',
    `Contact ABHYSHIV Engineering & Projects Pvt. Ltd. in Hyderabad, Warangal and Amaravathi. Email ${COMPANY.email}.`,
    '/contact'
  );

  const [searchParams] = useSearchParams();
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<EnquiryInterest>(() =>
    resolveInitialInterest(searchParams.get('topic') ?? '')
  );
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ id: string; message: string } | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!API_BASE_URL && !companyName.trim()) next.company = 'Please enter your company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (phone.trim() && !/^[0-9+\-\s()]{5,30}$/.test(phone.trim())) next.phone = 'Please enter a valid phone number.';
    if (message.trim().length < 10) next.message = 'Please describe your requirement (at least 10 characters).';
    if (API_BASE_URL && !privacyConsent) next.privacyConsent = 'Please confirm consent so we can respond.';
    return next;
  };

  const subject = `Enquiry: ${interest}${companyName.trim() ? ` - ${companyName.trim()}` : ''}`;
  const enquiryText = () =>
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
    setSuccess(null);
    if (Object.keys(nextErrors).length > 0) {
      setDraftReady(false);
      return;
    }

    if (!API_BASE_URL) {
      setDraftReady(true);
      setCopied(false);
      window.location.href = buildMailtoHref(subject, enquiryText());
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
        setSuccess({
          id: String(data.id),
          message: typeof data.message === 'string' ? data.message : 'Your enquiry has been received.',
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
        for (const item of data.error.details as Array<{ field?: string; message?: string }>) {
          const key = item.field ? FIELD_MAP[item.field] : undefined;
          if (key) fieldErrors[key] = item.message;
        }
        setErrors(fieldErrors);
        setApiError(data?.error?.message ?? 'Please review the highlighted fields.');
        return;
      }

      setApiError(
        data?.error?.message ??
          `Unable to submit your enquiry right now (HTTP ${response.status}). Please retry or email ${COMPANY.email}.`
      );
    } catch {
      setApiError(
        `Could not reach the enquiry service. Your details are preserved; please retry or email ${COMPANY.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    try {
      await navigator.clipboard.writeText(`To: ${COMPANY.email}\nSubject: ${subject}\n\n${enquiryText()}`);
      setCopied(true);
      setDraftReady(true);
    } catch {
      setCopied(false);
    }
  };

  const fieldProps = (key: keyof FormErrors) => ({
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `error-${key}` : undefined,
  });
  const fieldError = (key: keyof FormErrors) =>
    errors[key] ? (
      <span id={`error-${key}`} className="form-error" role="alert">
        {errors[key]}
      </span>
    ) : null;

  return (
    <>
      <PageHero title="Contact Us" lead={`“${COMPANY.slogan}”`} image="/images/brochure/automation.webp" />

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-aside">
            <RevealGroup as="ul" className="office-list">
              {OFFICES.map((office) => (
                <RevealItem as="li" key={office.id} className="office-card">
                  <h2>{office.region}</h2>
                  <a href={office.phoneHref}>
                    <Phone size={16} aria-hidden="true" />
                    {office.phoneDisplay}
                  </a>
                  <a href={`mailto:${COMPANY.email}`}>
                    <Mail size={16} aria-hidden="true" />
                    {COMPANY.email}
                  </a>
                  <a href={COMPANY.siteUrl}>
                    <Globe size={16} aria-hidden="true" />
                    {COMPANY.website}
                  </a>
                  <span>
                    <MapPin size={16} aria-hidden="true" />
                    {office.location}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal className="form-card">
            <h2 className="h3">{API_BASE_URL ? 'Send an enquiry' : 'Prepare an email enquiry'}</h2>
            <p className="form-card__intro">
              {API_BASE_URL ? (
                <>Share your requirement below, or email us directly at <strong>{COMPANY.email}</strong>.</>
              ) : (
                <>This opens a prefilled email to <strong>{COMPANY.email}</strong> in your mail app.</>
              )}
            </p>

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="honeypot" aria-hidden="true">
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

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-name">Name *</label>
                  <input id="enquiry-name" name="name" type="text" autoComplete="name" value={name}
                    onChange={(e) => setName(e.target.value)} required {...fieldProps('name')} />
                  {fieldError('name')}
                </div>
                <div className="form-field">
                  <label htmlFor="enquiry-company">Company{API_BASE_URL ? '' : ' *'}</label>
                  <input id="enquiry-company" name="company" type="text" autoComplete="organization" value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)} required={!API_BASE_URL} {...fieldProps('company')} />
                  {fieldError('company')}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-email">Email *</label>
                  <input id="enquiry-email" name="email" type="email" autoComplete="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} required {...fieldProps('email')} />
                  {fieldError('email')}
                </div>
                <div className="form-field">
                  <label htmlFor="enquiry-phone">Phone</label>
                  <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" value={phone}
                    onChange={(e) => setPhone(e.target.value)} {...fieldProps('phone')} />
                  {fieldError('phone')}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-interest">Area of interest</label>
                <select id="enquiry-interest" name="interest" value={interest}
                  onChange={(e) => setInterest(e.target.value as EnquiryInterest)}>
                  {ENQUIRY_INTERESTS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-message">Requirement details *</label>
                <textarea id="enquiry-message" name="message" rows={5} value={message}
                  placeholder="Plant application, equipment list or project scope"
                  onChange={(e) => setMessage(e.target.value)} required {...fieldProps('message')} />
                {fieldError('message')}
              </div>

              {API_BASE_URL && (
                <div className="form-field">
                  <label htmlFor="enquiry-consent" className="form-check">
                    <input id="enquiry-consent" name="privacy_consent" type="checkbox" checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)} {...fieldProps('privacyConsent')} />
                    <span>I consent to {COMPANY.legalName} using these details to respond to my enquiry.</span>
                  </label>
                  {fieldError('privacyConsent')}
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
                  {API_BASE_URL ? <Send size={16} aria-hidden="true" /> : <Mail size={16} aria-hidden="true" />}
                  {API_BASE_URL ? (isSubmitting ? 'Sending…' : 'Send enquiry') : 'Open in email app'}
                </button>
                <button type="button" className="btn btn--secondary" onClick={handleCopyDraft} disabled={isSubmitting}>
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy enquiry text'}
                </button>
              </div>

              <AnimatePresence>
                {(success || apiError || draftReady) && (
                  <motion.div
                    key={success ? 'ok' : apiError ? 'err' : 'draft'}
                    className={`form-notice ${apiError ? 'form-notice--error' : ''}`}
                    role={apiError ? 'alert' : 'status'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {success && (
                      <>
                        <strong>{success.message}</strong> Reference: <code>{success.id}</code>
                      </>
                    )}
                    {apiError}
                    {!success && !apiError && draftReady && (
                      <>
                        Your enquiry is ready for <strong>{COMPANY.email}</strong>. If your mail app did not open,
                        use <strong>Copy enquiry text</strong> and paste it into an email.
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
