import { useEffect, useState } from 'react';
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
  FileText,
  Files,
  Layers,
  Users,
  X,
} from 'lucide-react';
import EnterpriseWarehouseCaseStudyContent, {
  EnterpriseWarehouseIllustration,
} from './EnterpriseWarehouseCaseStudyContent';

interface CaseStudiesSectionProps {
  onDiscussProject: () => void;
}

const PDF_PATH =
  '/assets/aistudio/Datics_Analytics_Excel_to_Power_BI_Case_Study_f2492060.pdf';

type ChallengeIconKey =
  | 'clock'
  | 'files'
  | 'calculator'
  | 'alert'
  | 'database'
  | 'check'
  | 'users'
  | 'layers';

interface ChallengeItem {
  title: string;
  description: string;
  iconKey: ChallengeIconKey;
}

interface ProcessColumn {
  title: string;
  subtitle: string;
  headerBg: string;
  stepBg: string;
  stepBorder: string;
  arrowColor: string;
  steps: string[];
}

interface SolutionPhase {
  title: string;
  description: string;
  headerBg: string;
  cardBorder: string;
  checkColor: string;
  points: { label: string; detail: string }[];
}

interface ImpactItem {
  title: string;
  description: string;
}

type TechLogoKey = 'powerbi' | 'sharepoint' | 'powerquery' | 'dax' | 'generic';

interface TechItem {
  title: string;
  description: string;
  logoKey: TechLogoKey;
}

interface CaseStudy {
  id: string;
  isCustom?: boolean;
  title: string;
  subtitle?: string;
  tags: string[];
  pdfPath?: string;
  pdfDownloadName?: string;
  hasExcelIllustration?: boolean;
  hasMedallionIllustration?: boolean;
  useCustomContent?: 'enterprise-warehouse';
  cardOverviewLabel?: string;
  cardSummary?: string;
  bottomHeading?: string;
  bottomDescription?: string;
  clientOverview: string;
  businessChallengesIntro?: string;
  businessChallenges: ChallengeItem[];
  solutionIntro?: string;
  solutionPhases: SolutionPhase[];
  solutionOutro?: string;
  roadmapTitle?: string;
  roadmapSubtitle?: string;
  roadmapColumns?: ProcessColumn[];
  expectedImpactSubtitle?: string;
  expectedImpact: ImpactItem[];
  techStack: TechItem[];
}

const DEFAULT_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'excel-to-power-bi',
    title:
      'Transforming Manual Excel Reporting into Automated Power BI Reporting',
    tags: [
      'Reporting Automation',
      'Digital Transformation',
      'Operational Efficiency',
    ],
    pdfPath: PDF_PATH,
    pdfDownloadName: 'Datics_Analytics_Excel_to_Power_BI_Case_Study.pdf',
    hasExcelIllustration: true,
    clientOverview:
      'One of our clients relied heavily on manual Excel-based processes to manage recruitment, resource capacity and operational performance reporting. Multiple data sources, complex calculations and manual interventions made the reporting process increasingly inefficient and difficult to scale.',
    businessChallengesIntro:
      'The existing reporting process involved weekly data exports, manual data consolidation and updates across multiple Excel workbooks.',
    businessChallenges: [
      {
        title: 'Time-consuming and resource-intensive',
        description: 'Lengthy weekly reporting cycles.',
        iconKey: 'clock',
      },
      {
        title: 'Fragmented data',
        description: 'Multiple disconnected Excel files.',
        iconKey: 'files',
      },
      {
        title: 'Complex calculations',
        description: 'Slow workbook performance.',
        iconKey: 'calculator',
      },
      {
        title: 'Manual errors',
        description: 'Risk from manual processing.',
        iconKey: 'alert',
      },
      {
        title: 'Lost historical data',
        description: 'Existing records overwritten weekly.',
        iconKey: 'database',
      },
      {
        title: 'Limited governance',
        description: 'Restricted audit trail and reporting.',
        iconKey: 'check',
      },
      {
        title: 'Heavy reliance on individual team members',
        description: 'Key reporting knowledge held by a few people.',
        iconKey: 'users',
      },
      {
        title: 'Lack of a single source of truth',
        description: 'No unified, governed reporting dataset.',
        iconKey: 'layers',
      },
    ],
    solutionIntro:
      'Datics Analytics designed a two-phase Power BI transformation roadmap to streamline reporting, automate manual processes and establish a scalable data management architecture.',
    solutionPhases: [
      {
        title: 'Phase 1: SharePoint Data Integration and Reporting Automation',
        description:
          'The first phase focuses on delivering immediate business value by leveraging existing Microsoft technologies and minimising manual intervention.',
        headerBg: 'bg-[#0B7268]',
        cardBorder: 'border-[#D4EAE4]',
        checkColor: 'text-[#0B7268]',
        points: [
          {
            label: 'Centralised Data Management',
            detail: 'SharePoint integration to store and manage source data.',
          },
          {
            label: 'Structured Data Collection',
            detail:
              'Standardised data capture through SharePoint Lists or Microsoft Forms.',
          },
          {
            label: 'Automated Data Consolidation',
            detail:
              'Integration of multiple data sources into a centralised Power BI semantic model.',
          },
          {
            label: 'Business Logic Automation',
            detail:
              'Replacement of complex Excel formulas with Power Query and DAX calculations.',
          },
          {
            label: 'Historical Data Retention',
            detail:
              'Preservation of weekly data for trend analysis and historical reporting.',
          },
          {
            label: 'Interactive Reporting',
            detail:
              'Power BI dashboards with scheduled refresh, drill-through capabilities and report sharing.',
          },
          {
            label: 'Quality Assurance',
            detail:
              'Data validation and testing to ensure reporting accuracy.',
          },
        ],
      },
      {
        title: 'Phase 2: Database Integration and Scalable Data Management',
        description:
          'The second phase focuses on transitioning from SharePoint-based data storage to a robust, database-driven architecture that supports long-term business growth.',
        headerBg: 'bg-[#1C5E96]',
        cardBorder: 'border-[#D5E3F1]',
        checkColor: 'text-[#1C5E96]',
        points: [
          {
            label: 'Centralised Database',
            detail:
              'Migration of source and historical data into a structured database.',
          },
          {
            label: 'Data Integration',
            detail:
              'Establishment of scalable data pipelines between source systems and the database.',
          },
          {
            label: 'Data Quality and Integrity',
            detail:
              'Implementation of validation rules, data consistency checks and duplicate prevention.',
          },
          {
            label: 'Enhanced Data Governance',
            detail:
              'Improved security, access controls, auditability and data management.',
          },
          {
            label: 'Performance Optimisation',
            detail:
              'Efficient data processing and retrieval to support Power BI reporting.',
          },
          {
            label: 'Scalable Architecture',
            detail:
              'A future-ready data platform capable of accommodating increasing data volumes and evolving business requirements.',
          },
        ],
      },
    ],
    solutionOutro:
      'This phased approach is designed to deliver immediate reporting efficiencies while establishing a sustainable foundation for long-term data transformation.',
    roadmapTitle: 'From Manual Reporting to a Two-Phase Automation Roadmap',
    roadmapSubtitle:
      'Phased transition from spreadsheet-heavy weekly workflows to a governed Power BI and database-backed platform.',
    roadmapColumns: [
      {
        title: 'Manual Process',
        subtitle: 'Current state',
        headerBg: 'bg-[#8E4B3C]',
        stepBg: 'bg-[#FCF2EE]',
        stepBorder: 'border-[#F2DFD6]',
        arrowColor: 'text-[#8E4B3C]',
        steps: [
          'Manual data export',
          'Multiple Excel files',
          'Manual consolidation',
          'Complex formulas',
          'Manual updates',
          'Static reports',
        ],
      },
      {
        title: 'Phase 1',
        subtitle: 'SharePoint integration',
        headerBg: 'bg-[#0B7268]',
        stepBg: 'bg-[#EDF7F4]',
        stepBorder: 'border-[#D4EAE4]',
        arrowColor: 'text-[#0B7268]',
        steps: [
          'Weekly data export',
          'SharePoint folders & lists',
          'Power BI semantic model',
          'Power Query & DAX',
          'Scheduled refresh',
          'Interactive reports',
        ],
      },
      {
        title: 'Phase 2',
        subtitle: 'Database management',
        headerBg: 'bg-[#1C5E96]',
        stepBg: 'bg-[#EEF4FA]',
        stepBorder: 'border-[#D5E3F1]',
        arrowColor: 'text-[#1C5E96]',
        steps: [
          'Source data ingestion',
          'Centralised database',
          'Structured data management',
          'Power BI semantic model',
          'Scheduled refresh',
          'Interactive reports',
        ],
      },
    ],
    expectedImpactSubtitle:
      'A more reliable, scalable reporting process that frees teams to focus on decision-making instead of spreadsheet preparation.',
    expectedImpact: [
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
    ],
    techStack: [
      {
        title: 'Power BI',
        description: 'Interactive reports',
        logoKey: 'powerbi',
      },
      {
        title: 'SharePoint',
        description: 'Data collection and storage',
        logoKey: 'sharepoint',
      },
      {
        title: 'Power Query',
        description: 'Data transformation',
        logoKey: 'powerquery',
      },
      {
        title: 'DAX',
        description: 'Business calculations',
        logoKey: 'dax',
      },
    ],
  },
  {
    id: 'enterprise-data-warehouse-power-bi',
    title: 'Enterprise Data Warehouse and Executive Power BI Reporting',
    subtitle:
      'Transforming complex enterprise data into trusted executive insights through Databricks, automated data engineering and Power BI.',
    tags: ['End-to-End Analytics', 'Databricks', 'Microsoft Power BI'],
    hasMedallionIllustration: true,
    useCustomContent: 'enterprise-warehouse',
    cardOverviewLabel: 'Project Overview',
    cardSummary: '7 business challenges · Medallion architecture · 6 key outcomes',
    bottomHeading:
      'Transform your data. Automate your reporting. Empower your business.',
    bottomDescription:
      'Datics Analytics delivers end-to-end Databricks and Power BI solutions that turn complex enterprise data into trusted executive insights.',
    clientOverview:
      'An enterprise organisation required a scalable and reliable business intelligence solution to monitor executive-level KPIs and provide senior leadership with a consolidated view of business performance.',
    businessChallenges: [],
    solutionPhases: [],
    expectedImpact: [],
    techStack: [],
  },
];

function renderChallengeIcon(iconKey: ChallengeIconKey) {
  const props = {
    className: 'w-7 h-7 text-[#A45D43] shrink-0 mt-0.5',
    strokeWidth: 1.65,
    'aria-hidden': true as const,
  };
  switch (iconKey) {
    case 'clock':
      return <Clock {...props} />;
    case 'files':
      return <Files {...props} />;
    case 'calculator':
      return <Calculator {...props} />;
    case 'alert':
      return <AlertCircle {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'check':
      return <CheckCircle2 {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'layers':
      return <Layers {...props} />;
  }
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
      <rect
        x="4"
        y="6"
        width="24"
        height="28"
        rx="3"
        fill="#E6F4EC"
        stroke="#107C41"
        strokeWidth="1.8"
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

function renderTechLogo(logoKey: TechLogoKey, label: string) {
  switch (logoKey) {
    case 'powerbi':
      return <PowerBILogo />;
    case 'sharepoint':
      return <SharePointLogo />;
    case 'powerquery':
      return <PowerQueryLogo />;
    case 'dax':
      return <DaxLogo />;
    default: {
      const initials = label
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() ?? '')
        .join('');
      return (
        <div
          className="w-11 h-11 rounded-lg bg-[#09124f] text-[#6EC6C1] flex items-center justify-center font-display text-xs font-extrabold shrink-0"
          aria-hidden="true"
        >
          {initials || 'BI'}
        </div>
      );
    }
  }
}

function ExcelToPowerBIIllustration({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full ${
        compact ? 'max-w-[380px]' : 'max-w-[460px]'
      } mx-auto lg:mx-0 shrink-0`}
    >
      <svg
        viewBox="0 0 460 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Diagram transforming manual Excel spreadsheets into interactive Power BI dashboards"
        className="w-full h-auto"
      >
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
        <g stroke="#BBDAC7" strokeWidth="1">
          <line x1="34" y1="68" x2="132" y2="68" />
          <line x1="34" y1="84" x2="132" y2="84" />
          <line x1="34" y1="100" x2="132" y2="100" />
          <line x1="34" y1="116" x2="132" y2="116" />
          <line x1="34" y1="132" x2="132" y2="132" />
          <line x1="66" y1="52" x2="66" y2="146" />
          <line x1="99" y1="52" x2="99" y2="146" />
        </g>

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

        <rect x="224" y="16" width="226" height="130" rx="8" fill="#FFFFFF" />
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

        <rect x="234" y="45" width="62" height="22" rx="4" fill="#F1F5F9" />
        <rect x="240" y="51" width="26" height="4" rx="2" fill="#47668F" />
        <rect x="240" y="59" width="38" height="3" rx="1.5" fill="#CBD5E1" />

        <rect x="304" y="45" width="62" height="22" rx="4" fill="#F1F5F9" />
        <rect x="310" y="51" width="30" height="4" rx="2" fill="#47668F" />
        <rect x="310" y="59" width="36" height="3" rx="1.5" fill="#CBD5E1" />

        <rect x="374" y="45" width="66" height="22" rx="4" fill="#F1F5F9" />
        <rect x="380" y="51" width="28" height="4" rx="2" fill="#47668F" />
        <rect x="380" y="59" width="40" height="3" rx="1.5" fill="#CBD5E1" />

        <rect x="238" y="110" width="9" height="24" rx="2" fill="#E0A100" />
        <rect x="252" y="92" width="9" height="42" rx="2" fill="#1C3D7A" />
        <rect x="266" y="102" width="9" height="32" rx="2" fill="#E0A100" />
        <rect x="280" y="84" width="9" height="50" rx="2" fill="#1C3D7A" />
        <rect x="294" y="95" width="9" height="39" rx="2" fill="#E0A100" />
        <rect x="308" y="76" width="9" height="58" rx="2" fill="#1C3D7A" />
        <rect x="322" y="86" width="9" height="48" rx="2" fill="#E0A100" />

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

const PLACEHOLDER_CASE_STUDIES = [
  {
    id: 'placeholder-2',
    label: 'Case Study 03',
    title: 'Coming soon',
    description:
      'Another Power BI delivery story will be added here shortly.',
  },
];

export default function CaseStudiesSection({
  onDiscussProject,
}: CaseStudiesSectionProps) {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!activeStudy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveStudy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeStudy]);

  return (
    <section
      id="case-studies"
      className="py-12 sm:py-16 lg:py-20 bg-[#E4E8FA] border-b border-[#C7CFF0] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-7 sm:mb-9">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#24389c] mb-2">
            Case Studies
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Real-world Power BI transformations
          </h2>
          <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
            Click any case study below to read the full project overview,
            business challenges, solution roadmap, and expected impact.
          </p>
        </div>

        {/* Clickable Case Studies Card Grid + Upcoming Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {DEFAULT_CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="group bg-white border border-[#C7CFF0] hover:border-[#6EC6C1] rounded-2xl overflow-hidden shadow-[0_6px_22px_-12px_rgba(9,18,79,0.16)] hover:shadow-[0_18px_36px_-16px_rgba(9,18,79,0.22)] transition-all duration-200 flex flex-col justify-between"
            >
              {/* Navy card banner */}
              <div className="bg-[#09124f] p-5 sm:p-6 text-white md:min-h-[348px] flex flex-col">
                <div className="flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-display text-lg sm:text-[19px] font-bold text-white leading-snug [text-wrap:balance]">
                      <button
                        type="button"
                        onClick={() => setActiveStudy(study)}
                        className="text-left hover:text-[#8FD6D2] transition-colors cursor-pointer"
                      >
                        {study.title}
                      </button>
                    </h3>
                    <p className="text-xs font-medium text-[#6EC6C1] mt-2 leading-relaxed">
                      {study.tags.map((tag, idx) => (
                        <span key={tag}>
                          {tag}
                          {idx < study.tags.length - 1 && (
                            <span className="text-white/40 mx-1.5">|</span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>

                  <div className="mt-auto">
                    {study.hasExcelIllustration && (
                      <ExcelToPowerBIIllustration compact />
                    )}
                    {study.hasMedallionIllustration && (
                      <EnterpriseWarehouseIllustration compact />
                    )}
                  </div>
                </div>
              </div>

              {/* Concise preview body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#1F8A82] mb-1.5">
                    {study.cardOverviewLabel ?? 'Client Overview'}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed text-justify line-clamp-3">
                    {study.clientOverview}
                  </p>

                  {/* Quiet unboxed metadata summary */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                    {study.cardSummary ? (
                      <span>{study.cardSummary}</span>
                    ) : (
                      <>
                        {study.businessChallenges.length > 0 && (
                          <span>
                            {study.businessChallenges.length} business challenges
                          </span>
                        )}
                        {study.businessChallenges.length > 0 &&
                          study.solutionPhases.length > 0 && (
                            <span aria-hidden="true">·</span>
                          )}
                        {study.solutionPhases.length > 0 && (
                          <span>
                            {study.solutionPhases.length}-phase roadmap
                          </span>
                        )}
                        {(study.businessChallenges.length > 0 ||
                          study.solutionPhases.length > 0) &&
                          study.expectedImpact.length > 0 && (
                            <span aria-hidden="true">·</span>
                          )}
                        {study.expectedImpact.length > 0 && (
                          <span>{study.expectedImpact.length} key outcomes</span>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Card footer actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveStudy(study)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[42px] py-2 text-sm font-bold text-[#09124f] bg-[#6EC6C1] hover:bg-[#8FD6D2] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Read full case study</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <div className="flex items-center gap-3 justify-end">
                    {study.pdfPath && (
                      <a
                        href={study.pdfPath}
                        download={
                          study.pdfDownloadName ?? 'Datics_Case_Study.pdf'
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#09124f] hover:text-[#1F8A82] transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {PLACEHOLDER_CASE_STUDIES.map((slot) => (
            <div
              key={slot.id}
              className="bg-white/65 border border-dashed border-[#B2BEEB] rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[340px]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E8F6F4] flex items-center justify-center mb-4">
                <FileText
                  className="w-5 h-5 text-[#1F8A82]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1F8A82] mb-1.5">
                {slot.label}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#09124f]">
                {slot.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 max-w-[26ch] leading-relaxed">
                {slot.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Full Case Study Reader Modal */}
      {activeStudy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#071336]/65 backdrop-blur-[2px]"
            onClick={() => setActiveStudy(null)}
            aria-hidden="true"
          />

          <article className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#C7CFF0]">
            {/* Sticky top bar inside modal */}
            <div className="sticky top-0 z-20 bg-[#09124f]/95 backdrop-blur-sm px-4 sm:px-6 lg:px-10 py-3 border-b border-white/10 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6EC6C1] truncate">
                Full Case Study
              </p>
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                aria-label="Close case study"
                className="w-9 h-9 rounded-lg text-slate-200 hover:bg-white/10 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navy Hero Banner */}
            <div className="bg-[#09124f] px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-9 text-white">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
                <div className="max-w-xl">
                  <h3
                    id="case-study-modal-title"
                    className="font-display text-xl sm:text-2xl lg:text-[26px] font-bold text-white leading-snug [text-wrap:balance]"
                  >
                    {activeStudy.title}
                  </h3>
                  {activeStudy.subtitle && (
                    <p className="text-sm text-slate-200 mt-2 leading-relaxed">
                      {activeStudy.subtitle}
                    </p>
                  )}
                  <p className="text-xs sm:text-[13px] font-medium text-[#6EC6C1] mt-2.5 tracking-[0.01em]">
                    {activeStudy.tags.map((tag, idx) => (
                      <span key={tag}>
                        {tag}
                        {idx < activeStudy.tags.length - 1 && (
                          <span className="text-white/40 mx-1.5">|</span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>

                {activeStudy.hasExcelIllustration && (
                  <ExcelToPowerBIIllustration />
                )}
                {activeStudy.hasMedallionIllustration && (
                  <EnterpriseWarehouseIllustration />
                )}
              </div>
            </div>

            {activeStudy.useCustomContent === 'enterprise-warehouse' ? (
              <EnterpriseWarehouseCaseStudyContent />
            ) : (
              <>
            {/* Client Overview */}
            <div className="px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8 bg-[#FAFBFD] border-b border-slate-200">
              <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
                Client Overview
              </h4>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
                {activeStudy.clientOverview}
              </p>
            </div>

            {/* Business Challenges */}
            {activeStudy.businessChallenges.length > 0 && (
              <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 border-b border-slate-200 bg-white">
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
                  Business Challenges
                </h4>
                {activeStudy.businessChallengesIntro && (
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
                    {activeStudy.businessChallengesIntro}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                  {activeStudy.businessChallenges.map((challenge) => (
                    <div
                      key={challenge.title}
                      className="flex items-start gap-4"
                    >
                      {renderChallengeIcon(challenge.iconKey)}
                      <div>
                        <h5 className="font-display text-[15px] font-bold text-[#14253B] leading-snug">
                          {challenge.title}
                        </h5>
                        {challenge.description && (
                          <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                            {challenge.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Our Solution */}
            {(activeStudy.solutionIntro ||
              activeStudy.solutionPhases.length > 0) && (
              <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10 bg-[#FAFBFD] border-b border-slate-200">
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
                  Our Solution
                </h4>
                {activeStudy.solutionIntro && (
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-6">
                    {activeStudy.solutionIntro}
                  </p>
                )}

                {activeStudy.solutionPhases.length > 0 && (
                  <div
                    className={`grid grid-cols-1 ${
                      activeStudy.solutionPhases.length > 1
                        ? 'lg:grid-cols-2'
                        : ''
                    } gap-6 items-stretch`}
                  >
                    {activeStudy.solutionPhases.map((phase) => (
                      <div
                        key={phase.title}
                        className={`bg-white border ${phase.cardBorder} rounded-xl overflow-hidden flex flex-col`}
                      >
                        <div className={`${phase.headerBg} text-white px-5 py-4`}>
                          <h5 className="font-display text-base sm:text-[17px] font-bold leading-snug">
                            {phase.title}
                          </h5>
                        </div>

                        <div className="p-5 sm:p-6 flex-1 flex flex-col">
                          {phase.description && (
                            <p className="text-sm text-slate-600 leading-relaxed mb-5">
                              {phase.description}
                            </p>
                          )}

                          <ul className="space-y-3">
                            {phase.points.map((point) => (
                              <li
                                key={point.label}
                                className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                              >
                                <CheckCircle2
                                  className={`w-4.5 h-4.5 ${phase.checkColor} shrink-0 mt-0.5`}
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <span>
                                  <strong className="font-semibold text-[#14253B]">
                                    {point.label}
                                    {point.detail ? ':' : ''}
                                  </strong>{' '}
                                  {point.detail}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeStudy.solutionOutro && (
                  <p className="text-sm sm:text-[15px] font-medium text-[#14253B] leading-relaxed text-justify mt-6">
                    {activeStudy.solutionOutro}
                  </p>
                )}
              </div>
            )}

            {/* Roadmap Diagram */}
            {activeStudy.roadmapColumns &&
              activeStudy.roadmapColumns.length > 0 && (
                <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10 bg-white border-b border-slate-200">
                  <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight">
                    {activeStudy.roadmapTitle}
                  </h4>
                  {activeStudy.roadmapSubtitle && (
                    <p className="text-sm text-slate-600 mt-1 mb-6 max-w-3xl">
                      {activeStudy.roadmapSubtitle}
                    </p>
                  )}

                  <div className="bg-[#FAFBFD] border border-slate-200 rounded-xl p-4 sm:p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4">
                      {activeStudy.roadmapColumns.map((col) => (
                        <div key={col.title} className="flex flex-col">
                          <div
                            className={`${col.headerBg} text-white rounded-lg px-4 py-3 text-center mb-3`}
                          >
                            <p className="font-display text-base font-bold leading-tight">
                              {col.title}
                            </p>
                            <p className="text-xs text-white/90 mt-0.5 leading-tight">
                              {col.subtitle}
                            </p>
                          </div>

                          <div className="flex flex-col">
                            {col.steps.map((step, idx) => (
                              <div
                                key={`${col.title}-${step}`}
                                className="flex flex-col items-center"
                              >
                                <div
                                  className={`w-full ${col.stepBg} border ${col.stepBorder} rounded-lg px-4 py-3.5 text-center text-sm font-medium text-[#14253B] leading-snug`}
                                >
                                  {step}
                                </div>
                                {idx < col.steps.length - 1 && (
                                  <ArrowDown
                                    className={`w-4 h-4 my-1.5 ${col.arrowColor}`}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            {/* Expected Business Impact & Technology Stack */}
            {(activeStudy.expectedImpact.length > 0 ||
              activeStudy.techStack.length > 0) && (
              <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9 bg-[#FAFBFD]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  {activeStudy.expectedImpact.length > 0 && (
                    <div
                      className={
                        activeStudy.techStack.length > 0
                          ? 'lg:col-span-7'
                          : 'lg:col-span-12'
                      }
                    >
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight">
                        Expected business impact
                      </h4>
                      {activeStudy.expectedImpactSubtitle && (
                        <p className="text-sm text-slate-600 mt-1 mb-5">
                          {activeStudy.expectedImpactSubtitle}
                        </p>
                      )}

                      <ul className="space-y-3.5 mt-4">
                        {activeStudy.expectedImpact.map((item) => (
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
                                {item.title}
                                {item.description ? ':' : ''}
                              </strong>{' '}
                              {item.description}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeStudy.techStack.length > 0 && (
                    <div
                      className={`${
                        activeStudy.expectedImpact.length > 0
                          ? 'lg:col-span-5 pt-6 border-t border-slate-200 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-10'
                          : 'lg:col-span-12'
                      }`}
                    >
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-6">
                        Technology stack
                      </h4>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-7">
                        {activeStudy.techStack.map((tech) => (
                          <div
                            key={tech.title}
                            className="flex flex-col items-center text-center"
                          >
                            <div className="mb-2.5">
                              {renderTechLogo(tech.logoKey, tech.title)}
                            </div>
                            <p className="font-display text-sm sm:text-[15px] font-bold text-[#14253B]">
                              {tech.title}
                            </p>
                            {tech.description && (
                              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                                {tech.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
              </>
            )}

            {/* Bottom CTA Banner */}
            <div className="px-4 py-5 sm:px-6 sm:py-6 lg:px-10 bg-[#F8F9FE] border-t border-slate-200">
              <div className="rounded-xl bg-[#09124f] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="max-w-2xl">
                  <h4 className="font-display text-lg sm:text-xl font-bold text-white">
                    {activeStudy.bottomHeading ?? 'Transform. Automate. Simplify.'}
                  </h4>
                  <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                    {activeStudy.bottomDescription ??
                      'Datics Analytics helps organisations move beyond complex spreadsheets and unlock the value of their data through intelligent reporting solutions.'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                  {activeStudy.pdfPath && (
                    <a
                      href={activeStudy.pdfPath}
                      download={
                        activeStudy.pdfDownloadName ?? 'Datics_Case_Study.pdf'
                      }
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 text-sm font-semibold text-white border border-[#6EC6C1]/65 hover:bg-[#6EC6C1]/12 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStudy(null);
                      onDiscussProject();
                    }}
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
      )}
    </section>
  );
}
