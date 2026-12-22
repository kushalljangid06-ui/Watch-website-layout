import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Maximize2,
  Scale,
  Share2,
} from 'lucide-react';
import {
  WATCHES,
  formatCurrency,
  resolvePublicImageUrl,
  type WatchReference,
} from '../data/archive';
import { ArchivalImage } from './ArchivalImage';
import { Breadcrumb } from './Breadcrumb';

interface WatchPageProps {
  watch: WatchReference;
  isSaved: boolean;
  onBackToCatalogue: () => void;
  onOpenPopup: (watch: WatchReference) => void;
  onToggleBookmark: (id: string) => void;
  onCompare: (id: string) => void;
  onNavigateWatch: (watch: WatchReference) => void;
}

export function WatchPage({
  watch,
  isSaved,
  onBackToCatalogue,
  onOpenPopup,
  onToggleBookmark,
  onCompare,
  onNavigateWatch,
}: WatchPageProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    // Inject Product Schema.org JSON-LD for the standalone watch reference page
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
      brand: {
        '@type': 'Brand',
        name: watch.maker,
      },
      url: watchUrl,
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Caliber', value: watch.caliber },
        { '@type': 'PropertyValue', name: 'Movement', value: watch.movement },
        { '@type': 'PropertyValue', name: 'Case Material', value: watch.caseMaterial },
        { '@type': 'PropertyValue', name: 'Case Diameter', value: `${watch.diameter.toFixed(1)} mm` },
      ],
      offers: {
        '@type': 'Offer',
        price: String(watch.estimate),
        priceCurrency: 'USD',
        url: watchUrl,
      },
    });
    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [watch]);

  const watchUrl = `${window.location.origin}/watch/${watch.id}`;
  const relatedWatches = WATCHES.filter(
    (w) => w.id !== watch.id && (w.collection === watch.collection || w.complication === watch.complication)
  ).slice(0, 3);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${watch.maker} ${watch.model} (${watch.ref}) – Caliber Archive`,
          text: watch.notes,
          url: watchUrl,
        });
        return;
      } catch {
        // Fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(watchUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const specRows: { label: string; value: string; mono?: boolean }[] = [
    { label: 'Caliber', value: watch.caliber, mono: true },
    { label: 'Winding System', value: watch.movement },
    { label: 'Complication', value: watch.complication },
    { label: 'Era', value: watch.era },
    { label: 'Escapement', value: watch.escapement },
    { label: 'Hairspring Geometry', value: watch.hairspring },
    { label: 'Balance Architecture', value: watch.balance },
    { label: 'Jewel Count', value: watch.jewels, mono: true },
    { label: 'Bridge Finish', value: watch.finish },
    {
      label: 'Beat Rate',
      value: `${watch.vph.toLocaleString('en-US')} vph (${watch.hz})`,
      mono: true,
    },
    { label: 'Power Reserve', value: `${watch.powerReserve} hours`, mono: true },
    {
      label: 'Case Dimensions',
      value: `${watch.diameter.toFixed(1)} × ${watch.lugToLug.toFixed(1)} × ${watch.thickness.toFixed(1)} mm`,
      mono: true,
    },
    { label: 'Case Material', value: watch.caseMaterial },
    { label: 'Collection', value: watch.collection },
  ];

  return (
    <div id="top" className="flex flex-col">
      {/* Top Breadcrumb & Controls */}
      <section className="border-b border-salon-outline-variant bg-salon-surface-container-low">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
          <Breadcrumb
            items={[
              { label: 'Caliber Archive', onClick: onBackToCatalogue },
              { label: 'Catalogue', onClick: onBackToCatalogue },
              { label: `${watch.maker} ${watch.ref}` },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenPopup(watch)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-xs font-semibold whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open as Pop-up</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-xs font-semibold whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-salon-primary" aria-hidden="true" />
              ) : (
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Link Copied' : 'Share'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Standalone Watch Dossier */}
      <section className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky High-Res Plate */}
          <figure className="lg:col-span-6 lg:sticky lg:top-24 bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden">
            <div className="aspect-[4/3] bg-salon-surface-container-low overflow-hidden">
              <ArchivalImage
                src={watch.image}
                alt={`${watch.maker} ${watch.model} ${watch.ref}`}
                fallbackLabel={watch.model}
                fallbackMeta={`${watch.maker} · ${watch.ref}`}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-5 py-3 border-t border-salon-outline-variant flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-salon-on-surface-variant tabular-nums">
              <span>{watch.ref} · {watch.year}</span>
              <span>/watch/{watch.id}</span>
            </figcaption>
          </figure>

          {/* Contiguous Purchase / Archival Dossier Module */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-salon-secondary">
                <span>{watch.maker}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{watch.ref}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{watch.year}</span>
              </div>
              <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-[-0.015em] text-salon-on-surface text-balance leading-[1.08]">
                {watch.model}
              </h1>
              <p className="font-body text-base leading-relaxed text-salon-on-surface-variant text-pretty mt-1">
                {watch.notes}
              </p>
            </div>

            {/* Key Summary Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-salon-surface-container-low border border-salon-outline-variant rounded-sm p-5">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                  Caliber
                </span>
                <span className="font-mono text-sm text-salon-on-surface">
                  {watch.caliber}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                  Diameter
                </span>
                <span className="font-mono text-sm text-salon-on-surface tabular-nums">
                  {watch.diameter.toFixed(1)} mm
                </span>
              </div>
              <div className="flex flex-col gap-1 col-span-2 sm:col-span-1">
                <span className="font-label text-xs font-semibold text-salon-on-surface-variant">
                  Auction Estimate
                </span>
                <span className="font-mono text-sm text-salon-primary tabular-nums">
                  {formatCurrency(watch.estimate)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleBookmark(watch.id)}
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-salon-primary text-salon-on-primary border border-salon-primary hover:bg-salon-primary-container transition-colors font-label text-sm font-semibold"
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
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-sm font-semibold"
              >
                <Scale className="w-4 h-4" aria-hidden="true" />
                <span>Compare Caliber</span>
              </button>
            </div>

            {/* Archival Caliber Notes */}
            <div className="p-5 rounded-sm bg-salon-surface-container-low border border-salon-outline-variant flex flex-col gap-1.5">
              <span className="font-mono text-xs text-salon-secondary">
                Archival Caliber Notes
              </span>
              <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty">
                {watch.caliberNotes}
              </p>
            </div>

            {/* Complete Specification Table */}
            <div className="border border-salon-outline-variant rounded-sm overflow-hidden">
              <div className="px-5 py-3 bg-salon-surface-container-low border-b border-salon-outline-variant font-headline text-xl font-semibold text-salon-on-surface">
                Technical Specifications
              </div>
              <dl className="divide-y divide-salon-outline-variant bg-salon-surface-container-lowest">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="px-5 py-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <dt className="font-label text-xs font-semibold text-salon-on-surface-variant">
                      {row.label}
                    </dt>
                    <dd
                      className={`text-salon-on-surface ${
                        row.mono
                          ? 'font-mono text-[13px] tabular-nums'
                          : 'font-body text-sm'
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Watches */}
        {relatedWatches.length > 0 && (
          <section className="pt-8 border-t border-salon-outline-variant flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-salon-on-surface">
                Related References
              </h2>
              <button
                type="button"
                onClick={onBackToCatalogue}
                className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-salon-on-surface-variant hover:text-salon-primary transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Catalogue</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedWatches.map((rel) => (
                <a
                  key={rel.id}
                  href={`/watch/${rel.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateWatch(rel);
                  }}
                  className="flex flex-col rounded-sm overflow-hidden bg-salon-surface-container-lowest border border-salon-outline-variant hover:border-salon-primary transition-colors group"
                >
                  <div className="aspect-[4/3] bg-salon-surface-container-low overflow-hidden border-b border-salon-outline-variant">
                    <ArchivalImage
                      src={rel.image}
                      alt={`${rel.maker} ${rel.model} ${rel.ref}`}
                      fallbackMeta={rel.ref}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-1">
                    <span className="font-mono text-xs text-salon-primary">
                      {rel.maker} · {rel.ref}
                    </span>
                    <h3 className="font-headline text-xl font-semibold text-salon-on-surface group-hover:text-salon-primary transition-colors">
                      {rel.model}
                    </h3>
                    <span className="inline-flex items-center gap-1 font-label text-xs font-semibold text-salon-on-surface-variant mt-1">
                      <span>Open Page</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </section>
    </div>
  );
}
