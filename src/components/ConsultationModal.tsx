import { useEffect, useState, FormEvent } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Clock, Loader2, Mail, Video, X } from 'lucide-react';
import { getFormspreeEndpoint } from '../data/trainingData';

interface ConsultationRecord {
  reference: string;
  fullName: string;
  email: string;
  company: string;
  phone: string;
  topic: string;
  format: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  submittedAt: string;
}

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONSULTATION_TOPICS = [
  'Business Intelligence & Power BI Strategy',
  'Microsoft Fabric & Data Lake Architecture',
  'Databricks, Python & Data Engineering',
  'Tableau / Qlik Sense & BI Migration',
  'Data Governance, Security & Quality',
  'Executive Dashboards & KPI Design',
  'Corporate Team Training & Upskilling',
] as const;

const CONSULTATION_FORMATS = [
  'Video Call (Microsoft Teams)',
  'Video Call (Zoom)',
  'Phone Consultation',
  'On-Site Discovery Meeting',
] as const;

const TIME_WINDOWS = [
  'Flexible (09:00–17:00 GMT/BST)',
  'Morning (09:00–12:00)',
  'Afternoon (12:00–17:00)',
] as const;

const STORAGE_KEY = 'datics_consultations_v1';
const RECIPIENT_EMAIL = 'info@datics.co.uk';

function buildMailtoUrl(record: ConsultationRecord): string {
  const subject = `[${record.reference}] Consultation Request — ${record.topic}`;
  const lines = [
    `Reference: ${record.reference}`,
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    record.company ? `Organisation: ${record.company}` : '',
    record.phone ? `Phone: ${record.phone}` : '',
    `Consultation area: ${record.topic}`,
    `Preferred format: ${record.format}`,
    `Preferred date: ${record.preferredDate}`,
    `Preferred time: ${record.preferredTime}`,
    record.notes ? `\nObjectives & context:\n${record.notes}` : '',
  ].filter(Boolean);

  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<string>(CONSULTATION_TOPICS[0]);
  const [format, setFormat] = useState<string>(CONSULTATION_FORMATS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState<string>(TIME_WINDOWS[0]);
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [pendingFallbackRecord, setPendingFallbackRecord] = useState<ConsultationRecord | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<ConsultationRecord | null>(null);
  const [submittedViaEmail, setSubmittedViaEmail] = useState(false);

  const formspreeEndpoint = getFormspreeEndpoint();
  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid work or personal email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const persistConsultation = (record: ConsultationRecord) => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const existing = raw ? (JSON.parse(raw) as ConsultationRecord[]) : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 5)));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (honeypot.trim().length > 0) return;

    setSubmitError(null);
    setPendingFallbackRecord(null);

    const formattedDate = preferredDate
      ? new Date(`${preferredDate}T00:00:00`).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : 'Earliest available';

    const record: ConsultationRecord = {
      reference: `DC-${String(Date.now()).slice(-5)}`,
      fullName: fullName.trim(),
      email: email.trim(),
      company: company.trim(),
      phone: phone.trim(),
      topic,
      format,
      preferredDate: formattedDate,
      preferredTime,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    if (!formspreeEndpoint) {
      persistConsultation(record);
      setSubmittedViaEmail(false);
      setSubmittedRecord(record);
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
          _subject: `[${record.reference}] Consultation Request — ${record.topic}`,
          _replyto: record.email,
          requestType: 'Data & Analytics Consultation',
          reference: record.reference,
          fullName: record.fullName,
          email: record.email,
          company: record.company || 'Not provided',
          phone: record.phone || 'Not provided',
          consultationTopic: record.topic,
          preferredFormat: record.format,
          preferredDate: record.preferredDate,
          preferredTime: record.preferredTime,
          notes: record.notes || 'None provided',
          submittedAt: record.submittedAt,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      persistConsultation(record);
      setSubmittedViaEmail(true);
      setSubmittedRecord(record);
    } catch {
      setPendingFallbackRecord(record);
      setSubmitError(
        `We couldn't submit your consultation request automatically right now. Please use the email button below or email ${RECIPIENT_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setSubmittedViaEmail(false);
    setSubmitError(null);
    setPendingFallbackRecord(null);
    setFullName('');
    setEmail('');
    setCompany('');
    setPhone('');
    setPreferredDate('');
    setNotes('');
    setHoneypot('');
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#09124f]/55 backdrop-blur-xs"
        onClick={() => {
          if (!isSubmitting) onClose();
        }}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div className="relative z-10 w-full max-w-2xl max-h-screen sm:max-h-[92vh] bg-white sm:rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="bg-[#09124f] text-white px-5 sm:px-8 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-200">
              Datics Analytics Consultancy
            </p>
            <h2
              id="consultation-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mt-1"
            >
              Book a Consultation
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100/90 mt-1">
              Schedule a discovery call with a senior data &amp; BI consultant to discuss your requirements.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (!isSubmitting) onClose();
            }}
            aria-label="Close consultation modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-indigo-100 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 bg-white p-6 sm:p-8">
          {submittedRecord ? (
            <div className="space-y-6" aria-live="polite">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#09124f]">
                    {submittedViaEmail ? 'Consultation request received' : 'Consultation request ready to send'}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {submittedViaEmail ? (
                      <>
                        Reference <span className="font-mono font-semibold text-[#24389c]">{submittedRecord.reference}</span> · Sent to{' '}
                        <span className="font-medium text-slate-800">{RECIPIENT_EMAIL}</span>. We will confirm your consultation slot within 1 business day.
                      </>
                    ) : (
                      <>
                        Reference <span className="font-mono font-semibold text-[#24389c]">{submittedRecord.reference}</span> · Saved on this device. Click below to send your request to{' '}
                        <span className="font-medium text-slate-800">{RECIPIENT_EMAIL}</span> in your email app.
                      </>
                    )}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-slate-200 text-sm">
                <div>
                  <dt className="text-xs text-slate-600">Focus area</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">{submittedRecord.topic}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Consultation format</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">{submittedRecord.format}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Preferred date</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">{submittedRecord.preferredDate}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-600">Time window</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">{submittedRecord.preferredTime}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3">
                {!submittedViaEmail && (
                  <a
                    href={buildMailtoUrl(submittedRecord)}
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
                  Book another consultation
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-semibold text-[#09124f] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="cons-website">Leave this field empty</label>
                <input
                  id="cons-website"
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
                  <label htmlFor="cons-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Full name
                  </label>
                  <input
                    id="cons-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                    placeholder="Claire Bennett"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'cons-name-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                      errors.fullName ? 'border-rose-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="cons-name-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="cons-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Work email
                  </label>
                  <input
                    id="cons-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="c.bennett@company.co.uk"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'cons-email-error' : undefined}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                      errors.email ? 'border-rose-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p id="cons-email-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cons-company" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Organisation <span className="text-slate-600 font-normal">(optional)</span>
                  </label>
                  <input
                    id="cons-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Northern Logistics Ltd"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label htmlFor="cons-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Phone number <span className="text-slate-600 font-normal">(optional)</span>
                  </label>
                  <input
                    id="cons-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07xxx xxxxxx"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cons-topic" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Consultation area
                  </label>
                  <select
                    id="cons-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                  >
                    {CONSULTATION_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cons-format" className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                    <Video className="w-3.5 h-3.5 text-[#24389c]" aria-hidden="true" />
                    <span>Meeting format</span>
                  </label>
                  <select
                    id="cons-format"
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                  >
                    {CONSULTATION_FORMATS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cons-date" className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#24389c]" aria-hidden="true" />
                    <span>Preferred date <span className="text-slate-600 font-normal">(optional)</span></span>
                  </label>
                  <input
                    id="cons-date"
                    type="date"
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>

                <div>
                  <label htmlFor="cons-time" className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#24389c]" aria-hidden="true" />
                    <span>Preferred time</span>
                  </label>
                  <select
                    id="cons-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cons-notes" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Project goals or challenge <span className="text-slate-600 font-normal">(optional)</span>
                </label>
                <textarea
                  id="cons-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your current data platform, BI tools (Power BI, Fabric, Databricks, Tableau, Qlik), or key business objectives..."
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

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-200">
                <p className="text-xs text-slate-600">
                  Initial 20–30 minute discovery consultation at no cost.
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
      </div>
    </div>
  );
}
