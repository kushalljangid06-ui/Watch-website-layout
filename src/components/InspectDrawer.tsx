import { useEffect, useState } from 'react';
import { Bookmark, Check, ExternalLink, Scale, Share2, X } from 'lucide-react';
import {
  formatCurrency,
  resolvePublicImageUrl,
  type WatchReference,
} from '../data/archive';
import { ArchivalImage } from './ArchivalImage';

interface InspectDrawerProps {
  watch: WatchReference | null;
  isSaved: boolean;
  onClose: () => void;
  onOpenFullPage: (watch: WatchReference) => void;
  onToggleBookmark: (id: string) => void;
  onCompare: (id: string) => void;
}

export function InspectDrawer({
  watch,
  isSaved,
  onClose,
  onOpenFullPage,
  onToggleBookmark,
  onCompare,
}: InspectDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [watch?.id]);

  useEffect(() => {
    if (!watch) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    // Inject Product Schema.org JSON-LD while watch pop-up is open
    const scriptId = 'caliber-product-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    const watchUrl = `${window.location.origin}/watch/${watch.id}`;
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${watch.maker} ${watch.model} (${watch.ref})`,
      description: watch.notes,
      image: resolvePublicImageUrl(watch.image),
      sku: watch.ref,
      brand: { '@type': 'Brand', name: watch.maker },
      url: watchUrl,
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [watch, onClose]);

  if (!watch) return null;

  const watchPath = `/watch/${watch.id}`;
  const shareUrl = `${window.location.origin}${watchPath}`;

  const handleShare = async () => {
    const shareTitle = `${watch.maker} ${watch.model} (${watch.ref}) – Caliber Archive`;
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      } catch {
        // Fall through to clipboard copy if user dismisses or share fails
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-watch-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-stretch justify-end bg-salon-surface-dim/75 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-xl bg-salon-surface border-l border-salon-outline-variant p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto max-h-screen shadow-2xl">
        <div className="flex flex-col gap-6">
          {/* Drawer Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-salon-outline-variant pb-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[13px]">
              <span className="text-salon-secondary tabular-nums">
                {watch.ref} · {watch.year}
              </span>
              <span aria-hidden="true" className="text-salon-outline">·</span>
              <span className="text-salon-on-surface-variant text-xs">{watchPath}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={watchPath}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenFullPage(watch);
                }}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-xs font-semibold whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Full Page</span>
              </a>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share direct link to this reference"
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-salon-primary" aria-hidden="true" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copied ? 'Link Copied' : 'Share'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reference dossier"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* High-res Reference Plate */}
          <div className="aspect-[4/3] bg-salon-surface-container-low border border-salon-outline-variant rounded-sm overflow-hidden">
            <ArchivalImage
              src={watch.image}
              alt={`${watch.maker} ${watch.model}`}
              fallbackLabel={watch.model}
              fallbackMeta={`${watch.maker} · ${watch.ref}`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title & Summary */}
          <div className="flex flex-col gap-1.5">
            <p className="font-label text-xs font-semibold text-salon-primary uppercase tracking-[0.06em]">
              {watch.maker}
            </p>
            <h2
              id="drawer-watch-title"
              className="font-headline text-3xl font-bold text-salon-on-surface leading-tight text-balance"
            >
              {watch.model}
            </h2>
            <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty mt-1">
              {watch.notes}
            </p>
          </div>

          {/* Technical Specification Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-salon-surface-container-low border border-salon-outline-variant rounded-sm p-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                Caliber
              </span>
              <span className="font-mono text-[13px] text-salon-on-surface">
                {watch.caliber} ({watch.movement})
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                Dimensions
              </span>
              <span className="font-mono text-[13px] text-salon-on-surface tabular-nums">
                {watch.diameter.toFixed(1)} × {watch.lugToLug.toFixed(1)} ×{' '}
                {watch.thickness.toFixed(1)} mm
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                Frequency &amp; Reserve
              </span>
              <span className="font-mono text-[13px] text-salon-on-surface tabular-nums">
                {watch.frequency}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                Auction Estimate
              </span>
              <span className="font-mono text-[13px] text-salon-primary tabular-nums">
                {formatCurrency(watch.estimate)}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                Case Material
              </span>
              <span className="font-mono text-[13px] text-salon-on-surface">
                {watch.caseMaterial}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                Escapement &amp; Finish
              </span>
              <span className="font-mono text-[13px] text-salon-on-surface">
                {watch.escapement} · {watch.jewels}
              </span>
            </div>
          </div>
        </div>

        {/* Drawer Actions */}
        <div className="pt-4 border-t border-salon-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleBookmark(watch.id)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-salon-primary text-salon-on-primary border border-salon-primary hover:bg-salon-primary-container transition-colors font-label text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
          >
            <Bookmark
              className="w-4 h-4"
              fill={isSaved ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Saved in Watchbox' : 'Save to Watchbox'}</span>
          </button>
          <button
            type="button"
            onClick={() => onCompare(watch.id)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
          >
            <Scale className="w-4 h-4" aria-hidden="true" />
            <span>Compare</span>
          </button>
        </div>
      </div>
    </div>
  );
}
