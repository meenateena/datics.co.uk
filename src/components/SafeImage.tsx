import { useState } from 'react';
import { BarChart3 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}

export default function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EEF1FD] text-slate-700 p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BarChart3 className="w-8 h-8 mb-3 text-[#24389c]" strokeWidth={1.5} />
        <p className="text-sm font-semibold text-[#09124f]">{fallbackTitle}</p>
        <p className="text-xs text-slate-600 mt-1">Datics.co.uk training workshop</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
