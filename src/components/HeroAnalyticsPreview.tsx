export default function HeroAnalyticsPreview() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[68%] xl:w-[64%] overflow-hidden select-none"
    >
      {/* Edge-feathered radial mask container — zero box, zero border, pure seamless blend */}
      <div className="relative w-full h-full [mask-image:radial-gradient(ellipse_72%_78%_at_64%_50%,black_34%,transparent_96%)] [-webkit-mask-image:radial-gradient(ellipse_72%_78%_at_64%_50%,black_34%,transparent_96%)]">
        <img
          src="/assets/aistudio/image_a448473f.png"
          alt=""
          className="w-full h-full object-cover object-center opacity-45 sm:opacity-60 lg:opacity-90 mix-blend-lighten"
          loading="eager"
          decoding="async"
        />

        {/* Subtle live animated holographic light pulses synced to the visual's focal nodes */}
        <svg
          viewBox="0 0 1000 562"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full opacity-60 lg:opacity-95"
        >
          <defs>
            <filter id="sparkBlur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Gentle rotating dotted ring synced over the glowing Search/Insights Orb */}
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
                strokeOpacity="0.48"
                strokeWidth="1.4"
                strokeDasharray="3 7"
              />
            </g>
            <circle
              r="46"
              fill="none"
              stroke="#C7D2FE"
              strokeWidth="1.5"
              strokeOpacity="0.55"
            >
              <animate
                attributeName="r"
                values="44;62;44"
                dur="4.2s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="stroke-opacity"
                values="0.55;0;0.55"
                dur="4.2s"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          {/* Pulsing focal glow synced over the monitor network nodes */}
          <circle cx="491" cy="202" r="5" fill="#C7D2FE" filter="url(#sparkBlur)">
            <animate attributeName="opacity" values="0.35;1;0.35" dur="3.1s" repeatCount="indefinite" />
          </circle>
          <circle cx="554" cy="192" r="4.5" fill="#93C5FD" filter="url(#sparkBlur)">
            <animate attributeName="opacity" values="0.3;0.95;0.3" dur="2.7s" repeatCount="indefinite" />
          </circle>

          {/* Travelling luminous data sparks along the holographic circuit lines */}
          <circle r="3.5" fill="#C7D2FE" filter="url(#sparkBlur)">
            <animateMotion
              dur="3.6s"
              repeatCount="indefinite"
              path="M 491 202 Q 615 170 743 151"
            />
          </circle>
          <circle r="3" fill="#E0E7FF" filter="url(#sparkBlur)">
            <animateMotion
              dur="4.2s"
              repeatCount="indefinite"
              path="M 290 154 Q 390 190 491 202"
            />
          </circle>
          <circle r="3" fill="#FDE68A" filter="url(#sparkBlur)">
            <animateMotion
              dur="3.9s"
              repeatCount="indefinite"
              path="M 743 151 L 850 128 L 885 212 L 932 254"
            />
          </circle>
        </svg>
      </div>

      {/* Smooth left-side dissolve so typography on the left stays razor-sharp */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#09124f] via-[#09124f]/45 to-transparent" />
    </div>
  );
}
