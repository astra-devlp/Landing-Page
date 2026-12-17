import { LANGS } from './i18n.models';
import TRANSLATION_KEYS from './translation-keys.json';
import { TRANSLATIONS } from './translations';

/** Every leaf path of an object, with array positions as numbers: "services.items.0.title". */
function keyPaths(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object') return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

/** Short, stable fingerprint of a text (FNV-1a), to pin long content without copying it here. */
function fingerprint(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `${text.length}:${(h >>> 0).toString(16)}`;
}

describe('TRANSLATIONS', () => {
  it('has a copy for every language in the switcher, in the same order', () => {
    expect(Object.keys(TRANSLATIONS)).toEqual(LANGS.map((option) => option.code));
  });

  it('keeps every key and text exactly as they were (fingerprint of the whole object)', () => {
    expect(fingerprint(JSON.stringify(TRANSLATIONS))).toBe('96449:d03b6f0e');
  });

  it('keeps every key of the Spanish copy, in order (translation-keys.json)', () => {
    expect(keyPaths(TRANSLATIONS.es)).toEqual(TRANSLATION_KEYS);
  });

  it.each(LANGS.map((option) => option.code))(
    'has exactly the same keys in %s as in es',
    (lang) => {
      expect([...keyPaths(TRANSLATIONS[lang])].sort()).toEqual([...TRANSLATION_KEYS].sort());
    },
  );

  it('keeps the key order of en equal to es; pt only swaps hero.body and hero.catalogTitle', () => {
    expect(keyPaths(TRANSLATIONS.en)).toEqual(TRANSLATION_KEYS);
    const pt = keyPaths(TRANSLATIONS.pt);
    const swapped = TRANSLATION_KEYS.indexOf('hero.body');
    expect(pt.slice(swapped, swapped + 2)).toEqual(['hero.catalogTitle', 'hero.body']);
  });
});
