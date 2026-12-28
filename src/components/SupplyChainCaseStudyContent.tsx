import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckSquare,
  Clock,
  Database,
  FileSpreadsheet,
  FolderSync,
  History,
  LayoutGrid,
  RefreshCw,
} from 'lucide-react';

const CHALLENGES = [
  {
    title: 'Resource-intensive recurring reporting processes.',
    icon: Clock,
  },
  {
    title: 'Fragmented data across multiple sources.',
    icon: FileSpreadsheet,
  },
  {
    title: 'Complex business calculations maintained within spreadsheets.',
    icon: Calculator,
  },
  {
    title: 'Manual consolidation and reporting updates.',
    icon: RefreshCw,
  },
  {
    title: 'Limited historical reporting capabilities.',
    icon: History,
  },
  {
    title: 'Risk of human error and inconsistent reporting.',
    icon: AlertTriangle,
  },
  {
    title: 'Lack of a centralised reporting environment.',
    icon: LayoutGrid,
  },
];

const PHASE_1_POINTS = [
  {
    label: 'Centralised Data Storage',
    detail: 'Establishing a structured SharePoint repository for source data.',
  },
  {
    label: 'Data Integration',
    detail:
      'Consolidating multiple data sources into a centralised reporting model.',
  },
  {
    label: 'Business Logic Automation',
    detail:
      'Migrating spreadsheet-based calculations into Power Query and DAX.',
  },
  {
    label: 'Historical Data Retention',
    detail: 'Preserving historical datasets to support trend analysis.',
  },
  {
    label: 'Interactive Reporting',
    detail: 'Developing consolidated Power BI reports.',
  },
  {
    label: 'Scheduled Refresh',
    detail: 'Automating recurring reporting updates.',
  },
  {
    label: 'Report Distribution',
    detail:
      'Providing controlled access through a centralised Power BI App.',
  },
  {
    label: 'Quality Assurance',
    detail: 'Validating data consistency and reporting accuracy.',
  },
];

const PHASE_2_POINTS = [
  {
    label: 'Centralised Database',
    detail: 'Transitioning towards a structured, database-driven architecture.',
  },
  {
    label: 'Data Pipeline Automation',
    detail:
      'Reducing dependency on manual data collection through source-system integration.',
  },
  {
    label: 'Connection Migration',
    detail:
      'Transitioning existing reporting connections to database-managed data.',
  },
  {
    label: 'Enhanced Data Governance',
    detail: 'Strengthening data quality, integrity, consistency and traceability.',
  },
  {
    label: 'End-to-End Automation',
    detail:
      'Streamlining data ingestion, transformation and reporting refresh.',
  },
  {
    label: 'Scalable Architecture',
    detail: 'Supporting evolving business and analytical requirements.',
  },
];

const EXPECTED_IMPACT = [
  'Reduced manual reporting effort.',
  'Improved operational efficiency.',
  'Enhanced data accuracy and consistency.',
  'Centralised access to business information.',
  'Improved historical reporting capabilities.',
  'Reduced dependency on spreadsheet-based processes.',
  'Scalable and maintainable reporting architecture.',
];

function PowerBIMark({ className = 'w-11 h-11 shrink-0' }: { className?: string }) {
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

function SharePointMark({ className = 'w-11 h-11 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="24" cy="14" r="9.5" fill="#036C70" />
      <circle cx="29" cy="25" r="7.5" fill="#1A9BA1" />
      <circle cx="21" cy="29.5" r="6" fill="#37C6D0" />
      <rect x="4" y="12" width="18" height="18" rx="3" fill="#038387" />
      <text
        x="13"
        y="25.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        S
      </text>
    </svg>
  );
}

function PowerQueryMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-11 h-11 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="6"
        width="24"
        height="28"
        rx="3"
        fill="#E8F4ED"
        stroke="#107C41"
        strokeWidth="2"
      />
      <path
        d="M4 9C4 7.34315 5.34315 6 7 6H25C26.6569 6 28 7.34315 28 9V13H4V9Z"
        fill="#107C41"
      />
      <line x1="4" y1="20" x2="28" y2="20" stroke="#A7D7BD" strokeWidth="1.4" />
      <line x1="4" y1="27" x2="28" y2="27" stroke="#A7D7BD" strokeWidth="1.4" />
      <line x1="14" y1="13" x2="14" y2="34" stroke="#A7D7BD" strokeWidth="1.4" />
      <circle cx="27.5" cy="26.5" r="9" fill="#21A366" />
      <path
        d="M31.6 25.5C31.1 23.4 29.2 22 27 22C24.5 22 22.5 24 22.5 26.5C22.5 29 24.5 31 27 31C28.8 31 30.4 29.9 31.1 28.4"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M29.4 25.6H32.1V22.9"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DaxMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-11 h-11 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="4" y="5" width="32" height="30" rx="6" fill="#09124f" />
      <rect x="4" y="29" width="32" height="6" rx="2" fill="#F2C811" />
      <text
        x="20"
        y="21.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="0.04em"
      >
        DAX
      </text>
    </svg>
  );
}

export function SupplyChainIllustration({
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
      aria-label="Diagram transforming supply chain reporting through Phase 1 SharePoint and Phase 2 Database into a centralised Power BI platform"
    >
      <div className="flex items-stretch gap-1.5">
        {/* Left track: Phase 1 (SharePoint) -> Phase 2 (Database) + curly brace */}
        <div className="flex-[2.05] min-w-0 flex flex-col">
          <div className="flex items-center gap-1.5">
            {/* SharePoint card */}
            <div
              className={`flex-1 min-w-0 ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
            >
              <div className="bg-[#1F8A82] px-1.5 py-1.5 text-center border-b border-black/10">
                <span className="font-display text-[11px] font-bold text-white tracking-[0.01em] leading-none block">
                  Phase 1
                </span>
              </div>
              <div className="flex-1 bg-[#F1F8F7] px-2 py-2 flex flex-col items-center justify-between">
                <FolderSync
                  className="w-5 h-5 text-[#1F8A82] shrink-0"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <div className="w-full space-y-1">
                  <div className="h-[3px] w-full rounded-full bg-[#B5DBD6]" />
                  <div className="h-[3px] w-3/4 mx-auto rounded-full bg-[#B5DBD6]" />
                </div>
                <span className="font-display text-[10px] font-bold text-[#14615B] leading-none whitespace-nowrap">
                  SharePoint
                </span>
              </div>
            </div>

            <ArrowRight
              className="w-3.5 h-3.5 text-[#6EC6C1] shrink-0"
              strokeWidth={2.5}
              aria-hidden="true"
            />

            {/* Database card */}
            <div
              className={`flex-1 min-w-0 ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
            >
              <div className="bg-[#1C5E96] px-1.5 py-1.5 text-center border-b border-black/10">
                <span className="font-display text-[11px] font-bold text-white tracking-[0.01em] leading-none block">
                  Phase 2
                </span>
              </div>
              <div className="flex-1 bg-[#F0F5FA] px-2 py-2 flex flex-col items-center justify-between">
                <Database
                  className="w-5 h-5 text-[#1C5E96] shrink-0"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <div className="w-full space-y-1">
                  <div className="h-[3px] w-full rounded-full bg-[#BBD4EA]" />
                  <div className="h-[3px] w-3/4 mx-auto rounded-full bg-[#BBD4EA]" />
                </div>
                <span className="font-display text-[10px] font-bold text-[#154975] leading-none whitespace-nowrap">
                  Database
                </span>
              </div>
            </div>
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
              2-Phase Roadmap
            </p>
            <p className="h-[14px] flex items-center justify-center text-[10.5px] font-medium text-slate-200 tracking-[0.01em] leading-none mt-[2px] whitespace-nowrap">
              SharePoint · Database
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

        {/* Right track: Power BI App card */}
        <div className="flex-[1.2] min-w-0 flex flex-col">
          <div
            className={`w-full ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
          >
            <div className="bg-[#EDF2F8] px-2 py-1.5 border-b border-slate-200/80 flex items-center justify-center gap-1">
              <PowerBIMark className="w-3 h-3 shrink-0" />
              <span className="font-display text-[11px] font-bold text-[#09124f] tracking-[0.01em] leading-none whitespace-nowrap">
                Power BI
              </span>
            </div>
            <div className="flex-1 p-2 flex flex-col justify-between gap-2">
              <div className="grid grid-cols-2 gap-1.5">
                <div className="rounded-[3px] bg-[#F1F7F6] border-t-2 border-[#1F8A82] px-1 py-1">
                  <div className="h-[3px] w-3/4 rounded-full bg-[#1F8A82]/55" />
                </div>
                <div className="rounded-[3px] bg-[#F2F5FC] border-t-2 border-[#09124f] px-1 py-1">
                  <div className="h-[3px] w-3/4 rounded-full bg-[#09124f]/45" />
                </div>
              </div>
              <div className="flex-1 flex items-end gap-[3px] min-h-0 border-b border-slate-200 pb-[1px]">
                {[56, 78, 48, 92, 68].map((pct, i) => (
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

          <div
            className={`${
              compact ? 'h-[52px] pt-[18px]' : 'mt-2'
            } flex items-start justify-center`}
          >
            <p className="h-[16px] flex items-center justify-center font-display text-[11.5px] font-semibold text-white tracking-[0.01em] leading-none whitespace-nowrap">
              Power BI App
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SupplyChainCaseStudyContent() {
  return (
    <div className="bg-white text-slate-700">
      {/* Case Study Overview */}
      <section className="px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-3">
          Case Study Overview
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
          <p>
            An organisation operating within the supply chain and logistics
            sector relied on multiple Excel-based reporting processes to monitor
            business performance and support operational decision-making.
          </p>
          <p>
            The objective was to streamline reporting, reduce manual
            intervention and establish a centralised, scalable Power BI
            reporting platform.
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

      {/* Our Solution: Two-Phase Transformation Roadmap */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
          Our Solution
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          Datics Analytics designed a two-phase transformation roadmap to
          simplify reporting processes, centralise data management and establish
          a foundation for end-to-end reporting automation.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Phase 1 */}
          <div className="bg-white border border-[#CFE3E0] rounded-xl overflow-hidden flex flex-col">
            <div className="bg-[#1F8A82] text-white px-5 py-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#D8F2EE]">
                Phase 1
              </p>
              <h5 className="font-display text-base sm:text-[17px] font-bold leading-snug mt-0.5">
                SharePoint Integration and Reporting Automation
              </h5>
            </div>
            <ul className="p-5 space-y-3 flex-1">
              {PHASE_1_POINTS.map((point) => (
                <li
                  key={point.label}
                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                >
                  <CheckSquare
                    className="w-4 h-4 text-[#1F8A82] shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#14253B]">
                      {point.label}:
                    </strong>{' '}
                    {point.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Phase 2 */}
          <div className="bg-white border border-[#D5E3F1] rounded-xl overflow-hidden flex flex-col">
            <div className="bg-[#1C5E96] text-white px-5 py-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#D5E8FA]">
                Phase 2
              </p>
              <h5 className="font-display text-base sm:text-[17px] font-bold leading-snug mt-0.5">
                Database Integration and Advanced Automation
              </h5>
            </div>
            <ul className="p-5 space-y-3 flex-1">
              {PHASE_2_POINTS.map((point) => (
                <li
                  key={point.label}
                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                >
                  <CheckSquare
                    className="w-4 h-4 text-[#1C5E96] shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#14253B]">
                      {point.label}:
                    </strong>{' '}
                    {point.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Expected Business Impact & Technology Stack */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-5">
              Expected Business Impact
            </h4>
            <ul className="space-y-3">
              {EXPECTED_IMPACT.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                >
                  <CheckSquare
                    className="w-5 h-5 text-[#1F8A82] shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 pt-6 border-t border-slate-200 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-10">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-6">
              Technology Stack
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-6">
              <div className="flex flex-col items-center text-center">
                <div className="mb-2">
                  <PowerBIMark />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  Microsoft Power BI
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Interactive reporting
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-2">
                  <SharePointMark />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  SharePoint
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Source repository
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-2">
                  <PowerQueryMark />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  Power Query
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Data integration
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-2">
                  <DaxMark />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  DAX
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Business calculations
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-xl bg-[#EEF4FA] flex items-center justify-center mb-2">
                  <Database
                    className="w-6 h-6 text-[#1C5E96]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  Database Integration
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Centralised storage
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Narrative Strip */}
      <section className="px-4 py-6 sm:px-6 lg:px-10 bg-[#F4F6FD] border-b border-[#D9E0F5]">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#09124f] tracking-tight mb-1.5">
          From Manual Reporting to Enterprise Analytics
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify max-w-4xl">
          Datics Analytics helps organisations transform fragmented reporting
          processes into centralised, governed and scalable analytics solutions,
          enabling business teams to focus on insights rather than manual data
          preparation.
        </p>
      </section>
    </div>
  );
}
