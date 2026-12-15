import { expect, test } from 'vitest';
import { terms } from '../lib/learning.ts';
import { termAnchor, termSearchText } from '../lib/topics.ts';
import { termSearch } from '../lib/term-search.ts';

function results(query, lang = 'en') {
  const search = termSearch(query, lang);
  const hits = terms.filter(search.matches);
  return {
    hits: hits.map((term) => term.id),
    exact: hits.filter(search.exact).map((term) => term.id),
  };
}

test('Acoustics and musical form have separate searchable periods and permanent links', () => {
  const wave = terms.find((term) => term.id === 'Period');
  const form = terms.find((term) => term.id === 'Musical period');
  expect(wave.lesson).toBe('sound');
  expect(form.lesson).toBe('song-form');
  expect(termAnchor(wave)).toBe('Period');
  expect(termAnchor(form)).toBe('Musical%20period');
  for (const lang of ['en', 'ru', 'de']) {
    for (const article of [wave, form]) {
      expect(results(article.title[lang], lang).exact).toEqual([article.id]);
    }
  }
  expect(new Set(terms.map(termAnchor)).size).toBe(terms.length);
});

test('Generalbass keeps both the notation and the accompaniment practice discoverable', () => {
  const found = results('Generalbass', 'de');
  expect(found.exact).toContain('Figured bass');
  expect(found.exact).toContain('concept-821');
  expect(results('Generalbasspraxis', 'de').exact).toEqual(['concept-821']);
});

test.each([
  ['en', '4–3 motion', 'concept-828'],
  ['ru', 'Fourth to third (4–3)', 'concept-828'],
  ['ru', '  BASS   CLEF  ', 'Bass clef'],
  ['de', 'ступень 0', 'Scala degree'],
  ['ru', 'Scala-Index', 'Scala degree'],
  ['de', 'высота звука', 'Pitch'],
  ['en', 'Stimmführung', 'Voice leading'],
  ['ru', 'crotchet', 'Duration names and aliases'],
  ['de', 'лига продления', 'Tie'],
  ['ru', 'Hearing range', 'Safe listening'],
  ['en', 'ПЕРЕЧЕРКНУТЫЙ МОРДЕНТ', 'Mordent'],
  ['en', 'перечёркнутый мордент', 'Mordent'],
  ['de', 'ВЫСОТА ЗВУКА', 'Pitch'],
  ['ru', 'U\u0308berbindung', 'Tie'],
  ['ru', 'Ueberbindung', 'Tie'],
  ['en', 'Tonhohe', 'Pitch'],
  ['en', 'Tonhoehe', 'Pitch'],
  ['ru', 'weisse Tasten', 'Piano keyboard'],
  ['de', 'piu mosso', 'Tempo changes and agogics'],
  ['en', '12‑TET', 'Equal temperament'],
  ['de', '12 tet', 'Equal temperament'],
  ['en', 'vysota zvuka', 'Pitch'],
  ['en', 'skripichnyy klyuch', 'Treble clef'],
  ['de', 'skripichnyi klyuch', 'Treble clef'],
  ['de', 'chyornye klavishi', 'Piano keyboard'],
  ['en', 'perecherknutyi mordent', 'Mordent'],
  ['en', 'chernye klavishi', 'Piano keyboard'],
  ['ru', 'dubl-bemol', 'Double flat'],
  ['de', 'реприза', 'repeat sign'],
  ['de', 'repriza', 'repeat sign'],
])(
  'The %s interface finds “%s” as an exact headword or alias',
  (lang, query, expected) => {
    expect(results(query, lang).exact).toContain(expected);
  },
);

test('A foreign headword does not change the interface copy or the stable anchor', () => {
  const search = termSearch('Stimmfuehrung', 'ru');
  const found = terms.filter(search.matches).find(search.exact);
  expect(found.title.ru).toBe('Голосоведение');
  expect(termAnchor(found)).toBe('Voice%20leading');
  expect(termSearchText(found, 'ru')).not.toContain('stimmführung');
  expect(termSearchText(found, 'de')).toContain('stimmführung');
  expect(results('высота звука', 'de').exact).toContain('Pitch');
  expect(results('druckänder', 'en').hits).not.toContain('Pitch');
});

test('Definition text is searchable only in the current language, separately from names and aliases', () => {
  const term = {
    id: 'editorial',
    title: { en: 'Number', ru: 'Номер', de: 'Nummer' },
    aliases: { en: 'first; second', ru: 'первый; второй', de: 'erste; zweite' },
    body: { en: 'An example', ru: 'Отдельный пример', de: 'Ein Beispiel' },
  };
  expect(termSearch('отдельный', 'ru').matches(term)).toBe(true);
  expect(termSearch('отдельный', 'de').matches(term)).toBe(false);
  expect(termSearch('example', 'en').matches(term)).toBe(true);
  expect(termSearch('example', 'en').exact(term)).toBe(false);
  expect(termSearch('erSTE', 'en').matches(term)).toBe(true);
  expect(termSearch('first second', 'en').matches(term)).toBe(false);
  expect(termSearch('number первый', 'en').matches(term)).toBe(false);
  expect(termSearch('[[', 'ru').matches(term)).toBe(false);
});

test('Whitespace lists the whole catalogue. Punctuation and invalid patterns remain literal', () => {
  expect(results('  \t\n  ').hits).toEqual(terms.map((term) => term.id));
  expect(results('  ').exact).toEqual([]);
  expect(results('.*[?').hits).toEqual([]);
  expect(results('zzzz'.repeat(1000)).hits).toEqual([]);
  expect(results('равномерный строи').exact).toEqual([]);
});

test.each([
  ['#', 'Sharp'],
  ['♯', 'Sharp'],
  ['♭', 'Flat'],
  ['♮', 'Natural'],
  ['##', 'Double sharp'],
  ['♯♯', 'Double sharp'],
  ['𝄪', 'Double sharp'],
  ['♭♭', 'Double flat'],
  ['𝄫', 'Double flat'],
])('A sign %s opens its dedicated article', (query, expected) => {
  expect(results(query, 'de').exact).toEqual([expected]);
});

test('Letter plus accidental finds the example and the sign. A lone letter and a level unit are not flat signs', () => {
  for (const q of ['G#', 'G♯', 'g sharp', 'G-sharp']) {
    expect(results(q).hits).toEqual(
      expect.arrayContaining(['Raised degree', 'Sharp']),
    );
    expect(results(q).hits).not.toContain('Flat');
  }
  for (const q of ['Eb', 'E♭', 'E flat', 'E–flat']) {
    expect(results(q).hits).toEqual(
      expect.arrayContaining(['Lowered degree', 'Flat']),
    );
    expect(results(q).hits).not.toContain('Sharp');
  }
  expect(results('Bb').hits).toContain('Pitch-name systems');
  expect(results('C##4').hits).toContain('Double sharp');
  expect(results('Abb4').hits).toContain('Double flat');
  expect(results('D♮').hits).toContain('Natural');
  expect(results('Db').hits).toContain('Flat');
  expect(results('B').exact).not.toContain('Flat');
  expect(results('dB').hits).not.toContain('Flat');
});

test('The two meanings of Pause stay separate. Takt and Taktstrich keep their own articles', () => {
  for (const [lang, preferred] of [
    ['de', 'Rest'],
    ['en', 'Fermata'],
    ['ru', 'Rest'],
  ]) {
    const found = results('Pause', lang);
    expect(found.hits).toEqual(expect.arrayContaining(['Rest', 'Fermata']));
    expect(found.exact).toEqual([preferred]);
  }
  expect(results('hold').exact).toEqual(['Fermata']);
  expect(results('Takt', 'en').exact).toEqual(['Bar']);
  expect(results('Taktstrich', 'ru').exact).toEqual(['Barline']);
  expect(results('piano').hits).toEqual(
    expect.arrayContaining(['piano (p)', 'Piano keyboard']),
  );
  expect(results('octave', 'de').exact).toEqual(['Octave']);
  expect(results('octave', 'ru').hits).toContain('Octave register');
});

test('Duplicate visible headwords retain separate matches, even after an unrelated query', () => {
  const [first, second] = ['one', 'two'].map((id) => ({
    id,
    title: { en: 'Term', ru: 'Термин', de: 'Begriff' },
    body: { en: id, ru: id, de: id },
  }));
  const search = termSearch('термин', 'en');
  expect([first, second].filter(search.matches).map(termAnchor)).toEqual([
    'one',
    'two',
  ]);
  expect([first, second].filter(termSearch('one', 'en').matches)).toEqual([
    first,
  ]);
  expect([first, second].filter(search.exact)).toEqual([first, second]);
});
