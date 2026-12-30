import { useEffect, useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, Loader2, Mail, MapPin, Phone, X } from 'lucide-react';
import { getFormspreeEndpoint } from '../data/trainingData';

export interface EnquiryPayload {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  timeline: string;
  message: string;
  submittedAt: string;
}

interface EnquiryFormProps {
  preselectedMode?: 'individual' | 'team';
  preselectedCourseId?: string;
  preselectedCohortLabel?: string;
  preselectedDelivery?: string;
}

interface EnquiryFormCardProps extends EnquiryFormProps {
  idPrefix?: string;
  embedded?: boolean;
  defaultService?: string;
  enquiryType?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  onSaved?: (updatedList: EnquiryPayload[]) => void;
  onClose?: () => void;
}

interface EnquiryModalProps extends EnquiryFormProps {
  isOpen: boolean;
  onClose: () => void;
  modalEyebrow?: string;
  modalTitle?: string;
  defaultService?: string;
  enquiryType?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
}

const STORAGE_KEY = 'datics_business_enquiries_v1';
const RECIPIENT_EMAIL = 'info@datics.co.uk';

const BUSINESS_SERVICES = [
  'Power BI Development & Optimisation',
  'Power BI Strategy & Governance',
  'Power BI Migration',
  'Intelligent Reporting Automation',
  'Data Engineering & Integration',
  'Microsoft Fabric Consultancy',
  'AI, Copilot & Machine Learning',
  'Training, Consultancy & Support',
  'General Business Enquiry',
] as const;

const TIMELINE_OPTIONS = [
  'Flexible / Exploring options',
  'Immediate / ASAP',
  'Within 1 month',
  '1–3 months',
  '3+ months / Planning',
] as const;

function buildMailtoUrl(record: EnquiryPayload): string {
  const subject = `[${record.reference}] Business Enquiry — ${record.service}`;
  const lines = [
    `Reference: ${record.reference}`,
    `Service: ${record.service}`,
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    record.phone ? `Phone: ${record.phone}` : '',
    record.company ? `Company / Organisation: ${record.company}` : '',
    `Estimated timeline: ${record.timeline}`,
    record.message ? `\nProject details / message:\n${record.message}` : '',
  ].filter(Boolean);

  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

function readStoredEnquiries(): EnquiryPayload[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as EnquiryPayload[]) : [];
  } catch {
    return [];
  }
}

export function EnquiryFormCard({
  preselectedMode,
  idPrefix = 'enq',
  embedded = false,
  defaultService,
  enquiryType = 'Business Enquiry',
  messageLabel = 'How can we help?',
  messagePlaceholder = 'Tell us about your project, data sources, goals, or current reporting challenges...',
  submitLabel,
  onSaved,
  onClose,
}: EnquiryFormCardProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState<string>(
    defaultService || (preselectedMode === 'team' ? 'Training, Consultancy & Support' : BUSINESS_SERVICES[0])
  );
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [pendingFallbackRecord, setPendingFallbackRecord] = useState<EnquiryPayload | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<EnquiryPayload | null>(null);
  const [submittedViaEmail, setSubmittedViaEmail] = useState(false);
  const formspreeEndpoint = getFormspreeEndpoint();

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    } else if (preselectedMode === 'team') {
      setService('Training, Consultancy & Support');
    }
  }, [defaultService, preselectedMode]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief overview of your enquiry (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const saveLocalHistory = (record: EnquiryPayload) => {
    const existing = readStoredEnquiries();
    const updated = [record, ...existing].slice(0, 5);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
    onSaved?.(updated);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (honeypot.trim().length > 0) return;

    setSubmitError(null);
    setPendingFallbackRecord(null);

    const refNumber = `DT-${String(Date.now()).slice(-5)}`;
    const record: EnquiryPayload = {
      reference: refNumber,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      service,
      timeline,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    if (!formspreeEndpoint) {
      saveLocalHistory(record);
      setSubmittedViaEmail(false);
      setSubmittedEnquiry(record);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[${record.reference}] ${enquiryType} — ${record.service}`,
          _replyto: record.email,
          reference: record.reference,
          enquiryType,
          service: record.service,
          fullName: record.fullName,
          email: record.email,
          phone: record.phone || 'Not provided',
          company: record.company || 'Not provided',
          estimatedTimeline: record.timeline,
          message: record.message,
          submittedAt: record.submittedAt,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      saveLocalHistory(record);
      setSubmittedViaEmail(true);
      setSubmittedEnquiry(record);
    } catch {
      setPendingFallbackRecord(record);
      setSubmitError(
        `We couldn't send your enquiry automatically right now. Please use the email button below or email ${RECIPIENT_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setSubmittedViaEmail(false);
    setSubmitError(null);
    setPendingFallbackRecord(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setService(BUSINESS_SERVICES[0]);
    setTimeline(TIMELINE_OPTIONS[0]);
    setMessage('');
    setHoneypot('');
    setErrors({});
  };

  return (
    <div
      className={
        embedded
          ? 'bg-white p-6 sm:p-8'
          : 'bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm'
      }
    >
      {submittedEnquiry ? (
        <div className="space-y-6" aria-live="polite">
          <div className="flex items-start gap-3.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="font-display text-2xl font-bold text-[#09124f]">
                {submittedViaEmail ? 'Enquiry sent' : 'Enquiry ready to send'}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {submittedViaEmail ? (
                  <>
                    Reference <span className="font-mono font-semibold text-[#24389c]">{submittedEnquiry.reference}</span> · Sent to{' '}
                    <span className="font-medium text-slate-800">{RECIPIENT_EMAIL}</span>. We aim to respond within 1 business day.
                  </>
                ) : (
                  <>
                    Reference <span className="font-mono font-semibold text-[#24389c]">{submittedEnquiry.reference}</span> · Saved on this device. Click below to send these details directly to{' '}
                    <span className="font-medium text-slate-800">{RECIPIENT_EMAIL}</span> in your email app.
                  </>
                )}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-slate-200 text-sm">
            <div>
              <dt className="text-xs text-slate-600">Service</dt>
              <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.service}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-600">Company</dt>
              <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.company || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-600">Estimated timeline</dt>
              <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.timeline}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-600">Contact email</dt>
              <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.email}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            {!submittedViaEmail && (
              <a
                href={buildMailtoUrl(submittedEnquiry)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors shadow-xs"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send via Email App</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-300 rounded-lg hover:border-[#283eb0] hover:text-[#09124f] transition-colors cursor-pointer"
            >
              Submit another enquiry
            </button>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-[#09124f] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Close
              </button>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot field to reduce automated spam */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor={`${idPrefix}-website`}>Leave this field empty</label>
            <input
              id={`${idPrefix}-website`}
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor={`${idPrefix}-name`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Full name <span className="text-rose-600">*</span>
              </label>
              <input
                id={`${idPrefix}-name`}
                type="text"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                }}
                placeholder="Claire Bennett"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? `${idPrefix}-name-error` : undefined}
                className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                  errors.fullName ? 'border-rose-600' : 'border-slate-300'
                }`}
              />
              {errors.fullName && (
                <p id={`${idPrefix}-name-error`} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${idPrefix}-email`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Work email <span className="text-rose-600">*</span>
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
                placeholder="c.bennett@company.co.uk"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
                className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                  errors.email ? 'border-rose-600' : 'border-slate-300'
                }`}
              />
              {errors.email && (
                <p id={`${idPrefix}-email-error`} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor={`${idPrefix}-company`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Company / Organisation <span className="text-slate-500 font-normal">(optional)</span>
              </label>
              <input
                id={`${idPrefix}-company`}
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Northern Logistics Ltd"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500"
              />
            </div>

            <div>
              <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Phone number <span className="text-slate-500 font-normal">(optional)</span>
              </label>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+44 7700 900077"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor={`${idPrefix}-service`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Service required
              </label>
              <select
                id={`${idPrefix}-service`}
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
              >
                {BUSINESS_SERVICES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${idPrefix}-timeline`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Estimated timeline
              </label>
              <select
                id={`${idPrefix}-timeline`}
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
              >
                {TIMELINE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor={`${idPrefix}-message`} className="block text-sm font-medium text-slate-700 mb-1.5">
              {messageLabel} <span className="text-rose-600">*</span>
            </label>
            <textarea
              id={`${idPrefix}-message`}
              rows={4}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
              }}
              placeholder={messagePlaceholder}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 resize-y ${
                errors.message ? 'border-rose-600' : 'border-slate-300'
              }`}
            />
            {errors.message && (
              <p id={`${idPrefix}-message-error`} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-lg border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900 space-y-3"
            >
              <p className="flex items-start gap-2 font-medium">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-700" aria-hidden="true" />
                <span>{submitError}</span>
              </p>
              {pendingFallbackRecord && (
                <a
                  href={buildMailtoUrl(pendingFallbackRecord)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send via Email App</span>
                </a>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-600">
              All enquiries are treated confidentially. We respond within 1 business day.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[46px] py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] disabled:opacity-70 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{isSubmitting ? 'Submitting…' : submitLabel || 'Submit'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export function EnquiryModal({
  isOpen,
  onClose,
  preselectedMode,
  modalEyebrow = 'Business enquiry',
  modalTitle = 'Get in touch',
  defaultService,
  enquiryType,
  messageLabel,
  messagePlaceholder,
  submitLabel,
}: EnquiryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#09124f]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div className="relative z-10 w-full max-w-2xl max-h-screen sm:max-h-[92vh] bg-white sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="bg-[#09124f] text-white px-5 sm:px-8 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-200">
              {modalEyebrow}
            </p>
            <h2
              id="enquiry-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mt-1"
            >
              {modalTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-indigo-100 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          <EnquiryFormCard
            idPrefix="enq-modal"
            embedded
            preselectedMode={preselectedMode}
            defaultService={defaultService}
            enquiryType={enquiryType}
            messageLabel={messageLabel}
            messagePlaceholder={messagePlaceholder}
            submitLabel={submitLabel}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}

export default function EnquiryForm({
  preselectedMode,
}: EnquiryFormProps) {
  const [recentEnquiries, setRecentEnquiries] = useState<EnquiryPayload[]>(() => readStoredEnquiries());

  return (
    <section id="enquire" className="bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] border-b border-[#D1D8F2] py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full mb-8 sm:mb-10 pb-5 sm:pb-6 border-b border-[#BAC4EB]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2.5">Business enquiry</p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.06] text-[clamp(1.6rem,3.3vw,3.8rem)] w-full lg:whitespace-nowrap">
            Get in touch
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left column: direct details */}
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-slate-700">
              Discuss your Power BI project, data migration, reporting automation, Microsoft Fabric architecture, or corporate training requirements directly with our Senior experts
            </p>

            <div className="mt-10 space-y-5 pt-8 border-t border-[#CFD6F0]">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#24389c] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Email</p>
                  <a href="mailto:info@datics.co.uk" className="text-sm font-medium text-[#09124f] hover:text-[#24389c]">
                    info@datics.co.uk
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#24389c] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">UK Consultancy Desk</p>
                  <a href="tel:07519084587" className="text-sm font-medium text-[#09124f] font-mono tabular-nums hover:text-[#24389c]">
                    07519084587
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#24389c] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Delivery</p>
                  <p className="text-sm text-slate-700">Remote (UK &amp; Global) and On-Site Consultancy.</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#24389c] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Response time</p>
                  <p className="text-sm text-slate-700">Initial response and scoping details within 1 business day.</p>
                </div>
              </div>
            </div>

            {recentEnquiries.length > 0 && (
              <div className="mt-10 pt-8 border-t border-[#CFD6F0]">
                <p className="text-xs font-semibold text-slate-700 mb-3">Saved enquiries on this device</p>
                <ul className="space-y-2.5">
                  {recentEnquiries.map((item) => (
                    <li key={item.reference} className="text-xs text-slate-700 flex items-center justify-between gap-3">
                      <span className="truncate">
                        <span className="font-mono font-semibold text-[#24389c]">{item.reference}</span>
                        <span aria-hidden="true" className="mx-1.5 text-slate-500">·</span>
                        {item.service}
                      </span>
                      <span className="font-mono text-slate-600 shrink-0 tabular-nums">{item.submittedAt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: validated business enquiry form */}
          <div className="lg:col-span-7">
            <EnquiryFormCard
              idPrefix="enq"
              preselectedMode={preselectedMode}
              onSaved={(updated) => setRecentEnquiries(updated)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
