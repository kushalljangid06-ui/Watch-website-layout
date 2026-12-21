import { useState } from 'react';
import { Check, Link2, Quote } from 'lucide-react';
import type { PageId } from '../data/archive';

interface FooterProps {
  totalReferences: number;
  onNavigate: (page: PageId, anchor?: 'dossiers-section' | 'catalogue-section') => void;
}

export function Footer({ totalReferences, onNavigate }: FooterProps) {
  const [feedback, setFeedback] = useState<'share' | 'cite' | null>(null);

  const showFeedback = (type: 'share' | 'cite') => {
    setFeedback(type);
    setTimeout(() => setFeedback((prev) => (prev === type ? null : prev)), 2200);
  };

  const handleShareArchive = async () => {
    const url = window.location.origin + window.location.pathname;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Caliber Archive – Horological Reference Index',
          text: 'Explore vintage Swiss watches, inspect mechanical calibers, and compare movements side by side.',
          url,
        });
        return;
      } catch {
        // Fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showFeedback('share');
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleCopyCitation = async () => {
    const url = window.location.origin + window.location.pathname;
    const citation = `Caliber Archive (2026). Horological Reference Index (Edition 2026.4). Geneva & Zurich Archival Records. Retrieved from ${url}`;
    try {
      await navigator.clipboard.writeText(citation);
      showFeedback('cite');
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <footer className="border-t border-salon-outline-variant bg-salon-surface-container-low">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => onNavigate('catalogue')}
              className="text-left font-headline text-xl font-semibold text-salon-on-surface hover:text-salon-primary transition-colors w-fit"
            >
              Caliber Archive
            </button>
            <p className="font-body text-sm text-salon-on-surface-variant">
              Independent horological reference index · Geneva &amp; Zurich archival records.
            </p>
          </div>

          <nav
            aria-label="Footer archive links"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 font-label text-xs font-semibold text-salon-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onNavigate('catalogue', 'catalogue-section')}
              className="hover:text-salon-primary transition-colors whitespace-nowrap"
            >
              Reference Catalogue
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalogue', 'dossiers-section')}
              className="hover:text-salon-primary transition-colors whitespace-nowrap"
            >
              Editorial Dossiers
            </button>
            <button
              type="button"
              onClick={() => onNavigate('compare')}
              className="hover:text-salon-primary transition-colors whitespace-nowrap"
            >
              Compare Movements
            </button>
            <button
              type="button"
              onClick={() => onNavigate('heritage')}
              className="hover:text-salon-primary transition-colors whitespace-nowrap"
            >
              Brand Heritage
            </button>
          </nav>
        </div>

        <div className="pt-4 border-t border-salon-outline-variant/60 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[13px] text-salon-on-surface-variant tabular-nums">
            <span>Edition 2026.4</span>
            <span>{totalReferences} Catalogued References</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-label text-xs font-semibold text-salon-on-surface-variant">
            <button
              type="button"
              onClick={handleShareArchive}
              className="inline-flex items-center gap-1.5 hover:text-salon-primary transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-xs"
            >
              {feedback === 'share' ? (
                <Check className="w-3.5 h-3.5 text-salon-primary" aria-hidden="true" />
              ) : (
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{feedback === 'share' ? 'Link Copied' : 'Share Archive'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyCitation}
              className="inline-flex items-center gap-1.5 hover:text-salon-primary transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-xs"
            >
              {feedback === 'cite' ? (
                <Check className="w-3.5 h-3.5 text-salon-primary" aria-hidden="true" />
              ) : (
                <Quote className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{feedback === 'cite' ? 'Citation Copied' : 'Copy Citation'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
