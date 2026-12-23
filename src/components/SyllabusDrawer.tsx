import { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { Course } from '../data/trainingData';

interface SyllabusDrawerProps {
  course: Course | null;
  onClose: () => void;
  onBook: (course: Course) => void;
  onEnquire: (course: Course, mode: 'individual' | 'team') => void;
}

export default function SyllabusDrawer({ course, onClose, onBook, onEnquire }: SyllabusDrawerProps) {
  useEffect(() => {
    if (!course) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-title"
    >
      <div
        className="fixed inset-0 bg-[#09124f]/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-xl bg-white h-full overflow-y-auto border-l border-slate-200 flex flex-col shadow-2xl">
        <div className="sticky top-0 z-20 bg-white border-b border-slate-200 px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#24389c]">
              <span>{course.trackLabel}</span>
              <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
              <span className="text-slate-600">{course.duration}</span>
              <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
              <span className="text-slate-600">{course.level}</span>
            </p>
            <h2
              id="syllabus-title"
              className="font-display text-2xl font-bold text-[#09124f] tracking-tight mt-1"
            >
              {course.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close syllabus"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 px-6 sm:px-8 py-8 space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <span className="font-mono text-2xl font-semibold text-[#09124f] tabular-nums">
                {course.priceLabel || `£${course.priceGbp.toLocaleString('en-GB')}`}
              </span>
              <span className="text-sm text-slate-600 ml-2">{course.priceUnit}</span>
            </div>
            <p className="text-sm text-slate-600">{course.deliverySummary}</p>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-600">{course.summary}</p>

          <section>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Day-by-day syllabus</h3>
            <div className="space-y-6">
              {course.syllabus.map((day) => (
                <div key={day.day} className="pb-6 border-b border-slate-200 last:border-b-0 last:pb-0">
                  <p className="text-xs font-semibold text-[#24389c] mb-1">{day.day}</p>
                  <h4 className="font-display text-base font-semibold text-slate-900 mb-3">
                    {day.title}
                  </h4>
                  <ul className="space-y-2.5">
                    {day.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#283eb0] mt-2 shrink-0" aria-hidden="true" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-6 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Prerequisites</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{course.prerequisites}</p>
          </section>

          <section className="pt-6 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Included with your booking</h3>
            <ul className="space-y-2">
              {course.includedAssets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <Check className="w-4 h-4 text-[#24389c] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 sm:px-8 py-4 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => {
              if (course.priceGbp > 0 && course.track !== 'team') {
                onBook(course);
              } else {
                onEnquire(course, 'team');
              }
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#09124f] rounded-lg hover:bg-[#142282] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{course.ctaLabel || (course.track === 'team' ? 'Request Team Quote' : 'Book This Course')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onEnquire(course, 'team')}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:border-[#283eb0] hover:text-[#09124f] transition-colors whitespace-nowrap cursor-pointer"
          >
            Book Private Cohort
          </button>
        </div>
      </aside>
    </div>
  );
}
