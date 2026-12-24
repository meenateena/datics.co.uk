import { useState } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'training';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateTraining: (sectionId?: string) => void;
  onBookConsultation: () => void;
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
  onBookConsultation,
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
      <div className="w-full px-5 md:px-8 lg:px-8 xl:px-14 h-16 flex items-center justify-between gap-3 lg:gap-4">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          Datics<span className="text-indigo-200">.co.uk</span>
        </button>

        {/* Zone 2: concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-4.5 text-[13px] xl:text-sm font-medium text-slate-200"
        >
          {navLinks.map((link) => (
            <button
              key={`${link.page}-${link.label}`}
              type="button"
              onClick={() => handleLinkClick(link)}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-indigo-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Training page button + primary consultation CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateTraining()}
            aria-current={currentPage === 'training' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'training'
                ? 'bg-white/18 border-indigo-200 text-white shadow-xs'
                : 'bg-transparent border-indigo-200/60 text-white hover:bg-white/10 hover:border-indigo-100'
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Training</span>
          </button>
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
          {navLinks.map((link) => (
            <button
              key={`${link.page}-${link.label}`}
              type="button"
              onClick={() => handleLinkClick(link)}
              className="w-full text-left block py-2.5 text-sm font-medium text-slate-100 hover:text-indigo-200 border-b border-white/10 last:border-b-0 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateTraining();
              }}
              aria-current={currentPage === 'training' ? 'page' : undefined}
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                currentPage === 'training'
                  ? 'bg-white/18 border-indigo-200 text-white'
                  : 'bg-transparent border-indigo-200/60 text-white hover:bg-white/10'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Training</span>
            </button>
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
