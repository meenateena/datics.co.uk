import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';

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

const STORAGE_KEY = 'datics_customer_feedback_v1';
const LONG_QUOTE_THRESHOLD = 380;

const DEFAULT_FEEDBACK: FeedbackItem[] = [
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
  const [items, setItems] = useState<FeedbackItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as FeedbackItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...parsed, ...DEFAULT_FEEDBACK];
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return DEFAULT_FEEDBACK;
  });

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

  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [course, setCourse] = useState('Power BI & DAX Training');
  const [quote, setQuote] = useState('');
  const [customLogoUrl, setCustomLogoUrl] = useState('');
  const [error, setError] = useState('');

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !company.trim() || !quote.trim()) {
      setError('Please enter your name, company name, and feedback message.');
      return;
    }

    const nowLabel = new Date().toLocaleDateString('en-GB', {
      month: 'long',
      year: 'numeric',
    });

    const newItem: FeedbackItem = {
      id: `fb-${Date.now()}`,
      company: company.trim(),
      logoType: 'custom',
      customLogoUrl: customLogoUrl.trim() || undefined,
      quote: quote.trim(),
      author: author.trim(),
      role: role.trim() || 'Analytics Team',
      location: location.trim() || company.trim(),
      date: nowLabel,
      course,
    };

    const next = [newItem, ...items];
    setItems(next);

    try {
      const userAdded = next.filter((entry) => entry.logoType === 'custom');
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userAdded));
    } catch {
      // Ignore storage quota errors
    }

    setAuthor('');
    setRole('');
    setCompany('');
    setLocation('');
    setQuote('');
    setCustomLogoUrl('');
    setError('');
    setFormOpen(false);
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

        {/* Scroll arrows & subtle add-feedback trigger */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 order-2 sm:order-1">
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

          <button
            type="button"
            onClick={() => setFormOpen((prev) => !prev)}
            className="order-1 sm:order-2 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 text-sm font-semibold text-[#09124f] bg-white border border-slate-200/90 rounded-lg shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-[#6EC6C1] hover:bg-[#E8F6F4]/50 transition-all duration-150 whitespace-nowrap cursor-pointer"
          >
            {formOpen ? (
              <>
                <X className="w-4 h-4" />
                <span>Close Form</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-[#1F8A82]" />
                <span>Add Feedback</span>
              </>
            )}
          </button>
        </div>

        {/* Optional collapsible add-feedback form */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mt-6 max-w-4xl mx-auto bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-[0_20px_48px_-16px_rgba(9,18,79,0.16)]"
          >
            <div className="bg-[#09124f] px-6 sm:px-8 py-4">
              <h3 className="font-display text-lg font-bold text-white">
                Share your feedback
              </h3>
              <p className="text-xs text-indigo-200/90 mt-0.5">
                Preview a testimonial card in this browser.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="fb-author" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="fb-author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(error && !author.trim())}
                    aria-describedby={error ? 'fb-form-error' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-[#1F8A82] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="fb-role" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Role / Job title
                  </label>
                  <input
                    id="fb-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="BI Manager"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-[#1F8A82] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="fb-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Company name *
                  </label>
                  <input
                    id="fb-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Logistics Ltd"
                    aria-invalid={Boolean(error && !company.trim())}
                    aria-describedby={error ? 'fb-form-error' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-[#1F8A82] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="fb-location" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Location (optional)
                  </label>
                  <input
                    id="fb-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Birmingham"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-[#1F8A82] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fb-course" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Programme completed
                  </label>
                  <select
                    id="fb-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-[#1F8A82] transition-colors"
                  >
                    <option>Power BI &amp; DAX Training</option>
                    <option>Microsoft Power BI</option>
                    <option>SQL Training</option>
                    <option>Microsoft Fabric &amp; Team Track</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="fb-logo" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Company logo URL (optional)
                  </label>
                  <input
                    id="fb-logo"
                    type="url"
                    value={customLogoUrl}
                    onChange={(e) => setCustomLogoUrl(e.target.value)}
                    placeholder="https://example.co.uk/logo.png"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-[#1F8A82] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fb-quote" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Feedback *
                </label>
                <textarea
                  id="fb-quote"
                  rows={3}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Share what improved for your team after the workshop..."
                  aria-invalid={Boolean(error && !quote.trim())}
                  aria-describedby={error ? 'fb-form-error' : undefined}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-500 resize-y focus:bg-white focus:border-[#1F8A82] transition-colors"
                />
              </div>

              {error && (
                <p id="fb-form-error" role="alert" className="flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setFormOpen(false);
                    setError('');
                  }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#09124f] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors cursor-pointer shadow-sm"
                >
                  Post Feedback
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
