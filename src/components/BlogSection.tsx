import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  RotateCcw,
  X,
} from 'lucide-react';

type BlogCategory = 'All' | 'Power BI' | 'DAX' | 'SQL Server';

interface BlogSectionBlock {
  heading?: string;
  body: string;
}

interface TutorialStep {
  number: number;
  title?: string;
  body: string;
  path?: string[];
  note?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageNarrow?: boolean;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

interface BlogArticle {
  id: string;
  title: string;
  category: Exclude<BlogCategory, 'All'>;
  readTime: string;
  published?: string;
  coverImage: string;
  coverAlt: string;
  coverBg?: 'white' | 'dark';
  hideDrawerCover?: boolean;
  excerpt: string;
  video?: {
    src: string;
    poster: string;
    caption: string;
    ariaLabel: string;
    aspectClass?: string;
    downloadName?: string;
  };
  slides?: {
    heading?: string;
    items: {
      src: string;
      alt: string;
      label: string;
      downloadName: string;
    }[];
    zipSrc?: string;
    zipDownloadName?: string;
  };
  codeLabel?: string;
  codeSnippet?: string;
  sections: BlogSectionBlock[];
  steps?: string[];
  tutorialHeading?: string;
  tutorialIntro?: string;
  tutorialSteps?: TutorialStep[];
  actionCards?: {
    title: string;
    body: string;
  }[];
  interactiveDemo?: 'reorder-pages';
  afterSections?: BlogSectionBlock[];
  exampleBox?: {
    title: string;
    items: {
      label: string;
      text: string;
    }[];
  };
  closingNote?: string;
  tip?: {
    label: string;
    body: string;
  };
  source?: {
    label: string;
    url: string;
    note: string;
  };
  callout?: {
    title: string;
    body: string;
  };
}

const BLOG_CATEGORIES: BlogCategory[] = ['All', 'Power BI', 'DAX', 'SQL Server'];

const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'reorder-report-pages-power-bi',
    title: 'Reorder report pages without dragging',
    category: 'Power BI',
    readTime: '1 min read',
    published: 'Dec 2026',
    coverImage: '/assets/blog/reorder-pages-poster.jpg',
    coverAlt: 'Power BI Desktop report showing Summary, Sales Report, and Orders Report page tabs',
    coverBg: 'white',
    hideDrawerCover: true,
    excerpt:
      'Use the new Move to menu in Power BI to reorder report page tabs in a few clicks.',
    sections: [
      {
        body: 'The December 2026 Power BI update adds a Move to menu so you can reorder report pages without dragging tabs across the bar.',
      },
    ],
    video: {
      src: '/assets/blog/reorder-pages-demo.mp4',
      poster: '/assets/blog/reorder-pages-poster.jpg',
      caption: '28-second Power BI Desktop demo of the Move to menu.',
      ariaLabel:
        '28-second Power BI Desktop recording: use the Move to menu to reorder the Orders Report tab',
    },
    tutorialHeading: 'How to reorder pages',
    tutorialSteps: [
      {
        number: 1,
        body: 'Right-click the report page tab you want to move.',
      },
      {
        number: 2,
        body: 'Open the Move to submenu.',
      },
      {
        number: 3,
        body: 'Select Move left, Move right, Move to front, or Move to end, then save.',
      },
    ],
    interactiveDemo: 'reorder-pages',
    source: {
      label: 'Microsoft Power BI December 2026 Feature Summary',
      url: 'https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/power-bi-december-2026-feature-summary/5452242',
      note: 'Independent tutorial with a Power BI Desktop screen recording.',
    },
  },
  {
    id: 'multi-column-sorting-power-bi',
    title: 'How to Sort Power BI Tables by Multiple Columns and Sort Orders',
    category: 'Power BI',
    readTime: '2 min read',
    coverImage: '/assets/blog/multi-column-sort-4.webp',
    coverAlt: 'Power BI Sort window configured with Order Date descending, Status ascending, and Sales descending',
    coverBg: 'white',
    hideDrawerCover: true,
    excerpt:
      'Power BI lets you configure multi-level sorting directly within a table visual using Action buttons. Follow four quick steps to sort by order date, status and sales value.',
    slides: {
      items: [
        {
          src: '/assets/blog/slides/multi-column-sort-slide-01.png',
          alt: 'Intro slide: How to Sort Power BI Tables by Multiple Columns and Sort Orders',
          label: 'Intro',
          downloadName: 'datics-power-bi-sort-slide-01-intro.png',
        },
        {
          src: '/assets/blog/slides/multi-column-sort-slide-02.png',
          alt: 'Step 1: Enable Action buttons in Format visual General tab',
          label: 'Step 1 — Enable Action buttons',
          downloadName: 'datics-power-bi-sort-slide-02-step-1.png',
        },
        {
          src: '/assets/blog/slides/multi-column-sort-slide-03.png',
          alt: 'Step 2: Find and click the Sort button at the top right of the table visual',
          label: 'Step 2 — Find the Sort button',
          downloadName: 'datics-power-bi-sort-slide-03-step-2.png',
        },
        {
          src: '/assets/blog/slides/multi-column-sort-slide-04.png',
          alt: 'Step 3: Click + Add sort field in the Sort window to add multiple columns',
          label: 'Step 3 — Add multiple sort fields',
          downloadName: 'datics-power-bi-sort-slide-04-step-3.png',
        },
        {
          src: '/assets/blog/slides/multi-column-sort-slide-05.png',
          alt: 'Step 4: Set sort orders for Order Date, Status, and Sales, then click Apply',
          label: 'Step 4 — Set sort orders & Apply',
          downloadName: 'datics-power-bi-sort-slide-05-step-4.png',
        },
        {
          src: '/assets/blog/slides/multi-column-sort-slide-06.png',
          alt: 'Result slide showing the sales table sorted by Order Date, Status, and Sales',
          label: 'Result — Multi-level sorted table',
          downloadName: 'datics-power-bi-sort-slide-06-result.png',
        },
        {
          src: '/assets/blog/slides/multi-column-sort-slide-07.png',
          alt: 'Outro slide: Save this Power BI tip and follow Datics',
          label: 'Save this tip',
          downloadName: 'datics-power-bi-sort-slide-07-outro.png',
        },
      ],
      zipSrc: '/assets/blog/multi-column-sort-slides.zip',
      zipDownloadName: 'datics-power-bi-multi-column-sort-slides.zip',
    },
    sections: [
      {
        body: 'Power BI lets you configure multi-level sorting directly within a table visual using Action buttons. In this tutorial, we sort a sample sales table by order date, status and sales value.',
      },
    ],
    tutorialSteps: [
      {
        number: 1,
        title: 'Enable Action buttons',
        body: 'Select the table visual in your Power BI report, then open the Format visual pane.',
        path: ['Format visual', 'General', 'Action buttons', 'On'],
        note: 'Under the General tab, locate Action buttons and switch the setting to On.',
        image: '/assets/blog/multi-column-sort-1.webp',
        imageAlt: 'Power BI Format visual General tab, with Action buttons switched On',
        imageCaption: 'Open General and enable Action buttons.',
        imageNarrow: true,
      },
      {
        number: 2,
        title: 'Find the Sort button',
        body: 'Once Action buttons are enabled, Sort and Filter appear in the top-right corner of the table visual. Select Sort to open its configuration window.',
        image: '/assets/blog/multi-column-sort-2.webp',
        imageAlt: 'Sample sales table with Sort and Filter buttons in its top-right corner',
        imageCaption: 'The Sort and Filter buttons appear at the top right of the table.',
      },
      {
        number: 3,
        title: 'Add multiple sort fields',
        body: 'In the Sort window, select + Add sort field. Choose a column and set its sort order using the ascending or descending arrow. Repeat for each additional column.',
        image: '/assets/blog/multi-column-sort-3.webp',
        imageAlt: 'Power BI Sort window with Add sort field at the top right and no configured sort fields',
        imageCaption: 'Choose + Add sort field to start configuring your sort levels.',
      },
      {
        number: 4,
        title: 'Set the sort order and apply',
        body: 'For this example, configure the following three fields in order:',
        table: {
          headers: ['Level', 'Column', 'Sort order'],
          rows: [
            ['1', 'Order Date', '↓ Descending'],
            ['2', 'Status', '↑ Ascending'],
            ['3', 'Sales (£)', '↓ Descending'],
          ],
        },
        image: '/assets/blog/multi-column-sort-4.webp',
        imageAlt: 'Sort window configured with Order Date descending, Status ascending and Sales descending, with the Apply button visible',
        imageCaption: 'All three sorting fields configured. Select Apply to update the table.',
      },
    ],
    callout: {
      title: 'What happens when you click Apply?',
      body: 'The most recent order dates appear first. Within each date, records are sorted by status in alphabetical order. Where both the date and status match, the highest sales values appear first.',
    },
  },
  {
    id: 'spc-chart',
    title: 'Build Statistical Process Control Chart (SPC) in Power BI',
    category: 'DAX',
    readTime: '2 min read',
    published: 'Jan 15, 2022',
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
    id: 'day-hour-heatmap',
    title: 'Power BI Day/Hour Heatmap – Table Heatmap Visual',
    category: 'Power BI',
    readTime: '3 min read',
    published: 'Feb 17, 2021',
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

function FramedBlogImage({
  src,
  alt,
  bg = 'white',
  size = 'card',
}: {
  src: string;
  alt: string;
  bg?: 'white' | 'dark';
  size?: 'card' | 'drawer';
}) {
  const outerPadding = size === 'drawer' ? 'p-4 sm:p-5' : 'p-2.5 sm:p-3';
  const heightClass = size === 'drawer' ? 'min-h-[200px]' : 'aspect-[16/9]';

  return (
    <div
      className={`bg-[#F8FAFC] flex items-center justify-center ${outerPadding} ${heightClass}`}
    >
      <div
        className={`w-full h-full flex items-center justify-center rounded-lg overflow-hidden border border-slate-200/80 shadow-[0_4px_14px_-8px_rgba(9,18,79,0.14)] ${
          bg === 'dark' ? 'bg-black p-1.5' : 'bg-white p-2'
        }`}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-contain transition-transform duration-300 ease-out ${
            size === 'drawer' ? 'max-h-72' : 'group-hover:scale-[1.025]'
          }`}
        />
      </div>
    </div>
  );
}

const INITIAL_DEMO_PAGES = ['Summary', 'Sales Report', 'Orders Report'];

function ReorderPagesExercise() {
  const [pages, setPages] = useState<string[]>(INITIAL_DEMO_PAGES);
  const [active, setActive] = useState<string>('Orders Report');
  const [feedback, setFeedback] = useState<string>(
    'Select a page to start. Orders Report is selected for you.',
  );
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeIndex = pages.indexOf(active);
  const isChallengeDone =
    pages[0] === 'Orders Report' && pages[pages.length - 1] === 'Sales Report';

  const handleSelect = (name: string) => {
    setActive(name);
    setFeedback(`${name} selected. Choose a movement action.`);
    tabRefs.current[name]?.focus();
  };

  const handleMove = (
    action: 'left' | 'right' | 'front' | 'end',
    buttonEl: HTMLButtonElement,
  ) => {
    const start = pages.indexOf(active);
    let destination = start;
    if (action === 'left') destination = Math.max(0, start - 1);
    if (action === 'right') destination = Math.min(pages.length - 1, start + 1);
    if (action === 'front') destination = 0;
    if (action === 'end') destination = pages.length - 1;
    if (start === destination) return;

    const nextPages = [...pages];
    nextPages.splice(start, 1);
    nextPages.splice(destination, 0, active);
    setPages(nextPages);

    const done =
      nextPages[0] === 'Orders Report' &&
      nextPages[nextPages.length - 1] === 'Sales Report';
    setFeedback(
      `${active} moved to position ${destination + 1}.${
        done
          ? ' Challenge complete! Orders Report is first and Sales Report is last.'
          : ''
      }`,
    );

    requestAnimationFrame(() => {
      if (buttonEl.disabled) {
        tabRefs.current[active]?.focus();
      }
    });
  };

  const handleReset = () => {
    setPages(INITIAL_DEMO_PAGES);
    setActive('Orders Report');
    setFeedback('Pages reset. Orders Report is selected.');
  };

  return (
    <section className="pt-6 border-t border-slate-200/80 space-y-3">
      <div>
        <h4 className="font-display text-lg font-bold tracking-[-0.015em] text-[#09124f]">
          Try it yourself
        </h4>
        <p className="mt-1.5 text-[15px] leading-[1.65] text-slate-700">
          Practise with a sample report. Select any page, then choose a movement
          action. Your challenge: put{' '}
          <strong className="font-semibold text-[#09124f]">Orders Report</strong>{' '}
          first and{' '}
          <strong className="font-semibold text-[#09124f]">Sales Report</strong>{' '}
          last.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#1F8A82]">
            Interactive training exercise
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:text-[#09124f] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset pages</span>
          </button>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-2 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max" aria-label="Report pages">
            {pages.map((name) => {
              const isSelected = name === active;
              return (
                <button
                  key={name}
                  ref={(el) => {
                    tabRefs.current[name] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(name)}
                  className={`px-4 py-2 text-sm font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#09124f] text-white border-[#09124f] shadow-xs'
                      : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-[#6EC6C1] hover:text-[#09124f]'
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
          Selected page:{' '}
          <span className="font-semibold text-[#09124f]">{active}</span> ·
          Position {activeIndex + 1} of {pages.length}
        </p>

        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          aria-label="Move selected report page"
        >
          {(
            [
              { action: 'left', label: 'Move left', disabled: activeIndex === 0 },
              {
                action: 'right',
                label: 'Move right',
                disabled: activeIndex === pages.length - 1,
              },
              { action: 'front', label: 'Move to front', disabled: activeIndex === 0 },
              {
                action: 'end',
                label: 'Move to end',
                disabled: activeIndex === pages.length - 1,
              },
            ] as const
          ).map(({ action, label, disabled }) => (
            <button
              key={action}
              type="button"
              disabled={disabled}
              onClick={(e) => handleMove(action, e.currentTarget)}
              className="px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-slate-200 bg-white text-[#09124f] hover:border-[#1F8A82] hover:bg-[#F0F9F8] disabled:opacity-45 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>

        <p
          role="status"
          aria-live="polite"
          className={`rounded-lg px-3.5 py-2.5 text-sm leading-relaxed border ${
            isChallengeDone
              ? 'bg-[#F0F9F8] border-[#6EC6C1]/70 text-[#09124f] font-medium'
              : 'bg-white border-slate-200/80 text-slate-700'
          }`}
        >
          {feedback}
        </p>

        <p className="text-xs text-slate-500">
          This is a browser-based simulation. In Power BI, use the page tab&apos;s
          right-click menu.
        </p>
      </div>
    </section>
  );
}

function SlideCarousel({
  slides,
}: {
  slides: NonNullable<BlogArticle['slides']>;
}) {
  const [index, setIndex] = useState(0);
  const [downloading, setDownloading] = useState<'slide' | 'zip' | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const total = slides.items.length;
  const current = slides.items[index];

  const goPrev = () => {
    setDownloadError(null);
    setIndex((prev) => (prev - 1 + total) % total);
  };
  const goNext = () => {
    setDownloadError(null);
    setIndex((prev) => (prev + 1) % total);
  };

  const handleDownload = async (
    src: string,
    filename: string,
    kind: 'slide' | 'zip',
  ) => {
    setDownloadError(null);
    setDownloading(kind);
    try {
      const response = await fetch(src, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      setDownloadError(
        'Download failed in preview. Try again in a moment, or right-click the slide image and choose "Save image as…".',
      );
    } finally {
      setDownloading(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  if (!current) return null;

  return (
    <section
      className="pt-6 border-t border-slate-200/80 space-y-4 focus:outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label={slides.heading ?? 'Downloadable tutorial slides'}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          {slides.heading && (
            <h4 className="font-display text-lg font-bold tracking-[-0.015em] text-[#09124f]">
              {slides.heading}
            </h4>
          )}
          <p
            className={`${slides.heading ? 'mt-0.5 ' : ''}text-xs sm:text-sm text-slate-600`}
          >
            <span className="font-semibold text-[#1F8A82] tabular-nums">
              {index + 1} / {total}
            </span>
            <span className="mx-1.5 text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>{current.label}</span>
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-[#09124f] hover:border-[#1F8A82] hover:bg-[#F0F9F8] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-[#09124f] hover:border-[#1F8A82] hover:bg-[#F0F9F8] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative max-w-lg mx-auto">
        <div className="aspect-square rounded-xl border border-slate-200 bg-[#071336] overflow-hidden shadow-xs">
          <img
            src={current.src}
            alt={current.alt}
            className="w-full h-full object-contain block"
          />
        </div>

        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#09124f]/80 hover:bg-[#09124f] text-white shadow-md backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#09124f]/80 hover:bg-[#09124f] text-white shadow-md backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Choose slide"
      >
        {slides.items.map((slide, i) => {
          const isActive = i === index;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Slide ${i + 1}: ${slide.label}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                isActive
                  ? 'w-7 bg-[#09124f]'
                  : 'w-2.5 bg-slate-300 hover:bg-[#6EC6C1]'
              }`}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        <button
          type="button"
          disabled={downloading !== null}
          onClick={() =>
            void handleDownload(current.src, current.downloadName, 'slide')
          }
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#09124f] hover:bg-[#142282] disabled:opacity-60 disabled:cursor-wait rounded-lg transition-colors whitespace-nowrap cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {downloading === 'slide'
              ? 'Downloading…'
              : `Download Slide ${index + 1} (PNG)`}
          </span>
        </button>

        {slides.zipSrc && (
          <button
            type="button"
            disabled={downloading !== null}
            onClick={() =>
              void handleDownload(
                slides.zipSrc!,
                slides.zipDownloadName ?? 'slides.zip',
                'zip',
              )
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#09124f] bg-white border border-slate-300 hover:border-[#1F8A82] hover:bg-[#F0F9F8] disabled:opacity-60 disabled:cursor-wait rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {downloading === 'zip'
                ? 'Preparing ZIP…'
                : `Download All ${total} Slides (ZIP)`}
            </span>
          </button>
        )}
      </div>

      {downloadError && (
        <p
          role="alert"
          className="text-center text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 max-w-lg mx-auto"
        >
          {downloadError}
        </p>
      )}
    </section>
  );
}

export default function BlogSection() {
  const [category, setCategory] = useState<BlogCategory>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((article) => article.category === category);
  }, [category]);

  useEffect(() => {
    if (!activeArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeArticle]);

  return (
    <section
      id="blogs"
      className="py-14 sm:py-20 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        {/* Clean editorial section header */}
        <div className="w-full mb-9 sm:mb-10 pb-5 sm:pb-6 border-b border-slate-200/80">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1F8A82] mb-2">
            Articles &amp; guides
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.6rem,3vw,3.15rem)] w-full lg:whitespace-nowrap">
            Practical guides on Power BI, DAX, and SQL
          </h2>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-600">
              Step-by-step tutorials on dashboards, DAX measures, and SQL joins.
            </p>

            <div
              role="tablist"
              aria-label="Filter articles by topic"
              className="flex flex-nowrap sm:flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg w-full sm:w-fit overflow-x-auto [&::-webkit-scrollbar]:hidden shrink-0"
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
                    className={`px-3.5 min-h-[38px] py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Compact 3-column grid of tutorial cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="group relative bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-[#6EC6C1]/80 hover:shadow-[0_14px_30px_-16px_rgba(9,18,79,0.14)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="border-b border-slate-100">
                  <FramedBlogImage
                    src={article.coverImage}
                    alt={article.coverAlt}
                    bg={article.coverBg}
                    size="card"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <p className="text-[11px] sm:text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span className="font-semibold text-[#1F8A82]">{article.category}</span>
                    {article.published && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.published}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.readTime}</span>
                  </p>

                  <h3 className="font-display text-base sm:text-[17px] font-bold tracking-[-0.02em] text-[#09124f] leading-[1.3] mt-2 [text-wrap:balance] line-clamp-2">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="text-left focus:outline-none after:absolute after:inset-0 cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-[13px] sm:text-sm leading-[1.55] text-slate-600 line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="mx-4 sm:mx-5 mb-4 pt-3 border-t border-slate-100 flex items-center justify-end">
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#09124f] group-hover:text-[#1F8A82] transition-colors whitespace-nowrap shrink-0">
                  <span>Read post</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Centered Blog Reader Modal (matching Case Studies) */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#071336]/65 backdrop-blur-[2px]"
            onClick={() => setActiveArticle(null)}
            aria-hidden="true"
          />
          <article className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#C7CFF0] flex flex-col">
            {/* Sticky top bar inside modal */}
            <div className="sticky top-0 z-20 bg-[#09124f]/95 backdrop-blur-sm px-4 sm:px-6 lg:px-10 py-3 border-b border-white/10 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6EC6C1] flex items-center gap-2 truncate">
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{activeArticle.category}</span>
                {activeArticle.published && (
                  <>
                    <span className="text-white/40" aria-hidden="true">·</span>
                    <span className="tabular-nums font-medium text-[#8FD6D2]">
                      {activeArticle.published}
                    </span>
                  </>
                )}
                <span className="text-white/40" aria-hidden="true">·</span>
                <span className="tabular-nums font-medium text-[#8FD6D2]">
                  {activeArticle.readTime}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="w-9 h-9 rounded-lg text-slate-200 hover:bg-white/10 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navy Hero Title Banner */}
            <div className="bg-[#09124f] px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8 text-white">
              <h3
                id="blog-modal-title"
                className="font-display text-xl sm:text-2xl lg:text-[28px] font-bold text-white leading-snug [text-wrap:balance] max-w-3xl"
              >
                {activeArticle.title}
              </h3>
            </div>

            <div className="px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8 space-y-6 flex-1">
              {!activeArticle.hideDrawerCover && (
                <div className="rounded-xl overflow-hidden border border-slate-200">
                  <FramedBlogImage
                    src={activeArticle.coverImage}
                    alt={activeArticle.coverAlt}
                    bg={activeArticle.coverBg}
                    size="drawer"
                  />
                </div>
              )}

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

              {activeArticle.video && (
                <figure className="space-y-3">
                  <div
                    className={`rounded-xl overflow-hidden border border-slate-200 bg-[#071336] shadow-xs ${
                      activeArticle.video.aspectClass ?? ''
                    }`}
                  >
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={activeArticle.video.poster}
                      src={activeArticle.video.src}
                      aria-label={activeArticle.video.ariaLabel}
                      className={`w-full block bg-[#071336] ${
                        activeArticle.video.aspectClass ? 'aspect-square' : 'aspect-[1912/972]'
                      }`}
                    >
                      Your browser does not support embedded video.
                    </video>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <figcaption className="text-xs leading-relaxed text-slate-500">
                      {activeArticle.video.caption}
                    </figcaption>
                    {activeArticle.video.downloadName && (
                      <a
                        href={activeArticle.video.src}
                        download={activeArticle.video.downloadName}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#09124f] hover:bg-[#142282] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download MP4 for LinkedIn</span>
                      </a>
                    )}
                  </div>
                </figure>
              )}

              {activeArticle.slides && (
                <SlideCarousel key={activeArticle.id} slides={activeArticle.slides} />
              )}

              {activeArticle.codeSnippet && (
                <div className="rounded-xl overflow-hidden bg-[#071336] border border-[#1a2778]">
                  <div className="px-4 py-2 border-b border-white/10 text-xs font-mono text-[#8FD6D2]">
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

              {activeArticle.tutorialSteps && activeArticle.tutorialSteps.length > 0 && (
                <div className="space-y-5 pt-2">
                  {(activeArticle.tutorialHeading || activeArticle.tutorialIntro) && (
                    <div className="space-y-1.5 pt-4 border-t border-slate-200/80">
                      {activeArticle.tutorialHeading && (
                        <h4 className="font-display text-lg font-bold tracking-[-0.015em] text-[#09124f]">
                          {activeArticle.tutorialHeading}
                        </h4>
                      )}
                      {activeArticle.tutorialIntro && (
                        <p className="text-[15px] leading-[1.65] text-slate-700">
                          {activeArticle.tutorialIntro}
                        </p>
                      )}
                    </div>
                  )}

                  {activeArticle.tutorialSteps.map((step) => (
                    <section
                      key={step.number}
                      className={
                        step.title
                          ? 'pt-6 first:pt-2 border-t first:border-t-0 border-slate-200/80'
                          : ''
                      }
                    >
                      <div className="flex items-start gap-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#09124f] text-white font-display text-xs font-bold shrink-0 mt-0.5">
                          {step.number}
                        </span>
                        <div className="min-w-0 flex-1 space-y-3">
                          {step.title && (
                            <h4 className="font-display text-lg font-bold tracking-[-0.015em] text-[#09124f]">
                              {step.title}
                            </h4>
                          )}
                          <p
                            className={`text-[15px] leading-[1.65] text-slate-700 ${
                              step.title ? '' : 'pt-0.5'
                            }`}
                          >
                            {step.body}
                          </p>

                          {step.path && step.path.length > 0 && (
                            <p className="inline-flex flex-wrap items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F4F6FD] border border-slate-200/80 text-xs font-semibold text-[#09124f]">
                              {step.path.map((segment, i) => (
                                <span key={segment} className="inline-flex items-center gap-1.5">
                                  {i > 0 && <span className="text-slate-400 font-normal">›</span>}
                                  <span>{segment}</span>
                                </span>
                              ))}
                            </p>
                          )}

                          {step.note && (
                            <p className="text-sm leading-relaxed text-slate-600">
                              {step.note}
                            </p>
                          )}

                          {step.table && (
                            <div className="overflow-x-auto rounded-lg border border-slate-200">
                              <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                  <tr className="bg-[#F8FAFC] border-b border-slate-200">
                                    {step.table.headers.map((header) => (
                                      <th
                                        key={header}
                                        className="px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-600"
                                      >
                                        {header}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {step.table.rows.map((row, rowIdx) => (
                                    <tr
                                      key={rowIdx}
                                      className="border-b last:border-b-0 border-slate-100"
                                    >
                                      {row.map((cell, cellIdx) => (
                                        <td
                                          key={cellIdx}
                                          className={`px-3.5 py-2.5 ${
                                            cellIdx === 0
                                              ? 'font-semibold text-[#09124f] tabular-nums w-16'
                                              : cellIdx === 1
                                                ? 'font-medium text-slate-800'
                                                : 'text-[#1F8A82] font-medium'
                                          }`}
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {step.image && (
                            <figure className="pt-1">
                              <div
                                className={`rounded-xl overflow-hidden border border-slate-200 bg-[#F8FAFC] p-3 ${
                                  step.imageNarrow ? 'max-w-[260px]' : ''
                                }`}
                              >
                                <img
                                  src={step.image}
                                  alt={step.imageAlt ?? step.title ?? 'Tutorial screenshot'}
                                  className="w-full h-auto rounded-lg border border-slate-200/70 bg-white block"
                                />
                              </div>
                              {step.imageCaption && (
                                <figcaption className="mt-2 text-xs text-slate-500">
                                  {step.imageCaption}
                                </figcaption>
                              )}
                            </figure>
                          )}
                        </div>
                      </div>
                    </section>
                  ))}
                </div>
              )}

              {activeArticle.actionCards && activeArticle.actionCards.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {activeArticle.actionCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                    >
                      <h5 className="font-display text-sm font-bold text-[#09124f]">
                        {card.title}
                      </h5>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {card.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeArticle.interactiveDemo === 'reorder-pages' && (
                <ReorderPagesExercise key={activeArticle.id} />
              )}

              {activeArticle.afterSections && activeArticle.afterSections.length > 0 && (
                <div className="pt-6 border-t border-slate-200/80 space-y-4">
                  {activeArticle.afterSections.map((section, idx) => (
                    <div key={idx}>
                      {section.heading && (
                        <h4 className="font-display text-lg font-bold tracking-[-0.015em] text-[#09124f] mb-1.5">
                          {section.heading}
                        </h4>
                      )}
                      <p className="text-[15px] leading-[1.7] text-slate-700">
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeArticle.exampleBox && (
                <div className="rounded-xl bg-[#F4F6FD] border border-slate-200/90 p-5 space-y-2">
                  <h4 className="font-display text-sm font-bold text-[#09124f]">
                    {activeArticle.exampleBox.title}
                  </h4>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-slate-700">
                    {activeArticle.exampleBox.items.map((item) => (
                      <li key={item.label}>
                        <strong className="font-semibold text-[#09124f]">
                          {item.label}
                        </strong>{' '}
                        — {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeArticle.closingNote && (
                <p className="text-[15px] leading-[1.7] text-slate-700">
                  {activeArticle.closingNote}
                </p>
              )}

              {activeArticle.tip && (
                <div className="rounded-xl bg-[#F0F9F8] border border-[#6EC6C1]/50 p-4 sm:p-5">
                  <p className="text-sm leading-[1.65] text-slate-700">
                    <strong className="font-semibold text-[#09124f]">
                      {activeArticle.tip.label}
                    </strong>{' '}
                    {activeArticle.tip.body}
                  </p>
                </div>
              )}

              {activeArticle.callout && (
                <div className="rounded-xl bg-[#F0F9F8] border border-[#6EC6C1]/50 p-5">
                  <h4 className="font-display text-sm font-bold text-[#09124f] mb-1.5">
                    {activeArticle.callout.title}
                  </h4>
                  <p className="text-sm leading-[1.65] text-slate-700">
                    {activeArticle.callout.body}
                  </p>
                </div>
              )}

              {activeArticle.source && (
                <p className="pt-4 border-t border-slate-200/80 text-xs leading-relaxed text-slate-500">
                  Source:{' '}
                  <a
                    href={activeArticle.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#1F8A82] hover:underline"
                  >
                    <span>{activeArticle.source.label}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                  . {activeArticle.source.note}
                </p>
              )}
            </div>

            <div className="px-4 py-4 sm:px-6 lg:px-10 bg-[#F8F9FE] border-t border-slate-200 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors cursor-pointer"
              >
                Close Post
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
