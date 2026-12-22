import { useEffect, useState } from 'react';
import { ArrowRight, Check, ExternalLink, Share2, X } from 'lucide-react';
import {
  WATCHES,
  resolvePublicImageUrl,
  type CollectionName,
  type DossierArticle,
  type WatchReference,
} from '../data/archive';
import { ArchivalImage } from './ArchivalImage';

interface DossierModalProps {
  dossier: DossierArticle | null;
  onClose: () => void;
  onOpenFullPage: (dossier: DossierArticle) => void;
  onFilterCollection: (collection: CollectionName) => void;
  onInspectWatch: (watch: WatchReference) => void;
}

export function DossierModal({
  dossier,
  onClose,
  onOpenFullPage,
  onFilterCollection,
  onInspectWatch,
}: DossierModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [dossier?.slug]);

  useEffect(() => {
    if (!dossier) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    // Inject Article Schema.org JSON-LD for the active blog dossier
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
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [dossier, onClose]);

  if (!dossier) return null;

  const relatedWatches = dossier.featuredWatchIds
    .map((id) => WATCHES.find((w) => w.id === id))
    .filter((w): w is WatchReference => Boolean(w));

  const articlePath = `/blog/${dossier.slug}`;
  const shareUrl = `${window.location.origin}${articlePath}`;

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

  const renderRelatedWatches = () => (
    <div className="pt-6 border-t border-salon-outline-variant flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-headline text-xl font-semibold text-salon-on-surface">
          Referenced Timepieces
        </h3>
        <button
          type="button"
          onClick={() => onFilterCollection(dossier.collection)}
          className={`inline-flex items-center gap-1.5 font-label text-xs font-semibold hover:underline ${accentText}`}
        >
          <span>Filter Full Collection</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {relatedWatches.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => onInspectWatch(w)}
            className="flex items-center gap-3 p-2.5 text-left rounded-sm bg-salon-surface-container-low border border-salon-outline-variant hover:border-salon-primary transition-colors group"
          >
            <div className="w-16 h-12 rounded-xs overflow-hidden shrink-0 border border-salon-outline-variant">
              <ArchivalImage
                src={w.image}
                alt={`${w.maker} ${w.model}`}
                fallbackMeta={w.ref}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <div className="min-w-0 flex flex-col">
              <span className="font-label text-[11px] font-semibold text-salon-primary uppercase truncate">
                {w.maker}
              </span>
              <span className="font-headline text-base font-semibold text-salon-on-surface truncate leading-tight">
                {w.model}
              </span>
              <span className="font-mono text-[11px] text-salon-on-surface-variant tabular-nums">
                {w.ref} · {w.caliber}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderHeaderControls = () => (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-salon-outline-variant">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-salon-on-surface-variant min-w-0">
        <span className={accentText}>{dossier.number}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{dossier.period}</span>
        <span aria-hidden="true">·</span>
        <span className="truncate">{articlePath}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <a
          href={articlePath}
          onClick={(e) => {
            e.preventDefault();
            onOpenFullPage(dossier);
          }}
          className="inline-flex items-center gap-1.5 px-3 h-9 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-xs font-semibold whitespace-nowrap"
        >
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Full Page</span>
        </a>
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share direct link to this article"
          className="inline-flex items-center gap-1.5 px-3 h-9 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-xs font-semibold whitespace-nowrap"
        >
          {copied ? (
            <Check className={`w-3.5 h-3.5 ${accentText}`} aria-hidden="true" />
          ) : (
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{copied ? 'Link Copied' : 'Share'}</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close editorial article"
          className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-article-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-salon-surface-dim/80 backdrop-blur-[3px]"
    >
      {/* Variant 1: Feature Banner Monograph (Dossier 04) */}
      {dossier.variant === 'feature-banner' && (
        <article className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-salon-surface border border-salon-outline-variant rounded-sm shadow-2xl flex flex-col">
          <div className="relative h-64 sm:h-72 bg-salon-surface-container overflow-hidden border-b border-salon-outline-variant shrink-0">
            <ArchivalImage
              src={dossier.image}
              alt={dossier.imageAlt}
              variant="editorial"
              fallbackLabel={dossier.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-salon-surface via-salon-surface/55 to-transparent" />
            <div className="absolute top-4 right-4 flex flex-wrap items-center justify-end gap-2">
              <a
                href={articlePath}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenFullPage(dossier);
                }}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-sm bg-salon-surface/90 text-salon-on-surface border border-salon-outline-variant hover:border-salon-secondary font-label text-xs font-semibold backdrop-blur-sm whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Full Page</span>
              </a>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-sm bg-salon-surface/90 text-salon-on-surface border border-salon-outline-variant hover:border-salon-secondary font-label text-xs font-semibold backdrop-blur-sm whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-salon-secondary" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Link Copied' : 'Share'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editorial article"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-salon-surface/90 text-salon-on-surface border border-salon-outline-variant hover:border-salon-secondary backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col gap-2">
              <span className="font-mono text-xs text-salon-secondary">
                {dossier.number} · {dossier.period} · {articlePath}
              </span>
              <h2
                id="dossier-article-title"
                className="font-headline text-3xl sm:text-4xl font-bold text-salon-on-surface text-balance leading-tight"
              >
                {dossier.title}
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-salon-on-surface-variant pb-4 border-b border-salon-outline-variant">
              <span className="text-salon-on-surface font-semibold">{dossier.author}</span>
              <span aria-hidden="true">·</span>
              <span>{dossier.authorRole}</span>
              <span aria-hidden="true">·</span>
              <span>{dossier.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{dossier.readTime}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-salon-surface-container-low border border-salon-outline-variant rounded-sm p-4">
              {dossier.highlights.map((h) => (
                <div key={h.label} className="flex flex-col gap-0.5">
                  <span className="font-label text-xs text-salon-secondary font-semibold">
                    {h.label}
                  </span>
                  <span className="font-mono text-[13px] text-salon-on-surface">
                    {h.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 max-w-prose">
              {dossier.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="font-body text-[15px] leading-relaxed text-salon-on-surface-variant text-pretty"
                >
                  {p}
                </p>
              ))}
            </div>

            {renderRelatedWatches()}

            <div className="pt-4 border-t border-salon-outline-variant flex flex-wrap items-center justify-end gap-3">
              <a
                href={articlePath}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenFullPage(dossier);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-secondary font-label text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open as New Page</span>
              </a>
              <button
                type="button"
                onClick={() => onFilterCollection(dossier.collection)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border font-label text-sm font-semibold hover:opacity-90 transition-opacity ${primaryBtnClass}`}
              >
                <span>Browse Observatory References</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      )}

      {/* Variant 2: Broadsheet Centered Essay (Dossier 05) */}
      {dossier.variant === 'broadsheet-essay' && (
        <article className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-salon-surface-container-low border border-salon-primary/40 rounded-sm shadow-2xl p-6 sm:p-10 flex flex-col gap-6">
          {renderHeaderControls()}

          <header className="text-center flex flex-col items-center gap-3 py-2">
            <span className="font-mono text-xs text-salon-primary tracking-wide">
              Broadsheet Essay · {dossier.readTime}
            </span>
            <h2
              id="dossier-article-title"
              className="font-headline text-3xl sm:text-4xl font-bold text-salon-on-surface text-balance leading-tight max-w-2xl"
            >
              {dossier.title}
            </h2>
            <p className="font-body text-sm text-salon-on-surface-variant max-w-xl text-pretty">
              {dossier.excerpt}
            </p>
            <div className="text-xs font-mono text-salon-on-surface-variant">
              By <span className="text-salon-on-surface">{dossier.author}</span> ·{' '}
              {dossier.publishedDate}
            </div>
          </header>

          <div className="aspect-[16/9] rounded-sm overflow-hidden border border-salon-outline-variant bg-salon-surface-container">
            <ArchivalImage
              src={dossier.image}
              alt={dossier.imageAlt}
              variant="editorial"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dossier.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={`font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty ${
                  idx === 2 ? 'md:col-span-2' : ''
                }`}
              >
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-salon-outline-variant py-4">
            {dossier.highlights.map((h) => (
              <div key={h.label} className="text-center flex flex-col gap-0.5">
                <span className="font-label text-xs text-salon-primary font-semibold">
                  {h.label}
                </span>
                <span className="font-mono text-xs text-salon-on-surface">
                  {h.value}
                </span>
              </div>
            ))}
          </div>

          {renderRelatedWatches()}
        </article>
      )}

      {/* Variant 3: Gallery Split Folio (Dossier 06) */}
      {dossier.variant === 'gallery-split' && (
        <article className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-salon-surface border border-salon-tertiary/35 rounded-sm shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative bg-salon-surface-container border-b lg:border-b-0 lg:border-r border-salon-outline-variant min-h-[260px]">
            <ArchivalImage
              src={dossier.image}
              alt={dossier.imageAlt}
              variant="editorial"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-salon-surface/95 via-salon-surface/70 to-transparent flex flex-col gap-1">
              <span className="font-mono text-xs text-salon-tertiary">
                {dossier.number} · {dossier.period}
              </span>
              <span className="font-body text-xs text-salon-on-surface-variant">
                Curated by {dossier.author} · {dossier.authorRole}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col gap-5">
            {renderHeaderControls()}

            <div className="flex flex-col gap-2">
              <h2
                id="dossier-article-title"
                className="font-headline text-3xl sm:text-4xl font-bold text-salon-on-surface text-balance leading-tight"
              >
                {dossier.title}
              </h2>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-salon-on-surface-variant">
                <span>{dossier.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{dossier.readTime}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3.5">
              {dossier.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="flex flex-col gap-2 bg-salon-surface-container-low border border-salon-outline-variant rounded-sm p-4">
              {dossier.highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center justify-between gap-4 text-xs"
                >
                  <span className="font-label font-semibold text-salon-tertiary">
                    {h.label}
                  </span>
                  <span className="font-mono text-salon-on-surface text-right">
                    {h.value}
                  </span>
                </div>
              ))}
            </div>

            {renderRelatedWatches()}
          </div>
        </article>
      )}
    </div>
  );
}
