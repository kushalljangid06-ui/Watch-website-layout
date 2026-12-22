import { useState } from 'react';
import { Watch } from 'lucide-react';
import { HorologicalPlate } from './HorologicalPlate';

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackMeta?: string;
  variant?: 'watch' | 'portrait' | 'editorial';
}

export function ArchivalImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackMeta,
  variant = 'watch',
}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  if (src.startsWith('plate:')) {
    const plateId = src.slice('plate:'.length);
    return <HorologicalPlate plateId={plateId} alt={alt} className={className} />;
  }

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-salon-surface-container-high via-salon-surface-container to-salon-surface-dim text-salon-primary p-4 text-center ${className}`}
      >
        <div className="relative flex items-center justify-center w-14 h-14 rounded-full border border-salon-primary/40 bg-salon-surface/50">
          {variant === 'portrait' ? (
            <span className="font-headline text-xl font-bold tracking-tight text-salon-primary">
              {(fallbackLabel || alt)
                .split(/\s+/)
                .slice(0, 2)
                .map((s) => s[0])
                .join('')}
            </span>
          ) : (
            <Watch className="w-6 h-6 text-salon-primary/90" strokeWidth={1.5} aria-hidden="true" />
          )}
        </div>
        {fallbackLabel && (
          <span className="font-headline text-base font-semibold text-salon-on-surface leading-tight max-w-[200px]">
            {fallbackLabel}
          </span>
        )}
        {fallbackMeta && (
          <span className="font-mono text-xs text-salon-on-surface-variant tabular-nums">
            {fallbackMeta}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
