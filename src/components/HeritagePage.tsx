import { useState } from 'react';
import { ArrowRight, BookOpen, Ruler } from 'lucide-react';
import {
  CURATORS,
  HERITAGE_IMAGES,
  MILESTONES,
  type Milestone,
} from '../data/archive';
import { ArchivalImage } from './ArchivalImage';
import { Breadcrumb } from './Breadcrumb';

interface HeritagePageProps {
  onBrowseCatalogue: () => void;
}

type EraFilter = 'all' | Milestone['era'];

const ERA_FILTERS: { key: EraFilter; label: string }[] = [
  { key: 'all', label: 'All Eras' },
  { key: 'observatory', label: '1945–1967' },
  { key: 'founding', label: '1970–1998' },
  { key: 'modern', label: '2000–2026' },
];

export function HeritagePage({ onBrowseCatalogue }: HeritagePageProps) {
  const [activeEra, setActiveEra] = useState<EraFilter>('all');

  const visibleMilestones =
    activeEra === 'all'
      ? MILESTONES
      : MILESTONES.filter((m) => m.era === activeEra);

  const handleReadChronicle = () => {
    const el = document.getElementById('chronicle-timeline');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="flex flex-col">
      {/* Heritage Editorial Hero */}
      <section className="border-b border-salon-outline-variant bg-salon-surface-container-low">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-12">
          <Breadcrumb
            items={[
              { label: 'Caliber Archive', onClick: onBrowseCatalogue },
              { label: 'Brand Heritage' },
            ]}
            className="mb-6"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-2.5">
                <span className="font-mono text-[13px] text-salon-secondary">
                  Archival Monograph · Est. 1984 in Geneva
                </span>
                <h1 className="font-headline text-4xl xl:text-[48px] xl:leading-[54px] font-bold tracking-[-0.015em] text-salon-on-surface text-balance">
                  Preserving the Mechanical Record
                </h1>
                <p className="font-body text-base leading-relaxed text-salon-on-surface-variant text-pretty max-w-prose">
                  Founded as a private reference ledger on Rue du Rhône, Caliber Archive
                  documents unretouched vintage dials, observatory chronometers, and
                  independent ateliers for collectors and auction researchers.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-salon-outline-variant">
                <button
                  type="button"
                  onClick={handleReadChronicle}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-salon-primary text-salon-on-primary border border-salon-primary hover:bg-salon-primary-container hover:border-salon-primary-container transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
                >
                  Read the Chronicle
                </button>
                <button
                  type="button"
                  onClick={onBrowseCatalogue}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-salon-surface-container-lowest text-salon-on-surface border border-salon-outline-variant hover:border-salon-primary hover:text-salon-primary transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
                >
                  Browse Catalogue
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <figure className="bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden">
                <div className="aspect-[16/9] bg-salon-surface-container overflow-hidden">
                  <ArchivalImage
                    src={HERITAGE_IMAGES.workbench}
                    alt="Traditional Swiss watchmaker oak workbench in Geneva with brass loupe, vintage movement bridges, and archival blueprints"
                    fallbackLabel="Inspection Bench No. 2"
                    fallbackMeta="Geneva Archival Workshop"
                    variant="editorial"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3 border-t border-salon-outline-variant flex flex-wrap items-center justify-between gap-2">
                  <span className="font-body text-sm text-salon-on-surface-variant">
                    Inspection Bench No. 2 — Geneva Archival Workshop
                  </span>
                  <span className="font-mono text-[13px] text-salon-on-surface-variant tabular-nums">
                    46.2044° N, 6.1432° E
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Archival Story & Founding Methodology */}
      <section className="border-b border-salon-outline-variant">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[13px] text-salon-primary">
                  Our Story · Rue du Rhône to Zurich
                </span>
                <h2 className="font-headline text-3xl xl:text-[36px] xl:leading-[42px] font-bold tracking-[-0.01em] text-salon-on-surface text-balance">
                  Built from Auction Ledgers &amp; Watchmaker Benches
                </h2>
              </div>
              <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty max-w-prose">
                In the autumn of 1984, Geneva cataloguer Henri Delacroix began
                transcribing serial ranges, case hallmark stamps, and observatory timing
                sheets into bound vellum ledgers. At a time when mechanical watchmaking
                was eclipsed by quartz, those notebooks preserved the exact dial fonts
                and movement tolerances of mid-century Switzerland.
              </p>
              <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty max-w-prose">
                Four decades later, Caliber Archive pairs those physical ledgers with
                calibrated macro photography and dimensional schematics—allowing
                collectors to verify a reference by lug-to-lug geometry, caliber
                architecture, and documented provenance.
              </p>

              {/* Archival Standards */}
              <div className="grid grid-cols-1 gap-4 pt-4 border-t border-salon-outline-variant">
                <div className="flex items-start gap-3">
                  <BookOpen
                    className="w-5 h-5 text-salon-secondary mt-0.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-title text-base font-semibold text-salon-on-surface">
                      Primary Source Verification
                    </h3>
                    <p className="font-body text-sm text-salon-on-surface-variant">
                      Every entry is cross-referenced against manufacture extracts and
                      historical sale catalogues.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Ruler
                    className="w-5 h-5 text-salon-secondary mt-0.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-title text-base font-semibold text-salon-on-surface">
                      Calibrated Dimensional Records
                    </h3>
                    <p className="font-body text-sm text-salon-on-surface-variant">
                      Case diameter, lug-to-lug span, and crystal profile measured to a
                      tenth of a millimeter.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dual Archival Plates */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
              <figure className="bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-salon-surface-container overflow-hidden">
                  <ArchivalImage
                    src={HERITAGE_IMAGES.ledger}
                    alt="Open vintage leather-bound horological archive ledger with handwritten reference numbers beside a brass pocket chronometer"
                    fallbackLabel="Ledger IV (1984)"
                    fallbackMeta="Geneva Serial Index"
                    variant="editorial"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 border-t border-salon-outline-variant flex flex-col gap-1 flex-1">
                  <span className="font-mono text-[13px] text-salon-primary">
                    Plate 01 · Ledger IV (1984)
                  </span>
                  <span className="font-body text-sm text-salon-on-surface-variant leading-relaxed">
                    Original Geneva serial index recording Patek Philippe Ref. 1518 and
                    Vacheron 6087 case numbers.
                  </span>
                </figcaption>
              </figure>

              <figure className="bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-salon-surface-container overflow-hidden">
                  <ArchivalImage
                    src={HERITAGE_IMAGES.loupe}
                    alt="Watchmaker gloved hands inspecting a vintage gold chronograph movement with fine brass tweezers"
                    fallbackLabel="Caliber Inspection"
                    fallbackMeta="Bridge & Escapement"
                    variant="editorial"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 border-t border-salon-outline-variant flex flex-col gap-1 flex-1">
                  <span className="font-mono text-[13px] text-salon-primary">
                    Plate 02 · Caliber Inspection
                  </span>
                  <span className="font-body text-sm text-salon-on-surface-variant leading-relaxed">
                    Non-invasive bridge and escapement inspection conducted prior to
                    archival cataloguing.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Chronological History Timeline */}
      <section
        id="chronicle-timeline"
        className="border-b border-salon-outline-variant bg-salon-surface-container-low scroll-mt-20"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-4 border-b border-salon-outline-variant">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[13px] text-salon-secondary">
                Chronology · 1948–2026
              </span>
              <h2 className="font-headline text-3xl xl:text-[36px] xl:leading-[42px] font-bold tracking-[-0.01em] text-salon-on-surface">
                Milestones of the Archive
              </h2>
            </div>

            {/* Era Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter timeline by era"
            >
              {ERA_FILTERS.map(({ key, label }) => {
                const active = activeEra === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveEra(key)}
                    className={`inline-flex items-center px-3.5 py-1.5 rounded-full border font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary ${
                      active
                        ? 'bg-salon-primary text-salon-on-primary border-salon-primary'
                        : 'bg-salon-surface-container-lowest text-salon-on-surface border-salon-outline-variant hover:border-salon-primary'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleMilestones.map((m) => (
              <article
                key={m.year}
                className="bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm p-6 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] text-salon-primary tabular-nums">
                    {m.year}
                  </span>
                  <span className="font-label text-xs font-semibold text-salon-secondary">
                    {m.tag}
                  </span>
                </div>
                <h3 className="font-headline text-xl font-semibold text-salon-on-surface text-balance leading-snug">
                  {m.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty">
                  {m.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Curators & Archival Leadership */}
      <section className="border-b border-salon-outline-variant">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-mono text-[13px] text-salon-primary">
              Curatorial Board
            </span>
            <h2 className="font-headline text-3xl xl:text-[36px] xl:leading-[42px] font-bold tracking-[-0.01em] text-salon-on-surface">
              Stewards of the Index
            </h2>
            <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty">
              Every reference published in Caliber Archive is reviewed by our Geneva,
              Zurich, and Neuchâtel specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {CURATORS.map((curator) => (
              <article
                key={curator.name}
                className="bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-salon-surface-container border-b border-salon-outline-variant overflow-hidden">
                  <ArchivalImage
                    src={curator.image}
                    alt={curator.alt}
                    fallbackLabel={curator.name}
                    fallbackMeta={curator.meta}
                    variant="portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 flex flex-col gap-1.5 flex-1">
                  <span className="font-mono text-[13px] text-salon-secondary">
                    {curator.meta}
                  </span>
                  <h3 className="font-headline text-xl font-semibold text-salon-on-surface">
                    {curator.name}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant">
                    {curator.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Call to Action */}
      <section className="bg-salon-surface-container-low">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-xl">
            <h2 className="font-headline text-2xl font-bold text-salon-on-surface">
              Explore the Documented References
            </h2>
            <p className="font-body text-sm text-salon-on-surface-variant">
              Filter all catalogued references by complication, caliber architecture, era,
              and case diameter.
            </p>
          </div>
          <button
            type="button"
            onClick={onBrowseCatalogue}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-salon-primary text-salon-on-primary border border-salon-primary hover:bg-salon-primary-container transition-colors font-label text-sm font-semibold shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary"
          >
            <span>Open Reference Catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
