import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Compass,
  Database,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  RefreshCw,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import Navbar from './components/Navbar';
import TrainingPage from './components/TrainingPage';
import SyllabusDrawer from './components/SyllabusDrawer';
import ClientsSection from './components/ClientsSection';
import CustomerFeedback from './components/CustomerFeedback';
import BlogSection from './components/BlogSection';
import ForumSection from './components/ForumSection';
import EnquiryForm from './components/EnquiryForm';
import MeetOurTeam from './components/MeetOurTeam';
import ConsultationModal from './components/ConsultationModal';
import BookingCheckoutModal, {
  BOOKINGS_STORAGE_KEY,
  BookingReceipt,
  PENDING_STRIPE_STORAGE_KEY,
} from './components/BookingCheckoutModal';
import {
  COURSES,
  CohortDate,
  Course,
  getFormspreeEndpoint,
} from './data/trainingData';

type PageRoute = 'home' | 'training';

function getPageFromHash(): PageRoute {
  return window.location.hash.startsWith('#/training') ? 'training' : 'home';
}

const CONSULTANCY_CAPABILITIES = [
  {
    title: 'Excel to Power BI',
    icon: FileSpreadsheet,
    bullets: [
      'Replace time-consuming spreadsheets',
      'Eliminate manual data entry & errors',
      'Interactive Power BI dashboards',
    ],
  },
  {
    title: 'Power BI Migration',
    icon: ArrowLeftRight,
    bullets: [
      'Migrate QlikView & Qlik Sense',
      'Migrate Tableau & Looker Studio',
      'Seamless transition to Power BI',
    ],
  },
  {
    title: 'Reporting Automation',
    icon: Workflow,
    bullets: [
      'Automated data collection',
      'Automated transformation pipelines',
      'Scheduled reporting & distribution',
    ],
  },
  {
    title: 'Data Integration',
    icon: Database,
    bullets: [
      'Connect SQL Server & SharePoint',
      'Integrate Azure & Databricks',
      'Unified multi-source reporting',
    ],
  },
  {
    title: 'Data Quality',
    icon: ShieldCheck,
    bullets: [
      'Reduce human reporting errors',
      'Eliminate data inconsistencies',
      'Reliable, trusted business metrics',
    ],
  },
  {
    title: 'Business Dashboards',
    icon: BarChart3,
    bullets: [
      'Intuitive visual hierarchy',
      'Interactive executive KPI views',
      'Actionable business insights',
    ],
  },
  {
    title: 'BI Modernisation',
    icon: RefreshCw,
    bullets: [
      'Replace outdated reporting systems',
      'Modern, scalable BI solutions',
      'Faster, efficient analytics workflows',
    ],
  },
  {
    title: 'Power BI Strategy',
    icon: Compass,
    bullets: [
      'Governance & adoption planning',
      'Scalable BI operating model',
      'Long-term Power BI success',
    ],
  },
] as const;

const ANALYTICS_SERVICES = [
  {
    title: 'Power BI Development & Optimisation',
    description:
      'Custom dashboards, semantic data modelling, advanced DAX development, report speed tuning and capacity efficiency tailored to your business.',
    icon: BarChart3,
  },
  {
    title: 'Power BI Strategy & Governance',
    description:
      'Define your Power BI roadmap, workspace architecture, security frameworks, access management and enterprise governance standards.',
    icon: Compass,
  },
  {
    title: 'Power BI Migration',
    description:
      'Modernise your reporting environment by migrating Excel, Qlik, Tableau, SAP BusinessObjects and Looker Studio reports to Power BI.',
    icon: ArrowLeftRight,
  },
  {
    title: 'Intelligent Reporting Automation',
    description:
      'Eliminate manual data entry and repetitive reporting through end-to-end automation, from data extraction to dashboard delivery.',
    icon: Workflow,
  },
  {
    title: 'Data Engineering & Integration',
    description:
      'Build scalable data pipelines and integrate SQL, Azure, Databricks, APIs and multiple business data sources.',
    icon: Database,
  },
  {
    title: 'Microsoft Fabric Consultancy',
    description:
      'Design and implement modern data architectures using OneLake, Lakehouse, Data Warehouse, Data Factory and Direct Lake.',
    icon: Layers,
  },
  {
    title: 'AI, Copilot & Machine Learning',
    description:
      'Unlock intelligent analytics, predictive insights, Copilot capabilities and AI-powered business process automation.',
    icon: Bot,
  },
  {
    title: 'Training, Consultancy & Support',
    description:
      'Tailored Power BI training from beginner to advanced, alongside experienced consultants for ongoing support, enhancements and project delivery.',
    icon: GraduationCap,
  },
] as const;

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => getPageFromHash());
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [bookingCourse, setBookingCourse] = useState<Course | null>(null);
  const [bookingCohort, setBookingCohort] = useState<CohortDate | null>(null);
  const [bookingReceipt, setBookingReceipt] = useState<BookingReceipt | null>(null);

  const [enquiryMode, setEnquiryMode] = useState<'individual' | 'team'>('individual');
  const [enquiryCourseId, setEnquiryCourseId] = useState<string>(COURSES[0].id);
  const [enquiryCohortLabel, setEnquiryCohortLabel] = useState<string>('');
  const [trainingMode, setTrainingMode] = useState<'live-online' | 'on-site'>('live-online');
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  // Sync page state with browser hash (supports Back/Forward & direct #/training links)
  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash();
      setCurrentPage(nextPage);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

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

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    });
  }, []);

  const navigateToHome = useCallback(
    (sectionId?: string) => {
      if (currentPage !== 'home') {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
        setCurrentPage('home');
      }
      scrollToSection(sectionId);
    },
    [currentPage, scrollToSection]
  );

  const navigateToTraining = useCallback(
    (sectionId?: string) => {
      if (currentPage !== 'training') {
        window.history.pushState(
          null,
          '',
          window.location.pathname + window.location.search + '#/training'
        );
        setCurrentPage('training');
      }
      scrollToSection(sectionId);
    },
    [currentPage, scrollToSection]
  );

  const scrollToEnquiry = (
    courseId: string,
    mode: 'individual' | 'team',
    cohortLabel = ''
  ) => {
    setActiveCourse(null);
    setEnquiryCourseId(courseId);
    setEnquiryMode(mode);
    setEnquiryCohortLabel(cohortLabel);
    navigateToHome('enquire');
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
        currentPage={currentPage}
        onNavigateHome={navigateToHome}
        onNavigateTraining={navigateToTraining}
        onBookConsultation={() => setConsultationModalOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'training' ? (
          <TrainingPage
            trainingMode={trainingMode}
            onChangeTrainingMode={setTrainingMode}
            onViewSyllabus={(course) => setActiveCourse(course)}
            onOpenBooking={(course, cohort) => openBooking(course, cohort ?? null)}
            onReserveCohort={handleReserveCohort}
            onEnquire={(courseId, mode, cohortLabel) =>
              scrollToEnquiry(courseId, mode, cohortLabel)
            }
            onBackHome={() => navigateToHome()}
          />
        ) : (
          <>
        {/* First section: Transform Your Data. Automate Your Reporting. Empower Your Business. */}
        <section id="about" className="bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] text-slate-900 border-b border-[#D1D8F2]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16 py-12 lg:py-16 space-y-8">
            {/* Full-width Transform Your Data. Automate Your Reporting. Empower Your Business. */}
            <div className="w-full space-y-4">
              <div>
                <h1 className="font-display font-extrabold tracking-[-0.035em] text-[#09124f] leading-[1.12] text-[clamp(1.35rem,2.3vw,2.75rem)] lg:whitespace-nowrap w-full">
                  Transform Your Data. Automate Your Reporting. Empower Your Business.
                </h1>
              </div>

              <p className="text-[16.5px] leading-relaxed text-slate-700 w-full">
                Datics Analytics Ltd is a UK-based data and analytics consultancy specialising in Power BI, Microsoft Fabric, Azure and Databricks.
              </p>

              <p className="text-[16px] font-medium leading-relaxed text-[#09124f] border-l-4 border-[#283eb0] pl-4 py-1 w-full">
                We help organisations eliminate manual reporting, modernise legacy systems, automate data processes and build scalable analytics solutions that drive business growth.
              </p>
            </div>

            {/* 8 capability boxes in a compact 4x2 grid (no white background, icon + title + bullets) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {CONSULTANCY_CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="border border-[#C4CCF0] rounded-xl px-3 py-2.5 hover:border-[#283eb0]/60 transition-colors flex flex-col"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#09124f]/8 text-[#24389c] flex items-center justify-center shrink-0">
                        <Icon className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <h2 className="font-display text-[13px] font-bold text-[#09124f] tracking-tight leading-snug">
                        {item.title}
                      </h2>
                    </div>
                    <ul className="mt-1.5 space-y-0.5">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-1.5 text-[11.5px] text-slate-700 leading-[1.35]">
                          <span className="w-1 h-1 rounded-full bg-[#24389c] mt-1.5 shrink-0" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Why Datics Analytics? compact boxes in #09124f with bold heading and text underneath */}
            <div className="w-full pt-5 border-t border-[#CFD6F0]">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#09124f] tracking-[-0.025em] mb-4">
                Why Datics Analytics Ltd?
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {[
                  { title: '12+ Years', subtitle: 'Enterprise Power BI Delivery' },
                  { title: 'End-to-End', subtitle: 'From Strategy to Implementation' },
                  { title: 'Governance-First', subtitle: 'Secure & Trusted Analytics' },
                  { title: 'Business-Focused', subtitle: 'Measurable Business Outcomes' },
                  { title: 'Transparent', subtitle: 'Clear Pricing & Reliable Delivery' },
                  { title: 'UK-Based', subtitle: 'Specialist Analytics Consultancy' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-transparent border-2 border-[#09124f] rounded-lg px-2.5 py-2.5 text-center flex flex-col items-center justify-center shadow-2xs"
                  >
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <Check className="w-3.5 h-3.5 text-[#006600] shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      <span className="font-display text-[13.5px] xl:text-sm font-extrabold tracking-tight text-[#006600] leading-tight">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-slate-700 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>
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

        {/* Our Data & Analytics Services section */}
        <section id="services" className="py-20 lg:py-24 bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] border-b border-[#D1D8F2]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
            <div className="w-full mb-12 pb-6 border-b border-[#BAC4EB]">
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.7rem,3vw,3.5rem)] w-full">
                Our Data &amp; Analytics Services
              </h2>
              <p className="mt-4 text-[15px] xl:text-[16.5px] leading-relaxed text-slate-700 w-full lg:whitespace-nowrap">
                Empowering organisations with enterprise-grade data solutions, intelligent automation and modern business intelligence.
              </p>
              <p className="mt-2 text-sm font-semibold text-[#24389c]">
                From Data Strategy to Delivery — Your End-to-End Analytics Partner.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ANALYTICS_SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="bg-white border border-[#C4CCF0] rounded-xl p-4 sm:p-4.5 shadow-[0_1px_3px_rgba(9,18,79,0.04)] hover:border-[#283eb0]/60 hover:shadow-sm transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-[#09124f]/8 text-[#24389c] flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#09124f] tracking-tight leading-snug">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Clients We Have Worked With Section */}
        <ClientsSection />

        {/* Client Testimonials Section */}
        <CustomerFeedback />

        {/* Articles & Guides Blog Section */}
        <BlogSection />

        {/* Community Q&A Forum Section */}
        <ForumSection />

        {/* Meet Our Senior Power BI Consultant Section */}
        <MeetOurTeam onBookConsultation={() => setConsultationModalOpen(true)} />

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
          </>
        )}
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
                <li><button type="button" onClick={() => navigateToTraining('courses')} className="hover:text-indigo-200 transition-colors cursor-pointer">Power BI Courses</button></li>
                <li><button type="button" onClick={() => navigateToTraining('courses')} className="hover:text-indigo-200 transition-colors cursor-pointer">DAX Courses</button></li>
                <li><button type="button" onClick={() => navigateToTraining('teams')} className="hover:text-indigo-200 transition-colors cursor-pointer">Bespoke Power BI Training</button></li>
                <li><button type="button" onClick={() => navigateToTraining('schedule')} className="hover:text-indigo-200 transition-colors cursor-pointer">Public Cohort Dates</button></li>
                <li><button type="button" onClick={() => navigateToHome('consultant')} className="hover:text-indigo-200 transition-colors cursor-pointer">Senior Power BI Consultant</button></li>
                <li><button type="button" onClick={() => navigateToHome('blogs')} className="hover:text-indigo-200 transition-colors cursor-pointer">Blogs &amp; Guides</button></li>
                <li><button type="button" onClick={() => navigateToHome('forum')} className="hover:text-indigo-200 transition-colors cursor-pointer">Community Forum</button></li>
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
