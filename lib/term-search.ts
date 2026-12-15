import type { Lang } from './client-store';
import type { LocalText } from './i18n';

type Term = {
  id: string;
  title: LocalText;
  body: LocalText;
  aliases?: LocalText;
};

const languages = ['en', 'ru', 'de'] as const;

// Input equivalents for the existing *articles*. A flat symbol may be
// typed as b after a pitch letter. A lone B is never rewritten as a flat.
const symbols = new Map([
  ['Sharp', '♯'],
  ['Flat', '♭'],
  ['Natural', '♮'],
  ['Double sharp', '𝄪'],
  ['Double flat', '𝄫'],
]);

// Keyboard-friendly equivalents for Russian headwords, not a spelling
// convention used for display, URLs or musical grading.
const roman: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'zh',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'kh',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'shch',
  ъ: '',
  ы: 'y',
  ь: '',
  э: 'e',
  ю: 'yu',
  я: 'ya',
};

function normalize(raw: string) {
  return raw
    .normalize('NFC')
    .toLowerCase()
    .replace(/[‐‑‒–—−-]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim()
    .replaceAll('#', '♯')
    .replaceAll('♯♯', '𝄪')
    .replaceAll('♭♭', '𝄫')
    .replaceAll('ß', 'ss');
}

// Remove Latin accents (più → piu), keeping Russian й distinct from и.
function fold(raw: string) {
  return raw
    .replaceAll('ё', 'е')
    .normalize('NFD')
    .replace(/(\p{Script=Latin})\p{M}+/gu, '$1')
    .normalize('NFC');
}

function spellings(raw: string, lang: Lang) {
  const name = normalize(raw);
  const variants = [fold(name)];
  if (lang === 'de') {
    variants.push(
      name.replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue'),
    );
  }
  if (lang === 'ru') {
    for (const form of [
      name,
      name.replaceAll('ё', 'е'),
      name.replaceAll('й', 'и'),
      name.replaceAll('ё', 'е').replaceAll('й', 'и'),
    ]) {
      variants.push(form.replace(/[а-яё]/gu, (char) => roman[char]));
    }
  }
  return variants;
}

function indexTerm(term: Term) {
  const names = new Set<string>();
  for (const lang of languages) {
    const aliases = term.aliases?.[lang].split(/[;,]/u) ?? [];
    for (const field of [term.title[lang], ...aliases]) {
      for (const name of spellings(field, lang)) names.add(name);
    }
  }
  const symbol = symbols.get(term.id);
  if (symbol) names.add(symbol);
  // English "pause" can also denote a fermata. German "Pause" is already
  // the headword of Rest. Both articles must survive this query.
  if (term.id === 'Fermata') {
    names.add('pause');
    names.add('hold');
  }
  if (term.id === 'repeat sign') {
    for (const name of spellings('реприза', 'ru')) names.add(name);
  }
  return {
    names,
    bodies: {
      en: fold(normalize(term.body.en)),
      ru: fold(normalize(term.body.ru)),
      de: fold(normalize(term.body.de)),
    },
  };
}

// The catalogue supplies immutable records. Cache only those records, never
// strings typed by a learner. Compare individual fields so a phrase cannot
// straddle the end of one alias and the beginning of another.
const index = new WeakMap<Term, ReturnType<typeof indexTerm>>();
function fields(term: Term) {
  let entry = index.get(term);
  if (!entry) {
    entry = indexTerm(term);
    index.set(term, entry);
  }
  return entry;
}

const accidental = new Map([
  ['sharp', '♯'],
  ['flat', '♭'],
  ['b', '♭'],
  ['bb', '𝄫'],
  ['double flat', '𝄫'],
  ['double sharp', '𝄪'],
]);

/**
 * Compile once per search, before filtering by topic and kind. Search names
 * and aliases across languages and definition prose in the reader's language.
 * The exact predicate picks an initial article without changing list order.
 */
export function termSearch(query: string, lang: Lang) {
  const input = fold(normalize(query));
  // dB in acoustics denotes a level unit. Db is a different query.
  const pitch =
    query.trim() === 'dB'
      ? null
      : /^([a-g]) ?(bb?|[♭♯♮𝄪𝄫]|(?:double )?(?:flat|sharp))(\d*)$/u.exec(input);
  const sign = pitch && (accidental.get(pitch[2]) ?? pitch[2]);
  const needle = pitch ? pitch[1] + sign + pitch[3] : input;
  const spelled =
    pitch && (sign === '♭' || sign === '♯')
      ? pitch[1] + (sign === '♭' ? ' flat' : ' sharp') + pitch[3]
      : null;
  const contains = (value: string) =>
    value.includes(needle) || (spelled !== null && value.includes(spelled));

  function matches(term: Term) {
    if (!needle) return true;
    const { names, bodies } = fields(term);
    if (sign && symbols.get(term.id) === sign) return true;
    for (const name of names) if (contains(name)) return true;
    return contains(bodies[lang]);
  }

  function exact(term: Term) {
    if (!needle) return false;
    if (needle === 'pause')
      return term.id === (lang === 'en' ? 'Fermata' : 'Rest');
    return fields(term).names.has(needle);
  }
  return { matches, exact };
}
