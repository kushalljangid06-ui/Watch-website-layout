import { useCallback, useEffect, useState } from 'react';
import {
  DOSSIERS,
  WATCHES,
  resolvePublicImageUrl,
  type CollectionName,
  type Complication,
  type DossierArticle,
  type EraLabel,
  type MovementType,
  type PageId,
  type SizeBucket,
  type WatchReference,
} from './data/archive';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import {
  CataloguePage,
  type CatalogueFilterState,
  type SortOption,
} from './components/CataloguePage';
import { ComparePage } from './components/ComparePage';
import { HeritagePage } from './components/HeritagePage';
import { InspectDrawer } from './components/InspectDrawer';
import { DossierModal } from './components/DossierModal';
import { DossierPage } from './components/DossierPage';
import { WatchPage } from './components/WatchPage';

const WATCHBOX_STORAGE_KEY = 'caliber-archive-watchbox';

const PAGE_SEO: Record<PageId, { title: string; description: string }> = {
  catalogue: {
    title: 'Caliber Archive – Horological Watch & Movement Index',
    description:
      'Explore vintage Swiss watches, inspect mechanical calibers, compare movements side by side, and trace archival provenance with Caliber Archive.',
  },
  compare: {
    title: 'Compare Movements & Calibers – Caliber Archive',
    description:
      'Compare escapement architecture, beat rates, power reserves, and case proportions side by side across catalogued vintage and independent calibers.',
  },
  heritage: {
    title: 'Brand Heritage & Archival Chronicle – Caliber Archive',
    description:
      'Trace four decades of Geneva and Zurich horological record keeping, primary source verification, and curatorial stewardship at Caliber Archive.',
  },
};

function updateMetaTag(selector: string, attribute: string, value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

interface ParsedRoute {
  page: PageId;
  watchPageId: string | null;
  watchPopupId: string | null;
  dossierPageSlug: string | null;
  dossierPopupSlug: string | null;
}

function parseCurrentRoute(): ParsedRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash.replace(/^#/, '');

  // Clean pathname routes: /watch/<id>, /blog/<slug>, /compare, /heritage
  if (pathname.startsWith('/watch/')) {
    const id = pathname.slice('/watch/'.length);
    if (WATCHES.some((w) => w.id === id)) {
      return {
        page: 'catalogue',
        watchPageId: id,
        watchPopupId: null,
        dossierPageSlug: null,
        dossierPopupSlug: null,
      };
    }
  }
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    if (DOSSIERS.some((d) => d.slug === slug)) {
      return {
        page: 'catalogue',
        watchPageId: null,
        watchPopupId: null,
        dossierPageSlug: slug,
        dossierPopupSlug: null,
      };
    }
  }
  if (pathname === '/compare') {
    return {
      page: 'compare',
      watchPageId: null,
      watchPopupId: null,
      dossierPageSlug: null,
      dossierPopupSlug: null,
    };
  }
  if (pathname === '/heritage') {
    return {
      page: 'heritage',
      watchPageId: null,
      watchPopupId: null,
      dossierPageSlug: null,
      dossierPopupSlug: null,
    };
  }

  // Legacy hash route compatibility
  if (hash === 'compare') {
    return {
      page: 'compare',
      watchPageId: null,
      watchPopupId: null,
      dossierPageSlug: null,
      dossierPopupSlug: null,
    };
  }
  if (hash === 'heritage') {
    return {
      page: 'heritage',
      watchPageId: null,
      watchPopupId: null,
      dossierPageSlug: null,
      dossierPopupSlug: null,
    };
  }
  if (hash.startsWith('watch/')) {
    const id = hash.slice('watch/'.length);
    if (WATCHES.some((w) => w.id === id)) {
      return {
        page: 'catalogue',
        watchPageId: null,
        watchPopupId: id,
        dossierPageSlug: null,
        dossierPopupSlug: null,
      };
    }
  }
  if (hash.startsWith('dossier/')) {
    const slug = hash.slice('dossier/'.length);
    if (DOSSIERS.some((d) => d.slug === slug)) {
      return {
        page: 'catalogue',
        watchPageId: null,
        watchPopupId: null,
        dossierPageSlug: null,
        dossierPopupSlug: slug,
      };
    }
  }

  return {
    page: 'catalogue',
    watchPageId: null,
    watchPopupId: null,
    dossierPageSlug: null,
    dossierPopupSlug: null,
  };
}

function getPagePath(page: PageId): string {
  if (page === 'compare') return '/compare';
  if (page === 'heritage') return '/heritage';
  return '/';
}

function loadInitialWatchbox(): Set<string> {
  try {
    const raw = window.localStorage.getItem(WATCHBOX_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    const validIds = new Set(WATCHES.map((w) => w.id));
    return new Set(
      parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id))
    );
  } catch {
    return new Set();
  }
}

function toggleInSet<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export default function App() {
  const initialRoute = parseCurrentRoute();
  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [watchbox, setWatchbox] = useState<Set<string>>(loadInitialWatchbox);
  const [watchPage, setWatchPage] = useState<WatchReference | null>(() =>
    initialRoute.watchPageId
      ? WATCHES.find((w) => w.id === initialRoute.watchPageId) ?? null
      : null
  );
  const [popupWatch, setPopupWatch] = useState<WatchReference | null>(() =>
    initialRoute.watchPopupId
      ? WATCHES.find((w) => w.id === initialRoute.watchPopupId) ?? null
      : null
  );
  const [dossierPage, setDossierPage] = useState<DossierArticle | null>(() =>
    initialRoute.dossierPageSlug
      ? DOSSIERS.find((d) => d.slug === initialRoute.dossierPageSlug) ?? null
      : null
  );
  const [popupDossier, setPopupDossier] = useState<DossierArticle | null>(() =>
    initialRoute.dossierPopupSlug
      ? DOSSIERS.find((d) => d.slug === initialRoute.dossierPopupSlug) ?? null
      : null
  );
  const [compareIds, setCompareIds] = useState<[string, string, string]>([
    'pp-1518',
    'rolex-6263',
    'lange-1815',
  ]);
  const [filters, setFilters] = useState<CatalogueFilterState>({
    search: '',
    collection: null,
    complications: new Set<Complication>(),
    movements: new Set<MovementType>(),
    eras: new Set<EraLabel>(),
    sizes: new Set<SizeBucket>(),
    sort: 'year-asc',
    watchboxOnly: false,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WATCHBOX_STORAGE_KEY,
        JSON.stringify(Array.from(watchbox))
      );
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [watchbox]);

  // Listen to browser Back/Forward navigation across unique URLs
  useEffect(() => {
    const syncFromLocation = () => {
      const route = parseCurrentRoute();
      setActivePage(route.page);
      setWatchPage(
        route.watchPageId
          ? WATCHES.find((w) => w.id === route.watchPageId) ?? null
          : null
      );
      setPopupWatch(
        route.watchPopupId
          ? WATCHES.find((w) => w.id === route.watchPopupId) ?? null
          : null
      );
      setDossierPage(
        route.dossierPageSlug
          ? DOSSIERS.find((d) => d.slug === route.dossierPageSlug) ?? null
          : null
      );
      setPopupDossier(
        route.dossierPopupSlug
          ? DOSSIERS.find((d) => d.slug === route.dossierPopupSlug) ?? null
          : null
      );
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Keep SEO metadata dynamically synchronized with active page, watch, or blog
  useEffect(() => {
    const activeBlog = popupDossier ?? dossierPage;
    const activeWatch = popupWatch ?? watchPage;

    const seo = activeBlog
      ? {
          title: `${activeBlog.title} – Caliber Archive`,
          description: activeBlog.excerpt,
          ogType: 'article',
          ogImage: resolvePublicImageUrl(activeBlog.image),
          canonicalPath: `/blog/${activeBlog.slug}`,
        }
      : activeWatch
        ? {
            title: `${activeWatch.maker} ${activeWatch.model} (${activeWatch.ref}) – Caliber Archive`,
            description: `${activeWatch.maker} ${activeWatch.model} ${activeWatch.ref} (${activeWatch.year}), ${activeWatch.caliber}. ${activeWatch.notes}`,
            ogType: 'product',
            ogImage: resolvePublicImageUrl(activeWatch.image),
            canonicalPath: `/watch/${activeWatch.id}`,
          }
        : {
            ...PAGE_SEO[activePage],
            ogType: 'website',
            ogImage: resolvePublicImageUrl(DOSSIERS[0].image),
            canonicalPath: getPagePath(activePage),
          };

    const canonicalUrl = `${window.location.origin}${seo.canonicalPath}`;

    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'content', seo.description);
    updateMetaTag('meta[property="og:type"]', 'content', seo.ogType);
    updateMetaTag('meta[property="og:title"]', 'content', seo.title);
    updateMetaTag('meta[property="og:description"]', 'content', seo.description);
    updateMetaTag('meta[property="og:image"]', 'content', seo.ogImage);
    updateMetaTag('meta[name="twitter:title"]', 'content', seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'content', seo.description);
    updateMetaTag('meta[name="twitter:image"]', 'content', seo.ogImage);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [activePage, watchPage, popupWatch, dossierPage, popupDossier]);

  const scrollToElement = useCallback((id?: string) => {
    window.requestAnimationFrame(() => {
      if (!id) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  const currentBasePath = dossierPage
    ? `/blog/${dossierPage.slug}`
    : watchPage
      ? `/watch/${watchPage.id}`
      : getPagePath(activePage);

  const handleNavigate = useCallback(
    (page: PageId, anchor?: 'dossiers-section' | 'catalogue-section') => {
      if (page === 'catalogue' && anchor === 'catalogue-section') {
        setFilters((prev) => ({ ...prev, watchboxOnly: false }));
      }
      setActivePage(page);
      setDossierPage(null);
      setPopupDossier(null);
      setWatchPage(null);
      setPopupWatch(null);
      window.history.pushState(null, '', getPagePath(page));
      setTimeout(() => scrollToElement(anchor), 20);
    },
    [scrollToElement]
  );

  // Open blog as a pop-up with unique /blog/<slug> URL
  const handleOpenDossierPopup = useCallback((dossier: DossierArticle) => {
    setPopupWatch(null);
    setPopupDossier(dossier);
    window.history.pushState(null, '', `/blog/${dossier.slug}`);
  }, []);

  // Open blog as a standalone page at unique /blog/<slug> URL
  const handleOpenDossierPage = useCallback(
    (dossier: DossierArticle) => {
      setPopupWatch(null);
      setWatchPage(null);
      setPopupDossier(null);
      setDossierPage(dossier);
      setActivePage('catalogue');
      window.history.pushState(null, '', `/blog/${dossier.slug}`);
      setTimeout(() => scrollToElement(), 20);
    },
    [scrollToElement]
  );

  const handleCloseDossierPopup = useCallback(() => {
    setPopupDossier(null);
    window.history.pushState(null, '', currentBasePath);
  }, [currentBasePath]);

  // Open watch as a pop-up with unique /watch/<id> URL
  const handleOpenWatchPopup = useCallback((watch: WatchReference) => {
    setPopupDossier(null);
    setPopupWatch(watch);
    window.history.pushState(null, '', `/watch/${watch.id}`);
  }, []);

  // Open watch as a standalone full page at unique /watch/<id> URL
  const handleOpenWatchPage = useCallback(
    (watch: WatchReference) => {
      setPopupDossier(null);
      setDossierPage(null);
      setPopupWatch(null);
      setWatchPage(watch);
      setActivePage('catalogue');
      window.history.pushState(null, '', `/watch/${watch.id}`);
      setTimeout(() => scrollToElement(), 20);
    },
    [scrollToElement]
  );

  const handleCloseWatchPopup = useCallback(() => {
    setPopupWatch(null);
    window.history.pushState(null, '', currentBasePath);
  }, [currentBasePath]);

  const handleFilterFromDossier = useCallback(
    (collection: CollectionName) => {
      setPopupDossier(null);
      setDossierPage(null);
      setWatchPage(null);
      setPopupWatch(null);
      setActivePage('catalogue');
      setFilters((prev) => ({ ...prev, collection, watchboxOnly: false }));
      window.history.pushState(null, '', '/');
      setTimeout(() => scrollToElement('catalogue-section'), 20);
    },
    [scrollToElement]
  );

  const handleToggleWatchboxView = useCallback(() => {
    setDossierPage(null);
    setPopupDossier(null);
    setWatchPage(null);
    setPopupWatch(null);
    setActivePage('catalogue');
    setFilters((prev) => ({ ...prev, watchboxOnly: !prev.watchboxOnly }));
    window.history.pushState(null, '', '/');
    setTimeout(() => scrollToElement('catalogue-section'), 20);
  }, [scrollToElement]);

  const handleToggleBookmark = useCallback((id: string) => {
    setWatchbox((prev) => toggleInSet(prev, id));
  }, []);

  const handleSearchChange = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  }, []);

  const handleSearchSubmit = useCallback(() => {
    setDossierPage(null);
    setPopupDossier(null);
    setWatchPage(null);
    setPopupWatch(null);
    setActivePage('catalogue');
    window.history.pushState(null, '', '/');
    setTimeout(() => scrollToElement('catalogue-section'), 20);
  }, [scrollToElement]);

  const handleSelectCollection = useCallback((collection: CollectionName) => {
    setFilters((prev) => ({ ...prev, collection, watchboxOnly: false }));
  }, []);

  const handleToggleComplication = useCallback((value: Complication) => {
    setFilters((prev) => ({
      ...prev,
      complications: toggleInSet(prev.complications, value),
    }));
  }, []);

  const handleToggleMovement = useCallback((value: MovementType) => {
    setFilters((prev) => ({
      ...prev,
      movements: toggleInSet(prev.movements, value),
    }));
  }, []);

  const handleToggleEra = useCallback((value: EraLabel) => {
    setFilters((prev) => ({
      ...prev,
      eras: toggleInSet(prev.eras, value),
    }));
  }, []);

  const handleToggleSize = useCallback((value: SizeBucket) => {
    setFilters((prev) => ({
      ...prev,
      sizes: toggleInSet(prev.sizes, value),
    }));
  }, []);

  const handleSortChange = useCallback((sort: SortOption) => {
    setFilters((prev) => ({ ...prev, sort }));
  }, []);

  const handleResetAllFilters = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      search: '',
      collection: null,
      complications: new Set(),
      movements: new Set(),
      eras: new Set(),
      sizes: new Set(),
      watchboxOnly: false,
    }));
  }, []);

  const handleSelectCompareSlot = useCallback((slotIndex: number, watchId: string) => {
    setCompareIds((prev) => {
      const next: [string, string, string] = [prev[0], prev[1], prev[2]];
      next[slotIndex] = watchId;
      return next;
    });
  }, []);

  const handleCompareFromWatch = useCallback(
    (watchId: string) => {
      setCompareIds((prev) => {
        if (prev.includes(watchId)) return prev;
        return [watchId, prev[0], prev[1]];
      });
      setPopupWatch(null);
      setWatchPage(null);
      setDossierPage(null);
      setPopupDossier(null);
      setActivePage('compare');
      window.history.pushState(null, '', '/compare');
      setTimeout(() => scrollToElement(), 20);
    },
    [scrollToElement]
  );

  const handleViewInCatalogueFromCompare = useCallback(
    (watch: WatchReference) => {
      setDossierPage(null);
      setPopupDossier(null);
      setWatchPage(null);
      setActivePage('catalogue');
      setPopupWatch(watch);
      window.history.pushState(null, '', `/watch/${watch.id}`);
      setTimeout(() => scrollToElement('catalogue-section'), 20);
    },
    [scrollToElement]
  );

  return (
    <div className="min-h-screen flex flex-col bg-salon-surface text-salon-on-surface">
      <Header
        activePage={activePage}
        watchboxCount={watchbox.size}
        watchboxOnly={filters.watchboxOnly}
        searchQuery={filters.search}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={handleNavigate}
        onToggleWatchbox={handleToggleWatchboxView}
      />

      <main className="flex-1">
        {dossierPage ? (
          <DossierPage
            dossier={dossierPage}
            onBackToCatalogue={() => handleNavigate('catalogue')}
            onOpenPopup={handleOpenDossierPopup}
            onNavigateDossier={handleOpenDossierPage}
            onFilterCollection={handleFilterFromDossier}
            onInspectWatch={handleOpenWatchPage}
          />
        ) : watchPage ? (
          <WatchPage
            watch={watchPage}
            isSaved={watchbox.has(watchPage.id)}
            onBackToCatalogue={() => handleNavigate('catalogue', 'catalogue-section')}
            onOpenPopup={handleOpenWatchPopup}
            onToggleBookmark={handleToggleBookmark}
            onCompare={handleCompareFromWatch}
            onNavigateWatch={handleOpenWatchPage}
          />
        ) : (
          <>
            {activePage === 'catalogue' && (
              <CataloguePage
                filters={filters}
                watchbox={watchbox}
                onSelectCollection={handleSelectCollection}
                onToggleComplication={handleToggleComplication}
                onToggleMovement={handleToggleMovement}
                onToggleEra={handleToggleEra}
                onToggleSize={handleToggleSize}
                onClearCollection={() =>
                  setFilters((prev) => ({ ...prev, collection: null }))
                }
                onClearWatchboxOnly={() =>
                  setFilters((prev) => ({ ...prev, watchboxOnly: false }))
                }
                onSortChange={handleSortChange}
                onResetAll={handleResetAllFilters}
                onToggleBookmark={handleToggleBookmark}
                onInspect={handleOpenWatchPopup}
                onOpenWatchPage={handleOpenWatchPage}
                onOpenDossier={handleOpenDossierPopup}
                onOpenDossierPage={handleOpenDossierPage}
              />
            )}

            {activePage === 'compare' && (
              <ComparePage
                selectedIds={compareIds}
                onSelectSlot={handleSelectCompareSlot}
                onApplyPreset={setCompareIds}
                onViewInCatalogue={handleViewInCatalogueFromCompare}
                onNavigateHome={() => handleNavigate('catalogue')}
              />
            )}

            {activePage === 'heritage' && (
              <HeritagePage
                onBrowseCatalogue={() =>
                  handleNavigate('catalogue', 'catalogue-section')
                }
              />
            )}
          </>
        )}
      </main>

      <Footer totalReferences={WATCHES.length} onNavigate={handleNavigate} />

      <InspectDrawer
        watch={popupWatch}
        isSaved={popupWatch ? watchbox.has(popupWatch.id) : false}
        onClose={handleCloseWatchPopup}
        onOpenFullPage={handleOpenWatchPage}
        onToggleBookmark={handleToggleBookmark}
        onCompare={handleCompareFromWatch}
      />

      <DossierModal
        dossier={popupDossier}
        onClose={handleCloseDossierPopup}
        onOpenFullPage={handleOpenDossierPage}
        onFilterCollection={handleFilterFromDossier}
        onInspectWatch={handleOpenWatchPopup}
      />
    </div>
  );
}
