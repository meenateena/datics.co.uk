import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, CalendarDays, CheckCircle2, Laptop, Mail, Monitor, Users } from 'lucide-react';
import Navbar from './components/Navbar';
import SafeImage from './components/SafeImage';
import SyllabusDrawer from './components/SyllabusDrawer';
import PowerBiShowcase from './components/PowerBiShowcase';
import CurriculumLab from './components/CurriculumLab';
import CustomerFeedback from './components/CustomerFeedback';
import BlogSection from './components/BlogSection';
import ForumSection from './components/ForumSection';
import EnquiryForm from './components/EnquiryForm';
import ConsultationModal from './components/ConsultationModal';
import BookingCheckoutModal, {
  BOOKINGS_STORAGE_KEY,
  BookingReceipt,
  PENDING_STRIPE_STORAGE_KEY,
} from './components/BookingCheckoutModal';
import {
  COHORT_DATES,
  COURSES,
  CohortDate,
  Course,
  getFormspreeEndpoint,
  IMAGES,
  TrackCategory,
} from './data/trainingData';

const COURSE_FILTERS: { id: TrackCategory; label: string }[] = [
  { id: 'all', label: 'All Power BI' },
  { id: 'power-bi', label: 'Courses & DAX' },
  { id: 'team', label: 'Bespoke & Teams' },
];

const SCHEDULE_FORMATS = ['All Formats', 'Live Online (Teams)', 'Live Online (Zoom)'] as const;

export default function App() {
  const [courseFilter, setCourseFilter] = useState<TrackCategory>('all');
  const [scheduleFormat, setScheduleFormat] = useState<(typeof SCHEDULE_FORMATS)[number]>('All Formats');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [bookingCourse, setBookingCourse] = useState<Course | null>(null);
  const [bookingCohort, setBookingCohort] = useState<CohortDate | null>(null);
  const [bookingReceipt, setBookingReceipt] = useState<BookingReceipt | null>(null);

  const [enquiryMode, setEnquiryMode] = useState<'individual' | 'team'>('individual');
  const [enquiryCourseId, setEnquiryCourseId] = useState<string>(COURSES[0].id);
  const [enquiryCohortLabel, setEnquiryCohortLabel] = useState<string>('');
  const [trainingMode, setTrainingMode] = useState<'live-online' | 'on-site'>('live-online');
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  // Auto-open the booking receipt when Stripe redirects back with ?payment=success
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment') !== 'success') return;

    window.history.replaceState({}, '', window.location.pathname + window.location.hash);

    try {
      const raw = window.localStorage.getItem(PENDING_STRIPE_STORAGE_KEY);
      if (!raw) return;
      const pending = JSON.parse(raw) as BookingReceipt;
      window.localStorage.removeItem(PENDING_STRIPE_STORAGE_KEY);

      const matchedCourse = COURSES.find((c) => c.id === pending.courseId);
      if (!matchedCourse) return;

      const existingRaw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as BookingReceipt[]) : [];
      window.localStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify([pending, ...existing].slice(0, 10))
      );

      setBookingCourse(matchedCourse);
      setBookingCohort(null);
      setBookingReceipt(pending);

      const endpoint = getFormspreeEndpoint();
      if (endpoint.startsWith('https://formspree.io/')) {
        void fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: `[${pending.reference}] Stripe Booking Confirmed — ${pending.courseTitle}`,
            _replyto: pending.email,
            reference: pending.reference,
            paymentStatus: pending.paymentStatusLabel,
            paymentMethod: pending.paymentMethodLabel,
            fullName: pending.fullName,
            email: pending.email,
            phone: pending.phone || 'Not provided',
            company: pending.company || 'Not provided',
            poNumber: pending.poNumber || 'None',
            course: pending.courseTitle,
            cohortDate: pending.cohortDate,
            deliveryFormat: pending.format,
            delegates: pending.delegates,
            additionalDelegates:
              pending.delegates > 1
                ? pending.delegatesConfirmedLater
                  ? `To be confirmed (${pending.delegates - 1})`
                  : pending.additionalDelegates.map((d, idx) => `${idx + 2}. ${d.name} <${d.email}>`).join('; ')
                : 'None',
            subtotalExVat: `£${pending.subtotalGbp.toLocaleString('en-GB')}`,
            vat20: `£${pending.vatGbp.toLocaleString('en-GB')}`,
            totalIncVat: `£${pending.totalGbp.toLocaleString('en-GB')}`,
            notes: pending.notes || 'None',
          }),
        })
          .then((res) => {
            if (res.ok) {
              setBookingReceipt((prev) =>
                prev && prev.reference === pending.reference
                  ? { ...prev, notifiedViaFormspree: true }
                  : prev
              );
            }
          })
          .catch(() => {
            // Keep receipt open even if webhook call fails
          });
      }
    } catch {
      // Ignore malformed stored booking payload
    }
  }, []);

  const filteredCourses = useMemo(() => {
    if (courseFilter === 'all') return COURSES;
    return COURSES.filter((course) => course.track === courseFilter);
  }, [courseFilter]);

  const filteredCohorts = useMemo(() => {
    return COHORT_DATES.filter((cohort) => {
      return scheduleFormat === 'All Formats' || cohort.format === scheduleFormat;
    });
  }, [scheduleFormat]);

  const scrollToEnquiry = (
    courseId: string,
    mode: 'individual' | 'team',
    cohortLabel = ''
  ) => {
    setActiveCourse(null);
    setEnquiryCourseId(courseId);
    setEnquiryMode(mode);
    setEnquiryCohortLabel(cohortLabel);
    const el = document.getElementById('enquire');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openBooking = (course: Course, cohort: CohortDate | null = null) => {
    setActiveCourse(null);
    setBookingReceipt(null);
    setBookingCourse(course);
    setBookingCohort(cohort);
  };

  const handleReserveCohort = (cohort: CohortDate) => {
    const matchedCourse = COURSES.find((c) => c.id === cohort.courseId);
    if (matchedCourse) {
      openBooking(matchedCourse, cohort);
    } else {
      scrollToEnquiry(
        cohort.courseId,
        'individual',
        `${cohort.dateRange} · ${cohort.format}`
      );
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-slate-900">
      <div className={bookingCourse ? 'print:hidden flex flex-col min-h-screen' : 'flex flex-col min-h-screen'}>
      <Navbar
        onBookConsultation={() => setConsultationModalOpen(true)}
      />

      <main className="flex-1">
        {/* First section: Turning Data into Business Advantage */}
        <section id="about" className="bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] text-slate-900 border-b border-[#D1D8F2]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16 py-12 lg:py-16 space-y-8">
            {/* Full-width Turning Data into Business Advantage */}
            <div className="w-full space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2.5">
                  Datics Analytics Ltd
                </p>
                <h1 className="font-display font-extrabold tracking-[-0.035em] text-[#09124f] leading-[1.08] text-[clamp(1.85rem,3.2vw,3.6rem)] w-full">
                  Turning Data into Business Advantage
                </h1>
              </div>

              <p className="text-[16.5px] leading-relaxed text-slate-700 w-full">
                Datics Analytics Ltd delivers enterprise-grade data and analytics solutions backed by over a decade of industry experience. We specialise in Microsoft Power BI, Fabric, Databricks, Python, Tableau, Qlik Sense and other data analysis technologies, helping businesses transform complex data into actionable insights.
              </p>

              <p className="text-[16px] font-semibold leading-relaxed text-[#09124f] border-l-4 border-[#283eb0] pl-4 py-1 w-full">
                We don&apos;t just build dashboards. We build the data foundations that enable better business decisions.
              </p>
            </div>

            {/* Why Datics Analytics? all in one row before Book a Consultation (no boxes) */}
            <div className="w-full pt-7 border-t border-[#CFD6F0]">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#09124f] tracking-tight mb-4">
                Why Datics Analytics?
              </h2>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#24389c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-800 leading-snug">
                    12+ Years of Enterprise Experience
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#24389c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-800 leading-snug">
                    End-to-End Data &amp; Analytics Expertise
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#24389c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-800 leading-snug">
                    Governance-First Approach
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#24389c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-800 leading-snug">
                    Business-Focused, Scalable Solutions
                  </span>
                </li>
                <li className="flex items-start gap-2.5 sm:col-span-2 lg:col-span-1">
                  <CheckCircle2 className="w-4 h-4 text-[#24389c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-800 leading-snug">
                    Transparent Pricing and Reliable Delivery
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setConsultationModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Training workshops hero section */}
        <section className="bg-[#E4E8FA] border-b border-[#C7CFF0]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16 pt-12 pb-14 lg:pt-16 lg:pb-20">
            {/* Full-width hero headline block */}
            <div className="mb-10 lg:mb-12 w-full">
              <h2 className="font-display font-extrabold tracking-[-0.035em] text-[#09124f] leading-[1.06] text-[clamp(1.75rem,3.05vw,3.8rem)] w-full">
                Industry-led training in Power BI, SQL, and Microsoft Fabric.
              </h2>
              <p className="mt-4 text-lg sm:text-2xl font-medium text-[#24389c] leading-snug w-full">
                Practical data analytics workshops built around real reporting and day-to-day data tasks.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-[16.5px] leading-relaxed text-slate-700">
                    Small-group, hands-on workshops taught by working analytics practitioners. Master Power Query, star-schema modelling, DAX, and T-SQL on realistic business datasets—without slide-deck filler.
                  </p>

                  {/* Mode of training selector */}
                  <div className="mt-8 pt-6 border-t border-[#CFD6F0]">
                    <p className="text-xs font-semibold text-slate-700 mb-3">Mode of training</p>
                    <div
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3"
                      role="radiogroup"
                      aria-label="Mode of training"
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={trainingMode === 'on-site'}
                        onClick={() => setTrainingMode('on-site')}
                        className={`text-left px-4 py-3.5 rounded-lg border transition-colors cursor-pointer ${
                          trainingMode === 'on-site'
                            ? 'bg-indigo-50 border-[#283eb0] text-[#09124f] shadow-2xs ring-1 ring-[#283eb0]/20'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#09124f]'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-sm font-semibold">
                          <Building2 className={`w-4 h-4 shrink-0 ${trainingMode === 'on-site' ? 'text-[#24389c]' : 'text-slate-600'}`} aria-hidden="true" />
                          <span>On-Site</span>
                        </span>
                        <span className="block text-xs text-slate-600 mt-1">
                          Delivered in person at your workplace
                        </span>
                      </button>

                      <button
                        type="button"
                        role="radio"
                        aria-checked={trainingMode === 'live-online'}
                        onClick={() => setTrainingMode('live-online')}
                        className={`text-left px-4 py-3.5 rounded-lg border transition-colors cursor-pointer ${
                          trainingMode === 'live-online'
                            ? 'bg-indigo-50 border-[#283eb0] text-[#09124f] shadow-2xs ring-1 ring-[#283eb0]/20'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:text-[#09124f]'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-sm font-semibold">
                          <Monitor className={`w-4 h-4 shrink-0 ${trainingMode === 'live-online' ? 'text-[#24389c]' : 'text-slate-600'}`} aria-hidden="true" />
                          <span>Live Online Training</span>
                        </span>
                        <span className="block text-xs text-slate-600 mt-1">
                          Interactive remote labs on Teams or Zoom
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() =>
                      scrollToEnquiry(
                        COURSES[0].id,
                        trainingMode === 'on-site' ? 'team' : 'individual'
                      )
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                  >
                    <span>
                      {trainingMode === 'on-site'
                        ? 'Enquire for On-Site'
                        : 'Enquire for Live Online'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#courses"
                    className="text-sm font-semibold text-[#24389c] hover:text-[#09124f] underline underline-offset-4 decoration-indigo-300 hover:decoration-[#09124f] transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore courses
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                  <SafeImage
                    src={IMAGES.heroWorkshop}
                    alt="Analysts collaborating around a conference table during a Datics Power BI and SQL training workshop"
                    fallbackTitle="Analytics Training Workshop"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09124f]/90 via-[#09124f]/45 to-transparent px-6 pb-5 pt-16"
                  >
                    <p className="text-xs font-medium text-indigo-200">
                      Hands-on practical curriculum
                    </p>
                    <p className="text-sm text-white font-semibold mt-0.5">
                      Data Analytics · Power BI · SQL · Microsoft Fabric
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column training specifications boxes */}
            <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="group text-left px-4 py-3.5 rounded-lg border bg-white border-slate-200 hover:bg-indigo-50 hover:border-[#283eb0] transition-colors shadow-2xs">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#09124f]">
                  <Users className="w-4 h-4 shrink-0 text-slate-600 group-hover:text-[#24389c] transition-colors" aria-hidden="true" />
                  <span>Delegates per cohort</span>
                </span>
                <span className="block text-xs text-slate-600 mt-1 tabular-nums">
                  10 max
                </span>
              </div>

              <div className="group text-left px-4 py-3.5 rounded-lg border bg-white border-slate-200 hover:bg-indigo-50 hover:border-[#283eb0] transition-colors shadow-2xs">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#09124f]">
                  <CalendarDays className="w-4 h-4 shrink-0 text-slate-600 group-hover:text-[#24389c] transition-colors" aria-hidden="true" />
                  <span className="tabular-nums">2–3 Days</span>
                </span>
                <span className="block text-xs text-slate-600 mt-1">
                  Structured hands-on lab formats
                </span>
              </div>

              <div className="group text-left px-4 py-3.5 rounded-lg border bg-white border-slate-200 hover:bg-indigo-50 hover:border-[#283eb0] transition-colors shadow-2xs">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#09124f]">
                  <Laptop className="w-4 h-4 shrink-0 text-slate-600 group-hover:text-[#24389c] transition-colors" aria-hidden="true" />
                  <span className="tabular-nums">2 Modes</span>
                </span>
                <span className="block text-xs text-slate-600 mt-1">
                  On-Site &amp; Live Online Training
                </span>
              </div>

              <div className="group text-left px-4 py-3.5 rounded-lg border bg-white border-slate-200 hover:bg-indigo-50 hover:border-[#283eb0] transition-colors shadow-2xs">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#09124f]">
                  <Mail className="w-4 h-4 shrink-0 text-slate-600 group-hover:text-[#24389c] transition-colors" aria-hidden="true" />
                  <span className="tabular-nums">30 Days</span>
                </span>
                <span className="block text-xs text-slate-600 mt-1">
                  Direct post-course email Q&amp;A
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Course catalogue */}
        <section id="courses" className="py-20 lg:py-24 bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] border-b border-[#D1D8F2]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
            <div className="w-full mb-10 pb-6 border-b border-[#BAC4EB]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2.5">Training catalogue</p>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.6rem,2.9vw,3.45rem)] w-full">
                Focused courses for analysts, finance/operations teams, and BI leads
              </h2>
              <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <p className="text-[16px] leading-relaxed text-slate-700">
                  Practical, instructor-led Power BI, DAX, certification, and bespoke team programmes.
                </p>
                <div
                  role="tablist"
                  aria-label="Filter courses by track"
                  className="flex flex-wrap items-center gap-1 p-1 bg-white/85 border border-[#C3CCF0] rounded-lg w-fit shrink-0"
                >
                  {COURSE_FILTERS.map((item) => {
                    const isActive = courseFilter === item.id;
                    return (
                      <button
                        key={item.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setCourseFilter(item.id)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#09124f] text-white font-semibold shadow-xs'
                            : 'text-slate-600 hover:text-[#09124f]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Catalogue grid */}
            <div
              className={`grid grid-cols-1 gap-6 ${
                filteredCourses.length >= 3
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : 'lg:grid-cols-2'
              }`}
            >
              {filteredCourses.map((course) => {
                const isFeatured = course.featured && courseFilter === 'all';
                return (
                  <article
                    key={course.id}
                    className={`bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-all shadow-[0_1px_3px_rgba(9,18,79,0.06)] hover:shadow-md hover:border-[#283eb0]/50 ${
                      isFeatured ? 'lg:col-span-1' : ''
                    }`}
                  >
                    <div>
                      {course.image && (
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                          <SafeImage
                            src={course.image}
                            alt={course.imageAlt || course.title}
                            fallbackTitle={course.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="p-6 sm:p-8">
                        <p className="text-xs font-semibold text-[#24389c]">
                          <span>{course.index}. {course.trackLabel}</span>
                          <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
                          <span className="text-slate-600 font-medium">{course.duration}</span>
                          <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
                          <span className="text-slate-600 font-medium">{course.level}</span>
                        </p>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#09124f] tracking-tight mt-2">
                          {course.title}
                        </h3>

                        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                          {course.summary}
                        </p>

                        <ul className="mt-5 space-y-2 pt-5 border-t border-slate-100">
                          {course.outcomes.slice(0, 3).map((outcome) => (
                            <li key={outcome} className="text-sm text-slate-600 flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#283eb0] mt-2 shrink-0" aria-hidden="true" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 sm:px-8 py-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="font-mono text-lg font-semibold text-[#09124f] tabular-nums">
                          {course.priceLabel || `£${course.priceGbp.toLocaleString('en-GB')}`}
                        </span>
                        <span className="text-xs text-slate-600 ml-2">{course.priceUnit}</span>
                      </div>

                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveCourse(course)}
                          className="text-sm font-semibold text-[#24389c] hover:text-[#09124f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          View Syllabus
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (course.priceGbp > 0 && course.track !== 'team') {
                              openBooking(course, null);
                            } else {
                              scrollToEnquiry(course.id, 'team');
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{course.ctaLabel || (course.track === 'team' ? 'Enquire' : 'Book')}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sample Power BI Dashboards Showcase */}
        <PowerBiShowcase />

        {/* Interactive SQL & DAX Curriculum Lab */}
        <CurriculumLab />

        {/* Corporate Team Training */}
        <section id="teams" className="py-20 lg:py-24 bg-[#E4E8FA] border-b border-[#C7CFF0]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
            <div className="w-full mb-10 pb-6 border-b border-[#BAC4EB]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2.5">Private team delivery</p>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.55rem,2.7vw,3.2rem)] w-full">
                Training tailored to your schema, KPIs, and month-end workflow
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6">
                <div className="w-full h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                  <SafeImage
                    src={IMAGES.corporateTraining}
                    alt="British instructor leading a small Power BI and SQL data modelling workshop inside a London office"
                    fallbackTitle="Private Corporate Workshop"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-[16px] leading-relaxed text-slate-600">
                  When three or more analysts need to upskill together, a private cohort is usually more cost-effective and far more relevant than public seats. All sessions are delivered live online on Microsoft Teams or Zoom.
                </p>

                <dl className="mt-8 space-y-5 pt-6 border-t border-[#CFD6F0]">
                  <div>
                    <dt className="font-display text-sm font-bold text-[#09124f]">01. Pre-course skills audit</dt>
                    <dd className="text-sm text-slate-600 mt-1 leading-relaxed">
                      Every delegate completes a 5-minute baseline check so pacing fits your group without boring advanced users.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-sm font-bold text-[#09124f]">02. Anonymised company datasets</dt>
                    <dd className="text-sm text-slate-600 mt-1 leading-relaxed">
                      Swap generic retail sample files for your own reporting tables, cost centres, and UK financial calendar.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-sm font-bold text-[#09124f]">03. Follow-up office hours</dt>
                    <dd className="text-sm text-slate-600 mt-1 leading-relaxed">
                      Two 60-minute clinics included in the month following delivery to unblock real SQL views and live dashboards.
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToEnquiry('pbi-bespoke', 'team')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                  >
                    <span>Request Team Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Public Cohort Schedule */}
        <section id="schedule" className="py-20 lg:py-24 bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] border-b border-[#D1D8F2]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
            <div className="w-full mb-10 pb-6 border-b border-[#BAC4EB]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2.5">Public schedule</p>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.06] text-[clamp(1.85rem,3.2vw,3.75rem)] w-full">
                Upcoming cohort dates
              </h2>
              <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <p className="text-[16px] text-slate-700">
                  Upcoming Power BI &amp; DAX cohorts run 09:30–16:30 GMT/BST with regular lab breaks. Seats are capped at 10 delegates.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <label htmlFor="schedule-format-select" className="sr-only">Filter by delivery format</label>
                  <select
                    id="schedule-format-select"
                    value={scheduleFormat}
                    onChange={(e) => setScheduleFormat(e.target.value as (typeof SCHEDULE_FORMATS)[number])}
                    className="text-xs sm:text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg px-3 py-2 cursor-pointer"
                  >
                    {SCHEDULE_FORMATS.map((fmt) => (
                      <option key={fmt} value={fmt}>
                        {fmt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-6 whitespace-nowrap">Date</th>
                      <th className="py-3.5 px-4">Course</th>
                      <th className="py-3.5 px-4 whitespace-nowrap">Format</th>
                      <th className="py-3.5 px-4 text-right whitespace-nowrap">Seats left</th>
                      <th className="py-3.5 px-4 text-right whitespace-nowrap">Fee (ex. VAT)</th>
                      <th className="py-3.5 px-6 text-right whitespace-nowrap">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredCohorts.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 px-6 text-center text-slate-600">
                          No cohorts match that combination. Reset filters or request a private team date below.
                        </td>
                      </tr>
                    ) : (
                      filteredCohorts.map((cohort) => (
                        <tr key={cohort.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-4 px-6 font-mono text-xs sm:text-sm font-medium text-[#24389c] tabular-nums whitespace-nowrap">
                            {cohort.dateRange}
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-semibold text-[#09124f]">{cohort.courseTitle}</p>
                            <p className="text-xs text-slate-600 mt-0.5">{cohort.trackLabel}</p>
                          </td>
                          <td className="py-4 px-4 text-slate-600 whitespace-nowrap">{cohort.format}</td>
                          <td className="py-4 px-4 font-mono text-right tabular-nums text-slate-600 whitespace-nowrap">
                            {cohort.seatsLeft} / 10
                          </td>
                          <td className="py-4 px-4 font-mono font-semibold text-right tabular-nums text-[#09124f] whitespace-nowrap">
                            £{cohort.priceGbp.toLocaleString('en-GB')}
                          </td>
                          <td className="py-4 px-6 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleReserveCohort(cohort)}
                              className="px-3.5 py-1.5 text-xs font-semibold text-[#09124f] border border-slate-300 rounded-lg hover:bg-[#09124f] hover:border-[#09124f] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Reserve Place
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Feedback with Company Logos */}
        <CustomerFeedback />

        {/* Articles & Guides Blog Section */}
        <BlogSection />

        {/* Community Q&A Forum Section */}
        <ForumSection />

        {/* Booking & Enquiry Form */}
        <EnquiryForm
          preselectedMode={enquiryMode}
          preselectedCourseId={enquiryCourseId}
          preselectedCohortLabel={enquiryCohortLabel}
          preselectedDelivery={
            trainingMode === 'on-site'
              ? 'On-Site Training (At your office)'
              : 'Live Online Training (Microsoft Teams)'
          }
        />
      </main>

      {/* Executive Navy Footer */}
      <footer className="bg-[#09124f] text-slate-200 py-14 border-t border-white/15">
        <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-bold text-white tracking-tight">
                Datics<span className="text-indigo-200">.co.uk</span>
              </p>
              <p className="text-sm text-slate-300 mt-3 max-w-sm leading-relaxed">
                Independent Power BI, SQL Server, and Microsoft Fabric training for UK organisations. Practical workshops delivered on-site and live online.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-white mb-3">Programmes</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><a href="#courses" className="hover:text-indigo-200 transition-colors">Power BI Courses</a></li>
                <li><a href="#courses" className="hover:text-indigo-200 transition-colors">DAX Courses</a></li>
                <li><a href="#dashboards" className="hover:text-indigo-200 transition-colors">Sample Dashboards</a></li>
                <li><a href="#teams" className="hover:text-indigo-200 transition-colors">Bespoke Power BI Training</a></li>
                <li><a href="#schedule" className="hover:text-indigo-200 transition-colors">Public Cohort Dates</a></li>
                <li><a href="#feedback" className="hover:text-indigo-200 transition-colors">Client Testimonial</a></li>
                <li><a href="#blogs" className="hover:text-indigo-200 transition-colors">Blogs &amp; Guides</a></li>
                <li><a href="#forum" className="hover:text-indigo-200 transition-colors">Community Forum</a></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-white mb-3">Contact</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><a href="mailto:info@datics.co.uk" className="hover:text-indigo-200 transition-colors">info@datics.co.uk</a></li>
                <li><a href="tel:07519084587" className="font-mono tabular-nums hover:text-indigo-200 transition-colors">07519084587</a></li>
                <li>On-Site &amp; Live Online (Teams &amp; Zoom)</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-300">
            <p>© {new Date().getFullYear()} Datics Consulting Ltd. All rights reserved.</p>
            <p>All published course fees exclude UK VAT at 20%. Registered in England &amp; Wales.</p>
          </div>
        </div>
      </footer>
      </div>

      {/* Slide-over syllabus drawer */}
      <SyllabusDrawer
        course={activeCourse}
        onClose={() => setActiveCourse(null)}
        onBook={(course) => openBooking(course, null)}
        onEnquire={(course, mode) => scrollToEnquiry(course.id, mode)}
      />

      {/* Booking, payment & printable training schedule receipt modal */}
      <BookingCheckoutModal
        course={bookingCourse}
        initialCohort={bookingCohort}
        initialReceipt={bookingReceipt}
        initialDelivery={
          trainingMode === 'on-site'
            ? 'On-Site Training (At your office)'
            : 'Live Online Training (Microsoft Teams)'
        }
        onClose={() => {
          setBookingCourse(null);
          setBookingCohort(null);
          setBookingReceipt(null);
        }}
        onRequestBespoke={(courseId) => {
          setBookingCourse(null);
          setBookingCohort(null);
          setBookingReceipt(null);
          scrollToEnquiry(courseId, 'team');
        }}
      />

      {/* In-place data & analytics consultation modal from Section 1 */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
      />
    </div>
  );
}
