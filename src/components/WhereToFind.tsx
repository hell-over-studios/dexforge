/**
 * "Dónde encontrarlo" (T5.2, #73) inside the Pokémon sheet: a collapsible
 * block with a one-line summary, then the encounters grouped by how they are
 * obtained (wild, gifts, trades, statics, events). Version chips appear only
 * when an entry is not in every version of the game. With no encounters the
 * empty state explains which pre-evolution to get instead (T5.3, #71).
 * Reads only the already-loaded static dataset.
 */
import { useId, useMemo, useState } from 'react';
import type { GamePokemon } from '../lib/data-schema';
import {
  CATEGORY_LABELS,
  formatLevelRange,
  formatRate,
  groupEncounters,
  methodLabel,
  summarizeLocations,
  versionLabel,
} from '../lib/encounters';
import { preEvolutionHint, triggerLabel } from '../lib/evolution';
import type { Lang } from '../lib/i18n';

interface Props {
  mon: GamePokemon;
  dex: readonly GamePokemon[];
  versions: readonly string[];
  lang: Lang;
}

export default function WhereToFind({ mon, dex, versions, lang }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const sections = useMemo(
    () => groupEncounters(mon.encounters, versions),
    [mon.encounters, versions],
  );
  const hint = useMemo(
    () => (sections.length === 0 ? preEvolutionHint(mon, dex) : null),
    [sections, mon, dex],
  );
  const es = lang === 'es';
  const summary = summarizeLocations(sections, lang);
  const summaryText =
    sections.length === 0
      ? hint
        ? es
          ? `Solo por evolución, desde ${hint.from.name.es}`
          : `Only by evolving ${hint.from.name.en}`
        : es
          ? 'Sin datos de encuentro'
          : 'No encounter data'
      : [...summary.labels, ...(summary.more > 0 ? [`+${summary.more}`] : [])].join(' · ');

  return (
    <div className="mt-3 border-2 border-ink-950">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 bg-ember-300/50 px-3 py-2 text-left hover:bg-ember-300"
      >
        <span className="kicker text-xs text-ink-950">
          {es ? 'Dónde encontrarlo' : 'Where to find it'}
        </span>
        <span className="truncate text-xs text-ink-700">{summaryText}</span>
        <span aria-hidden="true" className="text-ink-950">
          {open ? '▴' : '▾'}
        </span>
      </button>

      {open ? (
        <div id={panelId} className="grid gap-3 border-t-2 border-ink-950 bg-paper-50 p-3">
          {sections.length === 0 ? (
            <div className="text-sm text-ink-800">
              <p>
                {es ? 'Sin datos de encuentro en este juego.' : 'No encounter data in this game.'}
              </p>
              {hint ? (
                <p className="mt-1">
                  <span className="mr-1 kicker text-[11px] text-magenta-600">
                    {es ? 'Solo por evolución' : 'Only by evolution'}
                  </span>
                  {es ? 'Consigue a ' : 'Get '}
                  <strong>{hint.from.name[lang]}</strong>
                  {es ? ' y evoluciónalo: ' : ' and evolve it: '}
                  {hint.steps.map((s) => triggerLabel(s, lang)).join(' → ')}.
                </p>
              ) : null}
            </div>
          ) : (
            sections.map((section) => (
              <section key={section.category} aria-label={CATEGORY_LABELS[section.category][lang]}>
                <h4 className="kicker text-[11px] text-magenta-600">
                  {CATEGORY_LABELS[section.category][lang]}
                </h4>
                <ul className="mt-1 grid gap-1.5">
                  {section.entries.map((entry, i) => {
                    const method = methodLabel(entry.method, lang);
                    const level = formatLevelRange(entry.minLevel, entry.maxLevel, lang);
                    const rate = formatRate(entry.rate);
                    return (
                      <li
                        key={i}
                        className="grid gap-1 border-l-4 border-ink-950 bg-paper-100 py-1 pr-2 pl-2 text-sm"
                      >
                        <span className="font-semibold text-ink-950">
                          {entry.location?.[lang] ?? entry.location?.en ?? '—'}
                          {entry.source === 'curated' ? (
                            <span className="ml-2 rounded-full border border-ink-950 bg-moss-300 px-1.5 kicker text-[10px] text-ink-950">
                              {es ? 'curado' : 'curated'}
                            </span>
                          ) : null}
                        </span>
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-700">
                          {method ? <span>{method}</span> : null}
                          {level ? <span>{level}</span> : null}
                          {rate ? <span>{rate}</span> : null}
                          {entry.versions?.map((v) => (
                            <span
                              key={v}
                              className="rounded-full border-2 border-ink-950 bg-ember-500 px-1.5 kicker text-[10px] text-ink-950"
                            >
                              {versionLabel(v, lang)}
                            </span>
                          ))}
                        </span>
                        {entry.notes ? (
                          <span className="text-xs text-ink-600">{entry.notes}</span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
