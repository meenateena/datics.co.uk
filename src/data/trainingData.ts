export const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/meakpeon';

export function getFormspreeEndpoint(): string {
  const raw = (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() || '';
  if (raw.startsWith('https://formspree.io/')) {
    return raw;
  }
  return DEFAULT_FORMSPREE_ENDPOINT;
}

export const DEFAULT_STRIPE_TEST_LINK = 'https://buy.stripe.com/test_cNi3cv5vW6DqcFb71W0VO01';

const STRIPE_ENV_BY_COURSE_ID: Record<string, string | undefined> = {
  'pbi-beginner': import.meta.env.VITE_STRIPE_CHECKOUT_URL_BEGINNER as string | undefined,
  'pbi-intermediate': import.meta.env.VITE_STRIPE_CHECKOUT_URL_INTERMEDIATE as string | undefined,
  'pbi-advanced': import.meta.env.VITE_STRIPE_CHECKOUT_URL_ADVANCED as string | undefined,
};

function isValidStripeUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://buy.stripe.com/') ||
    trimmed.startsWith('https://checkout.stripe.com/')
  );
}

/**
 * Resolves the Stripe Payment Link for a specific course.
 * Priority: course-specific env var -> course.stripeCheckoutUrl -> global VITE_STRIPE_CHECKOUT_URL -> default test link.
 */
export function getStripeCheckoutUrl(course?: Course | null): string {
  if (course) {
    const courseEnv = STRIPE_ENV_BY_COURSE_ID[course.id];
    if (isValidStripeUrl(courseEnv)) {
      return courseEnv.trim();
    }
    if (isValidStripeUrl(course.stripeCheckoutUrl)) {
      return course.stripeCheckoutUrl.trim();
    }
  }
  const globalEnv = import.meta.env.VITE_STRIPE_CHECKOUT_URL as string | undefined;
  if (isValidStripeUrl(globalEnv)) {
    return globalEnv.trim();
  }
  return DEFAULT_STRIPE_TEST_LINK;
}

export type TrackCategory = 'all' | 'power-bi' | 'sql' | 'team';

export interface SyllabusDay {
  day: string;
  title: string;
  topics: string[];
}

export interface Course {
  id: string;
  index: string;
  title: string;
  track: 'power-bi' | 'sql' | 'team';
  trackLabel: string;
  level: string;
  duration: string;
  deliverySummary: string;
  priceGbp: number;
  priceUnit: string;
  priceLabel?: string;
  ctaLabel?: string;
  summary: string;
  outcomes: string[];
  prerequisites: string;
  includedAssets: string[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  stripeCheckoutUrl?: string;
  syllabus: SyllabusDay[];
}

export interface CohortDate {
  id: string;
  courseId: string;
  courseTitle: string;
  track: 'power-bi' | 'sql' | 'team';
  trackLabel: string;
  dateRange: string;
  monthLabel: string;
  format: 'Live Online (Teams)' | 'Live Online (Zoom)';
  seatsLeft: number;
  priceGbp: number;
  teamsLink?: string;
}

export interface ClientOutcome {
  id: string;
  metric: string;
  timeframe: string;
  context: string;
  quote: string;
  author: string;
  role: string;
  organisation: string;
}

export interface LabRow {
  region: string;
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  accounts: number;
  revenueGbp: number;
  priorYearGbp: number;
  marginPct: number;
}

export interface LabScenario {
  id: string;
  label: string;
  track: 'sql' | 'dax';
  businessQuestion: string;
  codeTitle: string;
  code: string;
  keyTakeaway: string;
  formulaNote: string;
}

export const IMAGES = {
  heroWorkshop: '/src/assets/images/hero_data_workshop_1797624703611.jpg',
  powerBiStudio: '/src/assets/images/course_powerbi_studio_1797624703756.jpg',
  sqlEngineering: '/src/assets/images/course_sql_engineering_1797624703790.jpg',
  corporateTraining: '/src/assets/images/corporate_team_training_1797624704483.jpg',
  pbiBeginner: '/assets/courses/pbi-beginner.jpg',
  pbiIntermediate: '/assets/courses/pbi-intermediate.jpg',
  pbiAdvanced: '/assets/courses/pbi-advanced.jpg',
};

export const COURSES: Course[] = [
  {
    id: 'pbi-beginner',
    index: '01',
    title: 'Power BI Beginner',
    track: 'power-bi',
    trackLabel: 'Power BI',
    level: 'Beginner',
    duration: '1 Day',
    deliverySummary: 'On-Site & Live Online',
    priceGbp: 750,
    priceUnit: 'per delegate ex. VAT',
    stripeCheckoutUrl: 'https://buy.stripe.com/test_cNi3cv5vW6DqcFb71W0VO01',
    summary:
      'Start from scratch in Power BI Desktop. Learn how to connect spreadsheets, clean messy columns in Power Query, build clear interactive charts, and publish your first dashboard with confidence.',
    outcomes: [
      'Navigate Power BI Desktop, Power Query, Model, and Report views',
      'Import and tidy Excel, CSV, and SharePoint files without manual edits',
      'Build accessible bar, line, card, matrix, and slicer visuals',
      'Write starter DAX measures and share reports via the Power BI Service',
    ],
    prerequisites: 'Basic Excel familiarity (sorting, filtering, and simple sums). No prior Power BI experience needed.',
    includedAssets: [
      'Beginner-friendly UK sales and operations practice datasets',
      'Step-by-step illustrated lab workbook and PBIX starter files',
      'Quick-reference shortcut sheet for Power Query and visuals',
      '30-day post-course email Q&A with your instructor',
    ],
    featured: true,
    image: IMAGES.pbiBeginner,
    imageAlt: 'Laptop in a bright UK office displaying a clear beginner-friendly revenue dashboard beside a notebook and pen',
    syllabus: [
      {
        day: 'Day 1',
        title: 'Data Preparation, Visuals, Starter DAX & Sharing',
        topics: [
          'Understanding the Power BI workflow: Desktop, Service, and Mobile',
          'Importing and cleaning Excel, CSV, and SharePoint files in Power Query',
          'Creating simple table relationships and starter DAX measures (SUM, AVERAGE, DIVIDE)',
          'Designing clear, color-blind-safe dashboard pages with slicers and publishing to Power BI Service',
        ],
      },
    ],
  },
  {
    id: 'pbi-intermediate',
    index: '02',
    title: 'Power BI Intermediate',
    track: 'power-bi',
    trackLabel: 'Power BI',
    level: 'Intermediate',
    duration: '2 Days',
    deliverySummary: 'On-Site & Live Online',
    priceGbp: 995,
    priceUnit: 'per delegate ex. VAT',
    stripeCheckoutUrl: 'https://buy.stripe.com/test_8x2bJ1aQg6Dqax39a40VO02',
    summary:
      'Move beyond basic reports into robust star-schema data modelling, reusable Power Query logic, time-intelligence DAX measures, and executive drill-through dashboards.',
    outcomes: [
      'Design clean fact and dimension tables aligned to a star schema',
      'Use Power Query parameters, functions, and query folding effectively',
      'Build YoY, YTD, rolling-period, and budget variance measures in DAX',
      'Enhance user journeys with bookmarks, custom tooltips, and drill-through pages',
    ],
    prerequisites: 'Completion of Power BI Beginner or regular experience creating basic reports in Power BI Desktop.',
    includedAssets: [
      'Multi-table UK finance, sales, and inventory training model',
      'Reusable UK fiscal calendar template (April–March & Jan–Dec)',
      'Completed intermediate PBIX reference packs',
      '30-day post-course email Q&A with your instructor',
    ],
    featured: true,
    image: IMAGES.pbiIntermediate,
    imageAlt: 'Analyst reviewing a star-schema data model alongside interactive sales charts on a wide monitor in a UK office',
    syllabus: [
      {
        day: 'Day 1',
        title: 'Star-Schema Modelling & Power Query Patterns',
        topics: [
          'Normalising flat spreadsheets into fact and dimension tables',
          'Managing cardinality, cross-filter direction, and role-playing dates',
          'Dynamic parameters, conditional columns, and preserving query folding',
          'Building a dedicated UK financial calendar and KPI measures table',
        ],
      },
      {
        day: 'Day 2',
        title: 'Intermediate DAX & Interactive Report UX',
        topics: [
          'Mastering CALCULATE, ALL, REMOVEFILTERS, and filter modifiers',
          'Time-intelligence patterns: YTD, prior year, variance %, and rolling averages',
          'Adding drill-through pages, report-page tooltips, and field parameters',
          'Configuring basic Row-Level Security (RLS) and workspace apps',
        ],
      },
    ],
  },
  {
    id: 'pbi-advanced',
    index: '03',
    title: 'Power BI Advanced',
    track: 'power-bi',
    trackLabel: 'Power BI',
    level: 'Advanced',
    duration: '2 Days',
    deliverySummary: 'On-Site & Live Online',
    priceGbp: 1195,
    priceUnit: 'per delegate ex. VAT',
    stripeCheckoutUrl: 'https://buy.stripe.com/test_aFafZh3nO7Hu48F2LG0VO00',
    summary:
      'Tackle enterprise semantic models with deep evaluation-context DAX, calculation groups, Performance Analyzer and DAX Studio tuning, dynamic security, and deployment governance.',
    outcomes: [
      'Master row context, filter context, context transition, and virtual tables',
      'Author calculation groups, dynamic formatting, and complex cohort KPIs',
      'Diagnose and resolve slow visuals with Performance Analyzer and DAX Studio',
      'Implement dynamic RLS, incremental refresh, and deployment pipelines',
    ],
    prerequisites: 'Strong working knowledge of star-schema modelling, Power Query, and CALCULATE/time-intelligence DAX.',
    includedAssets: [
      'Enterprise multi-fact commercial dataset with realistic edge cases',
      'DAX Studio performance diagnostic checklist and script library',
      'Enterprise governance & deployment pipeline reference guide',
      '30-day post-course email Q&A with your instructor',
    ],
    featured: true,
    image: IMAGES.pbiAdvanced,
    imageAlt: 'Dual-monitor executive analytics workstation in a London office displaying operational dashboards and DAX code side by side',
    syllabus: [
      {
        day: 'Day 1',
        title: 'Advanced DAX Engine & Semantic Architecture',
        topics: [
          'Deep dive into evaluation contexts, expanded tables, and context transition',
          'Iterator functions, SUMMARIZECOLUMNS, TREATAS, and semi-additive measures',
          'Calculation groups, dynamic format strings, and multi-currency patterns',
          'Designing composite models, aggregations, and incremental refresh policies',
        ],
      },
      {
        day: 'Day 2',
        title: 'Optimisation, Security & Enterprise Delivery',
        topics: [
          'Tuning formula engine vs storage engine bottlenecks in DAX Studio',
          'Reducing semantic model size and cardinality for faster refreshes',
          'Dynamic Row-Level Security (RLS) and Object-Level Security patterns',
          'Dev/Test/Prod deployment pipelines, endorsement, and Microsoft Fabric readiness',
        ],
      },
    ],
  },
  {
    id: 'pbi-bespoke',
    index: '04',
    title: 'Bespoke Power BI Training',
    track: 'team',
    trackLabel: 'Bespoke Power BI',
    level: 'Tailored to Team',
    duration: 'Flexible',
    deliverySummary: 'On-Site & Live Online',
    priceGbp: 0,
    priceUnit: 'customised for your team',
    priceLabel: 'Bespoke quote',
    ctaLabel: 'Get a Bespoke Quote',
    summary:
      'Custom-designed Power BI workshops built around your own datasets, KPIs, security model, and reporting goals—ideal for mixed-ability teams or specific project delivery.',
    outcomes: [
      'Agenda tailored specifically to your team’s current skill levels and tools',
      'Hands-on exercises built on your own anonymised spreadsheets or SQL views',
      'Direct coaching on live dashboards, DAX measures, and workspace governance',
      'Flexible pacing across single-day intensives or modular half-day clinics',
    ],
    prerequisites: 'Starts with a short 20-minute scoping call to review your datasets, objectives, and team size.',
    includedAssets: [
      'Custom curriculum plan aligned to your exact reporting objectives',
      'Pre-course baseline check for every participating delegate',
      'Annotated PBIX reference pack built during the workshop',
      '30-day post-course email Q&A with your instructor',
    ],
    syllabus: [
      {
        day: 'Phase 1',
        title: 'Discovery, Skills Audit & Dataset Prep',
        topics: [
          'Reviewing your current reports, data sources, and target business KPIs',
          'Checking delegate baseline skills to ensure balanced workshop pacing',
          'Preparing anonymised sample tables mirroring your live environment',
        ],
      },
      {
        day: 'Phase 2',
        title: 'Tailored Hands-On Workshop Delivery',
        topics: [
          'Focused Power Query, data modelling, DAX, and visual design labs',
          'Delivered on-site at your workplace or live online via Teams or Zoom',
          'Live Q&A and practical troubleshooting on real team reporting challenges',
        ],
      },
      {
        day: 'Phase 3',
        title: 'Handover & Post-Course Support',
        topics: [
          'Documentation of agreed naming, measure, and workspace standards',
          '30 days of direct follow-up email support to keep projects moving',
        ],
      },
    ],
  },
];

export const COHORT_DATES: CohortDate[] = [
  {
    id: 'c-jan14-pbi-beg',
    courseId: 'pbi-beginner',
    courseTitle: 'Power BI Beginner',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '14 Jan 2027',
    monthLabel: 'January',
    format: 'Live Online (Teams)',
    seatsLeft: 10,
    priceGbp: 750,
    teamsLink: '',
  },
  {
    id: 'c-jan28-pbi-beg',
    courseId: 'pbi-beginner',
    courseTitle: 'Power BI Beginner',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '28 Jan 2027',
    monthLabel: 'January',
    format: 'Live Online (Teams)',
    seatsLeft: 10,
    priceGbp: 750,
    teamsLink: '',
  },
  {
    id: 'c-feb04-pbi-int',
    courseId: 'pbi-intermediate',
    courseTitle: 'Power BI Intermediate',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '04–05 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Teams)',
    seatsLeft: 10,
    priceGbp: 995,
    teamsLink: '',
  },
  {
    id: 'c-feb11-pbi-beg',
    courseId: 'pbi-beginner',
    courseTitle: 'Power BI Beginner',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '11 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Teams)',
    seatsLeft: 10,
    priceGbp: 750,
    teamsLink: '',
  },
  {
    id: 'c-feb18-pbi-int',
    courseId: 'pbi-intermediate',
    courseTitle: 'Power BI Intermediate',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '18–19 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Teams)',
    seatsLeft: 10,
    priceGbp: 995,
    teamsLink: '',
  },
  {
    id: 'c-feb18-pbi-adv',
    courseId: 'pbi-advanced',
    courseTitle: 'Power BI Advanced',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '18–19 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Teams)',
    seatsLeft: 10,
    priceGbp: 1195,
    teamsLink: '',
  },
  {
    id: 'c-feb25-pbi-beg',
    courseId: 'pbi-beginner',
    courseTitle: 'Power BI Beginner',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '25 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Teams)',
    seatsLeft: 10,
    priceGbp: 750,
    teamsLink: '',
  },
  {
    id: 'c-mar04-pbi-adv',
    courseId: 'pbi-advanced',
    courseTitle: 'Power BI Advanced',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '04–05 Mar 2027',
    monthLabel: 'March',
    format: 'Live Online (Teams)',
    seatsLeft: 10,
    priceGbp: 1195,
    teamsLink: '',
  },
];

export const CLIENT_OUTCOMES: ClientOutcome[] = [
  {
    id: 'out-midlands',
    metric: '4 days saved per month-end close',
    timeframe: 'Within 6 weeks of training',
    context: 'Finance & FP&A team of 8 delegates · End-to-End BI Track',
    quote:
      'Before working with datics, our regional branch pack took four analysts nearly a full week to stitch together in Excel. Because the workshop used our own anonymised ledger structure, the team rebuilt the core SQL views and Power BI pack the following month.',
    author: 'Hannah Aldridge',
    role: 'Head of Financial Planning',
    organisation: 'Severn Valley Logistics Ltd, Birmingham',
  },
];

export const LAB_DATASET: LabRow[] = [
  { region: 'London & South East', quarter: 'Q1', accounts: 142, revenueGbp: 486200, priorYearGbp: 438000, marginPct: 38.4 },
  { region: 'London & South East', quarter: 'Q2', accounts: 148, revenueGbp: 519400, priorYearGbp: 462100, marginPct: 39.1 },
  { region: 'London & South East', quarter: 'Q3', accounts: 151, revenueGbp: 504800, priorYearGbp: 478500, marginPct: 37.8 },
  { region: 'North West', quarter: 'Q1', accounts: 96, revenueGbp: 274500, priorYearGbp: 249800, marginPct: 35.2 },
  { region: 'North West', quarter: 'Q2', accounts: 103, revenueGbp: 301200, priorYearGbp: 268400, marginPct: 36.7 },
  { region: 'North West', quarter: 'Q3', accounts: 109, revenueGbp: 318600, priorYearGbp: 279900, marginPct: 37.0 },
  { region: 'Midlands', quarter: 'Q1', accounts: 84, revenueGbp: 229000, priorYearGbp: 215400, marginPct: 34.1 },
  { region: 'Midlands', quarter: 'Q2', accounts: 88, revenueGbp: 248300, priorYearGbp: 229000, marginPct: 34.9 },
  { region: 'Midlands', quarter: 'Q3', accounts: 91, revenueGbp: 256100, priorYearGbp: 234800, marginPct: 35.6 },
  { region: 'Scotland', quarter: 'Q1', accounts: 62, revenueGbp: 184600, priorYearGbp: 169200, marginPct: 36.5 },
  { region: 'Scotland', quarter: 'Q2', accounts: 67, revenueGbp: 199800, priorYearGbp: 178500, marginPct: 37.2 },
  { region: 'Scotland', quarter: 'Q3', accounts: 70, revenueGbp: 214900, priorYearGbp: 187100, marginPct: 38.0 },
];

export const LAB_SCENARIOS: LabScenario[] = [
  {
    id: 'sql-yoy',
    label: 'SQL · YoY Regional Variance',
    track: 'sql',
    businessQuestion: 'Which UK regions grew net revenue fastest compared with the same quarter last year?',
    codeTitle: 'regional_variance.sql',
    code: `WITH RegionalTotals AS (
  SELECT
    r.region_name,
    d.fiscal_quarter,
    SUM(s.net_revenue_gbp) AS current_gbp,
    SUM(s.prior_year_gbp)  AS prior_gbp
  FROM dbo.fact_sales AS s
  INNER JOIN dbo.dim_region AS r ON s.region_key = r.region_key
  INNER JOIN dbo.dim_date   AS d ON s.date_key   = d.date_key
  WHERE d.fiscal_year = 2026
  GROUP BY r.region_name, d.fiscal_quarter
)
SELECT
  region_name,
  fiscal_quarter,
  current_gbp,
  ROUND((current_gbp - prior_gbp) * 100.0 / NULLIF(prior_gbp, 0), 1) AS yoy_pct
FROM RegionalTotals
ORDER BY yoy_pct DESC;`,
    keyTakeaway: 'Delegates learn why aggregating inside a CTE first prevents rounding drift and how NULLIF protects production views against divide-by-zero failures.',
    formulaNote: 'Taught on Day 2 of SQL Fundamentals for Analysts.',
  },
  {
    id: 'sql-window',
    label: 'SQL · Cumulative Running Total',
    track: 'sql',
    businessQuestion: 'Track cumulative year-to-date revenue per region without self-joins or spreadsheets.',
    codeTitle: 'regional_ytd_window.sql',
    code: `SELECT
  region_name,
  fiscal_quarter,
  revenue_gbp,
  SUM(revenue_gbp) OVER (
    PARTITION BY region_name
    ORDER BY fiscal_quarter
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS ytd_revenue_gbp,
  LAG(revenue_gbp) OVER (
    PARTITION BY region_name
    ORDER BY fiscal_quarter
  ) AS prev_quarter_gbp
FROM dbo.vw_quarterly_sales
ORDER BY region_name, fiscal_quarter;`,
    keyTakeaway: 'Window functions keep every detail row intact while computing running totals and quarter-on-quarter lags in a single ordered pass.',
    formulaNote: 'Taught on Day 1 of Advanced T-SQL & Query Tuning.',
  },
  {
    id: 'dax-yoy',
    label: 'DAX · Safe YoY Growth %',
    track: 'dax',
    businessQuestion: 'Build one reusable variance measure that responds cleanly to every region and quarter slicer.',
    codeTitle: 'Measures / Revenue YoY %',
    code: `Revenue YoY % =
VAR CurrentRevenue = [Net Revenue]
VAR PriorRevenue =
    CALCULATE (
        [Net Revenue],
        SAMEPERIODLASTYEAR ( 'Calendar'[Date] )
    )
RETURN
    DIVIDE ( CurrentRevenue - PriorRevenue, PriorRevenue )`,
    keyTakeaway: 'Using VAR blocks makes DAX easier to audit and avoids evaluating [Net Revenue] twice—a core habit introduced early in our Power BI workshops.',
    formulaNote: 'Taught in Power BI Intermediate.',
  },
  {
    id: 'dax-margin',
    label: 'DAX · Weighted Margin %',
    track: 'dax',
    businessQuestion: 'Ensure regional gross margin never produces an inaccurate average of averages on totals.',
    codeTitle: 'Measures / Weighted Margin %',
    code: `Weighted Margin % =
VAR TotalRevenue = SUM ( 'FactSales'[RevenueGBP] )
VAR TotalGrossProfit =
    SUMX (
        'FactSales',
        'FactSales'[RevenueGBP] * 'FactSales'[MarginPct] / 100
    )
RETURN
    DIVIDE ( TotalGrossProfit, TotalRevenue )`,
    keyTakeaway: 'Delegates practise spotting misleading unweighted averages inside management packs and replacing them with revenue-weighted SUMX patterns.',
    formulaNote: 'Taught in Power BI Intermediate.',
  },
];

export const DELIVERY_OPTIONS = [
  'Live Online Training (Microsoft Teams)',
  'Live Online Training (Zoom)',
  'On-Site Training (At your office)',
];
