import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckSquare,
  Compass,
  Copy,
  EyeOff,
  FileText,
  FolderKanban,
  GitBranch,
  GraduationCap,
  Layers,
  Lock,
  Network,
  Palette,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';

const CHALLENGES = [
  {
    title: 'Fragmented reporting across multiple business functions.',
    icon: Network,
  },
  {
    title: 'Inconsistent KPI definitions and performance measures.',
    icon: Scale,
  },
  {
    title: 'Lack of standardised reporting hierarchy.',
    icon: Layers,
  },
  {
    title: 'Limited visibility of executive-level business performance.',
    icon: EyeOff,
  },
  {
    title: 'Duplication of reports and manual reporting processes.',
    icon: Copy,
  },
  {
    title: 'Difficulty navigating and discovering relevant reports.',
    icon: Compass,
  },
  {
    title: 'Inconsistent reporting governance and access management.',
    icon: ShieldAlert,
  },
];

const HIERARCHY_TIERS = [
  {
    level: 'Level 0 — Strategic',
    title: 'Executive Summary Dashboard',
    audience: 'Senior leadership & executive management',
    headerBg: 'bg-[#09124f]',
    tintBg: 'bg-[#F4F6FD]',
    border: 'border-[#C7CFF0]',
    dotBg: 'bg-[#6EC6C1]',
    topics: ['Strategic KPIs', 'Business Performance', 'Corporate Targets'],
    widthClass: 'lg:w-[82%] lg:mx-auto',
  },
  {
    level: 'Level 1 — Tactical',
    title: 'Business Performance Reporting',
    audience: 'Department heads & business management',
    headerBg: 'bg-[#1C5E96]',
    tintBg: 'bg-[#F1F6FA]',
    border: 'border-[#C8DAEC]',
    dotBg: 'bg-[#1C5E96]',
    topics: ['Performance Trends', 'Detailed Analysis', 'Functional Reports'],
    widthClass: 'lg:w-[91%] lg:mx-auto',
  },
  {
    level: 'Level 2 — Operational',
    title: 'Detailed Operational Reporting',
    audience: 'Operational managers & business teams',
    headerBg: 'bg-[#1F8A82]',
    tintBg: 'bg-[#EEF7F6]',
    border: 'border-[#BCE0DC]',
    dotBg: 'bg-[#1F8A82]',
    topics: ['Operational Performance', 'Granular Analysis', 'Exception Reporting'],
    widthClass: 'lg:w-full',
  },
];

const TIER_DETAILS = [
  {
    level: 'Level 0',
    title: 'Executive & Strategic Reporting',
    accentBorder: 'border-t-[#09124f]',
    checkColor: 'text-[#09124f]',
    description:
      'A consolidated executive summary dashboard designed to provide senior leadership with a high-level view of organisational performance.',
    bullets: [
      'Enterprise-wide strategic indicators.',
      'Performance against corporate targets.',
      'Cross-functional performance views.',
      'High-level status and performance exceptions.',
      'Navigation to Level 1 reports for further analysis.',
    ],
  },
  {
    level: 'Level 1',
    title: 'Business & Management Reporting',
    accentBorder: 'border-t-[#1C5E96]',
    checkColor: 'text-[#1C5E96]',
    description:
      'Detailed performance dashboards aligned with each business area represented within the Level 0 executive dashboard.',
    bullets: [
      'Periodic performance trends.',
      'Actual performance against targets.',
      'Historical performance comparisons.',
      'Function-level performance analysis.',
      'Identification of performance gaps and underlying drivers.',
      'Navigation to Level 2 reports for further analysis.',
    ],
  },
  {
    level: 'Level 2',
    title: 'Operational Performance Reporting',
    accentBorder: 'border-t-[#1F8A82]',
    checkColor: 'text-[#1F8A82]',
    description:
      'Granular reporting designed to support day-to-day operational activities and informed decision-making.',
    bullets: [
      'Day-to-day operational performance.',
      'Detailed record-level reporting.',
      'Granular business metrics.',
      'Exception monitoring.',
      'Detailed operational performance analysis.',
    ],
  },
];

const SOURCE_WORKSPACES = [
  { name: 'Department Workspace 1', role: 'Business Reports' },
  { name: 'Department Workspace 2', role: 'Business Reports' },
  { name: 'Department Workspace 3', role: 'Business Reports' },
  { name: 'Department Workspace 4', role: 'Business Reports' },
];

const APP_LEVELS = [
  {
    level: 'Level 0 — Executive Summary',
    audience: 'Senior Leadership',
    accentBg: 'bg-[#09124f]',
  },
  {
    level: 'Level 1 — Business Performance',
    audience: 'Business Management',
    accentBg: 'bg-[#1C5E96]',
  },
  {
    level: 'Level 2 — Operational Performance',
    audience: 'Operational Teams',
    accentBg: 'bg-[#1F8A82]',
  },
];

const GOVERNANCE_ITEMS = [
  {
    title: 'Workspace strategy and ownership.',
    icon: FolderKanban,
  },
  {
    title: 'Standardised KPI definitions and business glossary.',
    icon: BookOpen,
  },
  {
    title: 'Consistent report design and branding.',
    icon: Palette,
  },
  {
    title: 'Role-based access and Power BI App audiences.',
    icon: ShieldCheck,
  },
  {
    title: 'Row-level security where required.',
    icon: Lock,
  },
  {
    title: 'Report development, UAT and production release processes.',
    icon: GitBranch,
  },
  {
    title: 'Scheduled data refresh and monitoring.',
    icon: RefreshCw,
  },
  {
    title: 'User training, onboarding and adoption monitoring.',
    icon: GraduationCap,
  },
  {
    title: 'Technical and functional documentation.',
    icon: FileText,
  },
];

const BUSINESS_OUTCOMES = [
  'A single point of access for enterprise reporting.',
  'Improved visibility of strategic, tactical and operational performance.',
  'Consistent and trusted KPI definitions across business functions.',
  'Reduced reporting duplication and fragmentation.',
  'Improved collaboration between business and data teams.',
  'Increased opportunities for Power BI adoption and self-service analytics.',
  'A scalable reporting architecture supporting future business requirements.',
];

function PowerBIMark({ className = 'w-6 h-6 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="23" y="4" width="11" height="32" rx="2.5" fill="#E6AD10" />
      <rect x="14.5" y="12" width="11" height="24" rx="2.5" fill="#F2C811" />
      <rect x="6" y="20" width="11" height="16" rx="2.5" fill="#F9E589" />
    </svg>
  );
}

export function PowerBIAdoptionIllustration({
  compact = false,
}: {
  compact?: boolean;
}) {
  const heightClass = compact ? 'h-[112px]' : 'h-[130px]';
  return (
    <div
      className={`w-full ${
        compact ? 'max-w-[392px]' : 'max-w-[476px]'
      } mx-auto lg:mx-0 shrink-0 select-none antialiased`}
      role="img"
      aria-label="Diagram illustrating the three-tier Level 0, Level 1 and Level 2 reporting hierarchy delivered through a centralised Power BI Enterprise App"
    >
      <div className="flex items-stretch gap-2">
        {/* Left track: 3-tier hierarchy stack (L0 -> L1 -> L2) */}
        <div className="flex-[1.2] min-w-0 flex flex-col">
          <div
            className={`${heightClass} flex flex-col justify-between gap-[7px]`}
          >
            {[
              {
                code: 'L0',
                label: 'Strategic',
                headerBg: 'bg-[#1D327A]',
                dotBg: 'bg-[#6EC6C1]',
                width: 'w-[88%] mx-auto',
              },
              {
                code: 'L1',
                label: 'Business',
                headerBg: 'bg-[#1C5E96]',
                dotBg: 'bg-[#1C5E96]',
                width: 'w-[94%] mx-auto',
              },
              {
                code: 'L2',
                label: 'Operational',
                headerBg: 'bg-[#1F8A82]',
                dotBg: 'bg-[#1F8A82]',
                width: 'w-full',
              },
            ].map((tier) => (
              <div
                key={tier.code}
                className={`${tier.width} flex-1 min-h-0 bg-white rounded-lg overflow-hidden flex items-stretch shadow-[0_6px_14px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
              >
                <div
                  className={`${tier.headerBg} w-9 shrink-0 flex items-center justify-center border-r border-black/10`}
                >
                  <span className="font-display text-[11px] font-bold text-white tracking-[0.02em] leading-none">
                    {tier.code}
                  </span>
                </div>
                <div className="flex-1 min-w-0 px-2.5 flex items-center justify-between gap-1.5">
                  <span className="font-display text-[11px] font-bold text-[#09124f] tracking-[0.01em] leading-none whitespace-nowrap">
                    {tier.label}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${tier.dotBg} shrink-0`}
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Razor-sharp CSS + fixed-ratio SVG curly brace */}
          <div
            className="h-[18px] w-full flex items-start pt-[2px] px-0.5"
            aria-hidden="true"
          >
            <div className="flex-1 h-[8px] border-l-[1.5px] border-b-[1.5px] border-[#6EC6C1]/90 rounded-bl-[5px]" />
            <svg
              viewBox="0 0 16 14"
              className="w-4 h-[14px] shrink-0 text-[#6EC6C1]"
              fill="none"
            >
              <path
                d="M0 7.25 C4 7.25 7.2 9 8 13 C8.8 9 12 7.25 16 7.25"
                stroke="currentColor"
                strokeOpacity="0.9"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex-1 h-[8px] border-r-[1.5px] border-b-[1.5px] border-[#6EC6C1]/90 rounded-br-[5px]" />
          </div>

          <div
            className={`${
              compact ? 'h-[34px]' : 'mt-0.5'
            } flex flex-col items-center justify-start text-center leading-none`}
          >
            <p className="h-[16px] flex items-center justify-center font-display text-[11.5px] font-semibold text-white tracking-[0.01em] leading-none whitespace-nowrap">
              3-Tier Hierarchy
            </p>
            <p className="h-[14px] flex items-center justify-center text-[10.5px] font-medium text-slate-200 tracking-[0.02em] leading-none mt-[2px] whitespace-nowrap">
              L0 · L1 · L2
            </p>
          </div>
        </div>

        {/* Connector arrow aligned to card center */}
        <div className={`${heightClass} flex items-center shrink-0`}>
          <ArrowRight
            className="w-3.5 h-3.5 text-[#6EC6C1]"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </div>

        {/* Right track: Centralised Power BI App */}
        <div className="flex-[1.35] min-w-0 flex flex-col">
          <div
            className={`w-full ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
          >
            <div className="bg-[#EDF2F8] px-2.5 py-1.5 border-b border-slate-200/80 flex items-center justify-between gap-1.5">
              <span className="font-display text-[11px] font-bold text-[#09124f] tracking-[0.01em] leading-none whitespace-nowrap">
                Power BI App
              </span>
              <PowerBIMark className="w-3.5 h-3.5 shrink-0" />
            </div>
            <div className="flex-1 flex min-h-0">
              {/* Crisp mini app navigation rail */}
              <div className="w-[34%] bg-[#F4F7FC] border-r border-slate-200/90 p-1.5 flex flex-col justify-center gap-1.5">
                {[
                  { label: 'L0', bar: 'bg-white/75', bg: 'bg-[#09124f]', text: 'text-white' },
                  { label: 'L1', bar: 'bg-[#1C5E96]/55', bg: 'bg-[#E6EEF6]', text: 'text-[#1C5E96]' },
                  { label: 'L2', bar: 'bg-[#1F8A82]/55', bg: 'bg-[#E6F4F2]', text: 'text-[#1F8A82]' },
                ].map((nav) => (
                  <div
                    key={nav.label}
                    className={`${nav.bg} rounded-[3px] px-1.5 py-[4px] flex items-center gap-1`}
                  >
                    <span
                      className={`font-display text-[9px] font-bold leading-none ${nav.text}`}
                    >
                      {nav.label}
                    </span>
                    <span className={`h-[2.5px] flex-1 rounded-full ${nav.bar}`} />
                  </div>
                ))}
              </div>
              {/* App view preview */}
              <div className="flex-1 p-2 flex flex-col justify-between gap-2 min-w-0">
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded-[3px] bg-[#F1F7F6] border-t-2 border-[#1F8A82] px-1 py-1">
                    <div className="h-[3px] w-3/4 rounded-full bg-[#1F8A82]/55" />
                  </div>
                  <div className="rounded-[3px] bg-[#F2F5FC] border-t-2 border-[#09124f] px-1 py-1">
                    <div className="h-[3px] w-3/4 rounded-full bg-[#09124f]/45" />
                  </div>
                </div>
                <div className="flex-1 flex items-end gap-[3px] min-h-0 border-b border-slate-200 pb-[1px]">
                  {[50, 72, 60, 94, 76].map((pct, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-[2px] ${
                        i === 0 || i === 3
                          ? 'bg-[#09124f]'
                          : i === 2
                            ? 'bg-[#E0A100]'
                            : 'bg-[#1F8A82]'
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className={`${
              compact ? 'h-[52px] pt-[18px]' : 'mt-2'
            } flex items-start justify-center`}
          >
            <p className="h-[16px] flex items-center justify-center font-display text-[11.5px] font-semibold text-white tracking-[0.01em] leading-none whitespace-nowrap">
              Enterprise App
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PowerBIAdoptionCaseStudyContent() {
  return (
    <div className="bg-white text-slate-700">
      {/* Unboxed Project Facts Bar */}
      <div className="px-4 py-4 sm:px-6 lg:px-10 bg-[#F4F6FD] border-b border-[#D9E0F5]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1F8A82]">
              Project focus
            </p>
            <p className="font-display text-sm sm:text-[15px] font-bold text-[#09124f] mt-0.5">
              Enterprise BI Adoption
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1F8A82]">
              Reporting structure
            </p>
            <p className="font-display text-sm sm:text-[15px] font-bold text-[#09124f] mt-0.5">
              3-Tier Reporting Hierarchy
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1F8A82]">
              Delivery channel
            </p>
            <p className="font-display text-sm sm:text-[15px] font-bold text-[#09124f] mt-0.5">
              Centralised Power BI App
            </p>
          </div>
        </div>
      </div>

      {/* Case Study Overview */}
      <section className="px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-3">
          Case Study Overview
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
          <p>
            A large enterprise required a structured and scalable reporting
            framework to drive Power BI adoption across the organisation.
            Existing reports were fragmented across business functions,
            resulting in inconsistent KPIs, duplicated reporting efforts and
            limited visibility of overall business performance.
          </p>
          <p>
            The objective was to establish a centralised reporting platform that
            provided the right level of information to senior leadership,
            business management and operational teams through a single point of
            access.
          </p>
        </div>
      </section>

      {/* Business Challenges */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 border-b border-slate-200 bg-white">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-5">
          Business Challenges
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
          {CHALLENGES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <Icon
                  className="w-6 h-6 text-[#A45D43] shrink-0 mt-0.5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <p className="text-sm sm:text-[15px] font-medium text-[#14253B] leading-snug">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Our Solution & Enterprise Reporting Hierarchy */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
          Our Solution
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-7">
          Datics Analytics designed a three-tier enterprise reporting framework,
          aligning reporting requirements with different organisational
          responsibilities and levels of decision-making.
        </p>

        {/* Enterprise Reporting Hierarchy Visual */}
        <div className="mb-8">
          <h5 className="font-display text-base sm:text-lg font-bold text-[#09124f] text-center mb-5">
            Enterprise Reporting Hierarchy
          </h5>

          <div className="flex flex-col items-stretch">
            {HIERARCHY_TIERS.map((tier, idx) => (
              <div key={tier.level} className="flex flex-col items-stretch">
                <div
                  className={`${tier.widthClass} rounded-xl overflow-hidden border ${tier.border} ${tier.tintBg}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-stretch">
                    <div
                      className={`${tier.headerBg} text-white px-4 py-3.5 sm:w-[215px] shrink-0 flex flex-col justify-center`}
                    >
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6EC6C1]">
                        {tier.level}
                      </p>
                      <p className="font-display text-sm sm:text-[15px] font-bold leading-snug mt-0.5">
                        {tier.title}
                      </p>
                    </div>

                    <div className="flex-1 px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-slate-700">
                        <Users
                          className="w-4 h-4 text-[#1F8A82] shrink-0"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                        <span>{tier.audience}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#09124f]">
                        {tier.topics.map((topic) => (
                          <span
                            key={topic}
                            className="inline-flex items-center gap-1.5 whitespace-nowrap"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${tier.dotBg} shrink-0`}
                              aria-hidden="true"
                            />
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {idx < HIERARCHY_TIERS.length - 1 && (
                  <div className="flex justify-center py-2" aria-hidden="true">
                    <ArrowDown
                      className="w-4 h-4 text-[#1F8A82]"
                      strokeWidth={2.2}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Level 0 / Level 1 / Level 2 Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {TIER_DETAILS.map((detail) => (
            <div
              key={detail.level}
              className={`bg-white border border-slate-200 border-t-[3px] ${detail.accentBorder} rounded-xl p-5 flex flex-col`}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#1F8A82]">
                {detail.level}
              </p>
              <h5 className="font-display text-base font-bold text-[#14253B] leading-snug mt-0.5">
                {detail.title}
              </h5>
              <p className="text-sm text-slate-600 leading-relaxed mt-2">
                {detail.description}
              </p>
              <ul className="mt-4 pt-3.5 border-t border-slate-100 space-y-2.5 flex-1">
                {detail.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                  >
                    <CheckSquare
                      className={`w-4 h-4 ${detail.checkColor} shrink-0 mt-0.5`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Centralised Power BI Reporting App & Enterprise Reporting Architecture */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
          Centralised Power BI Reporting App
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          A central enterprise Power BI App was established as the single point
          of access for approved business reports, bringing together the
          reporting hierarchy through a consistent navigation experience.
        </p>

        <h5 className="font-display text-base sm:text-lg font-bold text-[#09124f] text-center mb-5">
          Enterprise Reporting Architecture
        </h5>

        <div className="grid grid-cols-1 lg:grid-cols-[215px_24px_minmax(0,1fr)_24px_250px] gap-4 lg:gap-2 items-stretch">
          {/* Box 1: Source Workspaces */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#182936] text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Source Workspaces
              </p>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Distributed ownership
              </p>
            </div>
            <div className="flex-1 p-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5 content-center">
              {SOURCE_WORKSPACES.map((ws) => (
                <div
                  key={ws.name}
                  className="bg-white border border-slate-200/90 rounded-xl px-3 py-2.5 flex items-center gap-2.5"
                >
                  <FolderKanban
                    className="w-4 h-4 text-[#182936] shrink-0"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-[#09124f] leading-tight">
                      {ws.name}
                    </p>
                    <p className="text-[10.5px] text-slate-500 mt-0.5">
                      {ws.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Connector 1 */}
          <div className="flex items-center justify-center" aria-hidden="true">
            <ArrowRight
              className="w-5 h-5 text-[#1F8A82] rotate-90 lg:rotate-0"
              strokeWidth={2.2}
            />
          </div>

          {/* Box 2: Central Reporting Workspace */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#09124f] text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Central Reporting Workspace
              </p>
              <p className="text-[11px] text-[#6EC6C1] mt-0.5">
                Approved reports &amp; connected semantic models
              </p>
            </div>

            <div className="flex-1 p-5 flex flex-col justify-center gap-4">
              <div className="bg-white border border-[#C7CFF0] rounded-xl p-4 text-center flex flex-col items-center gap-2">
                <PowerBIMark className="w-9 h-9" />
                <p className="font-display text-sm font-bold text-[#09124f] leading-tight">
                  Approved Enterprise Reports
                </p>
                <p className="text-xs text-slate-600 leading-snug max-w-[28ch]">
                  Curated dashboards prepared for executive, management and
                  operational consumption
                </p>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-xl px-4 py-3.5 flex items-center justify-center gap-3 text-center sm:text-left">
                <div className="w-9 h-9 rounded-lg bg-[#E8F6F4] flex items-center justify-center shrink-0">
                  <Layers
                    className="w-5 h-5 text-[#1F8A82]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-[#09124f] leading-tight">
                    Connected Semantic Models
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Reusable datasets governed across workspaces
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Connector 2 */}
          <div className="flex items-center justify-center" aria-hidden="true">
            <ArrowRight
              className="w-5 h-5 text-[#1F8A82] rotate-90 lg:rotate-0"
              strokeWidth={2.2}
            />
          </div>

          {/* Box 3: Enterprise Reporting App */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#1F8A82] text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Enterprise Reporting App
              </p>
              <p className="text-[11px] text-[#E8F6F4] mt-0.5">
                Single point of access
              </p>
            </div>

            <div className="flex-1 p-4 flex flex-col justify-center gap-2.5">
              {APP_LEVELS.map((item) => (
                <div
                  key={item.level}
                  className="bg-white border border-slate-200/90 rounded-xl overflow-hidden"
                >
                  <div className={`${item.accentBg} px-3 py-1.5`}>
                    <p className="font-display text-[11px] font-bold text-white leading-tight">
                      {item.level}
                    </p>
                  </div>
                  <div className="px-3 py-2 flex items-center gap-2 text-[11px] font-medium text-slate-700">
                    <Users
                      className="w-3.5 h-3.5 text-[#1F8A82] shrink-0"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>{item.audience}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mt-6">
          The architecture retained distributed ownership of business reporting
          while centralising report consumption through a dedicated enterprise
          app. Reports could reuse governed semantic models hosted across
          multiple workspaces.
        </p>
      </section>

      {/* Reporting Governance & Power BI Adoption */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
          Reporting Governance &amp; Power BI Adoption
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          To support sustainable enterprise-wide adoption, a standardised
          reporting governance framework was established covering:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
          {GOVERNANCE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#E8F6F4] flex items-center justify-center shrink-0">
                  <Icon
                    className="w-4.5 h-4.5 text-[#1F8A82]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm font-medium text-[#14253B] leading-snug pt-1">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Business Outcomes */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-5">
          Business Outcomes
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3.5">
          {BUSINESS_OUTCOMES.map((outcome) => (
            <div
              key={outcome}
              className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-snug"
            >
              <CheckSquare
                className="w-5 h-5 text-[#1F8A82] shrink-0 mt-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{outcome}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
