import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between bg-[#F3F0EB] dark:bg-[#191512] border border-[#E6E2DC] dark:border-white/10 p-5 text-[#141210] dark:text-[#F5F2EE] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-xs text-[#57524C] dark:text-[#A8A29E]">
          <span className="font-semibold tracking-tight text-orange-700 dark:text-[#FF7A2F]">
            {fallbackTitle}
          </span>
          <Newspaper className="h-4 w-4 text-orange-600 dark:text-[#FF7A2F] shrink-0" aria-hidden="true" />
        </div>
        <div className="my-4 border-t border-[#E6E2DC] dark:border-white/10 pt-3">
          <div className="h-1.5 w-12 bg-gradient-to-r from-[#E33100] to-[#FF6219] mb-3 rounded-full" aria-hidden="true" />
          <p className="font-display text-sm font-semibold leading-snug text-[#141210] dark:text-[#F5F2EE] line-clamp-3">
            {fallbackSubtitle || alt}
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-[#57524C] dark:text-[#A8A29E]">
          <span>Arsip Redaksi Publisinfo</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F3F0EB] dark:bg-[#191512] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
