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
  pbiBeginner: '/assets/courses/pbi-beginner.jpg',
  pbiIntermediate: '/assets/courses/pbi-intermediate.jpg',
  pbiAdvanced: '/assets/courses/pbi-advanced.jpg',
  daxIntro: '/assets/courses/dax-intro.jpg',
  daxIntermediate: '/assets/courses/dax-intermediate.jpg',
  daxAdvanced: '/assets/courses/dax-advanced.jpg',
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
    id: 'dax-intro',
    index: '04',
    title: 'DAX Introduction',
    track: 'power-bi',
    trackLabel: 'Power BI · DAX',
    level: 'Introduction',
    duration: '1 Day',
    deliverySummary: 'On-Site & Live Online',
    priceGbp: 750,
    priceUnit: 'per delegate ex. VAT',
    summary:
      'Build a rock-solid foundation in Data Analysis Expressions (DAX). Understand measures vs calculated columns, write clean aggregations, and create reliable KPIs inside Power BI.',
    outcomes: [
      'Know when to use a DAX measure versus a calculated column',
      'Write safe core aggregations with SUM, COUNTROWS, DISTINCTCOUNT, and DIVIDE',
      'Use variables (VAR / RETURN) to keep formulas readable and easy to audit',
      'Apply basic CALCULATE filters to answer day-to-day reporting questions',
    ],
    prerequisites: 'Basic familiarity with Power BI Desktop and simple Excel formulas. No prior DAX experience needed.',
    includedAssets: [
      'Hands-on UK retail and finance DAX starter workbook',
      'Printable DAX syntax & core functions cheat sheet',
      'Worked PBIX solution files for ongoing workplace reference',
      '30-day post-course email Q&A with your instructor',
    ],
    featured: true,
    image: IMAGES.daxIntro,
    imageAlt: 'Laptop on a sunlit London office desk showing a starter DAX formula above a sky-blue monthly sales bar chart beside a DAX Notes notebook',
    syllabus: [
      {
        day: 'Day 1',
        title: 'Core DAX Syntax, Measures & First Filter Logic',
        topics: [
          'Measures vs calculated columns and how Power BI evaluates formulas',
          'Aggregation functions (SUM, AVERAGE, COUNTROWS, DISTINCTCOUNT) and DIVIDE',
          'Organising a dedicated Measures table with clear naming and formatting',
          'Writing readable formulas with VAR / RETURN and starter CALCULATE filters',
        ],
      },
    ],
  },
  {
    id: 'dax-intermediate',
    index: '05',
    title: 'DAX Intermediate',
    track: 'power-bi',
    trackLabel: 'Power BI · DAX',
    level: 'Intermediate',
    duration: '2 Days',
    deliverySummary: 'On-Site & Live Online',
    priceGbp: 995,
    priceUnit: 'per delegate ex. VAT',
    summary:
      'Go deeper into filter context, row context, iterator functions, and time-intelligence calculations so your management reports deliver accurate YTD, YoY, and rolling variances.',
    outcomes: [
      'Understand filter context, row context, and common CALCULATE modifiers',
      'Build weighted averages and row-by-row metrics using SUMX and AVERAGEX',
      'Create robust UK fiscal year-to-date, prior-year, and rolling 12-month KPIs',
      'Control totals and percentages cleanly with ALL, ALLEXCEPT, and REMOVEFILTERS',
    ],
    prerequisites: 'Completion of DAX Introduction or comfortable authoring basic Power BI measures.',
    includedAssets: [
      'Multi-table UK commercial model with custom April–March fiscal calendar',
      '20 reusable intermediate DAX patterns for finance and operations packs',
      'Completed PBIX lab solutions and instructor notes',
      '30-day post-course email Q&A with your instructor',
    ],
    featured: true,
    image: IMAGES.daxIntermediate,
    imageAlt: 'Analyst working across a star-schema data model diagram and dark navy DAX formula expressions on a wide office monitor',
    syllabus: [
      {
        day: 'Day 1',
        title: 'Filter Context, Iterators & CALCULATE Mastery',
        topics: [
          'Deep dive into filter context vs row context inside tables and charts',
          'Using iterator functions (SUMX, AVERAGEX, RANKX) for weighted KPIs',
          'Modifying filter context with CALCULATE, FILTER, ALL, and REMOVEFILTERS',
          'Handling blanks, safe ratios, and dynamic share-of-total percentages',
        ],
      },
      {
        day: 'Day 2',
        title: 'Time Intelligence & Practical Business Patterns',
        topics: [
          'Building a compliant Date table and UK financial calendar logic',
          'YTD, QTD, MTD, SAMEPERIODLASTYEAR, and custom rolling periods',
          'Using USERELATIONSHIP for order date vs ship date analysis',
          'Cumulative running totals, budget variance, and SPC-style control measures',
        ],
      },
    ],
  },
  {
    id: 'dax-advanced',
    index: '06',
    title: 'DAX Advanced',
    track: 'power-bi',
    trackLabel: 'Power BI · DAX',
    level: 'Advanced',
    duration: '2 Days',
    deliverySummary: 'On-Site & Live Online',
    priceGbp: 1195,
    priceUnit: 'per delegate ex. VAT',
    summary:
      'Master complex evaluation contexts, virtual table calculations, calculation groups, and performance optimisation using Performance Analyzer and DAX Studio on large semantic models.',
    outcomes: [
      'Predict expanded tables, context transition, and complex CALCULATE rules',
      'Author virtual table pipelines with SUMMARIZECOLUMNS, ADDCOLUMNS, and TREATAS',
      'Build cohort retention, Top-N with Other, and semi-additive inventory KPIs',
      'Diagnose slow visuals and tune formula-engine bottlenecks in DAX Studio',
    ],
    prerequisites: 'Strong experience with star-schema modelling, CALCULATE, iterators, and time-intelligence DAX.',
    includedAssets: [
      'Large multi-fact enterprise training model for tuning labs',
      'DAX Studio diagnostic playbook and server-timing checklist',
      'Calculation group & advanced KPI pattern library',
      '30-day post-course email Q&A with your instructor',
    ],
    featured: true,
    image: IMAGES.daxAdvanced,
    imageAlt: 'Analyst reviewing performance timing bars beside structured EVALUATE ADDCOLUMNS DAX code on an ultrawide monitor in London',
    syllabus: [
      {
        day: 'Day 1',
        title: 'Evaluation Engine, Context Transition & Table Functions',
        topics: [
          'Expanded tables, shadow filter context, and context transition edge cases',
          'Advanced modifiers: KEEPFILTERS, TREATAS, CROSSFILTER, and ALLSELECTED',
          'Virtual tables with SUMMARIZECOLUMNS, ADDCOLUMNS, GENERATE, and TOPN',
          'Cohort retention, dynamic banding, and semi-additive stock balances',
        ],
      },
      {
        day: 'Day 2',
        title: 'Calculation Groups, Dynamic Formats & Performance Tuning',
        topics: [
          'Designing calculation groups and dynamic format strings for clean models',
          'Querying semantic models directly with EVALUATE, DEFINE, and ORDER BY',
          'Reading Storage Engine vs Formula Engine timings in DAX Studio',
          'Eliminating slow iterators and reducing model memory footprint',
        ],
      },
    ],
  },
  {
    id: 'sql-fundamentals',
    index: '07',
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
    id: 'sql-advanced-tuning',
    index: '08',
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
    index: '09',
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
    prerequisites: 'Working familiarity with Power BI Desktop or recent completion of Power BI Intermediate.',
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
    index: '10',
    title: 'End-to-End BI: SQL to Power BI (Team Track)',
    track: 'team',
    trackLabel: 'Team Track',
    level: 'Tailored to Cohort',
    duration: '3 Days',
    deliverySummary: 'Private Live Online Cohort',
    priceGbp: 3500,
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
  {
    id: 'pbi-bespoke',
    index: '11',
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
    id: 'c-jan-pbi-beg',
    courseId: 'pbi-beginner',
    courseTitle: 'Power BI Beginner',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '12 Jan 2027',
    monthLabel: 'January',
    format: 'Live Online (Teams)',
    seatsLeft: 6,
    priceGbp: 750,
  },
  {
    id: 'c-jan-dax-intro',
    courseId: 'dax-intro',
    courseTitle: 'DAX Introduction',
    track: 'power-bi',
    trackLabel: 'Power BI · DAX',
    dateRange: '19 Jan 2027',
    monthLabel: 'January',
    format: 'Live Online (Teams)',
    seatsLeft: 5,
    priceGbp: 750,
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
    id: 'c-feb-pbi-int',
    courseId: 'pbi-intermediate',
    courseTitle: 'Power BI Intermediate',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '02–03 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Teams)',
    seatsLeft: 5,
    priceGbp: 995,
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
    id: 'c-feb-pbi-adv',
    courseId: 'pbi-advanced',
    courseTitle: 'Power BI Advanced',
    track: 'power-bi',
    trackLabel: 'Power BI',
    dateRange: '23–24 Feb 2027',
    monthLabel: 'February',
    format: 'Live Online (Zoom)',
    seatsLeft: 4,
    priceGbp: 1195,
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
    id: 'c-mar-dax-int',
    courseId: 'dax-intermediate',
    courseTitle: 'DAX Intermediate',
    track: 'power-bi',
    trackLabel: 'Power BI · DAX',
    dateRange: '16–17 Mar 2027',
    monthLabel: 'March',
    format: 'Live Online (Zoom)',
    seatsLeft: 6,
    priceGbp: 995,
  },
  {
    id: 'c-mar-dax-adv',
    courseId: 'dax-advanced',
    courseTitle: 'DAX Advanced',
    track: 'power-bi',
    trackLabel: 'Power BI · DAX',
    dateRange: '23–24 Mar 2027',
    monthLabel: 'March',
    format: 'Live Online (Teams)',
    seatsLeft: 5,
    priceGbp: 1195,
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
    formulaNote: 'Taught on Day 1 of DAX Introduction.',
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
    formulaNote: 'Taught on Day 1 of DAX Intermediate.',
  },
];

export const DELIVERY_OPTIONS = [
  'Live Online Training (Microsoft Teams)',
  'Live Online Training (Zoom)',
  'On-Site Training (At your office)',
];
