export default function HeroAnalyticsPreview() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[68%] xl:w-[66%] overflow-hidden select-none"
    >
      {/* Wide, silky horizontal & vertical feathering on desktop; soft full-bleed atmosphere on mobile */}
      <div className="relative w-full h-full lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.1)_16%,rgba(0,0,0,0.52)_38%,black_66%,black_94%,rgba(0,0,0,0.72)_100%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.1)_16%,rgba(0,0,0,0.52)_38%,black_66%,black_94%,rgba(0,0,0,0.72)_100%)]">
        <div className="relative w-full h-full [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]">
          <img
            src="/assets/aistudio/image_a448473f.png"
            alt=""
            className="w-full h-full object-cover object-center opacity-35 sm:opacity-48 lg:opacity-85 contrast-[1.03]"
            loading="eager"
            decoding="async"
          />

          {/* Clamp photo shadow floor to exact #071336 so dark regions match the left background pixel-for-pixel */}
          <div className="pointer-events-none absolute inset-0 bg-[#071336] mix-blend-lighten" />

          {/* Gentle navy-indigo hue wash harmonising slate-blue bokeh with Datics brand navy without dulling bright charts */}
          <div className="pointer-events-none absolute inset-0 bg-[#0c1b54]/28 mix-blend-color" />

          {/* Subtle live animated holographic light pulses synced to focal nodes */}
          <svg
            viewBox="0 0 1000 562"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full opacity-55 lg:opacity-80"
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
    </div>
  );
}
