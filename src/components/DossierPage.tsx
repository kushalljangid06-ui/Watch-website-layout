import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Maximize2,
  Share2,
} from 'lucide-react';
import {
  DOSSIERS,
  WATCHES,
  resolvePublicImageUrl,
  type CollectionName,
  type DossierArticle,
  type WatchReference,
} from '../data/archive';
import { ArchivalImage } from './ArchivalImage';
import { Breadcrumb } from './Breadcrumb';

interface DossierPageProps {
  dossier: DossierArticle;
  onBackToCatalogue: () => void;
  onOpenPopup: (dossier: DossierArticle) => void;
  onNavigateDossier: (dossier: DossierArticle) => void;
  onFilterCollection: (collection: CollectionName) => void;
  onInspectWatch: (watch: WatchReference) => void;
}

export function DossierPage({
  dossier,
  onBackToCatalogue,
  onOpenPopup,
  onNavigateDossier,
  onFilterCollection,
  onInspectWatch,
}: DossierPageProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    // Inject Article Schema.org JSON-LD for the standalone blog page
    const scriptId = 'caliber-article-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    const articleUrl = `${window.location.origin}/blog/${dossier.slug}`;
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: dossier.title,
      description: dossier.excerpt,
      image: resolvePublicImageUrl(dossier.image),
      datePublished: dossier.publishedDate,
      url: articleUrl,
      author: {
        '@type': 'Person',
        name: dossier.author,
        jobTitle: dossier.authorRole,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Caliber Archive',
      },
    });
    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [dossier]);

  const relatedWatches = dossier.featuredWatchIds
    .map((id) => WATCHES.find((w) => w.id === id))
    .filter((w): w is WatchReference => Boolean(w));

  const otherDossiers = DOSSIERS.filter((d) => d.slug !== dossier.slug);

  const shareUrl = `${window.location.origin}/blog/${dossier.slug}`;

  const accentText =
    dossier.variant === 'feature-banner'
      ? 'text-salon-secondary'
      : dossier.variant === 'broadsheet-essay'
        ? 'text-salon-primary'
        : 'text-salon-tertiary';

  const primaryBtnClass =
    dossier.variant === 'feature-banner'
      ? 'bg-salon-secondary text-salon-on-secondary border-salon-secondary'
      : dossier.variant === 'broadsheet-essay'
        ? 'bg-salon-primary text-salon-on-primary border-salon-primary'
        : 'bg-salon-tertiary text-salon-on-tertiary border-salon-tertiary';

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${dossier.title} – Caliber Archive`,
          text: dossier.excerpt,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div id="top" className="flex flex-col">
      {/* Standalone Article Header */}
      <section className="border-b border-salon-outline-variant bg-salon-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumb
              items={[
                { label: 'Caliber Archive', onClick: onBackToCatalogue },
                { label: 'Editorial Dossiers', onClick: onBackToCatalogue },
                { label: dossier.number },
              ]}
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenPopup(dossier)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-xs font-semibold whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open as Popup</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-xs font-semibold whitespace-nowrap"
              >
                {copied ? (
                  <Check className={`w-3.5 h-3.5 ${accentText}`} aria-hidden="true" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copied ? 'Link Copied' : 'Share Article'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-salon-on-surface-variant">
              <span className={accentText}>{dossier.number}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{dossier.period}</span>
              <span aria-hidden="true">·</span>
              <span>/blog/{dossier.slug}</span>
            </div>
            <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-[-0.015em] text-salon-on-surface text-balance leading-[1.08]">
              {dossier.title}
            </h1>
            <p className="font-body text-base leading-relaxed text-salon-on-surface-variant text-pretty">
              {dossier.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-salon-on-surface-variant pt-2">
              <span className="text-salon-on-surface font-semibold">
                {dossier.author}
              </span>
              <span aria-hidden="true">·</span>
              <span>{dossier.authorRole}</span>
              <span aria-hidden="true">·</span>
              <span>{dossier.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{dossier.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Distinct Body Layouts Per Blog Page */}
      <article className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col gap-10">
        {dossier.variant === 'gallery-split' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <figure className="lg:col-span-5 bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden lg:sticky lg:top-24">
              <div className="aspect-[4/3] bg-salon-surface-container overflow-hidden">
                <ArchivalImage
                  src={dossier.image}
                  alt={dossier.imageAlt}
                  variant="editorial"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-salon-outline-variant font-mono text-xs text-salon-on-surface-variant">
                {dossier.imageAlt}
              </figcaption>
            </figure>
            <div className="lg:col-span-7 flex flex-col gap-6">
              {dossier.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="font-body text-base leading-relaxed text-salon-on-surface-variant text-pretty"
                >
                  {p}
                </p>
              ))}
              <div className="flex flex-col gap-2.5 bg-salon-surface-container-low border border-salon-outline-variant rounded-sm p-5">
                {dossier.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <span className={`font-label font-semibold ${accentText}`}>
                      {h.label}
                    </span>
                    <span className="font-mono text-[13px] text-salon-on-surface">
                      {h.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <figure className="bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden">
              <div className="aspect-[16/9] max-h-[520px] bg-salon-surface-container overflow-hidden">
                <ArchivalImage
                  src={dossier.image}
                  alt={dossier.imageAlt}
                  variant="editorial"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3 border-t border-salon-outline-variant flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-salon-on-surface-variant">
                <span>{dossier.imageAlt}</span>
                <span>{dossier.number}</span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-salon-surface-container-low border border-salon-outline-variant rounded-sm p-5">
              {dossier.highlights.map((h) => (
                <div key={h.label} className="flex flex-col gap-1">
                  <span className={`font-label text-xs font-semibold ${accentText}`}>
                    {h.label}
                  </span>
                  <span className="font-mono text-[13px] text-salon-on-surface">
                    {h.value}
                  </span>
                </div>
              ))}
            </div>

            <div
              className={
                dossier.variant === 'broadsheet-essay'
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl'
                  : 'flex flex-col gap-5 max-w-3xl'
              }
            >
              {dossier.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={`font-body text-base leading-relaxed text-salon-on-surface-variant text-pretty ${
                    dossier.variant === 'broadsheet-essay' && idx === 2
                      ? 'md:col-span-2'
                      : ''
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>
          </>
        )}

        {/* Referenced Timepieces */}
        <section className="pt-8 border-t border-salon-outline-variant flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-salon-on-surface">
              Referenced Timepieces
            </h2>
            <button
              type="button"
              onClick={() => onFilterCollection(dossier.collection)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm border font-label text-xs font-semibold hover:opacity-90 transition-opacity ${primaryBtnClass}`}
            >
              <span>Filter Collection in Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedWatches.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onInspectWatch(w)}
                className="flex items-center gap-3.5 p-3 text-left rounded-sm bg-salon-surface-container-lowest border border-salon-outline-variant hover:border-salon-primary transition-colors group"
              >
                <div className="w-20 h-16 rounded-xs overflow-hidden shrink-0 border border-salon-outline-variant">
                  <ArchivalImage
                    src={w.image}
                    alt={`${w.maker} ${w.model}`}
                    fallbackMeta={w.ref}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="min-w-0 flex flex-col gap-0.5">
                  <span className="font-label text-[11px] font-semibold text-salon-primary uppercase truncate">
                    {w.maker}
                  </span>
                  <span className="font-headline text-lg font-semibold text-salon-on-surface truncate leading-tight">
                    {w.model}
                  </span>
                  <span className="font-mono text-xs text-salon-on-surface-variant tabular-nums">
                    {w.ref} · {w.caliber}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Other Editorial Dossiers */}
        <section className="pt-8 border-t border-salon-outline-variant flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-2xl font-bold text-salon-on-surface">
              More Editorial Dossiers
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherDossiers.map((other) => (
              <a
                key={other.slug}
                href={`/blog/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateDossier(other);
                }}
                className="flex flex-col justify-between gap-3 p-6 rounded-sm bg-salon-surface-container-low border border-salon-outline-variant hover:border-salon-primary transition-colors group"
              >
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-salon-primary">
                    {other.number} · /blog/{other.slug}
                  </span>
                  <h3 className="font-headline text-2xl font-bold text-salon-on-surface group-hover:text-salon-primary transition-colors leading-snug">
                    {other.title}
                  </h3>
                  <p className="font-body text-sm text-salon-on-surface-variant text-pretty">
                    {other.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-salon-primary">
                  <span>Open Page</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
