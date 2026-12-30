import { Check } from 'lucide-react';
import SafeImage from './SafeImage';

interface MeetOurTeamProps {
  onBookConsultation?: () => void;
}

const CONSULTANT_BULLETS = [
  '12+ years of enterprise-level Power BI project delivery experience.',
  'End-to-end Power BI consultancy, strategy and implementation.',
  'Migration from Excel, Qlik, Tableau and SAP to Power BI.',
  'Automated reporting and data integration solutions.',
  'Power BI governance, security and workspace architecture.',
  'Advanced DAX, semantic modelling and performance optimisation.',
  'Microsoft Fabric, Azure and SQL expertise.',
  'Tailored Power BI training and business user enablement.',
] as const;

export default function MeetOurTeam({ onBookConsultation }: MeetOurTeamProps) {
  return (
    <section id="consultant" className="py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-[#EDEFFD] to-[#F5F7FE] border-b border-[#D1D8F2]">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12">
        <div className="w-full mb-8 sm:mb-10 pb-5 sm:pb-6 border-b border-[#BAC4EB]">
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.5rem,3vw,3.3rem)] w-full lg:whitespace-nowrap">
            Meet our Senior Power BI Consultant
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-700 w-full xl:whitespace-nowrap">
            Work directly with our lead practitioner to design, modernise, and scale your organisation’s reporting architecture.
          </p>
        </div>

        {/* Featured Consultant Spotlight Card */}
        <div className="bg-white border-2 border-[#09124f]/20 rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(9,18,79,0.07)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-0 items-stretch">
            {/* Left section: Picture ONLY with soft curved border */}
            <div className="md:col-span-5 lg:col-span-5 p-5 sm:p-8 lg:p-10 bg-gradient-to-b from-slate-50 to-[#F2F4FD] border-b md:border-b-0 md:border-r border-[#C4CCF0] flex items-center justify-center">
              <div className="relative w-full max-w-[260px] sm:max-w-[340px] rounded-2xl overflow-hidden border-2 border-[#09124f]/15 shadow-md ring-1 ring-black/5 bg-slate-50">
                <SafeImage
                  src="/src/assets/images/teena_meena_executive.jpg"
                  alt="Teena Meena - Senior Power BI Consultant and Founder at Datics Analytics Ltd"
                  fallbackTitle="Teena Meena"
                  className="w-full h-auto object-contain block"
                />
              </div>
            </div>

            {/* Right section: Header and 8 Core Expertise Bullets */}
            <div className="md:col-span-7 lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="pb-5 border-b border-slate-100">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#09124f] tracking-tight">
                    Teena Meena
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-[#24389c] mt-0.5">
                    Senior Power BI Consultant · Founder, Datics Analytics Ltd
                  </p>
                </div>

                {/* The 8 Bullets with sea-glass teal checkmarks matching .co.uk */}
                <ul className="mt-6 space-y-3.5">
                  {CONSULTANT_BULLETS.map((bullet, idx) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-[15px] sm:text-[15.5px] text-slate-800 leading-relaxed font-medium"
                    >
                      <Check className="w-5 h-5 text-[#6EC6C1] shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span>
                        {idx === 0 ? (
                          <>
                            <strong className="font-bold text-[#1F8A82]">12+ years</strong> of enterprise-level Power BI project delivery experience.
                          </>
                        ) : (
                          bullet
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
