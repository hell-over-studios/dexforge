/**
 * Evolution family strip (T5.3, #71) in the Pokémon sheet: every stage with
 * the trigger that reaches it, the current species highlighted, and species
 * that are not in this game's dex marked quietly.
 */
import type { GamePokemon } from '../lib/data-schema';
import { evolutionStages, triggerLabel } from '../lib/evolution';
import type { Lang } from '../lib/i18n';

interface Props {
  mon: GamePokemon;
  dex: readonly GamePokemon[];
  lang: Lang;
}

export default function EvolutionStrip({ mon, dex, lang }: Props) {
  const stages = evolutionStages(mon.evolution?.family ?? []);
  if (stages.length < 2) return null;
  const bySlug = new Map(dex.map((p) => [p.slug, p]));
  const es = lang === 'es';

  return (
    <div className="mt-3">
      <p className="kicker text-[11px] text-magenta-600">
        {es ? 'Familia evolutiva' : 'Evolution family'}
      </p>
      <ol
        className="mt-1.5 flex flex-wrap items-stretch gap-1.5"
        aria-label={es ? 'Familia evolutiva' : 'Evolution family'}
      >
        {stages.map((stage, si) => (
          <li key={si} className="flex items-stretch gap-1.5">
            {si > 0 ? (
              <span aria-hidden="true" className="self-center font-headline text-lg text-ink-500">
                →
              </span>
            ) : null}
            <ul className="grid gap-1">
              {stage.map((node) => {
                const inGame = bySlug.get(node.slug);
                const current = node.slug === mon.slug;
                const name = inGame?.name[lang] ?? node.slug;
                return (
                  <li
                    key={node.slug}
                    aria-current={current ? 'true' : undefined}
                    className={
                      'flex items-center gap-1.5 border-2 px-1.5 py-1 text-xs ' +
                      (current
                        ? 'border-ink-950 bg-ink-950 text-ember-500'
                        : inGame
                          ? 'border-ink-950 bg-paper-50 text-ink-950'
                          : 'border-dashed border-ink-950/40 bg-paper-100 text-ink-500')
                    }
                  >
                    {inGame?.sprites.official ? (
                      <img
                        src={inGame.sprites.official}
                        alt=""
                        aria-hidden="true"
                        width={28}
                        height={28}
                        loading="lazy"
                        className="size-7 [object-fit:contain]"
                      />
                    ) : null}
                    <span className="grid leading-tight">
                      <span className="font-semibold capitalize">{name}</span>
                      {node.via ? (
                        <span className={current ? 'text-paper-200' : 'text-ink-600'}>
                          {triggerLabel(node.via, lang)}
                        </span>
                      ) : null}
                      {!inGame ? (
                        <span className="text-[10px]">
                          {es ? 'no está en este juego' : 'not in this game'}
                        </span>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
