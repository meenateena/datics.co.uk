import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, X } from 'lucide-react';

type BlogCategory = 'All' | 'Power BI' | 'DAX' | 'SQL Server';

interface BlogSectionBlock {
  heading?: string;
  body: string;
}

interface BlogArticle {
  id: string;
  title: string;
  category: Exclude<BlogCategory, 'All'>;
  readTime: string;
  published: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  coverBg?: 'white' | 'dark';
  excerpt: string;
  codeLabel?: string;
  codeSnippet?: string;
  sections: BlogSectionBlock[];
  steps?: string[];
}

const BLOG_CATEGORIES: BlogCategory[] = ['All', 'Power BI', 'DAX', 'SQL Server'];

const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'spc-chart',
    title: 'Build Statistical Process Control Chart (SPC) in Power BI',
    category: 'DAX',
    readTime: '2 min read',
    published: 'Jan 15, 2022',
    author: 'Teena Meena',
    coverImage: '/assets/blog/spc-chart.png',
    coverAlt: 'Statistical Process Control chart showing Upper Control Limit, Average Output, and Lower Control Limit',
    coverBg: 'white',
    excerpt:
      'SPC is an analytical technique – underpinned by science and statistics – that plots data over time to understand variation. Widely used in the NHS and industry for quality control.',
    codeLabel: 'DAX Measures',
    codeSnippet: `Total Sum = SUM('Sales Data'[Total Sales])

PreviousMonth =
CALCULATE (
    [Total Sum],
    FILTER (
        ALL ( 'Date' ),
        'Date'[Index] = SELECTEDVALUE ( 'Date'[Index] ) - 1
    )
)

RollDeviation =
IF (
    NOT ISBLANK ( [PreviousMonth] ),
    ABS ( [PreviousMonth] - [Total Sum] ),
    BLANK ()
)

RollAvg = AVERAGEX ( ALLSELECTED ( 'Date' ), [RollDeviation] )

Average = AVERAGEX ( ALL ( 'Date' ), [Total Sum] )

LCL = [Average] - ( 'Control Limit'[Control Limit Value] * [RollAvg] )
UCL = [Average] + ( 'Control Limit'[Control Limit Value] * [RollAvg] )`,
    sections: [
      {
        heading: 'What are control charts?',
        body: 'SPC is an analytical technique – underpinned by science and statistics – that plots data over time. It helps us understand variation and in so doing guides us to take the most appropriate action. SPC is widely used in the NHS to understand whether change results in improvement and in industry for quality control.',
      },
      {
        heading: 'When to use SPC charts?',
        body: 'SPC should be used throughout the life cycle of the project to help you identify a project, get a baseline and evaluate how you are currently operating. SPC will also help you to assess whether your project has made a sustainable difference.',
      },
      {
        heading: 'How to use SPC charts?',
        body: 'An SPC chart has an average line (mean or median – the mean is most often used in SPC charts) and two control lines above and below the average line, both of which allow more statistical interpretation.',
      },
    ],
    steps: [
      'Prepare a sample dataset of monthly totals by dimension (e.g. city names) plus a Date Table with MonthStartDate and an Index column to calculate the previous month value.',
      'Create a relationship between the Date Table and your Sales Table on [MonthStartDate].',
      'Create a Measures table (Home → Enter Data → name it "Measures" → Load), add the DAX measures below, then delete Column 1.',
      'Create a Control Limit parameter under Modelling → New Parameter.',
      'Select a Line Chart, place MonthStartDate on the Axis, and put Total Sum, Average, UCL, and LCL into Values.',
      'Add Control Limit as a single-select filter (and any dimension filter such as city or country), then format Average, LCL, and UCL as dotted lines under Shapes → Customize Series.',
    ],
  },
  {
    id: 'joins-in-sql',
    title: 'Joins in SQL',
    category: 'SQL Server',
    readTime: '1 min read',
    published: 'Oct 21, 2021',
    author: 'Teena Meena',
    coverImage: '/assets/blog/joins-in-sql.png',
    coverAlt: 'SQL joins diagram illustrating Left, Right, Inner, and Full Outer joins',
    coverBg: 'white',
    excerpt:
      'In the world of data analysis, joins are universal across SQL and big data frameworks. A visual reference covering Inner, Outer, Left, Right, Semi, Anti, and Cross joins.',
    sections: [
      {
        heading: 'Understanding by doing',
        body: 'In the world of data analysis, joins are universal across relational databases and big data frameworks. Understanding which rows each join keeps or discards prevents duplicate totals and missing records.',
      },
      {
        heading: 'Inner Join',
        body: 'Keep only records whose key exists in both tables.',
      },
      {
        heading: 'Outer Join',
        body: 'Keep all records from both tables, inserting null in either table when there is no matching record.',
      },
      {
        heading: 'Left Outer Join & Right Outer Join',
        body: 'Left Outer Join keeps all records on the left side and returns null on the right where there are no matching keys. Right Outer Join does the mirror opposite, keeping all records on the right side.',
      },
      {
        heading: 'Left Semi Join & Left Anti Join',
        body: 'Left Semi Join keeps only the left table (without showing the right table) where the join condition is met—a useful filtering mechanism. Left Anti Join is its complement, returning only left-table rows where the join condition is NOT met.',
      },
      {
        heading: 'Cross (Cartesian) Join',
        body: 'Use cautiously as this join can easily produce large outputs. It joins each row on the left with every row on the right (for example, two 3-row tables produce 3 × 3 = 9 rows).',
      },
      {
        heading: 'Using arbitrary join conditions',
        body: 'Some frameworks such as Spark also allow non-equality join conditions—for example, joining two tables if and only if their labels share one or more characters in common.',
      },
    ],
  },
  {
    id: 'period-comparison-kpi',
    title: 'Power BI Current Period / Previous Period Comparison KPI for Dynamic Filter Selection',
    category: 'Power BI',
    readTime: '2 min read',
    published: 'Jun 22, 2021',
    author: 'Teena Meena',
    coverImage: '/assets/blog/period-comparison-kpi.png',
    coverAlt: 'Power BI Period slicer driving a dynamic Current vs Previous Period KPI card',
    coverBg: 'white',
    excerpt:
      'Build a dynamic Current Period vs. Previous Period comparison KPI that switches between Last Week, Last Month, and Last Quarter based on your slicer selection.',
    sections: [
      {
        heading: 'Overview',
        body: 'This walkthrough builds a dynamic KPI visual comparing current period against previous period figures—switching cleanly between Last Week, Last Month, and Last Quarter as the user changes the Period filter.',
      },
      {
        heading: 'Dataset',
        body: 'The basic columns needed are Date and the KPI you want to measure—for example, Distinct Customers.',
      },
    ],
    steps: [
      'Prepare Last Week data using T-SQL covering completed weeks in the last 45 days (excluding the current incomplete week). Ensure column counts and names match across all periods.',
      'Prepare Last Month and Last Quarter datasets using the exact same column structure.',
      'UNION all three period scripts together into one combined result set.',
      'In Power BI, connect to the database and either reference a SQL view of the combined script or paste it directly into Advanced options → SQL statement.',
      'Place "Period" onto the report page as a filter slicer.',
      'Add a KPI visual: place Current Count in Indicator, Previous Count in Target goals, and Date in Trend axis, then format both figures as numbers.',
    ],
  },
  {
    id: 'intro-to-power-bi',
    title: 'Introduction to Power BI',
    category: 'Power BI',
    readTime: '1 min read',
    published: 'Mar 17, 2021',
    author: 'Teena Meena',
    coverImage: '/assets/blog/intro-to-power-bi.png',
    coverAlt: 'Example Power BI dashboard showing KPI cards, pie chart, bar charts, map, and treemap',
    coverBg: 'white',
    excerpt:
      'Power BI is a cloud-based business analytics service that gives you a complete view of your most critical business data—from importing CSV files to sharing dashboards.',
    sections: [
      {
        heading: 'What Power BI can be used for',
        body: 'Power BI is a cloud-based business analytics service that gives you a complete view of your most critical business data across desktop, web, and mobile devices.',
      },
    ],
    steps: [
      'Quickly create reports using Power BI Desktop or the web portal.',
      'Import data from local files, on-premises databases, and SaaS providers.',
      'Combine multiple data sources into a single interactive report.',
      'Create dashboards on the portal from report items and share them with colleagues.',
      'View reports and dashboards with the Power BI mobile app on iOS and Android.',
      'Gain insights directly using Power BI Q&A.',
      'Starter workflow: Get Data → Import a text/CSV file → Load Data → Build a quick visualisation.',
    ],
  },
  {
    id: 'day-hour-heatmap',
    title: 'Power BI Day/Hour Heatmap – Table Heatmap Visual',
    category: 'Power BI',
    readTime: '3 min read',
    published: 'Feb 17, 2021',
    author: 'Teena Meena',
    coverImage: '/assets/blog/day-hour-heatmap.png',
    coverAlt: 'Power BI Day/Hour Heatmap visual showing customer volume by weekday and hour',
    coverBg: 'dark',
    excerpt:
      'Learn how to transform timestamps in Power Query, pivot weekdays into columns, sort hours chronologically with an index table, and plot patterns using Table Heatmap 2.0.1.',
    sections: [
      {
        heading: 'Why use a Day/Hour heatmap?',
        body: 'Using the Table Heatmap 2.0.1 custom visual from Power BI AppSource, teams can visualise daily KPI patterns at a glance—including Day/Hour heatmaps, category monthly heatmaps, and year/month grids.',
      },
      {
        heading: 'Sample data required',
        body: 'You need a [DateTime] column, a [Fact] column (e.g. Sales or Distinct Customers), and a categorical [Dimension] column.',
      },
    ],
    steps: [
      'Click "Transform Data" to open Power Query Editor.',
      'Duplicate the Date column, rename it to "Hour", and use Transform → Hour to extract the hour number.',
      'Change the original Date column data type to Date only.',
      'Duplicate the Date column again, rename it to "Weekday Name", and extract the weekday name.',
      'Select the Weekday Name and Count columns, then click Transform → Pivot Column (with Count as the values column). Click Close & Apply.',
      'Import the "Table Heatmap 2.0.1" visual from Power BI AppSource.',
      'Create a table visual with Hour and Monday through Sunday. Set Hour to "Don\'t Summarize" so hours are not added together.',
      'Switch the table visual directly to the Table Heatmap visual.',
      'To sort hours chronologically, create a manual HourIndex lookup table with columns: index, hour, and AM/PM, then relate it to your main table on Hour.',
      'Replace Hour on the heatmap category field with HourIndex[AM/PM] sorted by index.',
    ],
  },
];

export default function BlogSection() {
  const [category, setCategory] = useState<BlogCategory>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((article) => article.category === category);
  }, [category]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const leadArticle = category === 'All' ? filtered[0] : null;
  const secondaryArticles = category === 'All' ? filtered.slice(1) : filtered;

  return (
    <section
      id="blogs"
      className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] border-b border-[#D1D8F2]"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        {/* Full-width unified section header */}
        <div className="w-full mb-8 sm:mb-9 pb-5 border-b border-[#BAC4EB]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2">
            Articles &amp; guides
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.5rem,2.9vw,3.45rem)] w-full">
            Practical guides on Power BI, DAX, and SQL
          </h2>
          <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-slate-700">
              Step-by-step tutorials published by Teena Meena on Power BI visuals, DAX, and SQL joins.
            </p>
            <div
              role="tablist"
              aria-label="Filter articles by topic"
              className="flex flex-nowrap sm:flex-wrap items-center gap-1 p-1 bg-white/85 border border-[#C5CEF0] rounded-lg w-full sm:w-fit overflow-x-auto [&::-webkit-scrollbar]:hidden shrink-0"
            >
              {BLOG_CATEGORIES.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(item)}
                    className={`px-3.5 min-h-[40px] py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#09124f] text-white font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-[#09124f]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 1 featured card + 2x2 grid when showing All */}
        {leadArticle ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead featured article */}
            <article className="lg:col-span-5 bg-white rounded-2xl overflow-hidden shadow-[0_14px_34px_-14px_rgba(9,18,79,0.18)] flex flex-col justify-between">
              <div>
                <div
                  className="h-1 w-full bg-gradient-to-r from-[#09124f] via-[#283eb0] to-[#6366f1]"
                  aria-hidden="true"
                />
                <div className="bg-white border-b border-slate-100 p-4 sm:p-5">
                  <img
                    src={leadArticle.coverImage}
                    alt={leadArticle.coverAlt}
                    className="w-full h-48 sm:h-56 object-contain rounded-lg"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-semibold text-[#24389c]">{leadArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{leadArticle.published}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{leadArticle.readTime}</span>
                  </p>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#09124f] leading-snug mt-2.5">
                    {leadArticle.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {leadArticle.excerpt}
                  </p>

                  <div className="mt-5 rounded-xl overflow-hidden bg-[#09124f] border border-[#1a2778]">
                    <div className="px-4 py-1.5 border-b border-white/10 text-xs font-mono text-indigo-200">
                      {leadArticle.codeLabel}
                    </div>
                    <pre className="p-3.5 text-xs leading-relaxed font-mono text-slate-100 overflow-x-auto">
                      <code>{leadArticle.codeSnippet?.split('\n').slice(0, 10).join('\n')}</code>
                    </pre>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F4F6FE] border-t border-[#DFE4F7] flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-600">{leadArticle.author}</span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(leadArticle)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#09124f] hover:text-[#24389c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Read post</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* 2x2 grid of the other 4 real Wix posts */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {secondaryArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_26px_-12px_rgba(9,18,79,0.16)] hover:shadow-[0_16px_34px_-12px_rgba(9,18,79,0.22)] transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`h-40 border-b border-slate-100 p-3 flex items-center justify-center ${
                        article.coverBg === 'dark' ? 'bg-black' : 'bg-white'
                      }`}
                    >
                      <img
                        src={article.coverImage}
                        alt={article.coverAlt}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-semibold text-[#24389c]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.published}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.readTime}</span>
                      </p>
                      <h3 className="font-display text-base sm:text-[17px] font-bold tracking-[-0.015em] text-[#09124f] leading-snug mt-2">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-[#F4F6FE] border-t border-[#DFE4F7] flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-600">{article.author}</span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24389c] hover:text-[#09124f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Read post</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondaryArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_26px_-12px_rgba(9,18,79,0.16)] flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`h-44 border-b border-slate-100 p-3 flex items-center justify-center ${
                      article.coverBg === 'dark' ? 'bg-black' : 'bg-white'
                    }`}
                  >
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-medium text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-semibold text-[#24389c]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.published}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.readTime}</span>
                    </p>
                    <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-[#09124f] leading-snug mt-2">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F4F6FE] border-t border-[#DFE4F7] flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-600">{article.author}</span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24389c] hover:text-[#09124f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Read post</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Slide-Over Drawer */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-drawer-title"
        >
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px]"
            onClick={() => setActiveArticle(null)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full max-w-2xl bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="sticky top-0 z-10 bg-[#09124f] px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-indigo-200 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeArticle.published}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeArticle.readTime}</span>
                </p>
                <h3
                  id="blog-drawer-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white leading-snug mt-2"
                >
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="w-10 h-10 rounded-lg text-slate-200 hover:bg-white/10 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6 flex-1">
              <div
                className={`rounded-xl border border-slate-200 p-4 flex items-center justify-center ${
                  activeArticle.coverBg === 'dark' ? 'bg-black' : 'bg-white'
                }`}
              >
                <img
                  src={activeArticle.coverImage}
                  alt={activeArticle.coverAlt}
                  className="w-full max-h-72 object-contain"
                />
              </div>

              <div className="space-y-4">
                {activeArticle.sections.map((section, idx) => (
                  <div key={idx}>
                    {section.heading && (
                      <h4 className="font-display text-base font-bold text-[#09124f] mb-1.5">
                        {section.heading}
                      </h4>
                    )}
                    <p className="text-[15px] leading-[1.7] text-slate-700">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              {activeArticle.codeSnippet && (
                <div className="rounded-xl overflow-hidden bg-[#09124f] border border-[#1a2778]">
                  <div className="px-4 py-2 border-b border-white/10 text-xs font-mono text-indigo-200">
                    {activeArticle.codeLabel}
                  </div>
                  <pre className="p-4 text-[13px] leading-relaxed font-mono text-slate-100 overflow-x-auto">
                    <code>{activeArticle.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {activeArticle.steps && activeArticle.steps.length > 0 && (
                <div className="pt-5 border-t border-slate-200">
                  <h4 className="font-display text-sm font-bold text-[#09124f] mb-3">
                    Step-by-step walkthrough
                  </h4>
                  <ol className="space-y-2.5 list-decimal list-inside">
                    {activeArticle.steps.map((step) => (
                      <li key={step} className="text-sm leading-relaxed text-slate-700">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-600">
                Written by {activeArticle.author}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors cursor-pointer"
              >
                Close Post
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
