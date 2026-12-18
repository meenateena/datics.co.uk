import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, CalendarDays, Laptop, Mail, Monitor, Users } from 'lucide-react';
import Navbar from './components/Navbar';
import SafeImage from './components/SafeImage';
import SyllabusDrawer from './components/SyllabusDrawer';
import PowerBiShowcase from './components/PowerBiShowcase';
import CurriculumLab from './components/CurriculumLab';
import EnquiryForm from './components/EnquiryForm';
import {
  COHORT_DATES,
  COURSES,
  CohortDate,
  Course,
  IMAGES,
  TrackCategory,
} from './data/trainingData';

const COURSE_FILTERS: { id: TrackCategory; label: string }[] = [
  { id: 'all', label: 'All Programmes' },
  { id: 'power-bi', label: 'Power BI' },
  { id: 'sql', label: 'SQL Server' },
  { id: 'team', label: 'Team Tracks' },
];

const SCHEDULE_TRACKS = [
  { id: 'all', label: 'All Tracks' },
  { id: 'power-bi', label: 'Power BI' },
  { id: 'sql', label: 'SQL Server' },
] as const;

const SCHEDULE_FORMATS = ['All Formats', 'Live Online (Teams)', 'Live Online (Zoom)'] as const;

export default function App() {
  const [courseFilter, setCourseFilter] = useState<TrackCategory>('all');
  const [scheduleTrack, setScheduleTrack] = useState<'all' | 'power-bi' | 'sql'>('all');
  const [scheduleFormat, setScheduleFormat] = useState<(typeof SCHEDULE_FORMATS)[number]>('All Formats');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);

  const [enquiryMode, setEnquiryMode] = useState<'individual' | 'team'>('individual');
  const [enquiryCourseId, setEnquiryCourseId] = useState<string>(COURSES[0].id);
  const [enquiryCohortLabel, setEnquiryCohortLabel] = useState<string>('');
  const [trainingMode, setTrainingMode] = useState<'live-online' | 'on-site'>('live-online');

  const filteredCourses = useMemo(() => {
    if (courseFilter === 'all') return COURSES;
    return COURSES.filter((course) => course.track === courseFilter);
  }, [courseFilter]);

  const filteredCohorts = useMemo(() => {
    return COHORT_DATES.filter((cohort) => {
      const trackMatch = scheduleTrack === 'all' || cohort.track === scheduleTrack;
      const formatMatch = scheduleFormat === 'All Formats' || cohort.format === scheduleFormat;
      return trackMatch && formatMatch;
    });
  }, [scheduleTrack, scheduleFormat]);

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

  const handleReserveCohort = (cohort: CohortDate) => {
    scrollToEnquiry(
      cohort.courseId,
      'individual',
      `${cohort.dateRange} · ${cohort.format}`
    );
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#060D1A] text-slate-100">
      <Navbar
        onBookConsultation={() => scrollToEnquiry(COURSES[0].id, 'team', '')}
      />

      <main className="flex-1">
        {/* Hero section */}
        <section className="bg-[#060D1A] border-b border-slate-800/90">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16 pt-12 pb-14 lg:pt-16 lg:pb-20">
            {/* Full-width hero headline block */}
            <div className="mb-10 lg:mb-12 w-full">
              <h1 className="font-display font-extrabold tracking-[-0.035em] text-white leading-[1.06] text-[clamp(1.75rem,3.05vw,3.8rem)] lg:whitespace-nowrap w-full">
                Industry-led training in Power BI, SQL, and Microsoft Fabric.
              </h1>
              <p className="mt-4 text-lg sm:text-2xl font-medium text-cyan-300/95 leading-snug w-full">
                Practical data analytics workshops built around real reporting and day-to-day data tasks.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-[16.5px] leading-relaxed text-slate-300">
                    Small-group, hands-on workshops taught by working analytics practitioners. Master Power Query, star-schema modelling, DAX, and T-SQL on realistic business datasets—without slide-deck filler.
                  </p>

                  {/* Mode of training selector */}
                  <div className="mt-8 pt-6 border-t border-slate-800/90">
                    <p className="text-xs font-medium text-slate-400 mb-3">Mode of training</p>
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
                            ? 'bg-[#0F1D36] border-cyan-400 text-white'
                            : 'bg-[#0B1528] border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-sm font-semibold">
                          <Building2 className={`w-4 h-4 shrink-0 ${trainingMode === 'on-site' ? 'text-cyan-400' : 'text-slate-400'}`} />
                          <span className="whitespace-nowrap">On-Site</span>
                        </span>
                        <span className="block text-xs text-slate-400 mt-1">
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
                            ? 'bg-[#0F1D36] border-cyan-400 text-white'
                            : 'bg-[#0B1528] border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-sm font-semibold">
                          <Monitor className={`w-4 h-4 shrink-0 ${trainingMode === 'live-online' ? 'text-cyan-400' : 'text-slate-400'}`} />
                          <span className="whitespace-nowrap">Live Online Training</span>
                        </span>
                        <span className="block text-xs text-slate-400 mt-1">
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
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#060D1A] bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                    className="text-sm font-medium text-slate-200 hover:text-cyan-300 underline underline-offset-4 decoration-slate-600 hover:decoration-cyan-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore courses
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-800/90 bg-[#0B1528]">
                  <SafeImage
                    src={IMAGES.heroWorkshop}
                    alt="Analysts collaborating around a conference table during a Datics Power BI and SQL training workshop"
                    fallbackTitle="Analytics Training Workshop"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060D1A]/90 via-[#060D1A]/45 to-transparent px-6 pb-5 pt-16"
                  >
                    <p className="text-xs font-medium text-cyan-300">
                      Hands-on practical curriculum
                    </p>
                    <p className="text-sm text-white font-medium mt-0.5">
                      Data Analytics · Power BI · SQL · Microsoft Fabric
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column training specifications boxes */}
            <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="group text-left px-4 py-3.5 rounded-lg border bg-[#0B1528] border-slate-800 hover:bg-[#0F1D36] hover:border-cyan-400 transition-colors">
                <span className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Users className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-cyan-400 transition-colors" aria-hidden="true" />
                  <span className="whitespace-nowrap">Delegates per cohort</span>
                </span>
                <span className="block text-xs text-slate-400 mt-1 tabular-nums">
                  10 max
                </span>
              </div>

              <div className="group text-left px-4 py-3.5 rounded-lg border bg-[#0B1528] border-slate-800 hover:bg-[#0F1D36] hover:border-cyan-400 transition-colors">
                <span className="flex items-center gap-2 text-sm font-semibold text-white">
                  <CalendarDays className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-cyan-400 transition-colors" aria-hidden="true" />
                  <span className="tabular-nums whitespace-nowrap">2–3 Days</span>
                </span>
                <span className="block text-xs text-slate-400 mt-1">
                  Structured hands-on lab formats
                </span>
              </div>

              <div className="group text-left px-4 py-3.5 rounded-lg border bg-[#0B1528] border-slate-800 hover:bg-[#0F1D36] hover:border-cyan-400 transition-colors">
                <span className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Laptop className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-cyan-400 transition-colors" aria-hidden="true" />
                  <span className="tabular-nums whitespace-nowrap">2 Modes</span>
                </span>
                <span className="block text-xs text-slate-400 mt-1">
                  On-Site &amp; Live Online Training
                </span>
              </div>

              <div className="group text-left px-4 py-3.5 rounded-lg border bg-[#0B1528] border-slate-800 hover:bg-[#0F1D36] hover:border-cyan-400 transition-colors">
                <span className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Mail className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-cyan-400 transition-colors" aria-hidden="true" />
                  <span className="tabular-nums whitespace-nowrap">30 Days</span>
                </span>
                <span className="block text-xs text-slate-400 mt-1">
                  Direct post-course email Q&amp;A
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Course catalogue */}
        <section id="courses" className="py-20 lg:py-24 bg-[#060D1A]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
            <div className="w-full mb-10">
              <p className="text-xs font-medium text-cyan-400 mb-3">Training catalogue</p>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-white leading-[1.08] text-[clamp(1.6rem,2.9vw,3.45rem)] lg:whitespace-nowrap w-full">
                Focused courses for analysts, finance teams, and BI leads
              </h2>
              <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <p className="text-[16px] leading-relaxed text-slate-300">
                  Practical, instructor-led programmes covering Power BI, SQL Server, and team BI delivery.
                </p>
                <div
                  role="tablist"
                  aria-label="Filter courses by track"
                  className="flex flex-wrap items-center gap-1 p-1 bg-[#0B1528] border border-slate-800/90 rounded-lg w-fit shrink-0"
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
                            ? 'bg-cyan-400 text-[#060D1A] font-semibold shadow-sm'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Asymmetric catalogue grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredCourses.map((course) => {
                const isFeatured = course.featured && courseFilter === 'all';
                return (
                  <article
                    key={course.id}
                    className={`bg-[#0B1528] border border-slate-800/90 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-cyan-400/50 ${
                      isFeatured ? 'lg:col-span-1' : ''
                    }`}
                  >
                    <div>
                      {course.image && (
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-800/90 bg-[#0F1D36]">
                          <SafeImage
                            src={course.image}
                            alt={course.imageAlt || course.title}
                            fallbackTitle={course.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="p-6 sm:p-8">
                        <p className="text-xs font-medium text-cyan-400">
                          <span>{course.index}. {course.trackLabel}</span>
                          <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                          <span className="text-slate-400">{course.duration}</span>
                          <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                          <span className="text-slate-400">{course.level}</span>
                        </p>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mt-2">
                          {course.title}
                        </h3>

                        <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                          {course.summary}
                        </p>

                        <ul className="mt-5 space-y-2 pt-5 border-t border-slate-800/80">
                          {course.outcomes.slice(0, 3).map((outcome) => (
                            <li key={outcome} className="text-sm text-slate-300 flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" aria-hidden="true" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 sm:px-8 py-5 bg-[#0F1D36]/60 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="font-mono text-lg font-semibold text-white tabular-nums">
                          £{course.priceGbp.toLocaleString('en-GB')}
                        </span>
                        <span className="text-xs text-slate-400 ml-2">{course.priceUnit}</span>
                      </div>

                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveCourse(course)}
                          className="text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          View Syllabus
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            scrollToEnquiry(course.id, course.track === 'team' ? 'team' : 'individual')
                          }
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#060D1A] bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{course.track === 'team' ? 'Enquire' : 'Book'}</span>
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

        {/* Corporate Team Training & Client Outcomes */}
        <section id="teams" className="py-20 lg:py-24 bg-[#060D1A]">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
            <div className="w-full mb-10">
              <p className="text-xs font-medium text-cyan-400 mb-3">Private team delivery</p>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-white leading-[1.08] text-[clamp(1.55rem,2.7vw,3.2rem)] lg:whitespace-nowrap w-full">
                Training tailored to your schema, KPIs, and month-end workflow
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6">
                <div className="w-full h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-800/90 bg-[#0B1528]">
                  <SafeImage
                    src={IMAGES.corporateTraining}
                    alt="British instructor leading a small Power BI and SQL data modelling workshop inside a London office"
                    fallbackTitle="Private Corporate Workshop"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-[16px] leading-relaxed text-slate-300">
                  When three or more analysts need to upskill together, a private cohort is usually more cost-effective and far more relevant than public seats. All sessions are delivered live online on Microsoft Teams or Zoom.
                </p>

                <dl className="mt-8 space-y-5 pt-6 border-t border-slate-800/90">
                  <div>
                    <dt className="font-display text-sm font-semibold text-white">01. Pre-course skills audit</dt>
                    <dd className="text-sm text-slate-400 mt-1 leading-relaxed">
                      Every delegate completes a 5-minute baseline check so pacing fits your group without boring advanced users.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-sm font-semibold text-white">02. Anonymised company datasets</dt>
                    <dd className="text-sm text-slate-400 mt-1 leading-relaxed">
                      Swap generic retail sample files for your own reporting tables, cost centres, and UK financial calendar.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-sm font-semibold text-white">03. Follow-up office hours</dt>
                    <dd className="text-sm text-slate-400 mt-1 leading-relaxed">
                      Two 60-minute clinics included in the month following delivery to unblock real SQL views and live dashboards.
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToEnquiry('end-to-end-bi-team', 'team')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#060D1A] bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
        <section id="schedule" className="py-20 lg:py-24 bg-[#0B1528]/60 border-t border-slate-800/90">
          <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
            <div className="w-full mb-10">
              <p className="text-xs font-medium text-cyan-400 mb-3">Public schedule</p>
              <h2 className="font-display font-extrabold tracking-[-0.03em] text-white leading-[1.06] text-[clamp(1.85rem,3.2vw,3.75rem)] lg:whitespace-nowrap w-full">
                Upcoming cohort dates
              </h2>
              <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <p className="text-[16px] text-slate-300">
                  All courses run 09:30–16:30 GMT/BST with regular lab breaks. Seats are capped at 10 delegates.
                </p>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex p-1 bg-[#060D1A] border border-slate-800/90 rounded-lg" role="group" aria-label="Filter schedule by track">
                  {SCHEDULE_TRACKS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setScheduleTrack(t.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        scheduleTrack === t.id
                          ? 'bg-cyan-400 text-[#060D1A] font-semibold shadow-sm'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <label htmlFor="schedule-format-select" className="sr-only">Filter by delivery format</label>
                <select
                  id="schedule-format-select"
                  value={scheduleFormat}
                  onChange={(e) => setScheduleFormat(e.target.value as (typeof SCHEDULE_FORMATS)[number])}
                  className="text-xs sm:text-sm font-medium text-slate-100 bg-[#0F1D36] border border-slate-700/90 rounded-lg px-3 py-2 cursor-pointer"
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

            <div className="bg-[#0B1528] border border-slate-800/90 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0F1D36] border-b border-slate-800/90 text-xs font-medium text-slate-300">
                      <th className="py-3.5 px-6 font-medium whitespace-nowrap">Date</th>
                      <th className="py-3.5 px-4 font-medium">Course</th>
                      <th className="py-3.5 px-4 font-medium whitespace-nowrap">Format</th>
                      <th className="py-3.5 px-4 font-medium text-right whitespace-nowrap">Seats left</th>
                      <th className="py-3.5 px-4 font-medium text-right whitespace-nowrap">Fee (ex. VAT)</th>
                      <th className="py-3.5 px-6 font-medium text-right whitespace-nowrap">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-sm">
                    {filteredCohorts.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 px-6 text-center text-slate-400">
                          No cohorts match that combination. Reset filters or request a private team date below.
                        </td>
                      </tr>
                    ) : (
                      filteredCohorts.map((cohort) => (
                        <tr key={cohort.id} className="hover:bg-[#0F1D36]/55 transition-colors">
                          <td className="py-4 px-6 font-mono text-xs sm:text-sm text-cyan-300 tabular-nums whitespace-nowrap">
                            {cohort.dateRange}
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-medium text-white">{cohort.courseTitle}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{cohort.trackLabel}</p>
                          </td>
                          <td className="py-4 px-4 text-slate-300 whitespace-nowrap">{cohort.format}</td>
                          <td className="py-4 px-4 font-mono text-right tabular-nums text-slate-300 whitespace-nowrap">
                            {cohort.seatsLeft} / 10
                          </td>
                          <td className="py-4 px-4 font-mono font-medium text-right tabular-nums text-white whitespace-nowrap">
                            £{cohort.priceGbp.toLocaleString('en-GB')}
                          </td>
                          <td className="py-4 px-6 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleReserveCohort(cohort)}
                              className="px-3.5 py-1.5 text-xs font-medium text-cyan-300 border border-cyan-400/50 rounded-lg hover:bg-cyan-400 hover:text-[#060D1A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

      {/* Quiet Footer */}
      <footer className="bg-[#060D1A] text-slate-300 py-14 border-t border-slate-800/90">
        <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800/90">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-bold text-white tracking-tight">
                Datics<span className="text-cyan-400">.co.uk</span>
              </p>
              <p className="text-sm text-slate-400 mt-3 max-w-sm leading-relaxed">
                Independent Power BI and SQL Server training for UK organisations. Practical workshops delivered live online.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-white mb-3">Programmes</p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#courses" className="hover:text-cyan-300 transition-colors">Power BI Courses</a></li>
                <li><a href="#courses" className="hover:text-cyan-300 transition-colors">SQL Server Courses</a></li>
                <li><a href="#teams" className="hover:text-cyan-300 transition-colors">Corporate Team Tracks</a></li>
                <li><a href="#schedule" className="hover:text-cyan-300 transition-colors">Public Cohort Dates</a></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-white mb-3">Contact</p>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="mailto:info@datics.co.uk" className="hover:text-cyan-300 transition-colors">info@datics.co.uk</a></li>
                <li><a href="tel:07519084587" className="font-mono tabular-nums hover:text-cyan-300 transition-colors">07519084587</a></li>
                <li>Live Online · UK-wide (Teams &amp; Zoom)</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} Datics Consulting Ltd. All rights reserved.</p>
            <p>All published course fees exclude UK VAT at 20%. Registered in England &amp; Wales.</p>
          </div>
        </div>
      </footer>

      {/* Slide-over syllabus drawer */}
      <SyllabusDrawer
        course={activeCourse}
        onClose={() => setActiveCourse(null)}
        onEnquire={(course, mode) => scrollToEnquiry(course.id, mode)}
      />
    </div>
  );
}
