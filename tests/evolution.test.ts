/** T5.3 (#71): evolution family helpers over the real datasets. */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { GameData } from '../src/lib/data-schema';
import { evolutionStages, itemName, preEvolutionHint, triggerLabel } from '../src/lib/evolution';

const DATA = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'data');
const has = (id: string) => existsSync(path.join(DATA, `${id}.json`));
const load = (id: string) =>
  JSON.parse(readFileSync(path.join(DATA, `${id}.json`), 'utf-8')) as GameData;

describe('triggerLabel', () => {
  const base = { id: 1, slug: 'x', trigger: null, minLevel: null, item: null, friendship: null };
  it('localizes levels, items, friendship and trades', () => {
    expect(triggerLabel({ ...base, trigger: 'level-up', minLevel: 16 }, 'es')).toBe('Nv. 16');
    expect(triggerLabel({ ...base, trigger: 'level-up', minLevel: 16 }, 'en')).toBe('Lv. 16');
    expect(triggerLabel({ ...base, trigger: 'use-item', item: 'sun-stone' }, 'es')).toBe(
      'Piedra Solar',
    );
    expect(triggerLabel({ ...base, trigger: 'level-up', friendship: 220 }, 'es')).toBe(
      'Por amistad',
    );
    expect(triggerLabel({ ...base, trigger: 'trade', item: 'kings-rock' }, 'es')).toBe(
      'Intercambio con Roca del Rey',
    );
    expect(triggerLabel({ ...base, trigger: 'spin' }, 'en')).toBe('Special condition');
  });

  it('falls back to a readable item name', () => {
    expect(itemName('mystery-thing', 'es')).toBe('Mystery Thing');
  });
});

describe.skipIf(!has('emerald'))('Emerald families', () => {
  const em = load('emerald');
  const mon = (slug: string) => em.pokemon.find((p) => p.slug === slug)!;

  it('lays out branches as one stage', () => {
    const stages = evolutionStages(mon('gloom').evolution!.family);
    expect(stages.map((s) => s.map((n) => n.slug))).toEqual([
      ['oddish'],
      ['gloom'],
      ['vileplume', 'bellossom'],
    ]);
  });

  it('points an evolution-only species to its nearest obtainable pre-evolution', () => {
    const hint = preEvolutionHint(mon('bellossom'), em.pokemon)!;
    expect(hint.from.slug).toBe('gloom');
    expect(hint.steps.map((s) => triggerLabel(s, 'es'))).toEqual(['Piedra Solar']);

    const sceptile = preEvolutionHint(mon('sceptile'), em.pokemon)!;
    expect(sceptile.from.slug).toBe('treecko');
    expect(sceptile.steps.map((s) => triggerLabel(s, 'es'))).toEqual(['Nv. 16', 'Nv. 36']);
  });

  it('gives no hint for a base species', () => {
    expect(preEvolutionHint(mon('treecko'), em.pokemon)).toBeNull();
  });
});
