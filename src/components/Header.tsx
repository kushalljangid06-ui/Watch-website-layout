import { useState, type FormEvent } from 'react';
import { Menu, Search, Watch, X } from 'lucide-react';
import type { PageId } from '../data/archive';

interface HeaderProps {
  activePage: PageId;
  watchboxCount: number;
  watchboxOnly: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  onNavigate: (page: PageId, anchor?: 'dossiers-section' | 'catalogue-section') => void;
  onToggleWatchbox: () => void;
}

export function Header({
  activePage,
  watchboxCount,
  watchboxOnly,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  onToggleWatchbox,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
    setMobileMenuOpen(false);
  };

  const handleNavClick = (page: PageId, anchor?: 'dossiers-section' | 'catalogue-section') => {
    onNavigate(page, anchor);
    setMobileMenuOpen(false);
  };

  const handleWatchboxClick = () => {
    onToggleWatchbox();
    setMobileMenuOpen(false);
  };

  const navItemClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 font-label text-sm font-semibold pb-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-xs ${
      isActive
        ? 'text-salon-primary border-b-2 border-salon-primary'
        : 'text-salon-on-surface-variant hover:text-salon-on-surface border-b-2 border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-salon-surface/95 backdrop-blur-sm border-b border-salon-outline-variant">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavClick('catalogue')}
          className="flex items-center gap-2.5 text-left group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-salon-primary text-salon-on-primary border border-salon-primary shrink-0 transition-transform duration-150 group-hover:scale-[1.03]">
            <Watch className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-headline text-xl font-semibold text-salon-on-surface whitespace-nowrap">
              Caliber Archive
            </span>
            <span className="font-mono text-[11px] sm:text-xs text-salon-on-surface-variant tracking-wide mt-0.5 whitespace-nowrap">
              Horological Reference Index
            </span>
          </span>
        </button>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <button
            type="button"
            onClick={() => handleNavClick('catalogue', 'catalogue-section')}
            className={navItemClass(activePage === 'catalogue' && !watchboxOnly)}
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('heritage')}
            className={navItemClass(activePage === 'heritage')}
          >
            Brand Heritage
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('compare')}
            className={navItemClass(activePage === 'compare')}
          >
            Compare Movements
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalogue', 'dossiers-section')}
            className={navItemClass(false)}
          >
            Editorial Dossiers
          </button>
          <button
            type="button"
            onClick={handleWatchboxClick}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 font-label text-sm font-semibold pb-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-xs ${
              activePage === 'catalogue' && watchboxOnly
                ? 'text-salon-primary border-b-2 border-salon-primary'
                : 'text-salon-on-surface-variant hover:text-salon-on-surface border-b-2 border-transparent'
            }`}
          >
            <span>Watchbox</span>
            <span
              className={`inline-flex items-center justify-center min-w-[22px] px-1.5 py-0.5 rounded-full font-mono text-xs tabular-nums border transition-colors ${
                watchboxCount > 0
                  ? 'bg-salon-primary text-salon-on-primary border-salon-primary font-bold'
                  : 'bg-salon-surface-container text-salon-on-surface border-salon-outline-variant'
              }`}
            >
              {watchboxCount}
            </span>
          </button>
        </nav>

        {/* Search & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 flex-1 sm:flex-none justify-end min-w-0">
          <form
            onSubmit={handleFormSubmit}
            role="search"
            className="hidden sm:flex relative items-center w-full sm:w-64 xl:w-80 bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm focus-within:border-salon-primary transition-colors duration-150"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search references, makers, or calibers"
              placeholder="Search Ref. 6263, Calatrava, Valjoux..."
              className="w-full bg-transparent border-0 py-2 pl-3.5 pr-10 font-body text-sm text-salon-on-surface placeholder:text-salon-on-surface-variant/80 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-1.5 inline-flex items-center justify-center w-7 h-7 rounded-sm text-salon-on-surface-variant hover:text-salon-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-salon-surface-container-lowest border border-salon-outline-variant text-salon-on-surface hover:border-salon-primary hover:text-salon-primary transition-colors shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-salon-outline-variant bg-salon-surface-container-low px-4 sm:px-8 py-4 flex flex-col gap-4">
          <form
            onSubmit={handleFormSubmit}
            role="search"
            className="sm:hidden relative flex items-center bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm focus-within:border-salon-primary"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search references, makers, or calibers"
              placeholder="Search Ref. 6263, Calatrava, Valjoux..."
              className="w-full bg-transparent border-0 py-2.5 pl-3.5 pr-10 font-body text-sm text-salon-on-surface placeholder:text-salon-on-surface-variant/80 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-salon-on-surface-variant hover:text-salon-primary"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-salon-outline-variant">
            <button
              type="button"
              onClick={() => handleNavClick('catalogue', 'catalogue-section')}
              className={`py-3 text-left font-label text-sm font-semibold ${
                activePage === 'catalogue' && !watchboxOnly
                  ? 'text-salon-primary'
                  : 'text-salon-on-surface'
              }`}
            >
              Catalogue
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('heritage')}
              className={`py-3 text-left font-label text-sm font-semibold ${
                activePage === 'heritage' ? 'text-salon-primary' : 'text-salon-on-surface'
              }`}
            >
              Brand Heritage
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('compare')}
              className={`py-3 text-left font-label text-sm font-semibold ${
                activePage === 'compare' ? 'text-salon-primary' : 'text-salon-on-surface'
              }`}
            >
              Compare Movements
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('catalogue', 'dossiers-section')}
              className="py-3 text-left font-label text-sm font-semibold text-salon-on-surface"
            >
              Editorial Dossiers
            </button>
            <button
              type="button"
              onClick={handleWatchboxClick}
              className="py-3 flex items-center justify-between font-label text-sm font-semibold text-salon-on-surface"
            >
              <span className={activePage === 'catalogue' && watchboxOnly ? 'text-salon-primary' : ''}>
                Watchbox
              </span>
              <span className="inline-flex items-center justify-center min-w-[24px] px-2 py-0.5 rounded-full bg-salon-surface-container text-salon-on-surface font-mono text-xs tabular-nums border border-salon-outline-variant">
                {watchboxCount}
              </span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
