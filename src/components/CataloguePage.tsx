import { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  COMPLICATIONS,
  DOSSIERS,
  ERAS,
  HERO_OBSERVATORY_IMAGE,
  MOVEMENTS,
  SIZE_BUCKETS,
  WATCHES,
  matchesSizeBucket,
  type CollectionName,
  type Complication,
  type DossierArticle,
  type EraLabel,
  type MovementType,
  type SizeBucket,
  type WatchReference,
} from '../data/archive';
import { ArchivalImage } from './ArchivalImage';

export type SortOption = 'year-asc' | 'year-desc' | 'estimate-desc' | 'size-asc';

export interface CatalogueFilterState {
  search: string;
  collection: CollectionName | null;
  complications: Set<Complication>;
  movements: Set<MovementType>;
  eras: Set<EraLabel>;
  sizes: Set<SizeBucket>;
  sort: SortOption;
  watchboxOnly: boolean;
}

interface CataloguePageProps {
  filters: CatalogueFilterState;
  watchbox: Set<string>;
  onSelectCollection: (collection: CollectionName) => void;
  onToggleComplication: (value: Complication) => void;
  onToggleMovement: (value: MovementType) => void;
  onToggleEra: (value: EraLabel) => void;
  onToggleSize: (value: SizeBucket) => void;
  onClearCollection: () => void;
  onClearWatchboxOnly: () => void;
  onSortChange: (sort: SortOption) => void;
  onResetAll: () => void;
  onToggleBookmark: (id: string) => void;
  onInspect: (watch: WatchReference) => void;
  onOpenWatchPage: (watch: WatchReference) => void;
  onOpenDossier: (dossier: DossierArticle) => void;
  onOpenDossierPage: (dossier: DossierArticle) => void;
}

const MOVEMENT_COUNTS: Record<MovementType, number> = MOVEMENTS.reduce(
  (acc, m) => {
    acc[m] = WATCHES.filter((w) => w.movement === m).length;
    return acc;
  },
  {} as Record<MovementType, number>
);

export function CataloguePage({
  filters,
  watchbox,
  onSelectCollection,
  onToggleComplication,
  onToggleMovement,
  onToggleEra,
  onToggleSize,
  onClearCollection,
  onClearWatchboxOnly,
  onSortChange,
  onResetAll,
  onToggleBookmark,
  onInspect,
  onOpenWatchPage,
  onOpenDossier,
  onOpenDossierPage,
}: CataloguePageProps) {
  const filteredWatches = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const list = WATCHES.filter((w) => {
      if (filters.watchboxOnly && !watchbox.has(w.id)) return false;
      if (filters.collection && w.collection !== filters.collection) return false;
      if (query) {
        const hay =
          `${w.maker} ${w.model} ${w.ref} ${w.caliber} ${w.complication}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      if (filters.complications.size > 0 && !filters.complications.has(w.complication)) {
        return false;
      }
      if (filters.movements.size > 0 && !filters.movements.has(w.movement)) {
        return false;
      }
      if (filters.eras.size > 0 && !filters.eras.has(w.era)) {
        return false;
      }
      if (filters.sizes.size > 0) {
        let matchesAny = false;
        filters.sizes.forEach((bucket) => {
          if (matchesSizeBucket(w.diameter, bucket)) matchesAny = true;
        });
        if (!matchesAny) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (filters.sort === 'year-asc') return a.year - b.year;
      if (filters.sort === 'year-desc') return b.year - a.year;
      if (filters.sort === 'estimate-desc') return b.estimate - a.estimate;
      if (filters.sort === 'size-asc') return a.diameter - b.diameter;
      return 0;
    });

    return list;
  }, [filters, watchbox]);

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [];
  if (filters.watchboxOnly) {
    activeChips.push({
      key: 'watchbox',
      label: 'Saved Watchbox',
      onRemove: onClearWatchboxOnly,
    });
  }
  if (filters.collection) {
    activeChips.push({
      key: `collection-${filters.collection}`,
      label: filters.collection,
      onRemove: onClearCollection,
    });
  }
  filters.complications.forEach((value) => {
    activeChips.push({
      key: `comp-${value}`,
      label: value,
      onRemove: () => onToggleComplication(value),
    });
  });
  filters.movements.forEach((value) => {
    activeChips.push({
      key: `mov-${value}`,
      label: value,
      onRemove: () => onToggleMovement(value),
    });
  });
  filters.eras.forEach((value) => {
    activeChips.push({
      key: `era-${value}`,
      label: value,
      onRemove: () => onToggleEra(value),
    });
  });
  filters.sizes.forEach((value) => {
    const label = SIZE_BUCKETS.find((b) => b.key === value)?.label ?? value;
    activeChips.push({
      key: `size-${value}`,
      label,
      onRemove: () => onToggleSize(value),
    });
  });

  const handleDossierJump = (collection: CollectionName) => {
    onSelectCollection(collection);
    const el = document.getElementById('catalogue-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const chipClass = (active: boolean) =>
    `inline-flex items-center px-3.5 py-1.5 rounded-full border font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary ${
      active
        ? 'bg-salon-primary text-salon-on-primary border-salon-primary'
        : 'bg-salon-surface-container-lowest text-salon-on-surface border-salon-outline-variant hover:border-salon-primary'
    }`;

  return (
    <div id="top" className="flex flex-col">
      {/* Editorial-First Discovery Hero & Curated Dossiers */}
      <section
        id="dossiers-section"
        className="border-b border-salon-outline-variant bg-salon-surface-container-low scroll-mt-20"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead Collector's Dossier */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <span className="font-mono text-[13px] text-salon-secondary">
                      {DOSSIERS[0].number} · Curated Archive
                    </span>
                    <a
                      href={`/blog/${DOSSIERS[0].slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenDossierPage(DOSSIERS[0]);
                      }}
                      className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-secondary rounded-xs"
                    >
                      <h1 className="font-headline text-3xl xl:text-[36px] xl:leading-[42px] font-bold tracking-[-0.015em] text-salon-on-surface group-hover:text-salon-secondary transition-colors text-balance">
                        {DOSSIERS[0].title}
                      </h1>
                    </a>
                    <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty max-w-prose">
                      {DOSSIERS[0].excerpt}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-salon-outline-variant">
                    <button
                      type="button"
                      onClick={() => onOpenDossier(DOSSIERS[0])}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-salon-secondary text-salon-on-secondary border border-salon-secondary hover:opacity-90 transition-opacity font-label text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-salon-surface"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>Open Pop-up</span>
                    </button>
                    <a
                      href={`/blog/${DOSSIERS[0].slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenDossierPage(DOSSIERS[0]);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-salon-surface-container-low text-salon-on-surface border border-salon-outline-variant hover:border-salon-secondary hover:text-salon-secondary transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0"
                    >
                      <span>Open Page</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <a
                  href={`/blog/${DOSSIERS[0].slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDossierPage(DOSSIERS[0]);
                  }}
                  aria-label={`Open ${DOSSIERS[0].title}`}
                  className="md:col-span-6 relative min-h-[260px] bg-salon-surface-container border-t md:border-t-0 md:border-l border-salon-outline-variant overflow-hidden text-left group"
                >
                  <ArchivalImage
                    src={HERO_OBSERVATORY_IMAGE}
                    alt={DOSSIERS[0].imageAlt}
                    fallbackLabel="Geneva Observatory"
                    fallbackMeta="1945–1967 Archive"
                    variant="editorial"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </a>
              </div>
            </div>

            {/* Two Curated Editorial Collection Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              {[DOSSIERS[1], DOSSIERS[2]].map((dossier) => (
                <article
                  key={dossier.slug}
                  className="flex flex-col justify-between bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm p-6 gap-4 hover:border-salon-primary/70 transition-colors"
                >
                  <header className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[13px] text-salon-primary">
                        {dossier.number} · {dossier.featuredWatchIds.length} References
                      </span>
                      <span className="font-mono text-[13px] text-salon-on-surface-variant tabular-nums">
                        {dossier.period}
                      </span>
                    </div>
                    <a
                      href={`/blog/${dossier.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenDossierPage(dossier);
                      }}
                      className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-xs"
                    >
                      <h2 className="font-headline text-2xl font-bold leading-snug text-salon-on-surface group-hover:text-salon-primary transition-colors text-balance">
                        {dossier.title}
                      </h2>
                    </a>
                  </header>
                  <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty">
                    {dossier.excerpt}
                  </p>
                  <footer className="pt-3 border-t border-salon-outline-variant flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenDossier(dossier)}
                        className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-salon-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-sm"
                      >
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                        <span>Pop-up</span>
                      </button>
                      <a
                        href={`/blog/${dossier.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenDossierPage(dossier);
                        }}
                        className="inline-flex items-center gap-1 font-label text-sm font-semibold text-salon-on-surface hover:text-salon-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-sm"
                      >
                        <span>Open Page</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDossierJump(dossier.collection)}
                      className="inline-flex items-center gap-1 font-label text-xs font-semibold text-salon-on-surface-variant hover:text-salon-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-sm"
                    >
                      <span>Filter</span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalogue: Sticky Left Spec Rail + 3-Column Watch Grid */}
      <section
        id="catalogue-section"
        className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-10 sm:py-12 scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sticky Left Specification Rail */}
          <aside
            aria-label="Catalogue specification filters"
            className="w-full lg:w-[280px] shrink-0 lg:sticky lg:top-24 bg-salon-surface-container-low border border-salon-outline-variant rounded-sm p-6 flex flex-col gap-6"
          >
            <div className="flex items-center justify-between border-b border-salon-outline-variant pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="w-4 h-4 text-salon-primary"
                  aria-hidden="true"
                />
                <h2 className="font-headline text-xl font-semibold text-salon-on-surface">
                  Specifications
                </h2>
              </div>
              <button
                type="button"
                onClick={onResetAll}
                className="font-label text-xs font-semibold text-salon-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-sm"
              >
                Reset
              </button>
            </div>

            {/* Filter Group: Complication */}
            <div className="flex flex-col gap-2.5">
              <h3 className="font-label text-xs font-semibold text-salon-on-surface-variant tracking-[0.06em] uppercase">
                Complication
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {COMPLICATIONS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={filters.complications.has(value)}
                    onClick={() => onToggleComplication(value)}
                    className={chipClass(filters.complications.has(value))}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Group: Movement */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-salon-outline-variant">
              <h3 className="font-label text-xs font-semibold text-salon-on-surface-variant tracking-[0.06em] uppercase">
                Movement
              </h3>
              <div className="flex flex-col gap-1.5">
                {MOVEMENTS.map((value) => (
                  <label
                    key={value}
                    className="flex items-center justify-between gap-2 py-1 cursor-pointer select-none group"
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={filters.movements.has(value)}
                        onChange={() => onToggleMovement(value)}
                        className="salon-checkbox"
                      />
                      <span className="font-body text-sm text-salon-on-surface group-hover:text-salon-primary transition-colors">
                        {value}
                      </span>
                    </span>
                    <span className="font-mono text-[13px] text-salon-on-surface-variant tabular-nums">
                      {MOVEMENT_COUNTS[value]}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter Group: Era */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-salon-outline-variant">
              <h3 className="font-label text-xs font-semibold text-salon-on-surface-variant tracking-[0.06em] uppercase">
                Era
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {ERAS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={filters.eras.has(value)}
                    onClick={() => onToggleEra(value)}
                    className={chipClass(filters.eras.has(value))}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Group: Case Diameter */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-salon-outline-variant">
              <h3 className="font-label text-xs font-semibold text-salon-on-surface-variant tracking-[0.06em] uppercase">
                Case Diameter
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {SIZE_BUCKETS.map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={filters.sizes.has(key)}
                    onClick={() => onToggleSize(key)}
                    className={`${chipClass(filters.sizes.has(key))} font-mono tabular-nums`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Catalogue Column */}
          <div className="flex-1 w-full flex flex-col gap-6 min-w-0">
            {/* Catalogue Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-salon-outline-variant">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-headline text-2xl font-bold text-salon-on-surface">
                  Reference Catalogue
                </h2>
                <span className="font-mono text-[13px] text-salon-on-surface-variant tabular-nums">
                  · {filteredWatches.length}{' '}
                  {filteredWatches.length === 1 ? 'Reference' : 'References'}
                </span>
                {activeChips.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 ml-1">
                    {activeChips.map((chip) => (
                      <span
                        key={chip.key}
                        className="inline-flex items-center gap-1 pl-3 pr-1.5 py-0.5 rounded-full bg-salon-surface-container text-salon-on-surface border border-salon-outline-variant"
                      >
                        <span className="font-label text-xs font-semibold whitespace-nowrap">
                          {chip.label}
                        </span>
                        <button
                          type="button"
                          onClick={chip.onRemove}
                          aria-label={`Remove ${chip.label}`}
                          className="inline-flex items-center justify-center w-5 h-5 rounded-full text-salon-on-surface-variant hover:bg-salon-surface-container-highest hover:text-salon-on-surface transition-colors"
                        >
                          <X className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <label
                  htmlFor="sort-select"
                  className="font-label text-xs font-semibold text-salon-on-surface-variant whitespace-nowrap"
                >
                  Sort by
                </label>
                <select
                  id="sort-select"
                  value={filters.sort}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="salon-select rounded-sm border border-salon-outline-variant bg-salon-surface-container-lowest py-1.5 pl-3 pr-9 font-body text-sm text-salon-on-surface focus:outline-none focus:border-salon-primary cursor-pointer"
                >
                  <option value="year-asc">Year: Oldest First</option>
                  <option value="year-desc">Year: Newest First</option>
                  <option value="estimate-desc">Estimate: High to Low</option>
                  <option value="size-asc">Case Size: Smallest</option>
                </select>
              </div>
            </div>

            {/* 3-Column Watch Reference Grid */}
            {filteredWatches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
                {filteredWatches.map((w) => {
                  const saved = watchbox.has(w.id);
                  return (
                    <article
                      key={w.id}
                      onClick={() => onInspect(w)}
                      className="group h-full flex flex-col justify-between bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden hover:border-salon-primary transition-colors duration-200 cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] bg-salon-surface-container-low overflow-hidden border-b border-salon-outline-variant">
                        <ArchivalImage
                          src={w.image}
                          alt={`${w.maker} ${w.model} ${w.ref}`}
                          fallbackLabel={w.model}
                          fallbackMeta={`${w.maker} · ${w.ref}`}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(w.id);
                          }}
                          aria-label={
                            saved ? 'Remove from watchbox' : 'Save to watchbox'
                          }
                          className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-sm bg-salon-surface-container-lowest/95 text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
                        >
                          <Bookmark
                            className={`w-4 h-4 ${saved ? 'text-salon-primary' : ''}`}
                            fill={saved ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                        </button>
                        {/* Hover Caliber Reveal Bar */}
                        <div className="absolute inset-x-0 bottom-0 bg-salon-surface-container-lowest/95 border-t border-salon-outline-variant px-4 py-1.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <span className="font-mono text-xs text-salon-on-surface tabular-nums">
                            {w.caseMaterial}
                          </span>
                          <span className="font-mono text-xs text-salon-secondary tabular-nums">
                            L2L {w.lugToLug.toFixed(1)} mm
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                        <header className="flex items-start justify-between gap-2">
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <p className="font-label text-xs font-semibold text-salon-primary uppercase tracking-[0.05em]">
                              {w.maker}
                            </p>
                            <a
                              href={`/watch/${w.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                onOpenWatchPage(w);
                              }}
                              className="hover:text-salon-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-xs"
                            >
                              <h3 className="font-headline text-xl font-semibold leading-snug text-salon-on-surface group-hover:text-salon-primary transition-colors text-balance">
                                {w.model}
                              </h3>
                            </a>
                          </div>
                          <span className="font-mono text-[13px] text-salon-on-surface-variant tabular-nums shrink-0 mt-0.5">
                            {w.ref}
                          </span>
                        </header>

                        <div className="flex items-center gap-2 text-xs text-salon-on-surface-variant">
                          <span className="font-label font-medium">{w.complication}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{w.year}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-label font-medium">{w.movement}</span>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-salon-outline-variant">
                          <span className="font-mono text-[13px] text-salon-on-surface-variant tabular-nums truncate">
                            {w.caliber} · {w.diameter.toFixed(1)} mm
                          </span>
                          <div className="flex items-center gap-3 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onInspect(w);
                              }}
                              className="font-label text-xs font-semibold text-salon-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-sm whitespace-nowrap"
                            >
                              Pop-up
                            </button>
                            <a
                              href={`/watch/${w.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                onOpenWatchPage(w);
                              }}
                              className="font-label text-xs font-semibold text-salon-on-surface hover:text-salon-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-sm whitespace-nowrap"
                            >
                              Page
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* Empty State */
              <div className="bg-salon-surface-container-low border border-salon-outline-variant rounded-sm px-6 py-12 text-center flex flex-col items-center gap-4">
                <Clock
                  className="w-9 h-9 text-salon-on-surface-variant"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="font-headline text-2xl font-bold text-salon-on-surface">
                  No matching references
                </h3>
                <p className="font-body text-sm text-salon-on-surface-variant max-w-md">
                  {filters.watchboxOnly && watchbox.size === 0
                    ? 'Your Watchbox is currently empty. Bookmark references from the catalogue to curate your personal ledger.'
                    : 'No timepieces in the current archive match that combination of caliber, era, and case diameter.'}
                </p>
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-sm font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Editorial FAQ Section matching FAQPage Schema.org structured data */}
      <section
        id="faq-section"
        aria-labelledby="faq-heading"
        className="border-t border-salon-outline-variant bg-salon-surface"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="font-mono text-[13px] text-salon-primary">
                Collector Guide
              </span>
              <h2
                id="faq-heading"
                className="font-headline text-3xl font-bold text-salon-on-surface text-balance"
              >
                Frequently Asked Questions
              </h2>
              <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty">
                Methodology behind our watch reference catalogue, movement comparison
                bench, and personal Watchbox index.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-salon-outline-variant border-t border-b border-salon-outline-variant">
              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-xl font-semibold text-salon-on-surface hover:text-salon-primary transition-colors">
                  <span>How are watch references verified in Caliber Archive?</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm text-salon-primary shrink-0 group-open:rotate-45 transition-transform duration-150"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 font-body text-sm leading-relaxed text-salon-on-surface-variant max-w-prose">
                  Every catalogued reference is cross-referenced against manufacture
                  extracts, historical Geneva and Zurich auction catalogues, and direct
                  caliper measurements recorded to a tenth of a millimeter.
                </p>
              </details>

              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-xl font-semibold text-salon-on-surface hover:text-salon-primary transition-colors">
                  <span>Can I compare mechanical movements side by side?</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm text-salon-primary shrink-0 group-open:rotate-45 transition-transform duration-150"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 font-body text-sm leading-relaxed text-salon-on-surface-variant max-w-prose">
                  Yes. Open Compare Movements to place any three catalogued calibers side
                  by side, inspect escapement geometry, beat rates, and power reserves,
                  and toggle Highlight Differences Only.
                </p>
              </details>

              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-xl font-semibold text-salon-on-surface hover:text-salon-primary transition-colors">
                  <span>How does the Watchbox feature work?</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm text-salon-primary shrink-0 group-open:rotate-45 transition-transform duration-150"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 font-body text-sm leading-relaxed text-salon-on-surface-variant max-w-prose">
                  Click the bookmark icon on any watch card or inside its inspection
                  drawer to save references to your personal Watchbox, persisted locally
                  in your browser.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
