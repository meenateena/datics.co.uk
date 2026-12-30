import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Award,
  BadgeCheck,
  BarChart3,
  Bot,
  Briefcase,
  Check,
  Compass,
  Database,
  GraduationCap,
  Layers,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import Navbar, { SHOW_TRAINING_BUTTON } from './components/Navbar';
import HeroDataNetworkCanvas from './components/HeroDataNetworkCanvas';
import HeroAnalyticsPreview from './components/HeroAnalyticsPreview';
import TrainingPage from './components/TrainingPage';
import SyllabusDrawer from './components/SyllabusDrawer';
import CaseStudiesSection from './components/CaseStudiesSection';
import ClientsSection from './components/ClientsSection';
import CustomerFeedback from './components/CustomerFeedback';
import BlogSection from './components/BlogSection';
import ForumSection from './components/ForumSection';
import EnquiryForm, { EnquiryModal } from './components/EnquiryForm';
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

const SHOW_FORUM_SECTION = false;

type PageRoute = 'home' | 'training';

function getPageFromHash(): PageRoute {
  return window.location.hash.startsWith('#/training') ? 'training' : 'home';
}

const WHY_DATICS_ITEMS = [
  { title: '12+ Years', subtitle: 'Enterprise Power BI Delivery', icon: Award },
  { title: 'End-to-End Solutions', subtitle: 'From Strategy to Implementation', icon: Layers },
  { title: 'Governance-First', subtitle: 'Secure & Trusted Analytics', icon: ShieldCheck },
  { title: 'Business-Focused', subtitle: 'Measurable Business Outcomes', icon: TrendingUp },
  { title: 'Transparent', subtitle: 'Clear Pricing & Reliable Delivery', icon: BadgeCheck },
  { title: 'UK-Based', subtitle: 'Specialist Analytics Consultancy', icon: MapPin },
  {
    title: 'Industry Expertise',
    subtitle:
      'Higher Education & Research, Railways, Construction & Building Materials Distribution, Healthcare, Energy & Utilities, Banking, Pharmaceuticals & Biotechnology, Engineering, Infrastructure & Construction, Gaming & Consulting, Marketing & Advertising',
    icon: Briefcase,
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
  const [trainingEnquiryKind, setTrainingEnquiryKind] = useState<
    'bespoke' | 'team-proposal' | 'onsite' | null
  >(null);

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
            teamsLink: pending.teamsLink || 'To be confirmed',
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
    cohortLabel = '',
    kind?: 'bespoke' | 'team-proposal' | 'onsite'
  ) => {
    setActiveCourse(null);
    setEnquiryCourseId(courseId);
    setEnquiryMode(mode);
    setEnquiryCohortLabel(cohortLabel);
    if (kind || currentPage === 'training') {
      setTrainingEnquiryKind(kind ?? 'bespoke');
      return;
    }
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
      />

      <main className="flex-1">
        {currentPage === 'training' ? (
          <TrainingPage
            trainingMode={trainingMode}
            onChangeTrainingMode={setTrainingMode}
            onViewSyllabus={(course) => setActiveCourse(course)}
            onOpenBooking={(course, cohort) => openBooking(course, cohort ?? null)}
            onReserveCohort={handleReserveCohort}
            onEnquire={(courseId, mode, cohortLabel, kind) =>
              scrollToEnquiry(courseId, mode, cohortLabel, kind)
            }
            onBackHome={() => navigateToHome()}
          />
        ) : (
          <>
        {/* First section: Animated Dark-Navy Data Network Hero + Capabilities & Why Datics */}
        <section id="about" className="border-b border-[#D1D8F2]">
          {/* Animated Deep Navy Hero: Seamlessly Unified Midnight-Navy Backdrop + Moving Data Points */}
          <div className="relative overflow-hidden bg-[#071336] text-white">
            {/* Layer 1: Seamless unboxed holographic analytics visual color-matched & feathered on the right */}
            <HeroAnalyticsPreview />

            {/* Layer 2: Full-width moving & dynamically connecting Datics indigo-200 data points weaving through the scene */}
            <HeroDataNetworkCanvas />

            {/* Subtle left readability scrim in the exact same #071336 tone so left and right blend invisibly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[50%] bg-gradient-to-r from-[#071336]/96 via-[#071336]/58 to-transparent"
            />

            <div className="relative z-10 pointer-events-none max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-24">
              <div className="max-w-2xl">
                <h1 className="font-display font-extrabold tracking-[-0.03em] text-white leading-[1.08] text-[32px] sm:text-5xl lg:text-[56px] drop-shadow-[0_2px_14px_rgba(4,9,38,0.6)]">
                  Power BI Consultancy
                </h1>

                <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-100/95 max-w-xl drop-shadow-[0_1px_8px_rgba(4,9,38,0.55)]">
                  Datics Analytics Ltd specialises in designing and delivering enterprise-grade Power BI solutions that simplify complex data, deliver trusted insights and empower organisations to make informed, data-driven decisions.
                </p>

                <ul className="mt-5 space-y-2.5 text-[14.5px] sm:text-[15.5px] text-slate-100/95 drop-shadow-[0_1px_6px_rgba(4,9,38,0.5)]">
                  {[
                    'Custom dashboards and interactive reporting',
                    'Data integration and automation',
                    'Scalable semantic models and data architecture',
                    'Power BI governance and security',
                    'Performance optimisation and ongoing support',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#6EC6C1] shrink-0 mt-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap lg:flex-nowrap items-center gap-x-4 lg:gap-x-6 gap-y-2 font-display text-[17px] sm:text-[18px] lg:text-[21px] font-bold tracking-[-0.015em] text-white drop-shadow-[0_2px_10px_rgba(4,9,38,0.65)]">
                  <li className="inline-flex items-center gap-2.5 whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-[#6EC6C1] shrink-0" aria-hidden="true" />
                    <span>Transform your data.</span>
                  </li>
                  <li className="inline-flex items-center gap-2.5 whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-[#6EC6C1] shrink-0" aria-hidden="true" />
                    <span>Automate your reporting.</span>
                  </li>
                  <li className="inline-flex items-center gap-2.5 whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-[#6EC6C1] shrink-0" aria-hidden="true" />
                    <span>Empower your business.</span>
                  </li>
                </ul>

                <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => navigateToHome('services')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[46px] py-3 text-sm font-bold text-[#09124f] bg-[#6EC6C1] hover:bg-[#8FD6D2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                  >
                    <span>Explore Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConsultationModalOpen(true)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[46px] py-3 text-sm font-semibold text-white bg-white/8 hover:bg-white/16 border border-white/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-[2px]"
                  >
                    <span>Book a Consultation</span>
                  </button>
                </div>

                {/* Grounded Credentials Row */}
                <div className="mt-8 sm:mt-10 grid grid-cols-3 sm:flex sm:flex-wrap items-start sm:items-center gap-3 sm:gap-x-10 sm:gap-y-5">
                  <div>
                    <p className="font-mono tabular-nums text-xl sm:text-3xl font-bold text-[#6EC6C1]">
                      12+
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-200 mt-0.5 leading-snug">
                      Years Enterprise Experience
                    </p>
                  </div>
                  <div>
                    <p className="font-mono tabular-nums text-xl sm:text-3xl font-bold text-[#6EC6C1]">
                      10+
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-200 mt-0.5 leading-snug">
                      UK Enterprise Clients
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-xl sm:text-3xl font-bold text-[#6EC6C1] leading-tight sm:leading-normal">
                      End-to-End
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-200 mt-0.5 leading-snug">
                      Strategy to Implementation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Why Datics Analytics Ltd? Band */}
          <div className="bg-[#F8FAFC] text-slate-900">
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
              <div className="w-full">
                <div className="w-full mb-8 sm:mb-10 pb-5 sm:pb-6 border-b border-slate-200">
                  <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.7rem,3vw,3.5rem)] w-full lg:whitespace-nowrap">
                    Why Datics Analytics Ltd?
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {WHY_DATICS_ITEMS.map((item, idx) => {
                    const Icon = item.icon;
                    const isWideCard = idx === WHY_DATICS_ITEMS.length - 1;
                    return (
                      <div
                        key={item.title}
                        className={`bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-[#6EC6C1]/70 hover:shadow-[0_6px_18px_-8px_rgba(9,18,79,0.08)] transition-all ${
                          isWideCard ? 'sm:col-span-2 lg:col-span-3' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-11 h-11 rounded-xl bg-[#E8F6F4] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 text-[#1F8A82]" strokeWidth={1.9} aria-hidden="true" />
                          </div>
                          <h3 className="font-display text-[16px] sm:text-[17px] font-bold tracking-[-0.015em] text-[#0F172A] leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed mt-3">
                          {item.subtitle}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Data & Analytics Services section */}
        <section id="services" className="py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] border-b border-[#D1D8F2]">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
            <div className="w-full mb-12 pb-6 border-b border-[#BAC4EB]">
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.7rem,3vw,3.5rem)] w-full lg:whitespace-nowrap">
                Our Data &amp; Analytics Services
              </h2>
              <p className="mt-4 text-[15px] xl:text-[16.5px] leading-relaxed text-slate-700 w-full xl:whitespace-nowrap">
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

        {/* Case Studies Section */}
        <CaseStudiesSection
          onDiscussProject={() => setConsultationModalOpen(true)}
        />

        {/* Clients We Have Worked With Section */}
        <ClientsSection />

        {/* Client Testimonials Section */}
        <CustomerFeedback />

        {/* Articles & Guides Blog Section */}
        <BlogSection />

        {/* Community Q&A Forum Section */}
        {SHOW_FORUM_SECTION && <ForumSection />}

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
      <footer className="bg-[#09124f] text-slate-200 py-12 sm:py-14 border-t border-white/15">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-bold text-white tracking-tight">
                Datics<span className="text-[#6EC6C1]">.co.uk</span>
              </p>
              <p className="text-sm text-slate-300 mt-3 max-w-sm leading-relaxed">
                Independent Power BI, SQL Server, and Microsoft Fabric training for UK organisations. Practical workshops delivered on-site and live online.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-white mb-3">Programmes</p>
              <ul className="space-y-2 text-sm text-slate-300">
                {SHOW_TRAINING_BUTTON && (
                  <>
                    <li><button type="button" onClick={() => navigateToTraining('courses')} className="hover:text-[#6EC6C1] transition-colors cursor-pointer">Power BI Courses</button></li>
                    <li><button type="button" onClick={() => navigateToTraining('teams')} className="hover:text-[#6EC6C1] transition-colors cursor-pointer">Bespoke Power BI Training</button></li>
                    <li><button type="button" onClick={() => navigateToTraining('schedule')} className="hover:text-[#6EC6C1] transition-colors cursor-pointer">Public Cohort Dates</button></li>
                  </>
                )}
                <li><button type="button" onClick={() => navigateToHome('case-studies')} className="hover:text-[#6EC6C1] transition-colors cursor-pointer">Case Studies</button></li>
                <li><button type="button" onClick={() => navigateToHome('consultant')} className="hover:text-[#6EC6C1] transition-colors cursor-pointer">Senior Power BI Consultant</button></li>
                <li><button type="button" onClick={() => navigateToHome('blogs')} className="hover:text-[#6EC6C1] transition-colors cursor-pointer">Blogs &amp; Guides</button></li>
                {SHOW_FORUM_SECTION && (
                  <li><button type="button" onClick={() => navigateToHome('forum')} className="hover:text-[#6EC6C1] transition-colors cursor-pointer">Community Forum</button></li>
                )}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-white mb-3">Contact</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><a href="mailto:info@datics.co.uk" className="hover:text-[#6EC6C1] transition-colors">info@datics.co.uk</a></li>
                <li><a href="tel:07519084587" className="font-mono tabular-nums hover:text-[#6EC6C1] transition-colors">07519084587</a></li>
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

      {/* In-place bespoke course / team proposal / on-site training enquiry modal */}
      <EnquiryModal
        isOpen={trainingEnquiryKind !== null}
        onClose={() => setTrainingEnquiryKind(null)}
        preselectedMode="team"
        defaultService="Training, Consultancy & Support"
        modalEyebrow={
          trainingEnquiryKind === 'team-proposal'
            ? 'Private team delivery'
            : trainingEnquiryKind === 'onsite'
            ? 'On-site training'
            : 'Bespoke Power BI Training'
        }
        modalTitle={
          trainingEnquiryKind === 'team-proposal'
            ? 'Request Team Proposal'
            : trainingEnquiryKind === 'onsite'
            ? 'Enquire for On-Site Training'
            : 'Get a Bespoke Quote'
        }
        enquiryType={
          trainingEnquiryKind === 'team-proposal'
            ? 'Team Training Proposal'
            : trainingEnquiryKind === 'onsite'
            ? 'On-Site Training Enquiry'
            : 'Bespoke Course Quote'
        }
        messageLabel="Tell us about your team and goals"
        messagePlaceholder={
          trainingEnquiryKind === 'team-proposal'
            ? 'Share your team size (3+ delegates), preferred delivery format (Teams, Zoom, or on-site), target dates, and topics you would like tailored...'
            : trainingEnquiryKind === 'onsite'
            ? 'Share your office location, number of delegates, course level, and preferred training dates...'
            : 'Tell us about your team size, current Power BI skill level, preferred dates, and the datasets or reporting goals you would like covered...'
        }
        submitLabel={
          trainingEnquiryKind === 'team-proposal'
            ? 'Request Team Proposal'
            : trainingEnquiryKind === 'onsite'
            ? 'Send On-Site Enquiry'
            : 'Request Bespoke Quote'
        }
      />
    </div>
  );
}
