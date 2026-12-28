import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Calculator,
  CheckSquare,
  Database,
  Eye,
  Layers,
  RefreshCw,
  ShieldCheck,
  Table2,
  Workflow,
} from 'lucide-react';

const CHALLENGES = [
  {
    title: 'Managing complex payment calculation methodologies across multiple scenarios.',
    icon: Calculator,
  },
  {
    title: 'Ensuring accuracy and consistency in customer payment amounts.',
    icon: ShieldCheck,
  },
  {
    title: 'Consolidating data from multiple sources into a structured reporting model.',
    icon: Database,
  },
  {
    title: 'Providing clear visibility of payment calculations to business stakeholders.',
    icon: Eye,
  },
  {
    title: 'Reducing dependency on manual calculations and reporting processes.',
    icon: AlertTriangle,
  },
];

const SCENARIOS = [
  'Scenario 1',
  'Scenario 2',
  'Scenario 3',
  'Scenario 4',
  'Scenario 5',
  'Scenario 6',
  'Scenario 7',
  'Scenario 8',
];

const BUSINESS_VALUE = [
  'Greater accuracy and consistency in customer payment calculations.',
  'Standardised implementation of eight complex business scenarios.',
  'Reduced reliance on manual calculations.',
  'Improved transparency and traceability of payment amounts.',
  'Automated reporting and centralised report distribution.',
  'A scalable and maintainable data warehouse architecture.',
  'Enhanced stakeholder confidence in payment reporting.',
];

function AzureSqlMark({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="20" cy="10" rx="13" ry="5" fill="#50B0F9" />
      <path
        d="M7 10V20C7 22.76 12.82 25 20 25C27.18 25 33 22.76 33 20V10C33 12.76 27.18 15 20 15C12.82 15 7 12.76 7 10Z"
        fill="#0078D4"
      />
      <path
        d="M7 20V30C7 32.76 12.82 35 20 35C27.18 35 33 32.76 33 30V20C33 22.76 27.18 25 20 25C12.82 25 7 22.76 7 20Z"
        fill="#0B4F8A"
      />
      <text
        x="20"
        y="30.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="800"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        SQL
      </text>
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

export function AzurePaymentIllustration({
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
      aria-label="Diagram showing Azure SQL dimensional data warehouse feeding eight payment scenarios into a Power BI App"
    >
      <div className="flex items-stretch gap-1.5">
        {/* Left track: Azure SQL -> 8 Scenarios + curly brace */}
        <div className="flex-[2.05] min-w-0 flex flex-col">
          <div className="flex items-center gap-1.5">
            {/* Azure SQL card */}
            <div
              className={`flex-1 min-w-0 ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
            >
              <div className="bg-[#0B5EA8] px-1.5 py-1.5 text-center border-b border-black/10">
                <span className="font-display text-[11px] font-bold text-white tracking-[0.01em] leading-none block">
                  Azure SQL
                </span>
              </div>
              <div className="flex-1 bg-[#F0F7FD] px-1.5 py-2 flex flex-col items-center justify-between">
                <AzureSqlMark className="w-6 h-6 shrink-0" />
                <div className="w-full space-y-1">
                  <div className="h-[3px] w-full rounded-full bg-[#B4D4F2]" />
                  <div className="h-[3px] w-3/4 mx-auto rounded-full bg-[#B4D4F2]" />
                </div>
                <span className="font-display text-[10px] font-bold text-[#0B4F8A] leading-none whitespace-nowrap">
                  Star Schema
                </span>
              </div>
            </div>

            <ArrowRight
              className="w-3.5 h-3.5 text-[#6EC6C1] shrink-0"
              strokeWidth={2.5}
              aria-hidden="true"
            />

            {/* 8 Scenarios mini grid card */}
            <div
              className={`flex-1 min-w-0 ${heightClass} bg-white rounded-lg overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
            >
              <div className="bg-[#09124f] px-1.5 py-1.5 text-center border-b border-white/10">
                <span className="font-display text-[11px] font-bold text-white tracking-[0.01em] leading-none block whitespace-nowrap">
                  8 Scenarios
                </span>
              </div>
              <div className="flex-1 bg-[#F4F6FD] p-1.5 grid grid-cols-2 grid-rows-4 gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className={`rounded-[3px] flex items-center justify-center font-display text-[9px] font-bold leading-none ${
                      i % 3 === 0
                        ? 'bg-[#0B5EA8] text-white'
                        : i % 3 === 1
                          ? 'bg-[#1F8A82] text-white'
                          : 'bg-[#E2E8F8] text-[#09124f]'
                    }`}
                  >
                    S{i + 1}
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
            <p className="h-[16px] flex items-center justify-center font-display text-[11.5px] font-semibold text-white tracking-[0.01em] leading-none whitespace-nowrap">
              SQL &amp; Payment Logic
            </p>
            <p className="h-[14px] flex items-center justify-center text-[10.5px] font-medium text-slate-200 tracking-[0.01em] leading-none mt-[2px] whitespace-nowrap">
              Azure Dimensional Model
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
                <div className="rounded-[3px] bg-[#F0F7FD] border-t-2 border-[#0B5EA8] px-1 py-1">
                  <div className="h-[3px] w-3/4 rounded-full bg-[#0B5EA8]/50" />
                </div>
              </div>
              <div className="flex-1 flex items-end gap-[3px] min-h-0 border-b border-slate-200 pb-[1px]">
                {[44, 68, 86, 62, 92].map((pct, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-[2px] ${
                      i === 0 || i === 3
                        ? 'bg-[#09124f]'
                        : i === 2
                          ? 'bg-[#0B5EA8]'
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

export default function AzurePaymentCaseStudyContent() {
  return (
    <div className="bg-white text-slate-700">
      {/* Case Study Overview */}
      <section className="px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-3">
          Case Study Overview
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
          Datics designed and implemented an end-to-end reporting solution to
          support accurate customer payments across eight complex business
          scenarios. The solution combined a newly developed dimensional data
          model within Azure SQL Database with Power BI, establishing a reliable
          and automated reporting platform to support payment calculations,
          validation and operational decision-making.
        </p>
      </section>

      {/* Business Challenge */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 border-b border-slate-200 bg-white">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
          Business Challenge
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
          The organisation required a robust reporting solution to determine the
          correct payment amounts for customers. Each of the eight business
          scenarios involved different eligibility criteria, calculation logic
          and business rules.
        </p>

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

      {/* Our Solution & End-to-End Technical Architecture */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
          Our Solution
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-7">
          Datics developed a complete reporting architecture from the ground up,
          covering dimensional data modelling, database development, business
          logic implementation, Power BI report development and automated report
          distribution.
        </p>

        <h5 className="font-display text-base sm:text-lg font-bold text-[#09124f] text-center mb-5">
          End-to-End Technical Architecture
        </h5>

        {/* Source bar */}
        <div className="max-w-sm mx-auto mb-2">
          <div className="bg-[#182936] text-white rounded-xl px-4 py-2.5 text-center font-display text-xs font-bold uppercase tracking-[0.08em]">
            Source Data Systems
          </div>
          <div className="flex justify-center py-1.5" aria-hidden="true">
            <ArrowDown className="w-4 h-4 text-[#1F8A82]" strokeWidth={2.2} />
          </div>
        </div>

        {/* 3-Zone Horizontal Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_24px_minmax(0,1.25fr)_24px_220px] gap-4 lg:gap-2 items-stretch">
          {/* Zone 1: Azure SQL Database */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#0B5EA8] text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Azure SQL Database
              </p>
              <p className="text-[11px] text-[#DCECFB] mt-0.5">
                Dimensional data warehouse
              </p>
            </div>
            <div className="flex-1 p-4 flex flex-col justify-center">
              <div className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-center text-xs font-bold text-[#09124f]">
                Staging Tables
              </div>
              <div className="flex justify-center py-1.5" aria-hidden="true">
                <ArrowDown className="w-3.5 h-3.5 text-[#0B5EA8]" strokeWidth={2.2} />
              </div>
              <div className="bg-white border border-[#B4D4F2] rounded-lg px-3 py-2.5 text-center">
                <p className="text-xs font-bold text-[#0B4F8A]">
                  Stored Procedures
                </p>
                <p className="text-[10.5px] text-slate-500 mt-0.5">
                  Data transformation and processing
                </p>
              </div>
              <div className="flex justify-center py-1.5" aria-hidden="true">
                <ArrowDown className="w-3.5 h-3.5 text-[#0B5EA8]" strokeWidth={2.2} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-[#EEF5FC] border border-[#C6DFF6] rounded-lg px-2 py-2.5 text-center text-xs font-bold text-[#0B4F8A]">
                  Dimension Tables
                </div>
                <div className="bg-[#EEF5FC] border border-[#C6DFF6] rounded-lg px-2 py-2.5 text-center text-xs font-bold text-[#0B4F8A]">
                  Fact Tables
                </div>
              </div>
              <div className="flex justify-center py-1.5" aria-hidden="true">
                <ArrowDown className="w-3.5 h-3.5 text-[#0B5EA8]" strokeWidth={2.2} />
              </div>
              <div className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-center flex items-center justify-center gap-1.5 text-xs font-bold text-[#09124f]">
                <Table2 className="w-3.5 h-3.5 text-[#0B5EA8]" aria-hidden="true" />
                <span>SQL Reporting Views</span>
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

          {/* Zone 2: Power BI Semantic Model & 8 Scenarios */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#09124f] text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Power BI
              </p>
              <p className="text-[11px] text-[#6EC6C1] mt-0.5">
                Semantic Model &amp; Payment Calculation Logic
              </p>
            </div>
            <div className="flex-1 p-4 flex flex-col justify-center gap-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SCENARIOS.map((scenario) => (
                  <div
                    key={scenario}
                    className="bg-white border border-[#C7CFF0] rounded-lg px-2 py-2.5 text-center font-display text-[11px] font-bold text-[#09124f]"
                  >
                    {scenario}
                  </div>
                ))}
              </div>
              <div className="flex justify-center" aria-hidden="true">
                <ArrowDown className="w-3.5 h-3.5 text-[#1F8A82]" strokeWidth={2.2} />
              </div>
              <div className="bg-white border border-[#BCE0DC] rounded-xl px-4 py-3.5 text-center flex flex-col items-center gap-1.5">
                <PowerBIMark className="w-7 h-7" />
                <p className="font-display text-sm font-bold text-[#09124f]">
                  Customer Payment Report
                </p>
                <p className="text-xs text-slate-600">
                  Payment calculations, breakdown and validation
                </p>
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

          {/* Zone 3: Power BI App Distribution */}
          <div className="bg-[#F4F6F9] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col">
            <div className="bg-[#1F8A82] text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-bold uppercase tracking-[0.08em]">
                Power BI App
              </p>
              <p className="text-[11px] text-[#E8F6F4] mt-0.5">
                Distribution &amp; automation
              </p>
            </div>
            <div className="flex-1 p-4 flex flex-col justify-center gap-3">
              <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-4 text-center flex flex-col items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-[#E8F6F4] flex items-center justify-center">
                  <Layers className="w-5 h-5 text-[#1F8A82]" strokeWidth={1.9} aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-[#09124f] leading-snug">
                  Centralised report distribution to business stakeholders
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-4 text-center flex flex-col items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-[#EEF5FC] flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-[#0B5EA8]" strokeWidth={1.9} aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-[#09124f] leading-snug">
                  Automated scheduled refresh
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Approach */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-white border-b border-slate-200">
        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-6">
          Implementation Approach
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Step 1 */}
          <div className="bg-[#FAFBFD] border border-slate-200 border-t-[3px] border-t-[#09124f] rounded-xl p-5">
            <div className="flex items-start gap-3 mb-2.5">
              <span className="w-6 h-6 rounded-md bg-[#09124f] text-white font-display text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <h5 className="font-display text-[15px] font-bold text-[#14253B] leading-snug">
                Business Requirements &amp; Scenario Analysis
              </h5>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Datics worked with business stakeholders to understand the payment
              framework, analyse the eight calculation scenarios and translate
              complex business rules into structured technical requirements.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-[#FAFBFD] border border-slate-200 border-t-[3px] border-t-[#0B5EA8] rounded-xl p-5">
            <div className="flex items-start gap-3 mb-2.5">
              <span className="w-6 h-6 rounded-md bg-[#0B5EA8] text-white font-display text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <h5 className="font-display text-[15px] font-bold text-[#14253B] leading-snug">
                Azure Dimensional Data Model
              </h5>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              A new dimensional data warehouse was designed and developed within
              Azure SQL Database, incorporating:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 leading-snug">
              {[
                'Fact and dimension tables following star schema principles.',
                'Stored procedures for data processing and transformation.',
                'SQL views to provide structured, reporting-ready datasets.',
                'A scalable database architecture to accommodate future business requirements.',
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <CheckSquare
                    className="w-4 h-4 text-[#0B5EA8] shrink-0 mt-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step 3 */}
          <div className="bg-[#FAFBFD] border border-slate-200 border-t-[3px] border-t-[#1C5E96] rounded-xl p-5">
            <div className="flex items-start gap-3 mb-2.5">
              <span className="w-6 h-6 rounded-md bg-[#1C5E96] text-white font-display text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <h5 className="font-display text-[15px] font-bold text-[#14253B] leading-snug">
                Power BI Report Development
              </h5>
            </div>
            <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <p>
                SQL reporting views were connected to Power BI, where Datics
                developed a semantic model and implemented the calculation logic
                for the eight payment scenarios.
              </p>
              <p>
                The report was designed to provide stakeholders with visibility
                of customer payment amounts, scenario-specific calculations and
                supporting information required for payment validation.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-[#FAFBFD] border border-slate-200 border-t-[3px] border-t-[#1F8A82] rounded-xl p-5">
            <div className="flex items-start gap-3 mb-2.5">
              <span className="w-6 h-6 rounded-md bg-[#1F8A82] text-white font-display text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                4
              </span>
              <h5 className="font-display text-[15px] font-bold text-[#14253B] leading-snug">
                Report Distribution &amp; Automation
              </h5>
            </div>
            <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <p>
                The report was published and distributed through a centralised
                Power BI App, providing business stakeholders with a single
                access point.
              </p>
              <p>
                Scheduled refreshes were configured to ensure the reporting data
                remained up to date, reducing the need for manual intervention.
              </p>
            </div>
          </div>

          {/* Step 5 spans full width on md+ */}
          <div className="md:col-span-2 bg-[#FAFBFD] border border-slate-200 border-t-[3px] border-t-[#09124f] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <div className="flex items-center gap-3 shrink-0">
              <span className="w-6 h-6 rounded-md bg-[#09124f] text-white font-display text-xs font-bold flex items-center justify-center">
                5
              </span>
              <h5 className="font-display text-[15px] font-bold text-[#14253B]">
                Testing &amp; Validation
              </h5>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed sm:border-l sm:border-slate-200 sm:pl-4">
              The solution incorporated validation of business rules,
              scenario-specific calculations and reporting outputs to support
              accurate and consistent customer payment decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Business Value */}
      <section className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD] border-b border-slate-200">
        <div className="flex items-center gap-2.5 mb-5">
          <Workflow className="w-5 h-5 text-[#1F8A82]" aria-hidden="true" />
          <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight">
            Business Value
          </h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3.5">
          {BUSINESS_VALUE.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-snug"
            >
              <CheckSquare
                className="w-5 h-5 text-[#1F8A82] shrink-0 mt-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Conclusion */}
      <section className="px-4 py-6 sm:px-6 lg:px-10 bg-[#F4F6FD] border-b border-[#D9E0F5]">
        <h4 className="font-display text-lg sm:text-xl font-bold text-[#09124f] tracking-tight mb-1.5">
          Conclusion
        </h4>
        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify max-w-4xl">
          Datics transformed complex customer payment requirements into a
          structured, automated reporting solution. By combining Azure SQL
          dimensional modelling with Power BI, the solution established a
          trusted reporting foundation that supports accurate payment decisions,
          operational efficiency and future business expansion.
        </p>
      </section>
    </div>
  );
}
