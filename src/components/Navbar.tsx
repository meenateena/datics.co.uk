import { useState } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'training';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateTraining: (sectionId?: string) => void;
}

interface NavItem {
  label: string;
  page: 'home' | 'training';
  sectionId?: string;
}

const HOME_NAV_LINKS: NavItem[] = [
  { label: 'About', page: 'home', sectionId: 'about' },
  { label: 'Services', page: 'home', sectionId: 'services' },
  { label: 'Case Studies', page: 'home', sectionId: 'case-studies' },
  { label: 'Clients', page: 'home', sectionId: 'clients' },
  { label: 'Testimonials', page: 'home', sectionId: 'feedback' },
  { label: 'Blogs', page: 'home', sectionId: 'blogs' },
  { label: 'Forum', page: 'home', sectionId: 'forum' },
  { label: 'Our Power BI Expert', page: 'home', sectionId: 'consultant' },
  { label: 'Contact', page: 'home', sectionId: 'enquire' },
];

const TRAINING_NAV_LINKS: NavItem[] = [
  { label: 'Home', page: 'home' },
  { label: 'Courses', page: 'training', sectionId: 'courses' },
  { label: 'Teams', page: 'training', sectionId: 'teams' },
  { label: 'Schedule', page: 'training', sectionId: 'schedule' },
  { label: 'Contact', page: 'home', sectionId: 'enquire' },
];

export default function Navbar({
  currentPage,
  onNavigateHome,
  onNavigateTraining,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = currentPage === 'training' ? TRAINING_NAV_LINKS : HOME_NAV_LINKS;

  const handleLinkClick = (item: NavItem) => {
    setMobileOpen(false);
    if (item.page === 'training') {
      onNavigateTraining(item.sectionId);
    } else {
      onNavigateHome(item.sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09124f] border-b border-white/15 shadow-sm">
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          Datics<span className="text-[#E7C77A]">.co.uk</span>
        </button>

        {/* Right-aligned menu links + Training button */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-6 ml-auto">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 xl:gap-5 text-[13.5px] xl:text-sm font-medium text-slate-200"
          >
            {navLinks.map((link) => (
              <button
                key={`${link.page}-${link.label}`}
                type="button"
                onClick={() => handleLinkClick(link)}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#E7C77A] cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onNavigateTraining()}
            aria-current={currentPage === 'training' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'training'
                ? 'bg-[#E7C77A] border-[#E7C77A] text-[#09124f] shadow-xs'
                : 'bg-transparent border-[#E7C77A]/70 text-white hover:bg-[#E7C77A] hover:border-[#E7C77A] hover:text-[#09124f]'
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Training</span>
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
          {navLinks.map((link) => (
            <button
              key={`${link.page}-${link.label}`}
              type="button"
              onClick={() => handleLinkClick(link)}
              className="w-full text-left block py-2.5 text-sm font-medium text-slate-100 hover:text-[#E7C77A] border-b border-white/10 last:border-b-0 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateTraining();
              }}
              aria-current={currentPage === 'training' ? 'page' : undefined}
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                currentPage === 'training'
                  ? 'bg-[#E7C77A] border-[#E7C77A] text-[#09124f]'
                  : 'bg-transparent border-[#E7C77A]/70 text-white hover:bg-[#E7C77A] hover:border-[#E7C77A] hover:text-[#09124f]'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Training</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
