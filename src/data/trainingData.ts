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
  summary: string;
  outcomes: string[];
  prerequisites: string;
  includedAssets: string[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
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
};

export const COURSES: Course[] = [
  {
    id: 'pbi-foundations',
    index: '01',
    title: 'Power BI Foundations & Dashboarding',
    track: 'power-bi',
    trackLabel: 'Power BI',
    level: 'Foundation to Intermediate',
    duration: '2 Days',
    deliverySummary: 'Live Online',
    priceGbp: 950,
    priceUnit: 'per delegate ex. VAT',
    summary:
      'Build reliable, refreshable management reports from messy Excel workbooks and database exports using Power Query, clean star-schema modelling, and accessible report layouts.',
    outcomes: [
      'Clean and merge multi-sheet workbooks without manual copy-paste',
      'Model fact and dimension tables that prevent double-counting',
      'Write practical DAX measures for YTD, variance, and share-of-total',
      'Publish securely to the Power BI Service with scheduled refresh',
    ],
    prerequisites: 'Comfortable working with Excel formulas and PivotTables. No prior Power BI experience required.',
    includedAssets: [
      'Four anonymised UK retail and finance practice workbooks',
      'Printable DAX & Power Query desktop reference booklet',
      'Completed PBIX solution files for ongoing workplace reference',
      '30-day post-course email Q&A with your instructor',
    ],
    featured: true,
    image: IMAGES.powerBiStudio,
    imageAlt: 'Analyst reviewing clean financial bar and line charts on a wide-screen display in a sunlit UK office',
    syllabus: [
      {
        day: 'Day 1',
        title: 'Data Preparation & Relational Modelling',
        topics: [
          'Connecting to Excel, CSV folders, SharePoint, and SQL Server sources',
          'Power Query transformations: unpivoting, data typing, error handling, and parameters',
          'Star-schema fundamentals: fact vs dimension tables and relationship cardinality',
          'Building a reusable UK financial calendar table (April–March & Jan–Dec)',
        ],
      },
      {
        day: 'Day 2',
        title: 'Core DAX Calculations & Executive Delivery',
        topics: [
          'Calculated columns vs measures and when to use each',
          'Essential CALCULATE patterns, ALL, FILTER, and safe division with DIVIDE',
          'Time intelligence: YTD, prior-year comparison, and rolling 12-month totals',
          'Report design for non-technical leaders, drill-through pages, and Service sharing',
        ],
      },
    ],
  },
  {
    id: 'sql-fundamentals',
    index: '02',
    title: 'SQL Fundamentals for Analysts',
    track: 'sql',
    trackLabel: 'SQL Server',
    level: 'Foundation',
    duration: '2 Days',
    deliverySummary: 'Live Online',
    priceGbp: 890,
    priceUnit: 'per delegate ex. VAT',
    summary:
      'Replace fragile spreadsheet exports with direct, repeatable database queries. Write confident T-SQL queries across multiple tables with accurate joins, groupings, and date logic.',
    outcomes: [
      'Read relational schemas and join tables without duplicating rows',
      'Filter, aggregate, and segment operational data with GROUP BY and HAVING',
      'Handle NULL values, UK date formatting, and conditional CASE expressions',
      'Save clean views ready for direct import into Power BI or Excel',
    ],
    prerequisites: 'No coding background required. Ideal for Excel-heavy finance, operations, and MI analysts.',
    includedAssets: [
      'Pre-loaded browser and SQL Server Management Studio lab database',
      '65 graded query exercises with worked instructor solutions',
      'SQL syntax quick-reference sheet covering T-SQL and PostgreSQL notes',
      '30-day post-course email Q&A with your instructor',
    ],
    featured: true,
    image: IMAGES.sqlEngineering,
    imageAlt: 'Data engineer desk with SQL queries on a laptop beside a database schema notebook sketch',
    syllabus: [
      {
        day: 'Day 1',
        title: 'Querying, Filtering & Combining Tables',
        topics: [
          'SELECT, WHERE, ORDER BY, and logical execution order',
          'Understanding primary keys, foreign keys, and table granularity',
          'INNER, LEFT, and FULL OUTER joins—and spotting accidental fan-out',
          'Working with strings, dates, CAST/CONVERT, and NULL safety (COALESCE)',
        ],
      },
      {
        day: 'Day 2',
        title: 'Aggregations, Subqueries & Reporting Views',
        topics: [
          'SUM, COUNT DISTINCT, AVG, GROUP BY, and post-aggregation HAVING filters',
          'Business classification and banding with searched CASE statements',
          'Combining datasets with UNION vs UNION ALL and introduction to CTEs',
          'Creating reusable reporting views aligned to Power BI consumption',
        ],
      },
    ],
  },
  {
    id: 'pbi-advanced-dax',
    index: '03',
    title: 'Advanced DAX & Data Modelling',
    track: 'power-bi',
    trackLabel: 'Power BI',
    level: 'Advanced',
    duration: '2 Days',
    deliverySummary: 'Live Online',
    priceGbp: 1150,
    priceUnit: 'per delegate ex. VAT',
    summary:
      'Master evaluation context, context transition, virtual tables, and performance tuning in DAX Studio so complex commercial KPIs run fast and reconcile to the penny.',
    outcomes: [
      'Predict row context, filter context, and CALCULATE modifiers accurately',
      'Build cohort retention, ABC Pareto, and dynamic currency calculations',
      'Diagnose slow visuals with Performance Analyzer and DAX Studio',
      'Reduce model memory footprint and eliminate redundant columns',
    ],
    prerequisites: 'At least six months of hands-on Power BI Desktop and basic DAX measure authoring.',
    includedAssets: [
      'Complex multi-fact sales, inventory, and budget model',
      'DAX Studio diagnostic workbook & optimisation checklist',
      'Worked solutions covering 28 commercial KPI patterns',
    ],
    syllabus: [
      {
        day: 'Day 1',
        title: 'Evaluation Context & Advanced CALCULATE',
        topics: [
          'Deep dive into row context, filter context, and context transition',
          'Using KEEPFILTERS, REMOVEFILTERS, TREATAS, and USERELATIONSHIP',
          'Custom fiscal calendars and semi-additive balances (opening/closing stock)',
        ],
      },
      {
        day: 'Day 2',
        title: 'Table Functions & Performance Tuning',
        topics: [
          'SUMMARIZECOLUMNS, ADDCOLUMNS, RANKX, and virtual table variables',
          'Dynamic banding, Top-N with "Other", and customer retention cohorts',
          'Reading server timings and fixing formula-engine bottlenecks in DAX Studio',
        ],
      },
    ],
  },
  {
    id: 'sql-advanced-tuning',
    index: '04',
    title: 'Advanced T-SQL & Query Tuning',
    track: 'sql',
    trackLabel: 'SQL Server',
    level: 'Advanced',
    duration: '2 Days',
    deliverySummary: 'Live Online',
    priceGbp: 1090,
    priceUnit: 'per delegate ex. VAT',
    summary:
      'Write expressive analytical SQL using window functions, recursive CTEs, and stored procedures—then diagnose execution plans to cut slow overnight report runs.',
    outcomes: [
      'Compute running totals, moving averages, and period lags with window frames',
      'Structure readable multi-step pipelines with CTEs and temp tables',
      'Spot expensive scans, key lookups, and implicit conversions in plans',
      'Write safe parameterised stored procedures and incremental loads',
    ],
    prerequisites: 'Confident with multi-table joins, GROUP BY, subqueries, and CASE expressions.',
    includedAssets: [
      'High-volume 2-million-row UK order lab database for tuning exercises',
      'Execution plan triage guide for SQL Server 2019/2022 and Azure SQL',
      'Reference library of window function and indexing scripts',
    ],
    syllabus: [
      {
        day: 'Day 1',
        title: 'Analytical SQL & Modular Logic',
        topics: [
          'Window functions: ROW_NUMBER, DENSE_RANK, LAG, LEAD, and ROWS BETWEEN',
          'Recursive CTEs for organisational hierarchies and date spine generation',
          'Temp tables vs table variables vs CTEs: choosing the right container',
        ],
      },
      {
        day: 'Day 2',
        title: 'Execution Plans & Indexing Basics',
        topics: [
          'SARGable predicates and eliminating non-indexable WHERE clauses',
          'Clustered vs non-clustered indexes and covering INCLUDE columns',
          'Building maintainable stored procedures with TRY/CATCH error handling',
        ],
      },
    ],
  },
  {
    id: 'pl300-certification',
    index: '05',
    title: 'Microsoft PL-300 Exam Preparation Track',
    track: 'power-bi',
    trackLabel: 'Power BI',
    level: 'Intermediate',
    duration: '3 Days',
    deliverySummary: 'Live Online',
    priceGbp: 1450,
    priceUnit: 'per delegate ex. VAT',
    summary:
      'Focused preparation mapped directly to the Microsoft Certified: Power BI Data Analyst Associate syllabus, blending practical labs with structured exam technique and mock reviews.',
    outcomes: [
      'Prepare, model, visualise, and deploy assets to PL-300 weighting',
      'Implement Row-Level Security, workspace roles, and sensitivity labels',
      'Practise realistic case-study questions under timed exam conditions',
    ],
    prerequisites: 'Working familiarity with Power BI Desktop or recent completion of Power BI Foundations.',
    includedAssets: [
      'Two full-length annotated mock exams reflecting current PL-300 weightings',
      'Domain-by-domain revision handbook',
      'Optional Microsoft exam voucher add-on available on invoicing',
    ],
    syllabus: [
      {
        day: 'Day 1',
        title: 'Prepare & Clean Data (25–30%)',
        topics: [
          'Storage modes: Import, DirectQuery, and Composite models',
          'Profiling data quality and resolving query folding issues',
          'Handling missing values, duplicates, and parameterised sources',
        ],
      },
      {
        day: 'Day 2',
        title: 'Model & Visualise Data (50–60%)',
        topics: [
          'Role-playing dimensions, bridge tables, and calculation groups',
          'Time intelligence, quick measures, and KPI visual configuration',
          'Accessibility, bookmarks, tooltips, and mobile layout refinement',
        ],
      },
      {
        day: 'Day 3',
        title: 'Deploy, Secure & Mock Exam Clinic (15–20%)',
        topics: [
          'Dynamic Row-Level Security (RLS) and endorsement governance',
          'Scheduled refresh, data gateways, and deployment pipelines',
          'Full timed case-study walkthrough and examiner debrief',
        ],
      },
    ],
  },
  {
    id: 'end-to-end-bi-team',
    index: '06',
    title: 'End-to-End BI: SQL to Power BI (Team Track)',
    track: 'team',
    trackLabel: 'Team Track',
    level: 'Tailored to Cohort',
    duration: '3 Days',
    deliverySummary: 'Private Live Online Cohort',
    priceGbp: 3900,
    priceUnit: 'private cohort (up to 10)',
    summary:
      'A bespoke programme for finance, operations, or MI teams moving off manual spreadsheets onto a repeatable SQL Server reporting layer connected directly to Power BI.',
    outcomes: [
      'Standardise metric definitions across SQL views and Power BI semantic models',
      'Eliminate duplicate manual spreadsheet packs before month-end close',
      'Deliver a working prototype dashboard built on your anonymised sample data',
      'Establish simple naming, version control, and workspace governance rules',
    ],
    prerequisites: 'Scoped in a 30-minute discovery call before delivery to align with your team skill mix.',
    includedAssets: [
      'Pre-training skills audit across all attending delegates',
      'Custom workbook built around your own KPIs and schema',
      'Two 60-minute follow-up clinic sessions in the month after training',
    ],
    syllabus: [
      {
        day: 'Day 1',
        title: 'Design Your Reporting Layer in SQL',
        topics: [
          'Translating business reporting packs into clean fact & dimension views',
          'Reliable joins, grain verification, and automated data quality checks',
        ],
      },
      {
        day: 'Day 2',
        title: 'Connect & Model in Power BI',
        topics: [
          'Preserving query folding against SQL Server and Azure SQL',
          'Shared semantic model design and core KPI measure library',
        ],
      },
      {
        day: 'Day 3',
        title: 'Governance & Live Team Build',
        topics: [
          'Row-Level Security, refresh scheduling, and stakeholder sign-off',
          'Guided build of your team’s first production-ready reporting pack',
        ],
      },
    ],
  },
];

export const COHORT_DATES: CohortDate[] = [
  {
    id: 'c-jan-pbi',
    courseId: 'pbi-foundations',
    courseTitle: 'Power BI Foundations & Dashboarding',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '19–20 Jan 2027',
    monthLabel: 'January',
    format: 'Live Online (Teams)',
    seatsLeft: 4,
    priceGbp: 950,
  },
  {
    id: 'c-jan-sql',
    courseId: 'sql-fundamentals',
    courseTitle: 'SQL Fundamentals for Analysts',
    track: 'sql',
    trackLabel: 'SQL Server',
    dateRange: '26–27 Jan 2027',
    monthLabel: 'January',
    format: 'Live Online (Teams)',
    seatsLeft: 3,
    priceGbp: 890,
  },
  {
    id: 'c-feb-dax',
    courseId: 'pbi-advanced-dax',
    courseTitle: 'Advanced DAX & Data Modelling',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '09–10 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Zoom)',
    seatsLeft: 5,
    priceGbp: 1150,
  },
  {
    id: 'c-feb-tsql',
    courseId: 'sql-advanced-tuning',
    courseTitle: 'Advanced T-SQL & Query Tuning',
    track: 'sql',
    trackLabel: 'SQL Server',
    dateRange: '16–17 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Teams)',
    seatsLeft: 6,
    priceGbp: 1090,
  },
  {
    id: 'c-mar-pl300',
    courseId: 'pl300-certification',
    courseTitle: 'Microsoft PL-300 Exam Preparation Track',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '02–04 Mar 2027',
    monthLabel: 'March',
    format: 'Live Online (Teams)',
    seatsLeft: 2,
    priceGbp: 1450,
  },
  {
    id: 'c-mar-pbi',
    courseId: 'pbi-foundations',
    courseTitle: 'Power BI Foundations & Dashboarding',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '16–17 Mar 2027',
    monthLabel: 'March',
    format: 'Live Online (Zoom)',
    seatsLeft: 7,
    priceGbp: 950,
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
  {
    id: 'out-leeds',
    metric: '100% pass rate on PL-300 (6 of 6)',
    timeframe: 'First attempt · Q3 cohort',
    context: 'Commercial MI team · SQL Fundamentals & PL-300 Track',
    quote:
      'Most public courses rush through screenshots without explaining why a join duplicates figures or why a DAX measure breaks under a slicer. Having a small cohort with a practitioner who reviews every delegate’s screen made an immediate difference.',
    author: 'David Okonkwo',
    role: 'Analytics Lead',
    organisation: 'Pennine Care Diagnostics, Leeds',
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
    formulaNote: 'Taught on Day 2 of Power BI Foundations & Dashboarding.',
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
    formulaNote: 'Taught on Day 1 of Advanced DAX & Data Modelling.',
  },
];

export const DELIVERY_OPTIONS = [
  'Live Online Training (Microsoft Teams)',
  'Live Online Training (Zoom)',
  'On-Site Training (At your office)',
];
