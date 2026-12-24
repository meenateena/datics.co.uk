import type { ReactNode } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  Calculator,
  CheckCircle2,
  CheckSquare,
  Clock,
  Database,
  Download,
  Files,
  FileSpreadsheet,
  Layers,
  ListChecks,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CaseStudiesSectionProps {
  onDiscussProject: () => void;
}

const PDF_PATH =
  '/assets/aistudio/Datics_Analytics_Excel_to_Power_BI_Case_Study_f2492060.pdf';

interface IconItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const BUSINESS_CHALLENGES: IconItem[] = [
  {
    title: 'Time-consuming',
    description: 'Lengthy weekly reporting cycles.',
    icon: Clock,
  },
  {
    title: 'Fragmented data',
    description: 'Multiple disconnected Excel files.',
    icon: Files,
  },
  {
    title: 'Complex calculations',
    description: 'Slow workbook performance.',
    icon: Calculator,
  },
  {
    title: 'Manual errors',
    description: 'Risk from manual processing.',
    icon: AlertCircle,
  },
  {
    title: 'Lost historical data',
    description: 'Existing records overwritten weekly.',
    icon: Database,
  },
  {
    title: 'Limited governance',
    description: 'Restricted audit trail and reporting.',
    icon: CheckCircle2,
  },
];

interface ManualStep {
  step: string;
  title: string;
  detail: string;
  icon: LucideIcon;
}

const MANUAL_PROCESS_STEPS: ManualStep[] = [
  {
    step: '01',
    title: 'Weekly manual data export',
    detail: 'Source data extracted manually each reporting cycle',
    icon: Database,
  },
  {
    step: '02',
    title: 'Multiple Excel files',
    detail: 'Inputs collected across disconnected spreadsheets',
    icon: Files,
  },
  {
    step: '03',
    title: 'Manual consolidation',
    detail: 'Copy-and-paste merging into local and shared templates',
    icon: Layers,
  },
  {
    step: '04',
    title: 'Complex Excel formulas',
    detail: 'Slow recalculations and fragile workbook links',
    icon: Calculator,
  },
  {
    step: '05',
    title: 'Manual report updates',
    detail: 'Repeated edits overwriting prior week figures',
    icon: Clock,
  },
  {
    step: '06',
    title: 'Static Excel reports',
    detail: 'Limited interactivity, history, and audit trail',
    icon: FileSpreadsheet,
  },
];

const EXPECTED_IMPACT = [
  {
    title: 'Time savings',
    description:
      'Reduced weekly reporting workload and less time spent recalculating workbooks.',
  },
  {
    title: 'Process automation',
    description:
      'Automated consolidation and business logic reduce manual handling.',
  },
  {
    title: 'Data reliability',
    description:
      'Consistent calculations, improved validation and better governance.',
  },
  {
    title: 'Data centralisation',
    description: 'A trusted semantic model for operational reporting.',
  },
  {
    title: 'Historical insights',
    description:
      'Weekly records retained for trend and performance analysis.',
  },
  {
    title: 'Scalability',
    description:
      'A reporting architecture designed to support future requirements.',
  },
];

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

function SharePointLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-11 h-11 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="22.5" cy="13.5" r="9.5" fill="#036C70" />
      <circle cx="29" cy="22.5" r="7.5" fill="#1A9BA1" />
      <circle cx="21" cy="29.5" r="6.5" fill="#37C6D0" />
      <rect x="3" y="11" width="19" height="19" rx="3" fill="#036C70" />
      <path
        d="M15.8 17.6C15.5 16.5 14.3 15.8 12.6 15.8C10.9 15.8 9.6 16.6 9.6 17.9C9.6 19 10.4 19.6 12.2 20L13.6 20.3C15.8 20.8 16.9 21.8 16.9 23.5C16.9 25.5 15.1 26.9 12.5 26.9C10.1 26.9 8.4 25.8 8.1 23.9L9.9 23.5C10.1 24.7 11.1 25.3 12.6 25.3C14.1 25.3 15 24.6 15 23.6C15 22.7 14.3 22.2 12.7 21.8L11.2 21.5C9 21 7.8 20 7.8 18.1C7.8 16 9.7 14.3 12.6 14.3C15.1 14.3 16.9 15.4 17.4 17.2L15.8 17.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function PowerQueryLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-11 h-11 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="4" y="6" width="24" height="28" rx="3" fill="#E6F4EC" stroke="#107C41" strokeWidth="1.8" />
      <path d="M4 9C4 7.34315 5.34315 6 7 6H25C26.6569 6 28 7.34315 28 9V13H4V9Z" fill="#107C41" />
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

function DaxLogo() {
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

interface TechStackItem {
  title: string;
  description: string;
  renderLogo: () => ReactNode;
}

const TECH_STACK: TechStackItem[] = [
  {
    title: 'Power BI',
    description: 'Interactive reports',
    renderLogo: () => <PowerBILogo />,
  },
  {
    title: 'SharePoint',
    description: 'Data collection and storage',
    renderLogo: () => <SharePointLogo />,
  },
  {
    title: 'Power Query',
    description: 'Data transformation',
    renderLogo: () => <PowerQueryLogo />,
  },
  {
    title: 'DAX',
    description: 'Business calculations',
    renderLogo: () => <DaxLogo />,
  },
];

function ExcelToPowerBIIllustration() {
  return (
    <div className="w-full max-w-[460px] mx-auto lg:mx-0 shrink-0">
      <svg
        viewBox="0 0 460 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Diagram transforming manual Excel spreadsheets into interactive Power BI dashboards"
        className="w-full h-auto"
      >
        {/* Stacked Excel Workbook 1 (Back) */}
        <rect
          x="10"
          y="14"
          width="96"
          height="112"
          rx="6"
          fill="#EBF5EE"
          stroke="#2E7D4F"
          strokeWidth="1.5"
        />
        <path
          d="M10 20C10 16.6863 12.6863 14 16 14H100C103.314 14 106 16.6863 106 20V31H10V20Z"
          fill="#226840"
        />
        <text
          x="18"
          y="25.5"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="0.06em"
        >
          EXCEL
        </text>

        {/* Stacked Excel Workbook 2 (Middle) */}
        <rect
          x="22"
          y="24"
          width="96"
          height="112"
          rx="6"
          fill="#F2F9F4"
          stroke="#2E7D4F"
          strokeWidth="1.5"
        />
        <path
          d="M22 30C22 26.6863 24.6863 24 28 24H112C115.314 24 118 26.6863 118 30V41H22V30Z"
          fill="#257347"
        />
        <text
          x="30"
          y="35.5"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="0.06em"
        >
          EXCEL
        </text>

        {/* Stacked Excel Workbook 3 (Front with grid) */}
        <rect
          x="34"
          y="34"
          width="98"
          height="112"
          rx="6"
          fill="#F8FCF9"
          stroke="#2E7D4F"
          strokeWidth="1.5"
        />
        <path
          d="M34 40C34 36.6863 36.6863 34 40 34H126C129.314 34 132 36.6863 132 40V52H34V40Z"
          fill="#29814F"
        />
        <text
          x="42"
          y="46"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="0.06em"
        >
          EXCEL
        </text>
        {/* Grid lines */}
        <g stroke="#BBDAC7" strokeWidth="1">
          <line x1="34" y1="68" x2="132" y2="68" />
          <line x1="34" y1="84" x2="132" y2="84" />
          <line x1="34" y1="100" x2="132" y2="100" />
          <line x1="34" y1="116" x2="132" y2="116" />
          <line x1="34" y1="132" x2="132" y2="132" />
          <line x1="66" y1="52" x2="66" y2="146" />
          <line x1="99" y1="52" x2="99" y2="146" />
        </g>

        {/* Connecting Flow Arrow */}
        <line
          x1="150"
          y1="86"
          x2="206"
          y2="86"
          stroke="#6ED0C1"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M200 79L209 86L200 93"
          stroke="#6ED0C1"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Interactive Power BI Dashboard Card */}
        <rect
          x="224"
          y="16"
          width="226"
          height="130"
          rx="8"
          fill="#FFFFFF"
        />
        <path
          d="M224 24C224 19.5817 227.582 16 232 16H442C446.418 16 450 19.5817 450 24V37H224V24Z"
          fill="#E5ECF4"
        />
        <text
          x="236"
          y="29.5"
          fill="#1B2A4A"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="0.04em"
        >
          PERFORMANCE OVERVIEW
        </text>

        {/* Top 3 KPI mini-cards */}
        <rect x="234" y="45" width="62" height="22" rx="4" fill="#F1F5F9" />
        <rect x="240" y="51" width="26" height="4" rx="2" fill="#47668F" />
        <rect x="240" y="59" width="38" height="3" rx="1.5" fill="#CBD5E1" />

        <rect x="304" y="45" width="62" height="22" rx="4" fill="#F1F5F9" />
        <rect x="310" y="51" width="30" height="4" rx="2" fill="#47668F" />
        <rect x="310" y="59" width="36" height="3" rx="1.5" fill="#CBD5E1" />

        <rect x="374" y="45" width="66" height="22" rx="4" fill="#F1F5F9" />
        <rect x="380" y="51" width="28" height="4" rx="2" fill="#47668F" />
        <rect x="380" y="59" width="40" height="3" rx="1.5" fill="#CBD5E1" />

        {/* Bar Chart */}
        <rect x="238" y="110" width="9" height="24" rx="2" fill="#E0A100" />
        <rect x="252" y="92" width="9" height="42" rx="2" fill="#1C3D7A" />
        <rect x="266" y="102" width="9" height="32" rx="2" fill="#E0A100" />
        <rect x="280" y="84" width="9" height="50" rx="2" fill="#1C3D7A" />
        <rect x="294" y="95" width="9" height="39" rx="2" fill="#E0A100" />
        <rect x="308" y="76" width="9" height="58" rx="2" fill="#1C3D7A" />
        <rect x="322" y="86" width="9" height="48" rx="2" fill="#E0A100" />

        {/* Donut Chart */}
        <circle
          cx="396"
          cy="104"
          r="24"
          stroke="#E0A100"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="396"
          cy="104"
          r="24"
          stroke="#1C3D7A"
          strokeWidth="10"
          strokeDasharray="48 152"
          strokeDashoffset="14"
          fill="none"
        />

        {/* Bottom labels */}
        <text
          x="74"
          y="164"
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize="11"
          fontWeight="600"
          fontFamily="sans-serif"
        >
          Manual spreadsheets
        </text>
        <text
          x="337"
          y="164"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="600"
          fontFamily="sans-serif"
        >
          Interactive dashboards
        </text>
      </svg>
    </div>
  );
}

export default function CaseStudiesSection({
  onDiscussProject,
}: CaseStudiesSectionProps) {
  return (
    <section
      id="case-studies"
      className="py-12 sm:py-16 lg:py-20 bg-[#E4E8FA] border-b border-[#C7CFF0] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#24389c] mb-2">
              Case Study · Reporting Automation
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              From Excel to Power BI
            </h2>
            <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
              Transforming manual reporting into intelligent, automated insights.
            </p>
          </div>

          <a
            href={PDF_PATH}
            download="Datics_Analytics_Excel_to_Power_BI_Case_Study.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 text-sm font-semibold text-[#09124f] bg-white border border-[#C7CFF0] hover:border-[#24389c] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Case Study PDF</span>
          </a>
        </div>

        {/* Main Case Study Showcase Card */}
        <article className="bg-white border border-[#C7CFF0] rounded-xl overflow-hidden">
          {/* Top Visual Hero Strip: Stacked Excel Sheets -> Interactive Power BI Dashboard */}
          <div className="bg-[#09124f] px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-9 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
              <div className="max-w-xl">
                <h3 className="font-display text-xl sm:text-2xl lg:text-[26px] font-bold text-white leading-snug">
                  Less manual work. More business insights.
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-200 mt-3 leading-relaxed">
                  An organisation relied on complex Excel workbooks to manage
                  regular operational reporting. Recurring manual exports and
                  spreadsheet calculations made reporting inefficient, difficult
                  to audit and hard to scale.
                </p>
              </div>

              <ExcelToPowerBIIllustration />
            </div>
          </div>

          {/* Section 1: The Business Challenge (Exact PDF 2-col unboxed layout) */}
          <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 border-b border-slate-200">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-6">
              The business challenge
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {BUSINESS_CHALLENGES.map((challenge) => {
                const Icon = challenge.icon;
                return (
                  <div
                    key={challenge.title}
                    className="flex items-start gap-4"
                  >
                    <Icon
                      className="w-7 h-7 text-[#A45D43] shrink-0 mt-0.5"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <div>
                      <h5 className="font-display text-[15px] font-bold text-[#14253B] leading-snug">
                        {challenge.title}
                      </h5>
                      <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {challenge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Visual Reporting Transformation + Visual Proposed Solution Architecture */}
          <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10 bg-[#FAFBFD] border-b border-slate-200">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 sm:gap-10 xl:gap-12 items-start">
              {/* Left Diagram: Visually Appealing Manual Process Flow */}
              <div>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight">
                  Manual process
                </h4>
                <p className="text-sm text-slate-600 mt-1 mb-5 sm:mb-6">
                  Legacy spreadsheet-heavy weekly workflow before automation.
                </p>

                <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
                  <div className="bg-[#9E593F] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg text-center mb-4">
                    Manual Process
                  </div>

                  <div>
                    {MANUAL_PROCESS_STEPS.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.step}>
                          <div className="bg-[#FAF0EB] border border-[#EED9CE] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3.5 min-w-0">
                              <Icon
                                className="w-5 h-5 text-[#A45D43] shrink-0"
                                strokeWidth={1.7}
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p className="font-display text-sm font-bold text-[#2B2420] leading-snug">
                                  {item.title}
                                </p>
                                <p className="text-xs text-[#6B574E] mt-0.5 leading-snug">
                                  {item.detail}
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-xs font-semibold text-[#A45D43]/75 tabular-nums shrink-0">
                              {item.step}
                            </span>
                          </div>

                          {idx < MANUAL_PROCESS_STEPS.length - 1 && (
                            <svg
                              viewBox="0 0 400 20"
                              className="w-full h-5 block"
                              fill="none"
                              aria-hidden="true"
                            >
                              <line
                                x1="200"
                                y1="1"
                                x2="200"
                                y2="16"
                                stroke="#A45D43"
                                strokeWidth="1.75"
                              />
                              <path
                                d="M195 11.5L200 17L205 11.5"
                                stroke="#A45D43"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Diagram: Visual Proposed Solution Architecture with SVG Branch/Merge Connectors */}
              <div>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight">
                  Proposed solution architecture
                </h4>
                <p className="text-sm text-slate-600 mt-1 mb-6">
                  End-to-end flow from source export and SharePoint capture into
                  a validated Power BI semantic model.
                </p>

                <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
                  {/* Layer 1: Source systems */}
                  <div className="bg-[#F3F6F9] border border-slate-200/90 rounded-xl px-4 py-3.5 flex items-center gap-3.5">
                    <Database
                      className="w-6 h-6 text-[#14253B] shrink-0"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-[#14253B]">
                        Source systems
                      </p>
                      <p className="text-xs sm:text-[13px] text-slate-600">
                        Weekly operational data export (manual)
                      </p>
                    </div>
                  </div>

                  {/* SVG Connector: Down arrow from Source Systems */}
                  <svg
                    viewBox="0 0 400 28"
                    className="w-full h-7 block"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="200"
                      y1="2"
                      x2="200"
                      y2="23"
                      stroke="#0F6A63"
                      strokeWidth="2"
                    />
                    <path
                      d="M194 17L200 24L206 17"
                      stroke="#0F6A63"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* Layer 2: SharePoint folder + SharePoint Lists */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-[#EDF7F6] border border-[#CFE6E3] rounded-xl px-4 py-3.5 flex items-center gap-3">
                      <Files
                        className="w-6 h-6 text-[#0F6A63] shrink-0"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-sm font-bold text-[#14253B]">
                          SharePoint folder
                        </p>
                        <p className="text-xs text-slate-600">
                          Centralised file storage
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#EDF7F6] border border-[#CFE6E3] rounded-xl px-4 py-3.5 flex items-center gap-3">
                      <ListChecks
                        className="w-6 h-6 text-[#0F6A63] shrink-0"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-sm font-bold text-[#14253B]">
                          SharePoint Lists
                        </p>
                        <p className="text-xs text-slate-600">
                          Targets &amp; additional data capture
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* SVG Connector: U-Bracket Merge from both SharePoint boxes into Semantic Model */}
                  <svg
                    viewBox="0 0 400 36"
                    className="w-full h-9 hidden sm:block"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M100 2V16H300V2"
                      stroke="#0F6A63"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="200"
                      y1="16"
                      x2="200"
                      y2="32"
                      stroke="#0F6A63"
                      strokeWidth="2"
                    />
                    <path
                      d="M194 26L200 33L206 26"
                      stroke="#0F6A63"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {/* Mobile fallback arrow */}
                  <div className="flex sm:hidden justify-center py-1.5 text-[#0F6A63]">
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </div>

                  {/* Layer 3: Power BI Semantic Model */}
                  <div className="bg-[#F3F6F9] border border-slate-200/90 rounded-xl px-4 py-3.5 flex items-center gap-3.5">
                    <Calculator
                      className="w-6 h-6 text-[#14253B] shrink-0"
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-[#14253B]">
                        Power BI semantic model
                      </p>
                      <p className="text-xs sm:text-[13px] text-slate-600">
                        Power Query: data transformation | DAX: business
                        calculations
                      </p>
                    </div>
                  </div>

                  {/* SVG Connector: Down arrow into QA */}
                  <svg
                    viewBox="0 0 400 26"
                    className="w-full h-6.5 block"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="200"
                      y1="2"
                      x2="200"
                      y2="21"
                      stroke="#0F6A63"
                      strokeWidth="2"
                    />
                    <path
                      d="M194 15L200 22L206 15"
                      stroke="#0F6A63"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* Layer 4: Data Validation & QA */}
                  <div className="bg-[#E5F4F1] border border-[#C6E4DE] rounded-lg px-4 py-2.5 text-center">
                    <p className="text-xs sm:text-sm font-semibold text-[#0F6A63]">
                      Data validation and quality assurance
                    </p>
                  </div>

                  {/* SVG Connector: Down arrow into Power BI Reports */}
                  <svg
                    viewBox="0 0 400 26"
                    className="w-full h-6.5 block"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="200"
                      y1="2"
                      x2="200"
                      y2="21"
                      stroke="#0F6A63"
                      strokeWidth="2"
                    />
                    <path
                      d="M194 15L200 22L206 15"
                      stroke="#0F6A63"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* Layer 5: Power BI Reports Output */}
                  <div className="bg-[#09124f] text-white rounded-xl px-4 py-3.5 text-center">
                    <p className="font-display text-xs sm:text-sm font-bold">
                      Power BI reports{' '}
                      <span className="font-normal text-indigo-200">
                        | Scheduled refresh and historical insights
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Expected Business Impact (Left) + Technology Stack (Right) */}
          <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Expected Business Impact */}
              <div className="lg:col-span-7">
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight">
                  Expected business impact
                </h4>
                <p className="text-sm text-slate-600 mt-1 mb-5">
                  A more reliable, scalable reporting process that frees teams
                  to focus on decision-making instead of spreadsheet
                  preparation.
                </p>

                <ul className="space-y-3.5">
                  {EXPECTED_IMPACT.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckSquare
                        className="w-5 h-5 text-[#006600] shrink-0 mt-0.5"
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

              {/* Right: Technology Stack (Unboxed with Brand Logos) */}
              <div className="lg:col-span-5 pt-6 border-t border-slate-200 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-10">
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-6">
                  Technology stack
                </h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-7">
                  {TECH_STACK.map((tech) => (
                    <div
                      key={tech.title}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="mb-2.5">{tech.renderLogo()}</div>
                      <p className="font-display text-sm sm:text-[15px] font-bold text-[#14253B]">
                        {tech.title}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        {tech.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA & Download Banner */}
          <div className="px-4 py-5 sm:px-6 sm:py-6 lg:px-10 bg-[#F8F9FE] border-t border-slate-200">
            <div className="rounded-xl bg-[#09124f] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="max-w-2xl">
                <h4 className="font-display text-lg sm:text-xl font-bold text-white">
                  Transform. Automate. Simplify.
                </h4>
                <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                  Datics Analytics helps organisations move beyond complex
                  spreadsheets and unlock the value of their data through
                  intelligent reporting solutions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={PDF_PATH}
                  download="Datics_Analytics_Excel_to_Power_BI_Case_Study.pdf"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 text-sm font-semibold text-white border border-[#6EC6C1]/65 hover:bg-[#6EC6C1]/12 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onDiscussProject}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 text-sm font-bold text-[#09124f] bg-[#6EC6C1] hover:bg-[#8FD6D2] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
