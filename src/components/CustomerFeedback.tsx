import { FormEvent, KeyboardEvent, TouchEvent, useCallback, useEffect, useRef, useState } from 'react';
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

const DEFAULT_FEEDBACK: FeedbackItem[] = [
  {
    id: 'fb-ekram-jafri',
    company: 'SSE',
    logoType: 'sse',
    quote:
      'I worked closely with Teena on a project for a leading UK energy company, and I can confidently say that she is an exceptional Business Intelligence Consultant. Teena\'s expertise in Power BI and Databricks Data Modelling is truly impressive, and her ability to translate complex data into actionable insights made a significant impact on our project. One of Teena\'s standout qualities is her meticulous attention to detail. She consistently ensured that every aspect of the data was accurate, relevant, and presented in a way that was easy for stakeholders to understand. Her analytical skills, combined with her commitment to excellence, allowed our team to make informed decisions that drove real business value. Beyond her technical skills, Teena is also a great collaborator. She communicates clearly, listens actively, and is always willing to go the extra mile to ensure the success of the team. Her positive attitude and proactive approach made working with her not only productive but also enjoyable. I highly recommend Teena to any organization looking for a top-tier BI consultant who delivers results with precision and professionalism.',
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

function CompanyLogo({ item }: { item: FeedbackItem }) {
  if (item.customLogoUrl) {
    return (
      <div className="w-full flex-1 flex items-center justify-center gap-3 min-h-[52px]">
        <img
          src={item.customLogoUrl}
          alt={`${item.company} logo`}
          referrerPolicy="no-referrer"
          className="h-11 w-auto max-w-[170px] object-contain shrink-0"
        />
        <span className="font-display font-bold text-base tracking-tight text-[#09124f] truncate">
          {item.company}
        </span>
      </div>
    );
  }

  if (item.logoType === 'sse') {
    return (
      <div className="w-full flex-1 flex items-center justify-center min-h-[52px]">
        <img
          src="/assets/logos/sse.svg"
          alt="SSE"
          className="w-full max-w-[145px] h-auto max-h-[48px] object-contain object-center"
        />
      </div>
    );
  }

  if (item.logoType === 'dorset-nhs') {
    return (
      <div className="w-full flex-1 flex items-center justify-center min-h-[52px]">
        <img
          src="/assets/logos/nhs-dorset-ccg.png"
          alt="NHS Dorset Clinical Commissioning Group"
          className="w-full max-w-[225px] h-auto max-h-[68px] object-contain object-center"
        />
      </div>
    );
  }

  if (item.logoType === 'aecom') {
    return (
      <div className="w-full flex-1 flex items-center justify-center min-h-[52px]">
        <img
          src="/assets/logos/aecom-2009.png"
          alt="AECOM"
          className="w-full max-w-[220px] h-auto max-h-[44px] object-contain object-center"
        />
      </div>
    );
  }

  if (item.logoType === 'good-energy') {
    return (
      <div className="w-full flex-1 flex items-center justify-center min-h-[52px]">
        <img
          src="/assets/logos/good-energy.png"
          alt="Good Energy"
          className="h-[62px] w-[62px] object-contain object-center"
        />
      </div>
    );
  }

  const initials = item.company
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="w-full flex-1 flex items-center justify-center gap-3 min-h-[52px]">
      <div
        className="w-10 h-10 rounded-md bg-[#09124f] text-indigo-200 flex items-center justify-center font-display text-sm font-bold shrink-0"
        aria-hidden="true"
      >
        {initials || 'CO'}
      </div>
      <div className="leading-tight min-w-0 text-left">
        <p className="font-display text-base font-extrabold tracking-tight text-[#09124f] truncate">
          {item.company}
        </p>
        <p className="text-xs font-medium text-slate-700 truncate">
          Client Organisation
        </p>
      </div>
    </div>
  );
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

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [course, setCourse] = useState('Power BI & DAX Training');
  const [quote, setQuote] = useState('');
  const [customLogoUrl, setCustomLogoUrl] = useState('');
  const [error, setError] = useState('');

  const maxIndex = Math.max(0, items.length - 1);

  useEffect(() => {
    if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
  }, [currentIndex, maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const touchStartXRef = useRef<number | null>(null);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      touchStartXRef.current = e.touches[0].clientX;
      setIsPaused(true);
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    setIsPaused(false);
    if (startX === null || e.changedTouches.length === 0) return;
    const deltaX = e.changedTouches[0].clientX - startX;
    if (Math.abs(deltaX) >= 45) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  // Auto-advance every 6 seconds; pauses on hover/focus or while form is open
  useEffect(() => {
    if (isPaused || formOpen || maxIndex === 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(handleNext, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, formOpen, maxIndex, handleNext]);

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
    setCurrentIndex(0);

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
      className="bg-[#E4E8FA] border-b border-[#C7CFF0] py-9 lg:py-11"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        {/* Full-width unified section header */}
        <div className="w-full mb-5 pb-3.5 border-b border-[#BAC4EB]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-1.5">
            Customer feedback
          </p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.06] text-[clamp(1.5rem,3vw,3.55rem)] w-full">
            Client testimonial &amp; recommendation
          </h2>
          <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm sm:text-[15px] leading-snug text-slate-700">
              Verified professional recommendations and feedback from colleagues and clients.
            </p>
            <button
              type="button"
              onClick={() => setFormOpen((prev) => !prev)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 text-sm font-semibold text-[#09124f] bg-white rounded-lg shadow-[0_6px_16px_-6px_rgba(9,18,79,0.2)] hover:bg-[#09124f] hover:text-white transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {formOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Close Form</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add Feedback</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Optional collapsible add-feedback form */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 bg-white rounded-2xl overflow-hidden shadow-[0_20px_48px_-16px_rgba(9,18,79,0.22)]"
          >
            <div className="bg-[#09124f] px-6 sm:px-8 py-4">
              <h3 className="font-display text-lg font-bold text-white">
                Share your feedback
              </h3>
              <p className="text-xs text-indigo-200/90 mt-0.5">
                Preview a testimonial card with your company logo in this browser.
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 focus:bg-white focus:border-[#283eb0] transition-colors"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 focus:bg-white focus:border-[#283eb0] transition-colors"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 focus:bg-white focus:border-[#283eb0] transition-colors"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 focus:bg-white focus:border-[#283eb0] transition-colors"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 focus:bg-white focus:border-[#283eb0] transition-colors"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 focus:bg-white focus:border-[#283eb0] transition-colors"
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
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F6FE] border border-[#CFD6F0] rounded-lg text-slate-900 placeholder:text-slate-600 resize-y focus:bg-white focus:border-[#283eb0] transition-colors"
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

        {/* Executive two-panel spotlight carousel with flanking arrows */}
        <div
          className="relative flex items-center gap-4 lg:gap-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="Customer feedback testimonials"
        >
          {/* Left Arrow (tablet & desktop) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous feedback"
            className="hidden sm:flex w-12 h-12 rounded-full bg-[#09124f] text-white hover:bg-[#283eb0] items-center justify-center shrink-0 shadow-[0_12px_26px_-8px_rgba(9,18,79,0.4)] hover:-translate-x-0.5 active:scale-95 transition-all duration-150 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Single-slide viewport */}
          <div
            className="flex-1 overflow-hidden py-4 -my-4 touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex items-stretch transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translateX(-${(currentIndex * 100) / items.length}%)`,
                width: `${items.length * 100}%`,
              }}
            >
              {items.map((item, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <div
                    key={item.id}
                    className="flex"
                    style={{ width: `${100 / items.length}%` }}
                  >
                    <article className="w-full h-full flex flex-col rounded-2xl overflow-hidden bg-white shadow-[0_20px_48px_-16px_rgba(9,18,79,0.24)]">
                      {/* Crisp top accent edge */}
                      <div
                        className="h-1 w-full bg-gradient-to-r from-[#09124f] via-[#283eb0] to-[#6366f1]"
                        aria-hidden="true"
                      />

                      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
                        {/* Left attribution panel on soft indigo so transparent PNG logos sit cleanly with no box */}
                        <div className="lg:col-span-3 bg-[#EEF1FD] border-b lg:border-b-0 lg:border-r border-[#CFD6F0] px-5 py-4 flex flex-col items-center text-center">
                          <CompanyLogo item={item} />

                          <div className="w-full mt-4">
                            <p className="font-display text-base font-bold tracking-[-0.02em] text-[#09124f] leading-tight">
                              {item.author}
                            </p>
                            <p className="text-xs font-medium text-slate-700 mt-1 leading-snug">
                              {item.role}
                            </p>
                            <p className="text-xs font-semibold text-[#24389c] mt-0.5">
                              {item.location}
                            </p>
                          </div>

                          <div className="w-full mt-3 pt-2 border-t border-[#CFD6F0] flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs font-medium text-slate-700">
                            <span>{item.course}</span>
                            {item.date && (
                              <>
                                <span aria-hidden="true" className="text-slate-600">
                                  ·
                                </span>
                                <span className="tabular-nums">{item.date}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Right Editorial Quote Panel */}
                        <div className="lg:col-span-9 bg-white flex flex-col justify-between relative">
                          <div className="px-6 sm:px-9 lg:px-11 py-5 flex-1 flex flex-col items-center justify-center text-center gap-4">
                            <blockquote className="text-sm sm:text-[15px] leading-[1.6] text-slate-700 max-w-[78ch] [text-wrap:balance]">
                              “{item.quote}”
                            </blockquote>

                            {/* Mobile inline arrows & slide counter */}
                            <div className="flex sm:hidden items-center gap-3 shrink-0 pt-1">
                              <button
                                type="button"
                                onClick={handlePrev}
                                aria-label="Previous feedback"
                                className="w-11 h-11 rounded-full bg-[#09124f] text-white hover:bg-[#283eb0] active:scale-95 flex items-center justify-center transition-all cursor-pointer"
                              >
                                <ChevronLeft className="w-5 h-5" />
                              </button>
                              <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums min-w-[3.2rem]">
                                {currentIndex + 1} / {items.length}
                              </span>
                              <button
                                type="button"
                                onClick={handleNext}
                                aria-label="Next feedback"
                                className="w-11 h-11 rounded-full bg-[#09124f] text-white hover:bg-[#283eb0] active:scale-95 flex items-center justify-center transition-all cursor-pointer"
                              >
                                <ChevronRight className="w-5 h-5" />
                              </button>
                            </div>
                          </div>

                          {/* Subtle bottom progress track synced with 6s auto-advance */}
                          <div className="h-[3px] w-full bg-[#ECEFFD]" aria-hidden="true">
                            {isActive && !formOpen && (
                              <div
                                key={`${item.id}-${currentIndex}`}
                                className="h-full w-full bg-gradient-to-r from-[#09124f] via-[#283eb0] to-[#6366f1] animate-feedback-progress"
                                style={{
                                  animationPlayState: isPaused ? 'paused' : 'running',
                                }}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Arrow (tablet & desktop) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next feedback"
            className="hidden sm:flex w-12 h-12 rounded-full bg-[#09124f] text-white hover:bg-[#283eb0] items-center justify-center shrink-0 shadow-[0_12px_26px_-8px_rgba(9,18,79,0.4)] hover:translate-x-0.5 active:scale-95 transition-all duration-150 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
