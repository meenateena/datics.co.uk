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

const SHOW_TRAINING_BUTTON = false;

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
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer py-2"
        >
          Datics<span className="text-[#6EC6C1]">.co.uk</span>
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
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#6EC6C1] cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {SHOW_TRAINING_BUTTON && (
            <button
              type="button"
              onClick={() => onNavigateTraining()}
              aria-current={currentPage === 'training' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'training'
                  ? 'bg-[#6EC6C1] border-[#6EC6C1] text-[#09124f] shadow-xs'
                  : 'bg-transparent border-[#6EC6C1]/70 text-white hover:bg-[#6EC6C1] hover:border-[#6EC6C1] hover:text-[#09124f]'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Training</span>
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-100 hover:bg-white/10 active:bg-white/15 transition-colors shrink-0 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-16 bg-[#071336]/55 backdrop-blur-[2px] z-30"
          />
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden relative z-40 bg-[#0d1966] border-t border-white/10 px-4 sm:px-8 py-3 pb-5 max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-xl"
          >
            <div className="divide-y divide-white/10">
              {navLinks.map((link) => (
                <button
                  key={`${link.page}-${link.label}`}
                  type="button"
                  onClick={() => handleLinkClick(link)}
                  className="w-full text-left flex items-center min-h-[46px] text-[15px] font-medium text-slate-100 hover:text-[#6EC6C1] active:text-[#6EC6C1] cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
            {SHOW_TRAINING_BUTTON && (
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateTraining();
                  }}
                  aria-current={currentPage === 'training' ? 'page' : undefined}
                  className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                    currentPage === 'training'
                      ? 'bg-[#6EC6C1] border-[#6EC6C1] text-[#09124f]'
                      : 'bg-transparent border-[#6EC6C1]/70 text-white hover:bg-[#6EC6C1] hover:border-[#6EC6C1] hover:text-[#09124f]'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Training</span>
                </button>
              </div>
            )}
          </nav>
        </>
      )}
    </header>
  );
}
