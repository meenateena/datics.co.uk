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
  Files,
  Layers,
  Users,
  X,
} from 'lucide-react';
import EnterpriseWarehouseCaseStudyContent, {
  EnterpriseWarehouseIllustration,
} from './EnterpriseWarehouseCaseStudyContent';
import PowerBIAdoptionCaseStudyContent, {
  PowerBIAdoptionIllustration,
} from './PowerBIAdoptionCaseStudyContent';
import SupplyChainCaseStudyContent, {
  SupplyChainIllustration,
} from './SupplyChainCaseStudyContent';
import DatabricksMedallionCaseStudyContent, {
  DatabricksMedallionIllustration,
} from './DatabricksMedallionCaseStudyContent';
import AzurePaymentCaseStudyContent, {
  AzurePaymentIllustration,
} from './AzurePaymentCaseStudyContent';

interface CaseStudiesSectionProps {
  onDiscussProject: () => void;
}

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
  hasExcelIllustration?: boolean;
  hasMedallionIllustration?: boolean;
  hasHierarchyIllustration?: boolean;
  hasSupplyChainIllustration?: boolean;
  hasDatabricksMedallionIllustration?: boolean;
  hasAzurePaymentIllustration?: boolean;
  useCustomContent?:
    | 'enterprise-warehouse'
    | 'power-bi-adoption'
    | 'supply-chain'
    | 'databricks-medallion'
    | 'azure-payment';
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
    hasExcelIllustration: true,
    clientOverview:
      'An organisation relied heavily on manual Excel-based processes to manage operational and business performance reporting. Multiple data sources, complex calculations and manual interventions made the reporting process increasingly inefficient and difficult to scale.',
    businessChallengesIntro:
      'The existing reporting process involved recurring data exports, manual data consolidation and updates across multiple Excel workbooks.',
    businessChallenges: [
      {
        title: 'Time-consuming and resource-intensive',
        description: 'Lengthy recurring reporting cycles.',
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
        description: 'Existing records overwritten regularly.',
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
              'Preservation of historical data for trend analysis and ongoing reporting.',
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
      'Phased transition from spreadsheet-heavy recurring workflows to a governed Power BI and database-backed platform.',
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
          'Recurring data export',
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
          'Reduced recurring reporting workload and less time spent recalculating workbooks.',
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
          'Historical records retained for trend and performance analysis.',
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
    cardOverviewLabel: 'Case Study Overview',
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
  {
    id: 'enterprise-power-bi-adoption',
    title: 'Enterprise Power BI Adoption & Centralised Reporting Framework',
    tags: [
      'Enterprise Business Intelligence',
      'Reporting Governance',
      'Executive Dashboards',
      'Power BI Apps',
    ],
    hasHierarchyIllustration: true,
    useCustomContent: 'power-bi-adoption',
    cardOverviewLabel: 'Case Study Overview',
    cardSummary: '7 business challenges · 3-tier hierarchy · 7 outcomes',
    bottomHeading:
      'Scale Power BI adoption with a governed reporting framework.',
    bottomDescription:
      'Datics Analytics designs centralised Power BI Apps, standardised KPI governance and executive reporting hierarchies built for enterprise-wide adoption.',
    clientOverview:
      'A large enterprise required a structured and scalable reporting framework to drive Power BI adoption across the organisation. Existing reports were fragmented across business functions, resulting in inconsistent KPIs, duplicated reporting efforts and limited visibility of overall business performance.',
    businessChallenges: [],
    solutionPhases: [],
    expectedImpact: [],
    techStack: [],
  },
  {
    id: 'enterprise-supply-chain-logistics',
    title: 'Supply Chain & Logistics Reporting Transformation',
    tags: [
      'Supply Chain Analytics',
      'Business Intelligence',
      'Reporting Automation',
      'Digital Transformation',
    ],
    hasSupplyChainIllustration: true,
    useCustomContent: 'supply-chain',
    cardOverviewLabel: 'Case Study Overview',
    cardSummary: '7 business challenges · 2-phase roadmap · 7 outcomes',
    bottomHeading: 'From Manual Reporting to Enterprise Analytics.',
    bottomDescription:
      'Datics Analytics helps organisations transform fragmented reporting processes into centralised, governed and scalable analytics solutions.',
    clientOverview:
      'An organisation operating within the supply chain and logistics sector relied on multiple Excel-based reporting processes to monitor business performance and support operational decision-making.',
    businessChallenges: [],
    solutionPhases: [],
    expectedImpact: [],
    techStack: [],
  },
  {
    id: 'databricks-medallion-architecture',
    title: 'Databricks Medallion Architecture Implementation',
    subtitle:
      'Transforming fragmented data into a scalable, reliable enterprise data platform.',
    tags: ['Databricks', 'Delta Lake', 'PySpark & SQL', 'Power BI'],
    hasDatabricksMedallionIllustration: true,
    useCustomContent: 'databricks-medallion',
    cardOverviewLabel: 'Case Study Overview',
    bottomHeading:
      'Build a scalable, governed enterprise data platform.',
    bottomDescription:
      'Datics designs and implements Databricks Medallion Architectures that turn fragmented systems into automated, analytics-ready datasets.',
    clientOverview:
      'An enterprise organisation required a modern data architecture to consolidate information from multiple business systems, improve data quality and establish a reliable foundation for enterprise analytics and Power BI reporting.',
    businessChallenges: [],
    solutionPhases: [],
    expectedImpact: [],
    techStack: [],
  },
  {
    id: 'azure-data-warehouse-customer-payment',
    title: 'Azure Data Warehouse & Customer Payment Reporting Solution',
    tags: [
      'Azure SQL Database',
      'Dimensional Modelling',
      'Power BI',
      'Power BI Apps',
    ],
    hasAzurePaymentIllustration: true,
    useCustomContent: 'azure-payment',
    cardOverviewLabel: 'Case Study Overview',
    bottomHeading:
      'Turn complex business rules into trusted, automated reporting.',
    bottomDescription:
      'Datics combines Azure SQL dimensional modelling with Power BI to deliver accurate, auditable and automated enterprise reporting.',
    clientOverview:
      'Datics designed and implemented an end-to-end reporting solution to support accurate customer payments across eight complex business scenarios, combining Azure SQL Database with Power BI.',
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
  const heightClass = compact ? 'h-[112px]' : 'h-[130px]';
  return (
    <div
      className={`w-full ${
        compact ? 'max-w-[392px]' : 'max-w-[476px]'
      } mx-auto lg:mx-0 shrink-0 select-none antialiased`}
      role="img"
      aria-label="Diagram transforming manual Excel spreadsheets into interactive Power BI dashboards"
    >
      <div className="grid grid-cols-[92px_auto_minmax(0,1fr)] sm:grid-cols-[108px_auto_minmax(0,1fr)] items-center gap-2.5 sm:gap-3">
        {/* Stacked Excel workbooks */}
        <div className={`relative ${heightClass} flex items-center`}>
          <div className="absolute top-0 left-0 w-[82%] h-[86%] rounded-md bg-[#EBF5EE] border border-[#2E7D4F]/75 overflow-hidden shadow-sm">
            <div className="h-4 bg-[#21643D]" />
          </div>
          <div className="relative z-10 mt-auto ml-auto w-[86%] h-[88%] rounded-md bg-[#F8FCF9] border border-[#2E7D4F] overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)]">
            <div className="bg-[#29814F] px-2 py-1.5 flex items-center justify-between border-b border-black/10">
              <span className="font-display text-[11px] font-bold tracking-[0.04em] text-white leading-none">
                EXCEL
              </span>
            </div>
            <div className="flex-1 grid grid-cols-3 grid-rows-4 divide-x divide-y divide-[#BBDAC7] bg-white">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={i % 3 === 0 ? 'bg-[#F2F9F4]' : ''} />
              ))}
            </div>
          </div>
        </div>

        {/* Connector arrow */}
        <ArrowRight
          className="w-4 h-4 sm:w-5 sm:h-5 text-[#6EC6C1] shrink-0"
          strokeWidth={2.5}
          aria-hidden="true"
        />

        {/* Crisp Power BI Dashboard preview */}
        <div
          className={`${heightClass} rounded-lg bg-white overflow-hidden flex flex-col shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)] ring-1 ring-white/25`}
        >
          <div className="bg-[#EDF2F8] px-2.5 py-1.5 border-b border-slate-200/80 flex items-center justify-between gap-1.5">
            <span className="font-display text-[11px] font-bold text-[#09124f] tracking-[0.01em] leading-none truncate">
              Performance Overview
            </span>
          </div>
          <div className="flex-1 p-2 sm:p-2.5 flex flex-col justify-between gap-2">
            {/* 3 mini KPI strips */}
            <div className="grid grid-cols-3 gap-1.5">
              {['border-[#1F8A82]', 'border-[#09124f]', 'border-[#E0A100]'].map(
                (accent, idx) => (
                  <div
                    key={idx}
                    className={`bg-[#F4F7FC] rounded-[3px] border-t-2 ${accent} px-1.5 py-1 space-y-1`}
                  >
                    <div className="h-[3px] w-3/5 rounded-full bg-[#47668F]/70" />
                    <div className="h-[2.5px] w-4/5 rounded-full bg-[#CBD5E1]" />
                  </div>
                )
              )}
            </div>

            {/* Bars + donut */}
            <div className="flex-1 flex items-end justify-between gap-2 min-h-0">
              <div className="flex items-end gap-[3px] h-full flex-1 pt-0.5 border-b border-slate-200 pb-[1px]">
                {[42, 74, 56, 88, 66, 98, 78].map((pct, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-[2px] ${
                      i % 2 === 0 ? 'bg-[#E0A100]' : 'bg-[#09124f]'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                ))}
              </div>
              <svg
                viewBox="0 0 40 40"
                className={`${
                  compact ? 'w-10 h-10' : 'w-12 h-12'
                } shrink-0 self-center`}
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r="13.5"
                  stroke="#E0A100"
                  strokeWidth="6.5"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="13.5"
                  stroke="#09124f"
                  strokeWidth="6.5"
                  strokeDasharray="28 85"
                  strokeDashoffset="6"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp HTML captions */}
      <div
        className={`grid grid-cols-[92px_auto_minmax(0,1fr)] sm:grid-cols-[108px_auto_minmax(0,1fr)] gap-2.5 sm:gap-3 font-display text-[11.5px] font-semibold text-white tracking-[0.01em] leading-none ${
          compact ? 'h-[52px] pt-[18px] items-start' : 'mt-2'
        }`}
      >
        <p className="h-[16px] flex items-center justify-center whitespace-nowrap">
          Manual files
        </p>
        <span className="w-4 sm:w-5" aria-hidden="true" />
        <p className="h-[16px] flex items-center justify-center whitespace-nowrap">
          Interactive dashboards
        </p>
      </div>
    </div>
  );
}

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
        <div className="mb-7 sm:mb-9">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#24389c] mb-2">
            Case Studies
          </p>
          <h2 className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight text-slate-900 lg:whitespace-nowrap">
            Real-world Power BI &amp; analytics transformations
          </h2>
          <div className="max-w-3xl">
            <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
              Discover how Datics delivers real-world data and analytics solutions.
              Our case studies use public or anonymised data to protect client
              confidentiality.
            </p>
            <p className="text-sm sm:text-base text-slate-700 mt-2.5 leading-relaxed">
              Need support with Power BI report development?{' '}
              <button
                type="button"
                onClick={onDiscussProject}
                className="font-semibold text-[#24389c] hover:text-[#09124f] underline underline-offset-2 transition-colors cursor-pointer"
              >
                Contact us
              </button>
              .
            </p>
          </div>
        </div>

        {/* Clickable Case Studies Card Grid (3 per row on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {DEFAULT_CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="group bg-white border border-[#C7CFF0] hover:border-[#6EC6C1] rounded-2xl overflow-hidden shadow-[0_6px_22px_-12px_rgba(9,18,79,0.16)] hover:shadow-[0_18px_36px_-16px_rgba(9,18,79,0.22)] transition-all duration-200 flex flex-col justify-between"
            >
              {/* Navy card banner */}
              <div className="bg-[#09124f] p-5 sm:p-6 text-white md:min-h-[382px] flex-1 flex flex-col">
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
                    {study.hasHierarchyIllustration && (
                      <PowerBIAdoptionIllustration compact />
                    )}
                    {study.hasSupplyChainIllustration && (
                      <SupplyChainIllustration compact />
                    )}
                    {study.hasDatabricksMedallionIllustration && (
                      <DatabricksMedallionIllustration compact />
                    )}
                    {study.hasAzurePaymentIllustration && (
                      <AzurePaymentIllustration compact />
                    )}
                  </div>
                </div>
              </div>

              {/* Compact CTA strip */}
              <div className="px-5 py-4 sm:px-6 bg-white flex items-center justify-between">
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
              </div>
            </article>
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
                {activeStudy.hasHierarchyIllustration && (
                  <PowerBIAdoptionIllustration />
                )}
                {activeStudy.hasSupplyChainIllustration && (
                  <SupplyChainIllustration />
                )}
                {activeStudy.hasDatabricksMedallionIllustration && (
                  <DatabricksMedallionIllustration />
                )}
                {activeStudy.hasAzurePaymentIllustration && (
                  <AzurePaymentIllustration />
                )}
              </div>
            </div>

            {activeStudy.useCustomContent === 'enterprise-warehouse' ? (
              <EnterpriseWarehouseCaseStudyContent />
            ) : activeStudy.useCustomContent === 'power-bi-adoption' ? (
              <PowerBIAdoptionCaseStudyContent />
            ) : activeStudy.useCustomContent === 'supply-chain' ? (
              <SupplyChainCaseStudyContent />
            ) : activeStudy.useCustomContent === 'databricks-medallion' ? (
              <DatabricksMedallionCaseStudyContent />
            ) : activeStudy.useCustomContent === 'azure-payment' ? (
              <AzurePaymentCaseStudyContent />
            ) : (
              <>
            {/* Case Study Overview */}
            <div className="px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8 bg-[#FAFBFD] border-b border-slate-200">
              <h4 className="font-display text-xl sm:text-2xl font-bold text-[#14253B] tracking-tight mb-2">
                Case Study Overview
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
