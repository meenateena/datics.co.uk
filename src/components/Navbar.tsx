import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Teams', href: '#teams' },
  { label: 'Schedule', href: '#schedule' },
];

export default function Navbar({ onBookConsultation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#060D1A]/95 backdrop-blur-sm border-b border-slate-800/90">
      <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark matching datics.co.uk */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Datics<span className="text-cyan-400">.co.uk</span>
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookConsultation}
            className="px-4 py-2 text-sm font-semibold text-[#060D1A] bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-[#0F1D36] transition-colors shrink-0 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B1528] border-t border-slate-800 px-6 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white border-b border-slate-800/80 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookConsultation();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-[#060D1A] bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
