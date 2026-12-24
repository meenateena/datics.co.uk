import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ClientItem {
  name: string;
  fullName: string;
  sector: string;
  logoSrc?: string;
  logoClassName?: string;
  isBadge?: boolean;
  badgeText?: string;
}

const CLIENTS: ClientItem[] = [
  {
    name: 'NHS Dorset',
    fullName: 'NHS Dorset Clinical Commissioning Group',
    sector: 'Healthcare & Public Sector',
    logoSrc: '/assets/logos/nhs-dorset-ccg.png',
    logoClassName: 'h-auto max-h-[64px] w-auto max-w-[190px]',
  },
  {
    name: 'AECOM',
    fullName: 'AECOM',
    sector: 'Engineering & Infrastructure',
    logoSrc: '/assets/logos/aecom-2009.png',
    logoClassName: 'h-auto max-h-[38px] w-auto max-w-[190px]',
  },
  {
    name: 'Good Energy',
    fullName: 'Good Energy',
    sector: 'Renewable Energy & Utilities',
    logoSrc: '/assets/logos/good-energy.png',
    logoClassName: 'h-[58px] w-[58px]',
  },
  {
    name: 'Grayce',
    fullName: 'Grayce',
    sector: 'Change & Transformation',
    logoSrc: '/assets/logos/grayce.svg',
    logoClassName: 'h-auto max-h-[44px] w-auto max-w-[175px]',
  },
  {
    name: 'United Trust Bank',
    fullName: 'United Trust Bank',
    sector: 'Specialist Banking',
    logoSrc: '/assets/logos/utb.svg',
    logoClassName: 'h-auto max-h-[62px] w-auto max-w-[160px]',
  },
  {
    name: 'Rewards4Racing',
    fullName: 'Rewards4Racing',
    sector: 'Betting & Loyalty Rewards',
    logoSrc: '/assets/logos/rewards4racing.png',
    logoClassName: 'h-auto max-h-[56px] w-auto max-w-[170px]',
  },
  {
    name: 'AbbVie',
    fullName: 'AbbVie',
    sector: 'Biopharmaceuticals',
    logoSrc: '/assets/logos/abbvie.svg',
    logoClassName: 'h-auto max-h-[34px] w-auto max-w-[180px]',
  },
  {
    name: 'SSE',
    fullName: 'SSE',
    sector: 'Energy & Networks',
    logoSrc: '/assets/logos/sse.svg',
    logoClassName: 'h-auto max-h-[50px] w-auto max-w-[145px]',
  },
  {
    name: 'SCS JV (HS2)',
    fullName: 'Skanska Costain STRABAG Joint Venture — Working in partnership with HS2',
    sector: 'Railway & Major Infrastructure',
    logoSrc: '/assets/logos/scsjv.png',
    logoClassName: 'h-auto max-h-[40px] w-full max-w-[220px]',
  },
  {
    name: 'Sopra Steria',
    fullName: 'Sopra Steria',
    sector: 'Consulting & Digital Services',
    logoSrc: '/assets/logos/sopra-steria.svg',
    logoClassName: 'h-auto max-h-[36px] w-full max-w-[210px]',
  },
  {
    name: 'The Rank Group',
    fullName: 'The Rank Group Plc',
    sector: 'Gaming & Entertainment',
    logoSrc: '/assets/logos/rank.png',
    logoClassName: 'h-[52px] w-[52px] rounded-lg object-contain',
  },
  {
    name: 'Momentum ABM',
    fullName: 'Momentum ABM',
    sector: 'B2B Marketing & Growth',
    isBadge: true,
    badgeText: 'MOMENTUM',
  },
  {
    name: 'Liz Thomas Associates',
    fullName: 'Liz Thomas Associates',
    sector: 'Business Consultancy',
    isBadge: true,
    badgeText: 'LTA',
  },
];

export default function ClientsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Triple items for infinite seamless scroll snap loop
  const trippledClients = [...CLIENTS, ...CLIENTS, ...CLIENTS];

  const handleScrollLeft = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  }, []);

  const handleScrollRight = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  }, []);

  // Auto scroll effect
  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth } = scrollRef.current;
        if (scrollLeft >= scrollWidth * 0.66) {
          scrollRef.current.scrollTo({ left: scrollWidth * 0.33, behavior: 'auto' });
        } else {
          scrollRef.current.scrollBy({ left: 1.5, behavior: 'smooth' });
        }
      }
    }, 30);
    return () => window.clearInterval(interval);
  }, [isPaused]);

  // Set initial scroll position to middle set on mount
  useEffect(() => {
    if (scrollRef.current) {
      const { scrollWidth } = scrollRef.current;
      scrollRef.current.scrollTo({ left: scrollWidth * 0.33, behavior: 'auto' });
    }
  }, []);

  return (
    <section
      id="clients"
      className="bg-white border-b border-[#D1D8F2] py-14 lg:py-16 overflow-hidden"
    >
      <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#D1D8F2]">
          <div>
            <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.65rem,2.8vw,3.15rem)] w-full">
              Clients we have worked with
            </h2>
          </div>

          {/* Left / Right scroll buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="w-11 h-11 rounded-full bg-[#09124f] text-white hover:bg-[#283eb0] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="w-11 h-11 rounded-full bg-[#09124f] text-white hover:bg-[#283eb0] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Track */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div className="absolute left-0 inset-y-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-none px-6 md:px-10 lg:px-14 xl:px-16 py-3 select-none scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {trippledClients.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="group w-[260px] sm:w-[290px] bg-[#F7F8FE] border border-[#D1D8F2] rounded-xl px-5 py-6 flex flex-col items-center justify-center text-center shrink-0 transition-all hover:border-[#283eb0]/60 hover:bg-[#EEF1FD] hover:shadow-sm"
            >
              <div className="h-[64px] w-full flex items-center justify-center">
                {client.isBadge ? (
                  <div className="px-3.5 py-1.5 rounded-lg bg-[#09124f] text-white font-display font-extrabold text-sm tracking-tight shadow-xs">
                    {client.badgeText}
                  </div>
                ) : (
                  <img
                    src={client.logoSrc}
                    alt={client.fullName}
                    className={`${client.logoClassName} object-contain object-center transition-transform duration-200 group-hover:scale-[1.03]`}
                  />
                )}
              </div>
              <p className="mt-3 font-display text-[14.5px] font-bold text-[#09124f] tracking-tight">
                {client.name}
              </p>
              <p className="mt-0.5 text-[11.5px] font-medium text-slate-600">
                {client.sector}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
