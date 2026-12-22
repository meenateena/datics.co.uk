import { useEffect, useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { COURSES, DELIVERY_OPTIONS } from '../data/trainingData';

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

const STORAGE_KEY = 'datics_enquiries_v1';

export default function EnquiryForm({
  preselectedMode,
  preselectedCourseId,
  preselectedCohortLabel,
  preselectedDelivery,
}: EnquiryFormProps) {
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
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<EnquiryPayload | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<EnquiryPayload[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as EnquiryPayload[]) : [];
    } catch {
      return [];
    }
  });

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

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

    const updated = [record, ...recentEnquiries].slice(0, 5);
    setRecentEnquiries(updated);
    setSubmittedEnquiry(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setFullName('');
    setEmail('');
    setCompany('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="enquire" className="bg-[#EFF6FD] border-b border-[#D2E2F3] py-20 lg:py-24">
      <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
        <div className="w-full mb-10 pb-6 border-b border-[#B8CFE6]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0369A1] mb-2.5">Booking &amp; consultation</p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#0F2942] leading-[1.06] text-[clamp(1.75rem,3.3vw,3.8rem)] w-full">
            Speak directly with an instructor
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: direct details */}
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-slate-700">
              Reserve a place on an upcoming public cohort, request a VAT invoice or purchase order quote, or arrange a 20-minute scoping call for your team.
            </p>

            <div className="mt-10 space-y-5 pt-8 border-t border-slate-200">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-sky-700 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Email</p>
                  <a href="mailto:info@datics.co.uk" className="text-sm font-medium text-[#0F2942] hover:text-sky-700">
                    info@datics.co.uk
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-sky-700 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">UK Training Desk</p>
                  <a href="tel:07519084587" className="text-sm font-medium text-[#0F2942] font-mono tabular-nums hover:text-sky-700">
                    07519084587
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-sky-700 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Mode of training</p>
                  <p className="text-sm text-slate-700">On-Site and Live Online Training (Microsoft Teams or Zoom).</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-sky-700 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-700">Response time</p>
                  <p className="text-sm text-slate-700">Proposals and joining instructions sent within 1 business day.</p>
                </div>
              </div>
            </div>

            {recentEnquiries.length > 0 && (
              <div className="mt-10 pt-8 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-700 mb-3">Saved enquiries on this device</p>
                <ul className="space-y-2.5">
                  {recentEnquiries.map((item) => (
                    <li key={item.reference} className="text-xs text-slate-700 flex items-center justify-between gap-3">
                      <span className="truncate">
                        <span className="font-mono font-semibold text-sky-800">{item.reference}</span>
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
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
              {submittedEnquiry ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#0F2942]">
                        Enquiry received
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Reference <span className="font-mono font-semibold text-sky-700">{submittedEnquiry.reference}</span> · Saved on this device and queued for instructor follow-up within 1 business day.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-slate-200 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Programme</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.courseTitle}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Booking type</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {submittedEnquiry.mode === 'team' ? `Private team (${submittedEnquiry.delegates} delegates)` : 'Individual public seat'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred date</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.cohortDate}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Delivery</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">{submittedEnquiry.deliveryFormat}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-300 rounded-lg hover:border-sky-600 hover:text-[#0F2942] transition-colors cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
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
                            ? 'bg-[#0F2942] text-white font-semibold shadow-xs'
                            : 'text-slate-600 hover:text-[#0F2942]'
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
                            ? 'bg-[#0F2942] text-white font-semibold shadow-xs'
                            : 'text-slate-600 hover:text-[#0F2942]'
                        }`}
                      >
                        Corporate Team Training
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enq-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Full name
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                        }}
                        placeholder="Claire Bennett"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'enq-name-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                          errors.fullName ? 'border-rose-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="enq-name-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enq-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Email address
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder="c.bennett@company.co.uk"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'enq-email-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                          errors.email ? 'border-rose-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p id="enq-email-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enq-company" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Organisation {mode === 'individual' && <span className="text-slate-600 font-normal">(optional)</span>}
                      </label>
                      <input
                        id="enq-company"
                        type="text"
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value);
                          if (errors.company) setErrors((prev) => ({ ...prev, company: '' }));
                        }}
                        placeholder="Northern Logistics Ltd"
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'enq-company-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-500 ${
                          errors.company ? 'border-rose-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.company && (
                        <p id="enq-company-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-700 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.company}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enq-format" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Preferred delivery
                      </label>
                      <select
                        id="enq-format"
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
                      <label htmlFor="enq-course" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Course or track
                      </label>
                      <select
                        id="enq-course"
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
                      <label htmlFor="enq-delegates" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Delegates
                      </label>
                      <input
                        id="enq-delegates"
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
                    <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-sky-50 border border-sky-200 rounded-lg text-sm">
                      <span className="text-slate-700">
                        Selected cohort: <span className="font-semibold text-[#0F2942]">{cohortDate}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setCohortDate('')}
                        className="text-xs font-semibold text-sky-700 hover:underline shrink-0 cursor-pointer"
                      >
                        Clear date
                      </button>
                    </div>
                  )}

                  <div>
                    <label htmlFor="enq-notes" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Goals or current tools <span className="text-slate-600 font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="enq-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your team's current experience with Excel, SQL Server, or Power BI..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500 resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-600">
                      All prices ex. VAT. UK purchase orders accepted.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0F2942] rounded-lg hover:bg-[#173A5E] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                    >
                      {mode === 'team' ? 'Request Team Proposal' : 'Request Booking Details'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
