import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface FeedbackItem {
  id: string;
  company: string;
  logoType: 'dorset-nhs' | 'aecom' | 'good-energy' | 'sse' | 'custom';
  customLogoUrl?: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  date?: string;
  course: string;
}

const LONG_QUOTE_THRESHOLD = 380;

const DEFAULT_FEEDBACK: FeedbackItem[] = [
  {
    id: 'fb-sse-alan-west',
    company: 'SSE plc',
    logoType: 'sse',
    quote:
      'I have worked with Teena for a couple of years at SSE. Teena came in to help us with BI needs as we were progressing our digital transformation journey and needed someone to help with getting some Power BI reporting up and running. Teena was very quick to understand our needs and the detail behind the KPIs we were looking to expose to a wider audience. She was excellent with the visual interpretation of our needs too. One of the areas that Teena particularly excelled at was the after support - she had endless patience to fix issues driven by human error and helped me understand where these were happening so they could be limited. I found Teena a pleasure to work with - clear, honest and highly responsive.',
    author: 'Alan West',
    role: 'Supply Chain Planning Manager',
    location: 'SSE plc',
    date: 'September 2024',
    course: 'Power BI Reporting & Support',
  },
  {
    id: 'fb-ekram-jafri',
    company: 'SSE',
    logoType: 'sse',
    quote:
      "I worked closely with Teena on a project for a leading UK energy company, and I can confidently say that she is an exceptional Business Intelligence Consultant. Teena's expertise in Power BI and Databricks Data Modelling is truly impressive, and her ability to translate complex data into actionable insights made a significant impact on our project. One of Teena's standout qualities is her meticulous attention to detail. She consistently ensured that every aspect of the data was accurate, relevant, and presented in a way that was easy for stakeholders to understand. Her analytical skills, combined with her commitment to excellence, allowed our team to make informed decisions that drove real business value. Beyond her technical skills, Teena is also a great collaborator. She communicates clearly, listens actively, and is always willing to go the extra mile to ensure the success of the team. Her positive attitude and proactive approach made working with her not only productive but also enjoyable. I highly recommend Teena to any organization looking for a top-tier BI consultant who delivers results with precision and professionalism.",
    author: 'Ekram Jafri',
    role: 'Data & AI Engineer (Capgemini UK)',
    location: 'UK Energy Project',
    date: 'September 2024',
    course: 'Power BI & Databricks Data Modelling',
  },
  {
    id: 'fb-sse-hector',
    company: 'SSE',
    logoType: 'sse',
    quote:
      'Teena is a dedicated and knowledgeable Business Intelligence Consultant. I’ve worked with her in different projects for SSE and she has always been supportive and reliable. She is proficient with PowerBI and SQL and has outstanding data modelling and problem-solving skills. She has been a dependable team member and with a proven track record of project delivery. I definitely recommend her.',
    author: 'Héctor Martínez',
    role: 'Data Analyst',
    location: 'SSE Projects',
    date: 'October 2024',
    course: 'Power BI & SQL Delivery',
  },
  {
    id: 'fb-dorset-nhs-paula',
    company: 'Dorset NHS Trust',
    logoType: 'dorset-nhs',
    quote:
      'As a beginner to SQL, Teena made this experience very enjoyable and easy to pick up. She was very professional, patient and tailored our sessions to my learning style, particularly through the high quality of interactive sessions using a whiteboard, which I thoroughly appreciated. Teena provided a range of examples using my current datasets, and performed well over the general requirements of the sessions on numerous occasions with clear communication and instructions. I have no reservations in recommending Teena… Thank you again!',
    author: 'Paula Ellison',
    role: 'Business Intelligence Analyst',
    location: 'Dorset NHS Trust',
    date: 'June 2020',
    course: 'SQL Training',
  },
  {
    id: 'fb-aecom-mike',
    company: 'AECOM',
    logoType: 'aecom',
    quote:
      'Teena provided an excellent introduction to Power BI for our team. She has a high level of experience and knowledge of Power BI and DAX and was able to adapt the training to suit the varying level of skills in our team. Teena went beyond the scheduled training course and spent time with individuals helping us to solve specific problems and answer direct questions.',
    author: 'Mike Clarke',
    role: 'Technical Director',
    location: 'AECOM',
    date: 'January 2020',
    course: 'Power BI & DAX Training',
  },
  {
    id: 'fb-good-energy-karl',
    company: 'Good Energy',
    logoType: 'good-energy',
    quote:
      'An enthusiastic teacher that went above and beyond. Teena’s approach in delivering the Microsoft Power BI knowledge was very focused on me being involved and asking questions so that I understood. Highly recommend. Thanks, Teena!',
    author: 'Karl Ingram',
    role: 'Financial Planning Analysis Manager',
    location: 'Good Energy',
    date: 'August 2019',
    course: 'Microsoft Power BI',
  },
];

function OutlinedQuoteMark() {
  return (
    <svg
      width="30"
      height="24"
      viewBox="0 0 32 24"
      fill="none"
      aria-hidden="true"
      className="float-right ml-3 -mt-0.5 text-[#6EC6C1]/65 shrink-0"
    >
      <path
        d="M12.5 3.5H4.5C3.4 3.5 2.5 4.4 2.5 5.5V12.5C2.5 13.6 3.4 14.5 4.5 14.5H9.2C9.2 17.1 7.6 18.8 4.8 19.6L5.5 21.8C10.5 20.6 14 17.2 14 11.4V5.5C14 4.4 13.3 3.5 12.5 3.5ZM27.5 3.5H19.5C18.4 3.5 17.5 4.4 17.5 5.5V12.5C17.5 13.6 18.4 14.5 19.5 14.5H24.2C24.2 17.1 22.6 18.8 19.8 19.6L20.5 21.8C25.5 20.6 29 17.2 29 11.4V5.5C29 4.4 28.3 3.5 27.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getAttributionSubtitle(item: FeedbackItem) {
  if (item.role.includes(item.company)) {
    return item.role;
  }
  return `${item.role}, ${item.company}`;
}

export default function CustomerFeedback() {
  const items = DEFAULT_FEEDBACK;

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [items.length, updateScrollButtons]);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.querySelector('article');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="feedback"
      className="bg-[#F8FAFC] border-b border-slate-200/80 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        {/* Centered section header */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1F8A82] mb-2">
            Testimonials
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.7rem,3vw,3.25rem)] lg:whitespace-nowrap">
            What Our Clients Say
          </h2>
        </div>

        {/* Single-line horizontally scrollable testimonial row */}
        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          aria-label="Client testimonials"
          className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 [scrollbar-width:thin] [scrollbar-color:#CBD5E1_transparent]"
        >
          {items.map((item) => {
            const isLong = item.quote.length > LONG_QUOTE_THRESHOLD;
            const isExpanded = Boolean(expandedIds[item.id]);

            return (
              <article
                key={item.id}
                className="w-[85%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] shrink-0 snap-start bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-[#6EC6C1]/70 transition-colors"
              >
                <div>
                  <OutlinedQuoteMark />
                  <blockquote
                    className={`italic text-[15px] leading-[1.68] text-slate-600 ${
                      isLong && !isExpanded ? 'line-clamp-5' : ''
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  {isLong && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="mt-2.5 text-xs font-semibold text-[#1F8A82] hover:text-[#09124f] transition-colors cursor-pointer"
                    >
                      {isExpanded ? 'Show less' : 'Read full recommendation'}
                    </button>
                  )}
                </div>

                <div className="mt-6 pt-1">
                  <p className="font-display text-[15px] font-bold text-[#0F172A] leading-snug">
                    {item.author}
                  </p>
                  <p className="text-[13px] text-slate-500 mt-0.5 leading-snug">
                    {getAttributionSubtitle(item)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Scroll arrows */}
        <div className="mt-7 flex items-center justify-center sm:justify-start gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            disabled={!canScrollLeft}
            aria-label="Scroll testimonials left"
            className="w-10 h-10 rounded-full bg-white border border-slate-200/90 text-[#09124f] flex items-center justify-center shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-[#6EC6C1] hover:bg-[#E8F6F4]/50 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            disabled={!canScrollRight}
            aria-label="Scroll testimonials right"
            className="w-10 h-10 rounded-full bg-white border border-slate-200/90 text-[#09124f] flex items-center justify-center shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-[#6EC6C1] hover:bg-[#E8F6F4]/50 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
