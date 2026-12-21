import { Fragment, useState } from 'react';
import {
  PRESET_COMPARISONS,
  WATCHES,
  type WatchReference,
} from '../data/archive';
import { ArchivalImage } from './ArchivalImage';
import { Breadcrumb } from './Breadcrumb';

interface ComparePageProps {
  selectedIds: [string, string, string];
  onSelectSlot: (slotIndex: number, watchId: string) => void;
  onApplyPreset: (ids: [string, string, string]) => void;
  onViewInCatalogue: (watch: WatchReference) => void;
  onNavigateHome: () => void;
}

interface SpecRow {
  section?: string;
  label: string;
  getValue: (w: WatchReference) => string;
  mono?: boolean;
  bar?: { value: (w: WatchReference) => number; max: number };
}

const SPEC_ROWS: SpecRow[] = [
  {
    section: 'Architecture & Winding',
    label: 'Caliber Designation',
    getValue: (w) => w.caliber,
    mono: true,
  },
  { label: 'Winding System', getValue: (w) => w.movement },
  { label: 'Escapement', getValue: (w) => w.escapement },
  { label: 'Hairspring Geometry', getValue: (w) => w.hairspring },
  { label: 'Balance Architecture', getValue: (w) => w.balance },
  { label: 'Jewel Count', getValue: (w) => w.jewels, mono: true },
  { label: 'Bridge Finish', getValue: (w) => w.finish },
  {
    section: 'Chronometry & Power',
    label: 'Beat Rate',
    getValue: (w) => `${w.vph.toLocaleString('en-US')} vph (${w.hz})`,
    bar: { value: (w) => w.vph, max: 28800 },
    mono: true,
  },
  {
    label: 'Power Reserve',
    getValue: (w) => `${w.powerReserve} hours`,
    bar: { value: (w) => w.powerReserve, max: 72 },
    mono: true,
  },
  {
    section: 'Case & Proportions',
    label: 'Case Diameter',
    getValue: (w) => `${w.diameter.toFixed(1)} mm`,
    mono: true,
  },
  {
    label: 'Lug-to-Lug Span',
    getValue: (w) => `${w.lugToLug.toFixed(1)} mm`,
    mono: true,
  },
  {
    label: 'Total Thickness',
    getValue: (w) => `${w.thickness.toFixed(1)} mm`,
    mono: true,
  },
  { label: 'Case Material', getValue: (w) => w.caseMaterial },
];

const SLOT_LABELS = ['Slot A', 'Slot B', 'Slot C'];

export function ComparePage({
  selectedIds,
  onSelectSlot,
  onApplyPreset,
  onViewInCatalogue,
  onNavigateHome,
}: ComparePageProps) {
  const [diffOnly, setDiffOnly] = useState(false);

  const selectedWatches = selectedIds.map(
    (id) => WATCHES.find((w) => w.id === id) ?? WATCHES[0]
  );

  const activePresetId =
    PRESET_COMPARISONS.find(
      (preset) =>
        preset.ids[0] === selectedIds[0] &&
        preset.ids[1] === selectedIds[1] &&
        preset.ids[2] === selectedIds[2]
    )?.id ?? null;

  return (
    <div id="top" className="flex flex-col">
      {/* Comparison Header & Preset Pairings */}
      <section className="border-b border-salon-outline-variant bg-salon-surface-container-low">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 flex flex-col gap-6">
          <Breadcrumb
            items={[
              { label: 'Caliber Archive', onClick: onNavigateHome },
              { label: 'Compare Movements' },
            ]}
          />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-[13px] text-salon-secondary">
                Technical Comparison Bench · Side-by-Side Index
              </span>
              <h1 className="font-headline text-3xl xl:text-[36px] xl:leading-[42px] font-bold tracking-[-0.015em] text-salon-on-surface text-balance">
                Compare Movements &amp; Calibers
              </h1>
              <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty">
                Evaluate escapement architecture, beat rates, power reserves, and case
                proportions across any three catalogued references.
              </p>
            </div>

            {/* Highlight Differences Toggle */}
            <label className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-sm bg-salon-surface-container-lowest border border-salon-outline-variant cursor-pointer self-start lg:self-auto select-none hover:border-salon-primary transition-colors">
              <input
                type="checkbox"
                checked={diffOnly}
                onChange={(e) => setDiffOnly(e.target.checked)}
                className="salon-checkbox"
              />
              <span className="font-label text-xs font-semibold text-salon-on-surface whitespace-nowrap">
                Highlight Differences Only
              </span>
            </label>
          </div>

          {/* Curated Preset Comparisons */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-salon-outline-variant">
            <span className="font-label text-xs font-semibold text-salon-on-surface-variant uppercase tracking-[0.06em] mr-1">
              Curated Pairings:
            </span>
            {PRESET_COMPARISONS.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onApplyPreset(preset.ids)}
                  className={`inline-flex items-center px-3.5 py-1.5 rounded-full border font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary ${
                    active
                      ? 'bg-salon-secondary-container text-salon-on-secondary-container border-salon-secondary/60'
                      : 'bg-salon-surface-container-lowest text-salon-on-surface border-salon-outline-variant hover:border-salon-primary'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Slot Selector Cards & Comparison Matrix */}
      <section className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col gap-8">
        {/* 3-Column Caliber Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {selectedWatches.map((w, idx) => (
            <article
              key={`${idx}-${w.id}`}
              className="bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden flex flex-col justify-between"
            >
              <div className="px-4 py-2 bg-salon-surface-container-low border-b border-salon-outline-variant flex items-center justify-between gap-2">
                <span className="font-mono text-[13px] text-salon-primary">
                  {SLOT_LABELS[idx]}
                </span>
                <span className="font-mono text-[13px] text-salon-on-surface-variant tabular-nums">
                  {w.year}
                </span>
              </div>
              <div className="p-4 flex flex-col gap-4">
                <select
                  aria-label={`Select movement for ${SLOT_LABELS[idx]}`}
                  value={w.id}
                  onChange={(e) => onSelectSlot(idx, e.target.value)}
                  className="salon-select w-full rounded-sm border border-salon-outline-variant bg-salon-surface-container-lowest py-2 pl-3 pr-9 font-body text-sm text-salon-on-surface focus:outline-none focus:border-salon-primary cursor-pointer"
                >
                  {WATCHES.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.maker} — {option.caliber} ({option.ref})
                    </option>
                  ))}
                </select>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-16 shrink-0 rounded-sm bg-salon-surface-container-low border border-salon-outline-variant overflow-hidden">
                    <ArchivalImage
                      src={w.image}
                      alt={`${w.maker} ${w.model}`}
                      fallbackMeta={w.caliber}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex flex-col gap-0.5">
                    <span className="font-label text-xs font-semibold text-salon-primary uppercase tracking-[0.05em] truncate">
                      {w.maker}
                    </span>
                    <h2 className="font-headline text-xl font-semibold text-salon-on-surface truncate leading-tight">
                      {w.caliber}
                    </h2>
                    <span className="font-mono text-[13px] text-salon-on-surface-variant truncate">
                      {w.ref} · {w.model}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Technical Comparison Table */}
        <div className="bg-salon-surface-container-lowest border border-salon-outline-variant rounded-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-salon-surface-container-low border-b border-salon-outline-variant">
                  <th
                    scope="col"
                    className="w-1/4 px-6 py-4 font-label text-xs font-semibold text-salon-on-surface-variant uppercase tracking-[0.06em]"
                  >
                    Specification
                  </th>
                  {selectedWatches.map((w, idx) => (
                    <th
                      key={`${idx}-${w.id}`}
                      scope="col"
                      className="w-1/4 px-6 py-4 font-mono text-[13px] font-normal text-salon-primary"
                    >
                      {w.caliber} ({w.ref})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-salon-outline-variant">
                {SPEC_ROWS.map((row) => {
                  const values = selectedWatches.map((w) => row.getValue(w));
                  const allSame = values.every((v) => v === values[0]);
                  const dimmed = diffOnly && allSame;
                  const highlighted = diffOnly && !allSame;

                  return (
                    <Fragment key={row.label}>
                      {row.section && (
                        <tr className="bg-salon-surface-container-low/60">
                          <td
                            colSpan={4}
                            className="px-6 py-2.5 font-label text-xs font-semibold text-salon-secondary uppercase tracking-[0.08em]"
                          >
                            {row.section}
                          </td>
                        </tr>
                      )}
                      <tr
                        className={`transition-opacity duration-150 ${
                          dimmed ? 'opacity-35' : 'opacity-100'
                        } ${highlighted ? 'bg-salon-surface-variant/35' : ''}`}
                      >
                        <th
                          scope="row"
                          className="px-6 py-4 font-label text-xs font-semibold text-salon-on-surface-variant"
                        >
                          {row.label}
                        </th>
                        {selectedWatches.map((w, idx) => {
                          const pct = row.bar
                            ? Math.min(
                                100,
                                Math.round((row.bar.value(w) / row.bar.max) * 100)
                              )
                            : null;
                          return (
                            <td
                              key={`${idx}-${w.id}-${row.label}`}
                              className={`px-6 py-4 text-salon-on-surface ${
                                row.mono
                                  ? 'font-mono text-[13px] tabular-nums'
                                  : 'font-body text-sm'
                              }`}
                            >
                              <div>{values[idx]}</div>
                              {pct !== null && (
                                <div className="mt-1.5 w-full h-1.5 rounded-full bg-salon-surface-container overflow-hidden">
                                  <div
                                    className="h-full bg-salon-primary rounded-full transition-all duration-300"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Caliber Architecture Notes Strip */}
        <div className="flex flex-col gap-4">
          <h2 className="font-headline text-2xl font-bold text-salon-on-surface">
            Archival Caliber Notes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {selectedWatches.map((w, idx) => (
              <article
                key={`note-${idx}-${w.id}`}
                className="bg-salon-surface-container-low border border-salon-outline-variant rounded-sm p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] text-salon-primary">
                      {w.caliber}
                    </span>
                    <span className="font-mono text-[13px] text-salon-on-surface-variant tabular-nums">
                      {w.ref}
                    </span>
                  </div>
                  <h3 className="font-headline text-xl font-semibold text-salon-on-surface leading-snug">
                    {w.maker} {w.model}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-salon-on-surface-variant text-pretty mt-1">
                    {w.caliberNotes}
                  </p>
                </div>
                <div className="pt-3 border-t border-salon-outline-variant flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] text-salon-secondary">
                    {w.movement}
                  </span>
                  <button
                    type="button"
                    onClick={() => onViewInCatalogue(w)}
                    className="font-label text-xs font-semibold text-salon-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salon-primary rounded-sm whitespace-nowrap"
                  >
                    View in Catalogue
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
