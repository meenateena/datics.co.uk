import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Dashboards', href: '#dashboards' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Teams', href: '#teams' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Forum', href: '#forum' },
];

export default function Navbar({ onBookConsultation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09124f] border-b border-white/15 shadow-sm">
      <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Datics<span className="text-indigo-200">.co.uk</span>
        </a>

        {/* Zone 2: concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-200"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-indigo-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookConsultation}
            className="px-4 py-2 text-sm font-semibold text-[#09124f] bg-indigo-100 rounded-lg hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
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
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-100 hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0d1966] border-t border-white/10 px-6 py-4 space-y-1 shadow-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-100 hover:text-indigo-200 border-b border-white/10 last:border-b-0"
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
              className="w-full py-2.5 px-4 text-sm font-semibold text-[#09124f] bg-indigo-100 rounded-lg hover:bg-white transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
