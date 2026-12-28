import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  CheckSquare,
  Clock,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  ShieldCheck,
  Table2,
  Target,
  Users,
  Workflow,
} from 'lucide-react';

const CHALLENGES = [
  {
    title: 'Establishing consistent KPI definitions across business functions.',
    icon: Target,
  },
  {
    title: 'Understanding complex source data structures and relationships.',
    icon: Table2,
  },
  {
    title:
      'Translating business requirements into technical reporting solutions.',
    icon: Layers,
  },
  {
    title: 'Preparing reliable and reusable reporting datasets.',
    icon: Database,
  },
  {
    title: 'Establishing a scalable and maintainable data architecture.',
    icon: GitBranch,
  },
  {
    title: 'Automating data processing and Power BI refreshes.',
    icon: Clock,
  },
  {
    title:
      'Reducing dependency on individual user accounts for production workloads.',
    icon: KeyRound,
  },
];

const DELIVERY_STEPS = [
  {
    num: '01',
    title: 'Business Discovery',
    detail: 'Stakeholder engagement · Requirements · KPIs',
  },
  {
    num: '02',
    title: 'Data Exploration',
    detail: 'Data profiling · Analysis · Source mapping',
  },
  {
    num: '03',
    title: 'Data Engineering',
    detail: 'Bronze · Silver · Gold layers',
  },
  {
    num: '04',
    title: 'Workflow Automation',
    detail: 'Databricks Jobs · Service accounts',
  },
  {
    num: '05',
    title: 'Power BI Development',
    detail: 'Semantic modelling · Executive dashboards',
  },
  {
    num: '06',
    title: 'Production Reporting',
    detail: 'Automated refresh · Monitoring',
  },
];

const MEDALLION_LAYERS = [
  {
    name: 'Bronze Layer',
    subtitle: 'Raw source data',
    headerBg: 'bg-[#8E4B3C]',
    cardBorder: 'border-[#E9D1C9]',
    itemBg: 'bg-[#FCF2EE]',
    items: [
      'Source Ingestion',
      'Raw Data Retention',
      'Metadata Capture',
      'Data Traceability',
    ],
    connector: 'Transformation notebooks',
  },
  {
    name: 'Silver Layer',
    subtitle: 'Cleansed and standardised data',
    headerBg: 'bg-[#475569]',
    cardBorder: 'border-[#CBD5E1]',
    itemBg: 'bg-[#F1F5F9]',
    items: [
      'Data Cleansing',
      'Deduplication',
      'Standardisation',
      'Data Integration',
    ],
    connector: 'Business transformation notebooks',
  },
  {
    name: 'Gold Layer',
    subtitle: 'Business-ready reporting data',
    headerBg: 'bg-[#9A7110]',
    cardBorder: 'border-[#EEDFA9]',
    itemBg: 'bg-[#FEF9E7]',
    items: [
      'Business Logic',
      'Reporting Tables',
      'KPI Preparation',
      'Analytical Optimisation',
    ],
    connector: '',
  },
];

const MEDALLION_TABLE = [
  {
    layer: 'Bronze',
    purpose:
      'Retain raw source data with minimal transformation, supporting traceability and reprocessing.',
    badgeColor: 'text-[#8E4B3C]',
  },
  {
    layer: 'Silver',
    purpose:
      'Cleanse, standardise, validate and integrate data into reusable datasets.',
    badgeColor: 'text-[#334155]',
  },
  {
    layer: 'Gold',
    purpose:
      'Apply business rules and prepare curated datasets optimised for Power BI reporting.',
    badgeColor: 'text-[#9A7110]',
  },
];

const DOC_TABLE = [
  {
    doc: 'Business Requirements',
    coverage: 'Stakeholder requirements and reporting objectives',
  },
  {
    doc: 'KPI Catalogue',
    coverage: 'Business definitions and calculation methodologies',
  },
  {
    doc: 'Solution Architecture',
    coverage: 'End-to-end technical design',
  },
  {
    doc: 'Data Dictionary',
    coverage: 'Table structures and column definitions',
  },
  {
    doc: 'Source-to-Target Mapping',
    coverage: 'Data mappings and transformation rules',
  },
  {
    doc: 'Notebook Documentation',
    coverage: 'Processing logic and dependencies',
  },
  {
    doc: 'Job Configuration',
    coverage: 'Execution schedules and service accounts',
  },
  {
    doc: 'Power BI Documentation',
    coverage: 'Semantic model, relationships and measures',
  },
  {
    doc: 'Testing and Validation',
    coverage: 'Data reconciliation and KPI validation',
  },
  {
    doc: 'Operational Runbook',
    coverage: 'Monitoring, troubleshooting and support',
  },
];

const BUSINESS_IMPACT = [
  {
    title: 'Trusted Business Insights',
    description: 'Consistent KPIs and reliable reporting datasets.',
  },
  {
    title: 'Reporting Automation',
    description: 'Automated data processing and scheduled refreshes.',
  },
  {
    title: 'Executive Visibility',
    description: 'Consolidated business performance monitoring.',
  },
  {
    title: 'Scalable Architecture',
    description: 'Reusable and maintainable medallion layers.',
  },
  {
    title: 'Operational Continuity',
    description: 'Reduced dependency on individual user accounts.',
  },
  {
    title: 'Simplified Maintenance',
    description: 'Structured notebooks and centralised business logic.',
  },
];

function DatabricksLogo({ className = 'w-11 h-11 shrink-0' }: { className?: string }) {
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

function SqlLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-11 h-11 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="20" cy="10" rx="13" ry="5" fill="#1C5E96" />
      <path
        d="M7 10V20C7 22.76 12.82 25 20 25C27.18 25 33 22.76 33 20V10C33 12.76 27.18 15 20 15C12.82 15 7 12.76 7 10Z"
        fill="#2C7BB6"
      />
      <path
        d="M7 20V30C7 32.76 12.82 35 20 35C27.18 35 33 32.76 33 30V20C33 22.76 27.18 25 20 25C12.82 25 7 22.76 7 20Z"
        fill="#09124f"
      />
      <text
        x="20"
        y="30.5"
        textAnchor="middle"
        fill="#6EC6C1"
        fontSize="8.5"
        fontWeight="800"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        SQL
      </text>
    </svg>
  );
}

function PowerBILogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-11 h-11 shrink-0"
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

export function EnterpriseWarehouseIllustration({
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
      aria-label="Diagram transforming enterprise data through Databricks Bronze, Silver and Gold medallion layers into Power BI executive reporting"
    >
      <div className="flex items-stretch gap-1 sm:gap-1.5">
        {/* Left track: Bronze / Silver / Gold + crisp curly brace + Databricks label */}
        <div className="flex-[3.1] min-w-0 flex flex-col">
          <div className="flex items-center gap-1 sm:gap-1.5">
            {[
              {
                label: 'Bronze',
                stage: 'Raw',
                cardBg: 'bg-white',
                tintBg: 'bg-[#FDF4F0]',
                headerBg: 'bg-[#8E4B3C]',
                iconColor: 'text-[#8E4B3C]',
                accentBg: 'bg-[#E3BCB0]',
                ring: 'ring-[#8E4B3C]/20',
                labelColor: 'text-[#6E362A]',
              },
              {
                label: 'Silver',
                stage: 'Clean',
                cardBg: 'bg-white',
                tintBg: 'bg-[#F3F6FA]',
                headerBg: 'bg-[#475569]',
                iconColor: 'text-[#475569]',
                accentBg: 'bg-[#C4CFDC]',
                ring: 'ring-[#475569]/20',
                labelColor: 'text-[#334155]',
              },
              {
                label: 'Gold',
                stage: 'Ready',
                cardBg: 'bg-white',
                tintBg: 'bg-[#FEF9E8]',
                headerBg: 'bg-[#A6780E]',
                iconColor: 'text-[#A6780E]',
                accentBg: 'bg-[#E8CE7A]',
                ring: 'ring-[#A6780E]/20',
                labelColor: 'text-[#7C5908]',
              },
            ].map((tier, idx) => (
              <div key={tier.label} className="contents">
                <div
                  className={`flex-1 min-w-0 ${heightClass} ${tier.cardBg} rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ${tier.ring}`}
                >
                  <div
                    className={`${tier.headerBg} px-1 py-1.5 text-center border-b border-black/10`}
                  >
                    <span className="font-display text-[11px] font-bold text-white tracking-[0.01em] leading-none block">
                      {tier.label}
                    </span>
                  </div>
                  <div
                    className={`flex-1 ${tier.tintBg} px-1.5 py-2 flex flex-col items-center justify-between`}
                  >
                    <Database
                      className={`w-5 h-5 ${tier.iconColor} shrink-0`}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <div className="w-full space-y-1">
                      <div className={`h-[3px] w-full rounded-full ${tier.accentBg}`} />
                      <div className={`h-[3px] w-3/4 mx-auto rounded-full ${tier.accentBg}`} />
                    </div>
                    <span
                      className={`font-display text-[10px] font-bold tracking-[0.02em] leading-none ${tier.labelColor}`}
                    >
                      {tier.stage}
                    </span>
                  </div>
                </div>
                {idx < 2 && (
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#6EC6C1] shrink-0"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                )}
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

          {/* Databricks icon & crisp caption centered under brace tip */}
          <div
            className={`${
              compact ? 'h-[34px]' : 'mt-0.5'
            } flex flex-col items-center justify-start text-center leading-none`}
          >
            <div className="h-[16px] inline-flex items-center justify-center gap-1.5">
              <DatabricksLogo className="w-4 h-4 shrink-0" />
              <span className="font-display text-[11.5px] font-semibold text-white tracking-[0.01em] leading-none">
                Databricks
              </span>
            </div>
            <p className="h-[14px] flex items-center justify-center text-[10.5px] font-medium text-slate-200 tracking-[0.01em] leading-none mt-[2px] whitespace-nowrap">
              Medallion Architecture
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

        {/* Right track: Power BI card + Fabric Apps caption */}
        <div className="flex-[1.2] min-w-0 flex flex-col">
          <div
            className={`w-full ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
          >
            <div className="bg-[#EDF2F8] px-2 py-1.5 border-b border-slate-200/80 flex items-center justify-center gap-1">
              <svg
                viewBox="0 0 40 40"
                className="w-3 h-3 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <rect x="23" y="4" width="11" height="32" rx="2.5" fill="#E6AD10" />
                <rect x="14.5" y="12" width="11" height="24" rx="2.5" fill="#F2C811" />
                <rect x="6" y="20" width="11" height="16" rx="2.5" fill="#F9E589" />
              </svg>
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
                {[42, 64, 78, 96, 72].map((pct, i) => (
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
              Fabric Apps
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EnterpriseWarehouseCaseStudyContent() {
  return (
    <div className="bg-white text-slate-700">
      {/* Unboxed Project Facts Bar */}
      <div className="px-4 py-4 sm:px-6 lg:px-10 bg-[#F4F6FD] border-b border-[#D9E0F5]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1F8A82]">
              Project scope
            </p>
            <p className="font-display text-sm sm:text-[15px] font-bold text-[#09124f] mt-0.5">
              End-to-End Analytics
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1F8A82]">
              Data platform
            </p>
            <p className="font-display text-sm sm:text-[15px] font-bold text-[#09124f] mt-0.5">
              Databricks
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1F8A82]">
              Reporting platform
            </p>
            <p className="font-display text-sm sm:text-[15px] font-bold text-[#09124f] mt-0.5">
              Microsoft Power BI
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
            An enterprise organisation required a scalable and reliable business
            intelligence solution to monitor executive-level KPIs and provide
            senior leadership with a consolidated view of business performance.
          </p>
          <p>
            Datics Analytics delivered an end-to-end analytics solution covering
            stakeholder engagement, requirements analysis, KPI definition, data
            exploration, data engineering, Power BI development and production
            automation.
          </p>
          <p>
            The solution leveraged Databricks medallion architecture to
            transform complex source data into business-ready datasets, enabling
            consistent and trusted executive reporting.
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

      {/* Our Solution & End-to-End Solution Delivery */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
          Our Solution
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          Datics Analytics adopted a structured implementation approach,
          combining business analysis, data engineering, business intelligence
          and workflow automation.
        </p>

        <h5 className="font-display text-base sm:text-lg font-bold text-[#09124f] mb-4">
          End-to-End Solution Delivery
        </h5>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DELIVERY_STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col gap-1.5"
            >
              <span className="font-mono tabular-nums text-xs font-semibold text-[#1F8A82]">
                {step.num}
              </span>
              <p className="font-display text-[15px] font-bold text-[#09124f]">
                {step.title}
              </p>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 1: Stakeholder Engagement */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#14253B] tracking-tight mb-2">
          1. Stakeholder Engagement and Requirements Analysis
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-5">
          We worked closely with business stakeholders and technical teams to
          understand strategic objectives, reporting expectations and business
          performance measures.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1F8A82] mb-3">
              Key activities included
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              {[
                'Conducting stakeholder workshops and discovery sessions.',
                'Gathering and analysing business requirements.',
                'Defining executive-level KPIs and calculation methodologies.',
                'Identifying reporting dimensions and data requirements.',
                'Translating business requirements into technical specifications.',
              ].map((activity) => (
                <li key={activity} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#1F8A82] shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-4 sm:p-5">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
              <div className="flex-1 grid grid-cols-1 gap-2">
                {['Executives', 'Business Teams', 'Technical Teams'].map(
                  (label) => (
                    <div
                      key={label}
                      className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-center text-xs sm:text-sm font-semibold text-[#09124f] flex items-center justify-center gap-2"
                    >
                      <Users
                        className="w-3.5 h-3.5 text-[#1F8A82] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </div>
                  )
                )}
              </div>

              <ArrowRight
                className="w-5 h-5 text-[#1F8A82] shrink-0 mx-auto rotate-90 md:rotate-0"
                aria-hidden="true"
              />

              <div className="flex-1 bg-[#09124f] text-white rounded-lg px-4 py-5 text-center">
                <p className="font-display text-sm font-bold leading-snug">
                  Stakeholder Workshops &amp; Business Analysis
                </p>
              </div>

              <ArrowRight
                className="w-5 h-5 text-[#1F8A82] shrink-0 mx-auto rotate-90 md:rotate-0"
                aria-hidden="true"
              />

              <div className="flex-1 grid grid-cols-1 gap-2">
                {[
                  'Business Requirements',
                  'KPI Definitions',
                  'Technical Specifications',
                ].map((label) => (
                  <div
                    key={label}
                    className="bg-[#E8F6F4] border border-[#BDE4DF] rounded-lg px-3 py-2.5 text-center text-xs sm:text-sm font-semibold text-[#0B5A53]"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mt-5">
          This ensured that the reporting solution was aligned with business
          objectives and supported meaningful executive decision-making.
        </p>
      </section>

      {/* Section 2: KPI Definition & Data Exploration */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#14253B] tracking-tight mb-2">
          2. KPI Definition and Data Exploration
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          <p>
            A comprehensive data exploration exercise was undertaken within
            Databricks to assess source data availability, quality, structure
            and suitability for reporting.
          </p>
          <p>
            The process included data profiling, relationship analysis,
            identification of data quality issues, source-to-target mapping and
            defining transformation requirements.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
          <div className="flex flex-col items-center gap-3">
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                'Transactional Data',
                'Reference Data',
                'Business Targets',
              ].map((src) => (
                <div
                  key={src}
                  className="bg-[#F4F6FD] border border-[#D4DCF5] rounded-lg px-3 py-2.5 text-center text-xs font-semibold text-[#09124f]"
                >
                  {src}
                </div>
              ))}
            </div>

            <ArrowDown className="w-4 h-4 text-[#1F8A82]" aria-hidden="true" />

            <div className="w-full bg-[#09124f] text-white rounded-xl p-4">
              <p className="font-display text-sm font-bold text-center mb-3 text-[#6EC6C1]">
                Databricks Data Exploration
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'Data Profiling',
                  'Quality Assessment',
                  'Relationship Analysis',
                  'Business Validation',
                ].map((item) => (
                  <div
                    key={item}
                    className="bg-white/10 rounded-lg px-3 py-2 text-center text-xs font-medium text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <ArrowDown className="w-4 h-4 text-[#1F8A82]" aria-hidden="true" />

            <div className="w-full bg-[#E8F6F4] border border-[#BDE4DF] rounded-lg px-4 py-3 text-center text-xs sm:text-sm font-bold text-[#0B5A53]">
              Source-to-Target Mapping &amp; Transformation Rules
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Databricks Medallion Architecture */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#14253B] tracking-tight mb-2">
          3. Databricks Medallion Architecture
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          A three-layer medallion architecture was designed and implemented
          within Databricks to establish a structured, scalable and reusable
          data foundation.
        </p>

        <div className="bg-[#FAFBFD] border border-slate-200 rounded-xl p-4 sm:p-6 mb-6">
          <p className="font-display text-sm sm:text-base font-bold text-[#09124f] text-center mb-4">
            Enterprise Medallion Architecture
          </p>

          <div className="max-w-sm mx-auto bg-white border border-slate-200 rounded-lg px-4 py-3 text-center mb-3">
            <p className="font-display text-sm font-bold text-[#09124f]">
              Enterprise Source Systems
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Transactional and reference data
            </p>
          </div>

          <div className="flex justify-center mb-3">
            <ArrowDown className="w-4 h-4 text-[#1F8A82]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {MEDALLION_LAYERS.map((layer) => (
              <div
                key={layer.name}
                className={`bg-white border ${layer.cardBorder} rounded-xl overflow-hidden flex flex-col`}
              >
                <div className={`${layer.headerBg} text-white px-4 py-3 text-center`}>
                  <p className="font-display text-sm sm:text-[15px] font-bold">
                    {layer.name}
                  </p>
                  <p className="text-xs text-white/90 mt-0.5">
                    {layer.subtitle}
                  </p>
                </div>
                <div className="p-3.5 grid grid-cols-2 gap-2 flex-1">
                  {layer.items.map((item) => (
                    <div
                      key={item}
                      className={`${layer.itemBg} rounded-lg px-2.5 py-2 text-center text-xs font-medium text-[#14253B] flex items-center justify-center`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                {layer.connector && (
                  <p className="px-3 pb-3 text-center text-[11px] font-medium text-slate-500">
                    Next step: {layer.connector}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center my-3">
            <ArrowDown className="w-4 h-4 text-[#1F8A82]" aria-hidden="true" />
          </div>

          <div className="max-w-md mx-auto bg-[#09124f] text-white rounded-lg px-4 py-3 text-center">
            <p className="font-display text-sm font-bold text-[#6EC6C1]">
              Power BI Semantic Model &amp; Executive Reporting
            </p>
          </div>
        </div>

        <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl mb-5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#09124f] text-white text-xs font-semibold uppercase tracking-[0.06em]">
                <th className="px-4 py-3 w-32">Layer</th>
                <th className="px-4 py-3">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {MEDALLION_TABLE.map((row) => (
                <tr key={row.layer}>
                  <td className={`px-4 py-3 font-bold ${row.badgeColor}`}>
                    {row.layer}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
          This layered architecture reduced transformation complexity within
          Power BI and established a maintainable foundation for future
          analytical requirements.
        </p>
      </section>

      {/* Section 4: Databricks Notebook Development and Job Automation */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#14253B] tracking-tight mb-2">
          4. Databricks Notebook Development and Job Automation
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          <p>
            Databricks notebooks were developed to implement data preparation
            and transformation processes across the medallion architecture.
          </p>
          <p>
            Databricks Jobs were configured to automate notebook execution,
            manage processing dependencies and schedule production workloads
            using dedicated service accounts.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100 mb-5">
            <div>
              <p className="font-display text-sm sm:text-base font-bold text-[#09124f]">
                Automated Databricks Workflow
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Representative notebook execution and dependency structure.
              </p>
            </div>
            <div className="text-xs font-medium text-[#1F8A82] flex items-center gap-1.5">
              <Workflow className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Scheduled Databricks Job · Dedicated service account</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            {[
              {
                label: 'nb_01_ingest_bronze',
                sub: 'Raw source load',
                cls: 'bg-[#FCF2EE] border-[#E9D1C9] text-[#6B3327]',
              },
              {
                label: 'nb_02_clean_silver',
                sub: 'Validate & standardise',
                cls: 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]',
              },
              {
                label: 'nb_03_build_gold',
                sub: 'KPI & star-schema tables',
                cls: 'bg-[#FEF9E7] border-[#EEDFA9] text-[#7A590B]',
              },
              {
                label: 'nb_04_quality_check',
                sub: 'Reconciliation gate',
                cls: 'bg-[#E8F6F4] border-[#BDE4DF] text-[#0B5A53]',
              },
            ].map((node, idx, arr) => (
              <div
                key={node.label}
                className="flex flex-col lg:flex-row items-center gap-3 flex-1"
              >
                <div
                  className={`w-full border rounded-lg px-3.5 py-3 text-center ${node.cls}`}
                >
                  <p className="font-mono text-xs font-semibold truncate">
                    {node.label}
                  </p>
                  <p className="text-[11px] opacity-85 mt-0.5">{node.sub}</p>
                </div>
                {idx < arr.length - 1 && (
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 shrink-0 rotate-90 lg:rotate-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mt-5">
          The automation framework supported scheduled execution, controlled
          processing sequences, operational monitoring and reduced dependency on
          manual intervention.
        </p>
      </section>

      {/* Section 5: Power BI Semantic Modelling */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#14253B] tracking-tight mb-2">
          5. Power BI Semantic Modelling
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
          <p>
            Power BI was connected to the curated Gold-layer datasets, providing
            a consistent analytical foundation for executive reporting.
          </p>
          <p>
            The semantic model was designed to support business relationships,
            reusable KPI calculations, reporting hierarchies and historical
            performance analysis.
          </p>
          <p>
            Business transformations were implemented within Databricks where
            appropriate, while dynamic analytical calculations were developed
            within Power BI using DAX.
          </p>
        </div>
      </section>

      {/* Section 6: Executive Dashboard Development */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#14253B] tracking-tight mb-2">
          6. Executive Dashboard Development
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
          <p>
            Interactive Power BI reports were developed to provide senior
            leadership with a consolidated view of business performance.
          </p>
          <p>
            The reporting solution supported executive KPI monitoring,
            historical trends, performance comparisons, interactive filtering
            and detailed business analysis.
          </p>
        </div>
      </section>

      {/* Section 7: Service Accounts and Refresh Automation */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#14253B] tracking-tight mb-2">
          7. Service Accounts and Power BI Refresh Automation
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          <p>
            Dedicated service accounts were configured for automated Databricks
            processing and Power BI reporting, reducing dependency on individual
            developer credentials.
          </p>
          <p>
            Power BI semantic model refresh schedules were aligned with
            Databricks processing schedules to ensure executive reports could
            consume the latest available reporting data.
          </p>
        </div>

        <div className="bg-[#FAFBFD] border border-slate-200 rounded-xl p-4 sm:p-6">
          <p className="font-display text-sm sm:text-base font-bold text-[#09124f] text-center mb-1">
            Production Automation &amp; Authentication
          </p>
          <p className="text-xs font-semibold text-[#1F8A82] text-center mb-5 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Dedicated Service Accounts</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
              <p className="font-display text-sm font-bold text-[#09124f]">
                Databricks
              </p>
              <p className="text-xs text-slate-500 mt-0.5 mb-3">
                Processing identity · Scheduled Jobs
              </p>
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="flex-1 bg-[#FCF2EE] border border-[#E9D1C9] text-[#6B3327] rounded-lg py-2 text-center">
                  Bronze
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="flex-1 bg-[#F1F5F9] border border-[#CBD5E1] text-[#334155] rounded-lg py-2 text-center">
                  Silver
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="flex-1 bg-[#FEF9E7] border border-[#EEDFA9] text-[#7A590B] rounded-lg py-2 text-center">
                  Gold
                </span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
              <p className="font-display text-sm font-bold text-[#09124f]">
                Power BI
              </p>
              <p className="text-xs text-slate-500 mt-0.5 mb-3">
                Reporting identity · Gold Layer Connection
              </p>
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="flex-1 bg-[#E8F6F4] border border-[#BDE4DF] text-[#0B5A53] rounded-lg py-2 text-center">
                  Scheduled Refresh
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="flex-1 bg-[#09124f] text-white rounded-lg py-2 text-center">
                  Executive Reports
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mt-5">
          This approach improved operational continuity and supported
          sustainable production reporting.
        </p>
      </section>

      {/* Section 8: Testing and Technical Documentation */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#14253B] tracking-tight mb-2">
          8. Testing and Technical Documentation
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-5">
          A comprehensive technical documentation framework supports solution
          maintainability, knowledge transfer and ongoing operational support.
        </p>

        <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1F8A82] mb-3">
          The documentation scope includes
        </p>
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#09124f] text-white text-xs font-semibold uppercase tracking-[0.06em]">
                <th className="px-4 py-3 w-56">Document</th>
                <th className="px-4 py-3">Coverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {DOC_TABLE.map((row) => (
                <tr key={row.doc} className="hover:bg-slate-50/70">
                  <td className="px-4 py-2.5 font-semibold text-[#09124f]">
                    {row.doc}
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{row.coverage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Complete Solution Architecture */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <div className="mb-5">
          <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight">
            Complete Solution Architecture
          </h4>
          <p className="text-sm text-slate-600 mt-1">
            End-to-end flow from source systems through the Databricks
            Medallion Layer to Microsoft Fabric delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[185px_24px_minmax(0,1fr)_24px_210px] gap-4 lg:gap-0 items-stretch">
          {/* Box 1: Data Sources */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#182936] text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Data Sources
              </p>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Source inputs
              </p>
            </div>

            <div className="flex-1 px-4 py-6 flex flex-row lg:flex-col items-center justify-around gap-5">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                  <svg
                    viewBox="0 0 40 40"
                    className="w-7 h-7"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <ellipse cx="20" cy="9" rx="13" ry="4.5" fill="#0F172A" />
                    <path
                      d="M7 12V19C7 21.485 12.82 23.5 20 23.5C27.18 23.5 33 21.485 33 19V12C30.6 14 25.8 15.2 20 15.2C14.2 15.2 9.4 14 7 12Z"
                      fill="#0F172A"
                    />
                    <path
                      d="M7 22V29.5C7 31.985 12.82 34 20 34C27.18 34 33 31.985 33 29.5V22C30.6 24 25.8 25.2 20 25.2C14.2 25.2 9.4 24 7 22Z"
                      fill="#0F172A"
                    />
                  </svg>
                </div>
                <p className="text-xs font-semibold text-[#14253B] leading-tight">
                  Transactional Data
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                  <svg
                    viewBox="0 0 40 40"
                    className="w-7 h-7"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <rect
                      x="7"
                      y="7"
                      width="17"
                      height="22"
                      rx="2.5"
                      fill="#FFFFFF"
                      stroke="#0F172A"
                      strokeWidth="1.9"
                    />
                    <path d="M11 13H20M11 17H20M11 21H17" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
                    <rect
                      x="16"
                      y="11"
                      width="17"
                      height="22"
                      rx="2.5"
                      fill="#FFFFFF"
                      stroke="#0F172A"
                      strokeWidth="1.9"
                    />
                    <path d="M20 17H29M20 21H29M20 25H26" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <p className="text-xs font-semibold text-[#14253B] leading-tight">
                  Master Data
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                  <svg
                    viewBox="0 0 40 40"
                    className="w-7 h-7"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M11.5 25H29C32.59 25 35.5 22.14 35.5 18.6C35.5 15.32 32.98 12.63 29.75 12.29C28.53 8.48 24.81 5.75 20.4 5.75C15.12 5.75 10.81 9.7 10.38 14.72C7.46 15.22 5.25 17.75 5.25 20.78C5.25 23.11 7.82 25 11.5 25Z"
                      fill="#38BDF8"
                    />
                    <path d="M20 25V32" stroke="#475569" strokeWidth="1.9" strokeLinecap="round" />
                    <path d="M12 32H28" stroke="#475569" strokeWidth="1.9" strokeLinecap="round" />
                    <rect x="17" y="30" width="6" height="4.5" rx="1" fill="#475569" />
                  </svg>
                </div>
                <p className="text-xs font-semibold text-[#14253B] leading-tight">
                  Business Targets
                </p>
              </div>
            </div>
          </div>

          {/* Connector 1 */}
          <div className="flex items-center justify-center" aria-hidden="true">
            <ArrowRight
              className="w-5 h-5 text-[#1F8A82] rotate-90 lg:rotate-0"
              strokeWidth={2.2}
            />
          </div>

          {/* Box 2: Databricks Medallion Layer */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#09124f] text-white px-5 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Medallion Layer
              </p>
              <p className="text-[11px] text-[#6EC6C1] mt-0.5">
                Databricks Lakehouse Architecture
              </p>
            </div>

            <div className="flex-1 p-5 sm:p-6 flex flex-col justify-center">
              <div className="bg-white border border-slate-200/90 rounded-xl px-4 py-6 sm:px-6 sm:py-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 sm:gap-2">
                {[
                  {
                    label: 'Bronze',
                    bannerBg: 'bg-[#A97B2C]',
                    bannerText: 'text-white',
                    caption: 'Raw Data',
                    detail: 'Source retention & traceability',
                  },
                  {
                    label: 'Silver',
                    bannerBg: 'bg-[#6B7280]',
                    bannerText: 'text-white',
                    caption: 'Cleaned & Standardised',
                    detail: 'Validated & integrated',
                  },
                  {
                    label: 'Gold',
                    bannerBg: 'bg-[#FFD000]',
                    bannerText: 'text-[#14253B]',
                    caption: 'Optimised for Analytics',
                    detail: 'Curated KPI tables',
                  },
                ].map((tier, idx, arr) => (
                  <div
                    key={tier.label}
                    className="flex flex-col sm:flex-row items-center flex-1 gap-4 sm:gap-2"
                  >
                    <div className="flex flex-col items-center text-center flex-1">
                      <div
                        className={`w-full max-w-[116px] py-1.5 px-3 rounded-md text-xs font-bold tracking-[0.02em] mb-4 ${tier.bannerBg} ${tier.bannerText}`}
                      >
                        {tier.label}
                      </div>

                      <svg
                        viewBox="0 0 56 58"
                        className="w-11 h-12 shrink-0 mb-3"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 5L49 16.5L28 28L7 16.5L28 5Z"
                          stroke="#FF3621"
                          strokeWidth="3.2"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7 27.5L28 39L49 27.5"
                          stroke="#FF3621"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M7 38.5L28 50L49 38.5"
                          stroke="#FF3621"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <p className="font-display text-[13px] font-bold text-[#14253B] leading-snug">
                        {tier.caption}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {tier.detail}
                      </p>
                    </div>

                    {idx < arr.length - 1 && (
                      <ArrowRight
                        className="w-4 h-4 text-slate-400 shrink-0 rotate-90 sm:rotate-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>

              <p className="text-[11px] font-medium text-slate-500 text-center mt-4">
                Automated via Databricks Jobs · Notebooks · Dedicated Service Accounts
              </p>
            </div>
          </div>

          {/* Connector 2 */}
          <div className="flex items-center justify-center" aria-hidden="true">
            <ArrowRight
              className="w-5 h-5 text-[#1F8A82] rotate-90 lg:rotate-0"
              strokeWidth={2.2}
            />
          </div>

          {/* Box 3: Microsoft Fabric Delivery */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#1F8A82] text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Microsoft Fabric
              </p>
              <p className="text-[11px] text-[#E8F6F4] mt-0.5">
                BI delivery
              </p>
            </div>

            <div className="flex-1 px-4 py-6 flex flex-row lg:flex-col items-stretch lg:items-center justify-around gap-4">
              <div className="flex-1 lg:flex-none w-full bg-white border border-slate-200/90 rounded-xl px-3.5 py-5 flex flex-col items-center text-center gap-2">
                <PowerBILogo />
                <p className="font-display text-[13px] font-bold text-[#09124f] leading-tight">
                  Fabric Reports
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Delivered via Power BI / Fabric Apps
                </p>
              </div>

              <div className="flex-1 lg:flex-none w-full bg-white border border-slate-200/90 rounded-xl px-3.5 py-5 flex flex-col items-center text-center gap-2">
                <div className="w-11 h-11 rounded-xl bg-[#E8F6F4] flex items-center justify-center">
                  <Database
                    className="w-6 h-6 text-[#1F8A82]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </div>
                <p className="font-display text-[13px] font-bold text-[#09124f] leading-tight">
                  Shared Datasets
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Reusable semantic models for self-service BI
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Impact & Technology Stack */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-5">
              Business Impact
            </h4>
            <ul className="space-y-3.5">
              {BUSINESS_IMPACT.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                >
                  <CheckSquare
                    className="w-5 h-5 text-[#1F8A82] shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#14253B]">
                      {item.title}:
                    </strong>{' '}
                    {item.description}
                  </span>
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
                  <DatabricksLogo />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  Databricks
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Data engineering
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-2">
                  <SqlLogo />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  SQL
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Data processing</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-2">
                  <PowerBILogo />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  Power BI
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Business intelligence
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-lg bg-[#E8F6F4] text-[#1F8A82] flex items-center justify-center mb-2">
                  <Workflow className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  Databricks Jobs
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Workflow automation
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-lg bg-[#EEF2FF] text-[#09124f] flex items-center justify-center mb-2">
                  <ShieldCheck className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />
                </div>
                <p className="font-display text-sm font-bold text-[#14253B]">
                  Service Accounts
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Authentication</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-8 bg-white">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-3">
          Conclusion
        </h4>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
          <p>
            Datics Analytics delivered an end-to-end enterprise analytics
            solution combining stakeholder-led business analysis, structured
            data engineering, automated workflow orchestration and executive
            Power BI reporting.
          </p>
          <p>
            The solution established a scalable, reliable and maintainable data
            foundation, enabling senior leadership to access trusted business
            insights while supporting future analytical requirements.
          </p>
        </div>
      </section>
    </div>
  );
}
