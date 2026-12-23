import { useEffect, useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, Loader2, Mail, MapPin, Phone, X } from 'lucide-react';
import { COURSES, DELIVERY_OPTIONS, getFormspreeEndpoint } from '../data/trainingData';

export interface EnquiryPayload {
  reference: string;
  mode: 'individual' | 'team';
  fullName: string;
  email: string;
  company: string;
  courseTitle: string;
  cohortDate: string;
  delegates: number;
  deliveryFormat: string;
  notes: string;
  submittedAt: string;
}

interface EnquiryFormProps {
  preselectedMode: 'individual' | 'team';
  preselectedCourseId: string;
  preselectedCohortLabel: string;
  preselectedDelivery?: string;
}

interface EnquiryFormCardProps extends EnquiryFormProps {
  idPrefix?: string;
  embedded?: boolean;
  onSaved?: (updatedList: EnquiryPayload[]) => void;
  onClose?: () => void;
}

interface EnquiryModalProps extends EnquiryFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const STORAGE_KEY = 'datics_enquiries_v1';
const RECIPIENT_EMAIL = 'info@datics.co.uk';

function buildMailtoUrl(record: EnquiryPayload): string {
  const subject = `[${record.reference}] ${record.mode === 'team' ? 'Team Training Enquiry' : 'Course Booking Enquiry'} — ${record.courseTitle}`;
  const lines = [
    `Reference: ${record.reference}`,
    `Enquiry type: ${record.mode === 'team' ? `Corporate Team Training (${record.delegates} delegates)` : `Individual Place (${record.delegates} delegate${record.delegates === 1 ? '' : 's'})`}`,
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    record.company ? `Organisation: ${record.company}` : '',
    `Course: ${record.courseTitle}`,
    `Preferred date: ${record.cohortDate}`,
    `Delivery format: ${record.deliveryFormat}`,
    record.notes ? `\nGoals / notes:\n${record.notes}` : '',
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
  preselectedCourseId,
  preselectedCohortLabel,
  preselectedDelivery,
  idPrefix = 'enq',
  embedded = false,
  onSaved,
  onClose,
}: EnquiryFormCardProps) {
  const [mode, setMode] = useState<'individual' | 'team'>(preselectedMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [courseId, setCourseId] = useState(preselectedCourseId || COURSES[0].id);
  const [cohortDate, setCohortDate] = useState(preselectedCohortLabel);
  const [delegates, setDelegates] = useState(preselectedMode === 'team' ? 6 : 1);
  const [deliveryFormat, setDeliveryFormat] = useState(
    preselectedDelivery || 'Live Online Training (Microsoft Teams)'
  );
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [pendingFallbackRecord, setPendingFallbackRecord] = useState<EnquiryPayload | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<EnquiryPayload | null>(null);
  const [submittedViaEmail, setSubmittedViaEmail] = useState(false);
  const formspreeEndpoint = getFormspreeEndpoint();

  useEffect(() => {
    setMode(preselectedMode);
    setDelegates(preselectedMode === 'team' ? 6 : 1);
  }, [preselectedMode]);

  useEffect(() => {
    if (preselectedCourseId) setCourseId(preselectedCourseId);
  }, [preselectedCourseId]);

  useEffect(() => {
    setCohortDate(preselectedCohortLabel);
  }, [preselectedCohortLabel]);

  useEffect(() => {
    if (preselectedDelivery) setDeliveryFormat(preselectedDelivery);
  }, [preselectedDelivery]);

  const selectedCourse = COURSES.find((c) => c.id === courseId) ?? COURSES[0];

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid work or personal email address.';
    }
    if (mode === 'team' && company.trim().length < 2) {
      next.company = 'Please include your organisation name for team proposals.';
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
      mode,
      fullName: fullName.trim(),
      email: email.trim(),
      company: company.trim(),
      courseTitle: selectedCourse.title,
      cohortDate: cohortDate || 'Flexible / Next available date',
      delegates,
      deliveryFormat,
      notes: notes.trim(),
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
          _subject: `[${record.reference}] ${record.mode === 'team' ? 'Team Training Enquiry' : 'Course Enquiry'} — ${record.courseTitle}`,
          _replyto: record.email,
          reference: record.reference,
          enquiryType: record.mode === 'team' ? 'Corporate Team Training' : 'Individual Place',
          fullName: record.fullName,
          email: record.email,
          company: record.company || 'Not provided',
          course: record.courseTitle,
          preferredDate: record.cohortDate,
          delegates: record.delegates,
          deliveryFormat: record.deliveryFormat,
          notes: record.notes || 'None provided',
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
    setCompany('');
    setNotes('');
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
              <dt className="text-xs text-slate-600">Programme</dt>
              <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.courseTitle}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-600">Booking type</dt>
              <dd className="font-medium text-slate-900 mt-0.5">
                {submittedEnquiry.mode === 'team' ? `Private team (${submittedEnquiry.delegates} delegates)` : 'Individual public seat'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-600">Preferred date</dt>
              <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.cohortDate}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-600">Delivery</dt>
              <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.deliveryFormat}</dd>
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
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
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

          {/* Booking mode toggle */}
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-2">Enquiry type</p>
            <div className="inline-flex p-1 bg-slate-100 border border-slate-200 rounded-lg" role="group" aria-label="Booking type">
              <button
                type="button"
                onClick={() => {
                  setMode('individual');
                  setDelegates(1);
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'individual'
                    ? 'bg-[#09124f] text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-[#09124f]'
                }`}
              >
                Individual Place
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('team');
                  setDelegates((d) => (d < 2 ? 6 : d));
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'team'
                    ? 'bg-[#09124f] text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-[#09124f]'
                }`}
              >
                Corporate Team Training
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor={`${idPrefix}-name`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Full name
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
                Email address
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
                Organisation {mode === 'individual' && <span className="text-slate-600 font-normal">(optional)</span>}
              </label>
              <input
                id={`${idPrefix}-company`}
                type="text"
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value);
                  if (errors.company) setErrors((prev) => ({ ...prev, company: '' }));
                }}
                placeholder="Northern Logistics Ltd"
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? `${idPrefix}-company-error` : undefined}
                className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                  errors.company ? 'border-rose-600' : 'border-slate-300'
                }`}
              />
              {errors.company && (
                <p id={`${idPrefix}-company-error`} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.company}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${idPrefix}-format`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Preferred delivery
              </label>
              <select
                id={`${idPrefix}-format`}
                value={deliveryFormat}
                onChange={(e) => setDeliveryFormat(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
              >
                {DELIVERY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            <div className="sm:col-span-8">
              <label htmlFor={`${idPrefix}-course`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Course or track
              </label>
              <select
                id={`${idPrefix}-course`}
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-4">
              <label htmlFor={`${idPrefix}-delegates`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Delegates
              </label>
              <input
                id={`${idPrefix}-delegates`}
                type="number"
                min={1}
                max={40}
                value={delegates}
                onChange={(e) => setDelegates(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg text-slate-900"
              />
            </div>
          </div>

          {cohortDate && (
            <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-indigo-50 border border-indigo-200 rounded-lg text-sm">
              <span className="text-slate-700">
                Selected cohort: <span className="font-semibold text-[#09124f]">{cohortDate}</span>
              </span>
              <button
                type="button"
                onClick={() => setCohortDate('')}
                className="text-xs font-semibold text-[#24389c] hover:underline shrink-0 cursor-pointer"
              >
                Clear date
              </button>
            </div>
          )}

          <div>
            <label htmlFor={`${idPrefix}-notes`} className="block text-sm font-medium text-slate-700 mb-1.5">
              Goals or current tools <span className="text-slate-600 font-normal">(optional)</span>
            </label>
            <textarea
              id={`${idPrefix}-notes`}
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us about your team's current experience with Excel, SQL Server, or Power BI..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500 resize-y"
            />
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
              All prices ex. VAT. UK purchase orders accepted.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] disabled:opacity-70 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{isSubmitting ? 'Submitting…' : 'Submit'}</span>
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
  preselectedCourseId,
  preselectedCohortLabel,
  preselectedDelivery,
}: EnquiryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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
              Booking &amp; consultation
            </p>
            <h2
              id="enquiry-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mt-1"
            >
              Speak directly with an instructor
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation form"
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
            preselectedCourseId={preselectedCourseId}
            preselectedCohortLabel={preselectedCohortLabel}
            preselectedDelivery={preselectedDelivery}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}

export default function EnquiryForm({
  preselectedMode,
  preselectedCourseId,
  preselectedCohortLabel,
  preselectedDelivery,
}: EnquiryFormProps) {
  const [recentEnquiries, setRecentEnquiries] = useState<EnquiryPayload[]>(() => readStoredEnquiries());

  return (
    <section id="enquire" className="bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] border-b border-[#D1D8F2] py-20 lg:py-24">
      <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
        <div className="w-full mb-10 pb-6 border-b border-[#BAC4EB]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2.5">Booking &amp; consultation</p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.06] text-[clamp(1.75rem,3.3vw,3.8rem)] w-full">
            Speak directly with an instructor
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: direct details */}
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-slate-700">
              Reserve a place on an upcoming public cohort, request a VAT invoice or purchase order quote, or arrange a 20-minute scoping call for your team.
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
                  <p className="text-xs font-semibold text-slate-700">UK Training Desk</p>
                  <a href="tel:07519084587" className="text-sm font-medium text-[#09124f] font-mono tabular-nums hover:text-[#24389c]">
                    07519084587
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#24389c] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Mode of training</p>
                  <p className="text-sm text-slate-700">On-Site and Live Online Training (Microsoft Teams or Zoom).</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#24389c] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Response time</p>
                  <p className="text-sm text-slate-700">Proposals and joining instructions sent within 1 business day.</p>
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
                        {item.courseTitle}
                      </span>
                      <span className="font-mono text-slate-600 shrink-0 tabular-nums">{item.submittedAt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: validated form */}
          <div className="lg:col-span-7">
            <EnquiryFormCard
              idPrefix="enq"
              preselectedMode={preselectedMode}
              preselectedCourseId={preselectedCourseId}
              preselectedCohortLabel={preselectedCohortLabel}
              preselectedDelivery={preselectedDelivery}
              onSaved={(updated) => setRecentEnquiries(updated)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
