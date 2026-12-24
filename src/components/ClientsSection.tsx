import { useCallback, useEffect, useRef } from 'react';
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

// Pixels per second for continuous auto-scroll
const AUTO_SCROLL_SPEED_PX_PER_SEC = 48;

export default function ClientsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isMouseHoverRef = useRef(false);
  const isTouchingRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const subPixelCarryRef = useRef(0);

  // Triple items for seamless infinite scrolling in both directions
  const tripledClients = [...CLIENTS, ...CLIENTS, ...CLIENTS];

  const pauseTemporarily = useCallback((durationMs: number) => {
    pauseUntilRef.current = Math.max(pauseUntilRef.current, performance.now() + durationMs);
  }, []);

  const wrapScrollPosition = useCallback((el: HTMLDivElement) => {
    const oneSetWidth = el.scrollWidth / 3;
    if (oneSetWidth <= 0) return;
    if (el.scrollLeft >= oneSetWidth * 2) {
      el.scrollLeft -= oneSetWidth;
    } else if (el.scrollLeft < oneSetWidth * 0.5) {
      el.scrollLeft += oneSetWidth;
    }
  }, []);

  const scrollByStep = useCallback(
    (direction: -1 | 1) => {
      const el = scrollRef.current;
      if (!el) return;

      // Ensure there is always runway before triggering smooth scroll
      wrapScrollPosition(el);

      // Pause auto-scroll while smooth button animation completes
      pauseTemporarily(1400);

      const step = Math.min(310, Math.max(230, Math.round(el.clientWidth * 0.75)));
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
    },
    [pauseTemporarily, wrapScrollPosition]
  );

  const handleScrollLeft = useCallback(() => scrollByStep(-1), [scrollByStep]);
  const handleScrollRight = useCallback(() => scrollByStep(1), [scrollByStep]);

  // Position scroll track in the middle set on mount and run smooth rAF auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const initScroll = () => {
      const oneSetWidth = el.scrollWidth / 3;
      if (oneSetWidth > 0 && el.scrollLeft < oneSetWidth * 0.5) {
        el.scrollLeft = oneSetWidth;
      }
    };

    initScroll();
    const initTimer = window.setTimeout(initScroll, 120);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dtSeconds = Math.min(0.05, Math.max(0, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      const isPaused =
        prefersReducedMotion ||
        isMouseHoverRef.current ||
        isTouchingRef.current ||
        now < pauseUntilRef.current;

      if (!isPaused && el.scrollWidth > el.clientWidth) {
        // Accumulate sub-pixel increments so mobile browsers that integer-truncate scrollLeft still advance smoothly
        subPixelCarryRef.current += AUTO_SCROLL_SPEED_PX_PER_SEC * dtSeconds;
        const wholePixels = Math.floor(subPixelCarryRef.current);
        if (wholePixels >= 1) {
          subPixelCarryRef.current -= wholePixels;
          el.scrollLeft += wholePixels;

          const oneSetWidth = el.scrollWidth / 3;
          if (oneSetWidth > 0 && el.scrollLeft >= oneSetWidth * 2) {
            el.scrollLeft -= oneSetWidth;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(initTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="clients"
      className="bg-white border-b border-[#D1D8F2] py-14 lg:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 mb-8">
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#D1D8F2]">
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.5rem,2.8vw,3.15rem)]">
            Clients we have worked with
          </h2>

          {/* Left / Right scroll buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll clients left"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#09124f] text-white hover:bg-[#283eb0] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll clients right"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#09124f] text-white hover:bg-[#283eb0] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Track */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12">
        <div
          className="relative"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') {
              isMouseHoverRef.current = true;
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') {
              isMouseHoverRef.current = false;
            }
          }}
        >
          <div className="absolute left-0 inset-y-0 w-8 sm:w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 inset-y-0 w-8 sm:w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            onTouchStart={() => {
              isTouchingRef.current = true;
            }}
            onTouchEnd={() => {
              isTouchingRef.current = false;
              pauseTemporarily(2000);
            }}
            onTouchCancel={() => {
              isTouchingRef.current = false;
              pauseTemporarily(1500);
            }}
            onWheel={() => pauseTemporarily(1800)}
            className="flex gap-4 sm:gap-6 overflow-x-auto py-3 select-none [&::-webkit-scrollbar]:hidden"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            touchAction: 'pan-x pan-y',
          }}
        >
          {tripledClients.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="group w-[225px] sm:w-[275px] bg-[#F7F8FE] border border-[#D1D8F2] rounded-xl px-5 py-6 flex flex-col items-center justify-center text-center shrink-0 transition-all hover:border-[#283eb0]/60 hover:bg-[#EEF1FD] hover:shadow-sm"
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
                    draggable={false}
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
      </div>
    </section>
  );
}
