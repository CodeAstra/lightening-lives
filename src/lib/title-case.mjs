// Titles in title case (the user, 28 December 2026: "The Founders", "Precision Genetic Diagnostics").
// The rule alone, for the build (title-case-page.mjs) and the browser (enquire.js).

const SMALL = new Set('a an and as at but by for from in into nor of on or per than the to via with'.split(' '));
const TOKEN = /&#?\w+;|[\p{L}\p{N}™@][\p{L}\p{N}\p{M}™@'’]*(?:\.[\p{L}\p{N}]+)*/gu;
const HYPHEN = /[-‑]/;

// Each main word's first letter, and the first and last word of each sentence. A word that already
// has a capital (LitLife™, PCR, αThal), an address or an entity is left alone. Never changes the length.
export function titleCase(text) {
  const words = [...text.matchAll(TOKEN)].filter((m) => !m[0].startsWith('&') && /\p{L}/u.test(m[0]));
  const ends = (from, to) => /[.?!:|]/.test(text.slice(from, to));
  let out = text;
  words.forEach((m, i) => {
    const [word] = m;
    const next = words[i + 1];
    const first = i === 0 || ends(words[i - 1].index + words[i - 1][0].length, m.index);
    const after = text[m.index + word.length];
    const last = !next || ends(m.index + word.length, next.index) || after === ',' || (HYPHEN.test(text[m.index - 1]) && !HYPHEN.test(after));
    if (!/^[a-z]/.test(word) || /[\p{Lu}@.]/u.test(word) || (SMALL.has(word) && !first && !last)) return;
    out = out.slice(0, m.index) + word[0].toUpperCase() + out.slice(m.index + 1);
  });
  return out;
}
