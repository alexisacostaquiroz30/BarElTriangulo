import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFECE6] text-[#4A4842] p-6 text-center border border-[#E2DFD7] ${className}`}
      >
        <Utensils className="w-7 h-7 mb-3 text-[#1D5B3B]" aria-hidden="true" />
        <p className="font-display text-lg font-semibold text-[#181816]">{fallbackTitle}</p>
        {fallbackSubtitle ? (
          <p className="text-xs text-[#5C5952] mt-1 max-w-xs">{fallbackSubtitle}</p>
        ) : null}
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
