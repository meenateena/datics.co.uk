import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  CheckSquare,
  Database,
  Layers,
  Lock,
  Network,
  RefreshCw,
  Scaling,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';

const CHALLENGES = [
  {
    title: 'Fragmented data across multiple source systems.',
    icon: Network,
  },
  {
    title: 'Inconsistent data quality and business definitions.',
    icon: AlertTriangle,
  },
  {
    title: 'Complex and repetitive manual data transformations.',
    icon: RefreshCw,
  },
  {
    title: 'Limited scalability of existing data processing workflows.',
    icon: Scaling,
  },
  {
    title: 'Lack of centralised, trusted datasets for enterprise reporting.',
    icon: Database,
  },
  {
    title: 'Dependency on manual reporting processes.',
    icon: Layers,
  },
];

const ARCHITECTURE_LAYERS = [
  {
    stage: 'Enterprise Data Sources',
    detail: 'Databases · Business applications · APIs · Files',
    headerBg: 'bg-[#182936]',
    bodyBg: 'bg-[#F3F6F9]',
    border: 'border-slate-200',
    textColor: 'text-[#182936]',
  },
  {
    stage: 'Bronze Layer — Raw Data',
    detail: 'Data ingestion, source preservation and historical storage',
    headerBg: 'bg-[#8E4B3C]',
    bodyBg: 'bg-[#FCF4F0]',
    border: 'border-[#EAD2C8]',
    textColor: 'text-[#6E362A]',
  },
  {
    stage: 'Silver Layer — Refined Data',
    detail: 'Cleansing, validation, standardisation and integration',
    headerBg: 'bg-[#475569]',
    bodyBg: 'bg-[#F3F6FA]',
    border: 'border-[#D5DCE6]',
    textColor: 'text-[#334155]',
  },
  {
    stage: 'Gold Layer — Business-Ready Data',
    detail: 'Business logic, analytical models, aggregations and reporting datasets',
    headerBg: 'bg-[#A6780E]',
    bodyBg: 'bg-[#FEF9E8]',
    border: 'border-[#EDE0AE]',
    textColor: 'text-[#7C5908]',
  },
  {
    stage: 'Power BI & Enterprise Analytics',
    detail: 'Executive dashboards · Operational reporting · Self-service analytics',
    headerBg: 'bg-[#1F8A82]',
    bodyBg: 'bg-[#EEF7F6]',
    border: 'border-[#BCE0DC]',
    textColor: 'text-[#14615B]',
  },
];

const FOUNDATION_PILLARS = [
  { label: 'Automated orchestration', icon: Workflow },
  { label: 'Data quality', icon: Sparkles },
  { label: 'Security & governance', icon: Lock },
];

const IMPLEMENTATION_STEPS = [
  {
    number: '1',
    title: 'Discovery & Architecture Design',
    accentBorder: 'border-t-[#09124f]',
    badgeBg: 'bg-[#09124f]',
    bullets: [
      'Stakeholder engagement and business requirement analysis.',
      'Source system assessment and data exploration.',
      'Identification of reporting requirements and data dependencies.',
      'Design of a scalable Medallion Architecture.',
    ],
  },
  {
    number: '2',
    title: 'Bronze Layer — Data Ingestion',
    accentBorder: 'border-t-[#8E4B3C]',
    badgeBg: 'bg-[#8E4B3C]',
    bullets: [
      'Consolidated data from multiple source systems.',
      'Preserved raw data for traceability and reprocessing.',
      'Implemented Delta tables for reliable data storage.',
    ],
  },
  {
    number: '3',
    title: 'Silver Layer — Data Transformation',
    accentBorder: 'border-t-[#475569]',
    badgeBg: 'bg-[#475569]',
    bullets: [
      'Applied data cleansing and standardisation.',
      'Implemented data validation and deduplication.',
      'Integrated datasets across business systems.',
      'Established reusable transformation logic.',
    ],
  },
  {
    number: '4',
    title: 'Gold Layer — Business Data Modelling',
    accentBorder: 'border-t-[#A6780E]',
    badgeBg: 'bg-[#A6780E]',
    bullets: [
      'Developed business-ready datasets aligned with reporting requirements.',
      'Implemented business rules and KPI calculations.',
      'Created analytical data models optimised for Power BI consumption.',
    ],
  },
  {
    number: '5',
    title: 'Automation & Orchestration',
    accentBorder: 'border-t-[#1C5E96]',
    badgeBg: 'bg-[#1C5E96]',
    bullets: [
      'Developed reusable Databricks notebooks.',
      'Configured Databricks Jobs with scheduled execution and task dependencies.',
      'Configured service identities for automated execution.',
      'Established automated Power BI data refresh and reporting workflows.',
    ],
  },
  {
    number: '6',
    title: 'Governance & Documentation',
    accentBorder: 'border-t-[#1F8A82]',
    badgeBg: 'bg-[#1F8A82]',
    bullets: [
      'Data access and security management.',
      'Data quality and pipeline monitoring.',
      'Technical architecture and transformation documentation.',
      'Operational support and knowledge transfer.',
    ],
  },
];

const TECH_STACK = [
  { technology: 'Databricks', purpose: 'Data engineering and processing' },
  { technology: 'Delta Lake', purpose: 'Reliable data storage' },
  { technology: 'PySpark & SQL', purpose: 'Data transformation' },
  {
    technology: 'Databricks Workflows',
    purpose: 'Pipeline automation and orchestration',
  },
  { technology: 'Power BI', purpose: 'Enterprise analytics and reporting' },
];

const BUSINESS_VALUE = [
  {
    title: 'Trusted Data',
    description: 'Consistent and validated enterprise datasets.',
    icon: ShieldCheck,
  },
  {
    title: 'End-to-End Automation',
    description: 'Reduced dependency on manual data processing.',
    icon: Workflow,
  },
  {
    title: 'Scalable Architecture',
    description: 'A flexible foundation for growing analytical requirements.',
    icon: Scaling,
  },
  {
    title: 'Improved Governance',
    description: 'Greater data consistency, security and traceability.',
    icon: Lock,
  },
];

function DatabricksMark({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 5L34 12.8L20 20.6L6 12.8L20 5Z"
        fill="#FF3621"
        stroke="#FF3621"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M6 19.6L20 27.4L34 19.6"
        stroke="#FF3621"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 26.8L20 34.6L34 26.8"
        stroke="#C42515"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PowerBIMark({ className = 'w-3 h-3 shrink-0' }: { className?: string }) {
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

export function DatabricksMedallionIllustration({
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
      aria-label="Diagram showing Enterprise Data Sources processed through Databricks Delta Lake Bronze, Silver and Gold layers into Power BI analytics"
    >
      <div className="flex items-stretch gap-1.5">
        {/* Left track: Sources -> Delta Lake Medallion stack + brace */}
        <div className="flex-[2.05] min-w-0 flex flex-col">
          <div className="flex items-center gap-1.5">
            {/* Sources mini card */}
            <div
              className={`w-[36%] min-w-0 ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
            >
              <div className="bg-[#182936] px-1.5 py-1.5 text-center border-b border-black/10">
                <span className="font-display text-[11px] font-bold text-white tracking-[0.01em] leading-none block">
                  Sources
                </span>
              </div>
              <div className="flex-1 bg-[#F3F6F9] px-1.5 py-2 flex flex-col items-center justify-between">
                <Database
                  className="w-5 h-5 text-[#182936] shrink-0"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <div className="w-full space-y-1">
                  <div className="h-[3px] w-full rounded-full bg-slate-300" />
                  <div className="h-[3px] w-3/4 mx-auto rounded-full bg-slate-300" />
                </div>
                <span className="font-display text-[10px] font-bold text-[#334155] leading-none whitespace-nowrap">
                  APIs · Files
                </span>
              </div>
            </div>

            <ArrowRight
              className="w-3.5 h-3.5 text-[#6EC6C1] shrink-0"
              strokeWidth={2.5}
              aria-hidden="true"
            />

            {/* Delta Lake Medallion stack card */}
            <div
              className={`flex-1 min-w-0 ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
            >
              <div className="bg-[#09124f] px-1.5 py-1.5 border-b border-white/10 flex items-center justify-center gap-1">
                <DatabricksMark className="w-3.5 h-3.5 shrink-0" />
                <span className="font-display text-[11px] font-bold text-white tracking-[0.01em] leading-none whitespace-nowrap">
                  Delta Lake
                </span>
              </div>
              <div className="flex-1 p-1.5 flex flex-col justify-between gap-1">
                {[
                  { label: 'Bronze', sub: 'Raw', bg: 'bg-[#FDF4F0]', badge: 'bg-[#8E4B3C]', text: 'text-[#6E362A]' },
                  { label: 'Silver', sub: 'Refined', bg: 'bg-[#F3F6FA]', badge: 'bg-[#475569]', text: 'text-[#334155]' },
                  { label: 'Gold', sub: 'Ready', bg: 'bg-[#FEF9E8]', badge: 'bg-[#A6780E]', text: 'text-[#7C5908]' },
                ].map((tier) => (
                  <div
                    key={tier.label}
                    className={`${tier.bg} flex-1 rounded-[4px] px-1.5 flex items-center justify-between gap-1`}
                  >
                    <span className="inline-flex items-center gap-1 min-w-0">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${tier.badge} shrink-0`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-display text-[10px] font-bold leading-none ${tier.text}`}
                      >
                        {tier.label}
                      </span>
                    </span>
                    <span className="text-[9.5px] font-medium text-slate-500 leading-none whitespace-nowrap">
                      {tier.sub}
                    </span>
                  </div>
                ))}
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
            <div className="h-[16px] inline-flex items-center justify-center gap-1.5">
              <DatabricksMark className="w-4 h-4 shrink-0" />
              <span className="font-display text-[11.5px] font-semibold text-white tracking-[0.01em] leading-none">
                Databricks
              </span>
            </div>
            <p className="h-[14px] flex items-center justify-center text-[10.5px] font-medium text-slate-200 tracking-[0.01em] leading-none mt-[2px] whitespace-nowrap">
              Workflows &amp; Delta Lake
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

        {/* Right track: Power BI Analytics card */}
        <div className="flex-[1.15] min-w-0 flex flex-col">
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
                {[48, 70, 58, 94, 74].map((pct, i) => (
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
              Analytics
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DatabricksMedallionCaseStudyContent() {
  return (
    <div className="bg-white text-slate-700">
      {/* Case Study Overview */}
      <section className="px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-3">
          Case Study Overview
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
          <p>
            An enterprise organisation required a modern data architecture to
            consolidate information from multiple business systems, improve data
            quality and establish a reliable foundation for enterprise analytics
            and Power BI reporting.
          </p>
          <p>
            Datics designed and implemented a Databricks-based Medallion
            Architecture, introducing structured data processing, automated
            transformation pipelines and reporting-ready datasets.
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

      {/* Our Solution: Three-Layer Medallion Architecture */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
          Our Solution
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          Datics implemented a three-layer Medallion Architecture using
          Databricks and Delta Lake, enabling progressive improvement in data
          quality, structure and business usability.
        </p>

        {/* Clean stacked Medallion Flow */}
        <div className="max-w-3xl mx-auto">
          {ARCHITECTURE_LAYERS.map((layer, idx) => (
            <div key={layer.stage} className="flex flex-col items-stretch">
              <div
                className={`rounded-xl border ${layer.border} ${layer.bodyBg} overflow-hidden flex flex-col sm:flex-row sm:items-stretch`}
              >
                <div
                  className={`${layer.headerBg} text-white px-4 py-3 sm:w-[270px] shrink-0 flex items-center`}
                >
                  <p className="font-display text-sm font-bold leading-snug">
                    {layer.stage}
                  </p>
                </div>
                <div className="flex-1 px-4 py-3 flex items-center">
                  <p
                    className={`text-sm font-medium leading-snug ${layer.textColor}`}
                  >
                    {layer.detail}
                  </p>
                </div>
              </div>
              {idx < ARCHITECTURE_LAYERS.length - 1 && (
                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown
                    className="w-4 h-4 text-[#1F8A82]"
                    strokeWidth={2.2}
                  />
                </div>
              )}
            </div>
          ))}

          {/* Cross-cutting platform foundation strip */}
          <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {FOUNDATION_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 flex items-center justify-center gap-2 text-xs sm:text-[13px] font-semibold text-[#09124f]"
                >
                  <Icon
                    className="w-4 h-4 text-[#1F8A82] shrink-0"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span>{pillar.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Implementation Approach (6 steps) */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-6">
          Implementation Approach
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {IMPLEMENTATION_STEPS.map((step) => (
            <div
              key={step.number}
              className={`bg-[#FAFBFD] border border-slate-200 border-t-[3px] ${step.accentBorder} rounded-xl p-5 flex flex-col`}
            >
              <div className="flex items-start gap-3 mb-3.5">
                <span
                  className={`${step.badgeBg} w-6 h-6 rounded-md text-white font-display text-xs font-bold flex items-center justify-center shrink-0 mt-0.5`}
                >
                  {step.number}
                </span>
                <h5 className="font-display text-[15px] font-bold text-[#14253B] leading-snug">
                  {step.title}
                </h5>
              </div>
              <ul className="space-y-2.5 flex-1">
                {step.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-sm text-slate-700 leading-snug"
                  >
                    <CheckSquare
                      className="w-4 h-4 text-[#1F8A82] shrink-0 mt-0.5"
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

      {/* Technology Stack & Business Value */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Technology Stack Table */}
          <div className="lg:col-span-6">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-5">
              Technology Stack
            </h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#09124f] text-white">
                    <th className="py-2.5 px-4 font-display text-xs font-bold uppercase tracking-[0.08em]">
                      Technology
                    </th>
                    <th className="py-2.5 px-4 font-display text-xs font-bold uppercase tracking-[0.08em]">
                      Purpose
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {TECH_STACK.map((row, idx) => (
                    <tr
                      key={row.technology}
                      className={idx % 2 === 1 ? 'bg-[#FAFBFD]' : 'bg-white'}
                    >
                      <td className="py-3 px-4 font-display text-sm font-bold text-[#09124f] whitespace-nowrap">
                        {row.technology}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Business Value */}
          <div className="lg:col-span-6 pt-6 border-t border-slate-200 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-10">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-5">
              Business Value
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BUSINESS_VALUE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-slate-200 rounded-xl p-4"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#E8F6F4] flex items-center justify-center mb-3">
                      <Icon
                        className="w-4.5 h-4.5 text-[#1F8A82]"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </div>
                    <h5 className="font-display text-sm font-bold text-[#09124f]">
                      {item.title}
                    </h5>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="px-4 py-6 sm:px-6 lg:px-10 bg-[#F4F6FD] border-b border-[#D9E0F5]">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#09124f] tracking-tight mb-1.5">
          Conclusion
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify max-w-4xl">
          Datics transformed fragmented data processing into a structured,
          scalable and automated enterprise data platform. The Medallion
          Architecture established a strong foundation for reliable business
          intelligence, advanced analytics and future data modernisation
          initiatives.
        </p>
      </section>
    </div>
  );
}
