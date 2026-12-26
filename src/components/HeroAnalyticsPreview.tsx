import heroAnalyticsBg from '../assets/images/hero-analytics-bg.jpg';

export default function HeroAnalyticsPreview() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[68%] xl:w-[66%] overflow-hidden select-none isolate"
    >
      <div className="relative w-full h-full">
        <img
          src={heroAnalyticsBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-100"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />

        {/* Atmospheric navy tint: soft darkening on mobile for text contrast, clear vibrancy on desktop */}
        <div className="pointer-events-none absolute inset-0 bg-[#071336]/62 sm:bg-[#071336]/48 lg:bg-[#071336]/14" />

        {/* Browser-proof edge feathering in exact #071336 hero navy (no nested mask-image or blend-mode glitches) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block w-[46%] bg-gradient-to-r from-[#071336] via-[#071336]/65 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block w-24 bg-gradient-to-l from-[#071336]/75 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#071336]/90 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071336]/90 to-transparent" />

        {/* Subtle live animated holographic light pulses synced to focal nodes */}
        <svg
          viewBox="0 0 1000 562"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full opacity-50 lg:opacity-80"
        >
            <defs>
              <filter id="sparkBlur" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Rotating subtle dotted ring synced over the Search/Insights Orb */}
            <g transform="translate(743 151)">
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0"
                  to="360"
                  dur="26s"
                  repeatCount="indefinite"
                />
                <circle
                  r="58"
                  fill="none"
                  stroke="#C7D2FE"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="3 7"
                />
              </g>
              <circle
                r="46"
                fill="none"
                stroke="#C7D2FE"
                strokeWidth="1.25"
                strokeOpacity="0.5"
              >
                <animate
                  attributeName="r"
                  values="44;62;44"
                  dur="4.4s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="stroke-opacity"
                  values="0.5;0;0.5"
                  dur="4.4s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>

            {/* Soft pulsing nodes over the monitor constellation */}
            <circle cx="491" cy="202" r="4" fill="#E0E7FF" filter="url(#sparkBlur)">
              <animate attributeName="opacity" values="0.35;0.9;0.35" dur="3.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="554" cy="192" r="3.6" fill="#6EE7B7" filter="url(#sparkBlur)">
              <animate attributeName="opacity" values="0.3;0.85;0.3" dur="2.8s" repeatCount="indefinite" />
            </circle>

            {/* Travelling luminous data sparks along the holographic circuit lines */}
            <circle r="2.8" fill="#E0E7FF" filter="url(#sparkBlur)">
              <animateMotion
                dur="3.8s"
                repeatCount="indefinite"
                path="M 491 202 Q 615 170 743 151"
              />
            </circle>
            <circle r="2.5" fill="#C7D2FE" filter="url(#sparkBlur)">
              <animateMotion
                dur="4.4s"
                repeatCount="indefinite"
                path="M 290 154 Q 390 190 491 202"
              />
            </circle>
            <circle r="2.6" fill="#FDE68A" filter="url(#sparkBlur)">
              <animateMotion
                dur="4.1s"
                repeatCount="indefinite"
                path="M 743 151 L 850 128 L 885 212 L 932 254"
              />
            </circle>
        </svg>
      </div>
    </div>
  );
}
