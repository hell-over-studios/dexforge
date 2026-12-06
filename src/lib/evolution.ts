/**
 * Evolution family helpers (T5.3, #71). Pure: they read the `evolution.family`
 * already in each game's static dataset and never fetch anything.
 *
 * - `triggerLabel` turns a PokeAPI trigger (+ level / item / friendship) into a
 *   short localized phrase: "Nv. 16", "Piedra Solar", "Intercambio con Roca del Rey".
 * - `evolutionStages` lays the family out stage by stage for the drawer strip.
 * - `preEvolutionHint` answers "this species has no encounters: what do I
 *   evolve to get it?" with the nearest pre-evolution that is in this game.
 */
import type { EvolutionStep, EvolutionTarget, GamePokemon, LocalizedText } from './data-schema';
import type { Lang } from './i18n';

/** Evolution items used across the supported games (ES official names). */
const ITEM_NAMES: Record<string, LocalizedText> = {
  'fire-stone': { es: 'Piedra Fuego', en: 'Fire Stone' },
  'water-stone': { es: 'Piedra Agua', en: 'Water Stone' },
  'thunder-stone': { es: 'Piedra Trueno', en: 'Thunder Stone' },
  'leaf-stone': { es: 'Piedra Hoja', en: 'Leaf Stone' },
  'moon-stone': { es: 'Piedra Lunar', en: 'Moon Stone' },
  'sun-stone': { es: 'Piedra Solar', en: 'Sun Stone' },
  'shiny-stone': { es: 'Piedra Día', en: 'Shiny Stone' },
  'dusk-stone': { es: 'Piedra Noche', en: 'Dusk Stone' },
  'dawn-stone': { es: 'Piedra Alba', en: 'Dawn Stone' },
  'ice-stone': { es: 'Piedra Hielo', en: 'Ice Stone' },
  'kings-rock': { es: 'Roca del Rey', en: "King's Rock" },
  'metal-coat': { es: 'Revestimiento Metálico', en: 'Metal Coat' },
  'dragon-scale': { es: 'Escama Dragón', en: 'Dragon Scale' },
  'up-grade': { es: 'Mejora', en: 'Up-Grade' },
  'deep-sea-tooth': { es: 'Diente Marino', en: 'Deep Sea Tooth' },
  'deep-sea-scale': { es: 'Escama Marina', en: 'Deep Sea Scale' },
  'razor-claw': { es: 'Garra Afilada', en: 'Razor Claw' },
  'razor-fang': { es: 'Colmillo Agudo', en: 'Razor Fang' },
  'oval-stone': { es: 'Piedra Oval', en: 'Oval Stone' },
  protector: { es: 'Protector', en: 'Protector' },
  electirizer: { es: 'Electrizador', en: 'Electirizer' },
  magmarizer: { es: 'Magmatizador', en: 'Magmarizer' },
  'dubious-disc': { es: 'Disco Extraño', en: 'Dubious Disc' },
  'reaper-cloth': { es: 'Tela Terrible', en: 'Reaper Cloth' },
  'prism-scale': { es: 'Escama Bella', en: 'Prism Scale' },
  'black-augurite': { es: 'Mineral Negro', en: 'Black Augurite' },
  'peat-block': { es: 'Bloque de Turba', en: 'Peat Block' },
  'sweet-apple': { es: 'Manzana Dulce', en: 'Sweet Apple' },
  'tart-apple': { es: 'Manzana Ácida', en: 'Tart Apple' },
  'syrupy-apple': { es: 'Manzana Melosa', en: 'Syrupy Apple' },
  'cracked-pot': { es: 'Tetera Agrietada', en: 'Cracked Pot' },
  'metal-alloy': { es: 'Aleación Metálica', en: 'Metal Alloy' },
  'unremarkable-teacup': { es: 'Cuenco Mediocre', en: 'Unremarkable Teacup' },
  'auspicious-armor': { es: 'Armadura Auspiciosa', en: 'Auspicious Armor' },
  'malicious-armor': { es: 'Armadura Maldita', en: 'Malicious Armor' },
};

const titleCase = (slug: string) =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

export const itemName = (slug: string, lang: Lang): string =>
  ITEM_NAMES[slug]?.[lang] ?? titleCase(slug);

/** Short localized description of how this evolution happens. */
export function triggerLabel(target: EvolutionTarget, lang: Lang): string {
  const es = lang === 'es';
  switch (target.trigger) {
    case 'level-up':
      if (target.minLevel != null) return es ? `Nv. ${target.minLevel}` : `Lv. ${target.minLevel}`;
      if (target.friendship != null) return es ? 'Por amistad' : 'Friendship';
      if (target.item)
        return es
          ? `Subir nivel con ${itemName(target.item, lang)}`
          : `Level up holding ${itemName(target.item, lang)}`;
      return es ? 'Subir de nivel (condición especial)' : 'Level up (special condition)';
    case 'use-item':
      return target.item ? itemName(target.item, lang) : es ? 'Usar un objeto' : 'Use an item';
    case 'trade':
      if (target.item) {
        return es
          ? `Intercambio con ${itemName(target.item, lang)}`
          : `Trade holding ${itemName(target.item, lang)}`;
      }
      return es ? 'Intercambio' : 'Trade';
    default:
      return es ? 'Condición especial' : 'Special condition';
  }
}

export interface EvolutionNode {
  id: number;
  slug: string;
  /** how this species is reached from the previous stage (null for the root) */
  via: EvolutionTarget | null;
}

/**
 * Family laid out by stage: [[root], [stage 2…], [stage 3…]]. Branches
 * (Gloom → Vileplume / Bellossom) share a stage.
 */
export function evolutionStages(family: readonly EvolutionStep[]): EvolutionNode[][] {
  if (family.length === 0) return [];
  const targets = new Set(family.flatMap((s) => s.evolvesInto.map((t) => t.slug)));
  const bySlug = new Map(family.map((s) => [s.slug, s]));
  const root = family.find((s) => !targets.has(s.slug)) ?? family[0];
  const stages: EvolutionNode[][] = [[{ id: root.id, slug: root.slug, via: null }]];
  const seen = new Set([root.slug]);
  for (;;) {
    const next: EvolutionNode[] = [];
    for (const node of stages[stages.length - 1]) {
      for (const t of bySlug.get(node.slug)?.evolvesInto ?? []) {
        if (seen.has(t.slug)) continue;
        seen.add(t.slug);
        next.push({ id: t.id, slug: t.slug, via: t });
      }
    }
    if (next.length === 0) return stages;
    stages.push(next);
  }
}

export interface PreEvolutionHint {
  /** the species to obtain (first one in the chain that has encounters) */
  from: GamePokemon;
  /** each evolution step from `from` up to the species asked about */
  steps: EvolutionTarget[];
}

/**
 * For a species with no encounters: walk back through its pre-evolutions and
 * return the nearest one that is in this game and can be obtained (it has
 * encounters), with the steps to evolve it. `null` when nothing in the chain
 * is obtainable in this game.
 */
export function preEvolutionHint(
  mon: GamePokemon,
  dex: readonly GamePokemon[],
): PreEvolutionHint | null {
  const family = mon.evolution?.family ?? [];
  const bySlug = new Map(dex.map((p) => [p.slug, p]));
  const steps: EvolutionTarget[] = [];
  let current = mon.slug;
  for (let guard = 0; guard < 4; guard++) {
    const parent = family.find((s) => s.evolvesInto.some((t) => t.slug === current));
    if (!parent) return null;
    steps.unshift(parent.evolvesInto.find((t) => t.slug === current)!);
    const inGame = bySlug.get(parent.slug);
    if (inGame && inGame.encounters.length > 0) return { from: inGame, steps };
    current = parent.slug;
  }
  return null;
}
