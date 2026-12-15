import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const views = ['guitar', 'lute', 'organ', 'jianpu', 'drawing'] as const;
export type View = (typeof views)[number];
export const names: Record<View, LocalText> = {
  guitar: t('Guitar TAB', 'Гитарная табулатура', 'Gitarren-TAB'),
  lute: t(
    'French lute tab',
    'Французская лютневая табулатура',
    'Französische Lautentabulatur',
  ),
  organ: t(
    'German organ letters',
    'Немецкая органная запись',
    'Deutsche Orgelbuchstaben',
  ),
  jianpu: t('Jianpu', 'Цзяньпу', 'Jianpu'),
  drawing: t('Graphic score', 'Графическая партитура', 'Grafische Partitur'),
};
export const patterns = [
  [0, 1, 2, 1],
  [2, 0, 1, 0],
  [1, 2, 0, 1],
] as const;
const signs: Record<View, readonly string[]> = {
  guitar: ['3', '5', '7'],
  lute: ['a', 'c', 'e'],
  organ: ['g', 'a', 'h'],
  jianpu: ['1', '2', '3'],
  drawing: ['L', 'M', 'H'],
};
export const heights = [
  t('Low', 'Низко', 'Tief'),
  t('Middle', 'Середина', 'Mitte'),
  t('High', 'Высоко', 'Hoch'),
];

const pitches: Record<number, LocalText> = {
  60: t('C4', '[[до]] первой октавы', 'c′'),
  62: t('D4', '[[ре]] первой октавы', 'd′'),
  64: t('E4', '[[ми]] первой октавы', 'e′'),
  67: t('G4', '[[соль]] первой октавы', 'g′'),
  69: t('A4', '[[ля]] первой октавы', 'a′'),
  71: t('B4', '[[си]] первой октавы', 'h′'),
  74: t('D5', '[[ре]] второй октавы', 'd″'),
};
export function tone(n: number): LocalText {
  if (!Object.hasOwn(pitches, n))
    throw new RangeError('Outside the reading palette');
  return pitches[n];
}

export function line(midis: readonly number[]): LocalText {
  const notes = midis.map(tone);
  return t(
    notes.map((n) => n.en).join(' – '),
    notes.map((n) => n.ruMarkup).join(' – '),
    notes.map((n) => n.de).join(' – '),
  );
}

function checkLevels(levels: readonly number[]) {
  if (levels.length !== 4 || !levels.every((l) => [0, 1, 2].includes(l)))
    throw new RangeError('Choose a height on each of four beats');
}

export function draw(levels: readonly number[], wide: boolean) {
  checkLevels(levels);
  const palette = wide ? [64, 69, 74] : [67, 69, 71];
  return levels.map((l) => palette[l]);
}

export function reading(
  view: View,
  phrase: number | readonly number[],
  moved: boolean,
) {
  if (
    !views.includes(view) ||
    (typeof phrase === 'number' &&
      (!Number.isInteger(phrase) || phrase < 0 || phrase >= patterns.length))
  )
    throw new RangeError('Invalid reading example');
  const levels = typeof phrase === 'number' ? patterns[phrase] : phrase;
  checkLevels(levels);
  const palette = view === 'jianpu' && moved ? [60, 62, 64] : [67, 69, 71];
  const symbols = levels.map((l) => signs[view][l]);
  return { levels, palette, symbols, midis: levels.map((l) => palette[l]) };
}

export function readingStep(
  label: LocalText,
  midis: readonly number[],
): ListenStep {
  if (midis.length !== 4 || !midis.every((n) => Object.hasOwn(pitches, n)))
    throw new RangeError('Four pitches from the reading palette required');
  return { label, midis: [...midis], wave: 'sine', pulses: [2, 2, 2, 2] };
}

export const tablatureListening: readonly ListenStep[] = [
  readingStep(
    t('Shared phrase', 'Общая фраза', 'Gemeinsame Phrase'),
    reading('guitar', 0, false).midis,
  ),
  readingStep(
    t('Jianpu with 1 = C', 'Цзяньпу с 1 = C', 'Jianpu mit 1 = C'),
    reading('jianpu', 0, true).midis,
  ),
  readingStep(
    t('Wider contour', 'Широкий рисунок', 'Weitere Kontur'),
    draw(patterns[0], true),
  ),
];

function solve(
  prompt: LocalText,
  hints: [LocalText, LocalText],
  choices: [LocalText, LocalText][],
  answer: number,
): StudyQuestion {
  return {
    prompt,
    hints,
    options: choices.map(([label, feedback]) => ({ label, feedback })),
    answer,
  };
}

const instructions: Record<View, LocalText> = {
  guitar: t(
    'First guitar string, open E4. Fret numbers',
    'Первая струна гитары, открытая [[ми]] первой октавы. Номера ладов',
    'Erste Gitarrensaite, leer e′. Bundnummern',
  ),
  lute: t(
    'First course in G4. French letters',
    'Первый хор лютни в [[соль]] первой октавы. Французские буквы',
    'Erster Lautenchor in g′. Französische Buchstaben',
  ),
  organ: t(
    'New German organ tablature. One overline on each letter',
    'Новая немецкая органная табулатура. Одна черта над каждой буквой',
    'Neue deutsche Orgeltabulatur. Ein Strich über jedem Buchstaben',
  ),
  jianpu: t(
    'Jianpu, 1 = G4, major scale',
    'Цзяньпу, 1 = G, мажор, начало в первой октаве',
    'Jianpu, 1 = g′, Dur',
  ),
  drawing: t(
    'Graphic legend from low to high, G4, A4, B4',
    'Графика снизу вверх, [[соль]], [[ля]], [[си]] первой октавы',
    'Grafik von unten nach oben, g′, a′, h′',
  ),
};
export const explanations: Record<View, LocalText> = {
  guitar: t(
    'One fret adds a semitone. From E4, frets 3, 5 and 7 give G4, A4 and B4.',
    'Один лад прибавляет полутон. От [[ми]] первой октавы лады 3, 5 и 7 дают [[соль]], [[ля]] и [[си]] той же октавы.',
    'Ein Bund erhöht um einen Halbton. Von e′ aus ergeben die Bünde 3, 5 und 7 die Töne g′, a′ und h′.',
  ),
  lute: t(
    'On the upper line a is open G4. The letters c and e stop frets 2 and 4 for A4 and B4.',
    'На верхней линии a означает открытую [[соль]] первой октавы. Буквы c и e дают лады 2 и 4, то есть [[ля]] и [[си]] первой октавы.',
    'Auf der oberen Linie bedeutet a das leere g′. Die Buchstaben c und e stehen für Bund 2 und 4, also a′ und h′.',
  ),
  organ: t(
    'Here g, a and h with one overline mean G4, A4 and B4. The letter b would lower the last pitch by a semitone.',
    'Здесь g, a и h с одной чертой означают [[соль]], [[ля]] и [[си]] первой октавы. Буква b дала бы [[си-бемоль]].',
    'Hier bedeuten g, a und h mit einem Strich g′, a′ und h′. Der Buchstabe b ergäbe b′.',
  ),
  jianpu: t(
    'With 1 = G, degrees 1, 2 and 3 of our major scale sound G, A and B.',
    'При 1 = G ступени 1, 2 и 3 нашего мажора звучат как [[соль]], [[ля]] и [[си]].',
    'Mit 1 = G ergeben die Durstufen 1, 2 und 3 die Töne G, A und H.',
  ),
  drawing: t(
    'For this reading use G4, A4 and B4 in ascending order. Other palettes can fit the same contour.',
    'В этом прочтении снизу вверх идут [[соль]], [[ля]] и [[си]] первой октавы. С тем же рисунком возможны другие наборы высот.',
    'In dieser Lesart stehen g′, a′ und h′ von unten nach oben. Dieselbe Kontur erlaubt andere Tonvorräte.',
  ),
};
const prompts = t(
  'Which four pitches result?',
  'Какие четыре звука получатся?',
  'Welche vier Töne ergeben sich?',
);

function decode(view: View, index: number) {
  const item = reading(view, index, false);
  const intro = instructions[view];
  function row(lang: 'en' | 'ru' | 'de') {
    const tokens =
      view === 'drawing'
        ? item.levels.map((l) => heights[l][lang])
        : item.symbols;
    return tokens.join(' · ');
  }
  const next = item.midis.map((m, i) =>
    i === 1 ? item.palette[(item.levels[i] + 1) % 3] : m,
  );
  const other = item.midis.map((m, i) =>
    i === 3 ? item.palette[(item.levels[i] + 2) % 3] : m,
  );
  const good: [LocalText, LocalText] = [line(item.midis), explanations[view]];
  const wrong = (
    pitches: readonly number[],
    beat: number,
  ): [LocalText, LocalText] => [
    line(pitches),
    t(
      `Check beat ${beat} again. ` + explanations[view].en,
      `Сверьте знак на доле ${beat}. ` + explanations[view].ruMarkup,
      `Prüfe Schlag ${beat}. ` + explanations[view].de,
    ),
  ];
  const options = [wrong(next, 2), wrong(other, 4)];
  const position = (index + views.indexOf(view)) % 3;
  options.splice(position, 0, good);
  return solve(
    t(
      `${intro.en} · ${row('en')}. ${prompts.en}`,
      `${intro.ruMarkup ?? intro.ru} · ${row('ru')}. ${prompts.ru}`,
      `${intro.de} · ${row('de')}. ${prompts.de}`,
    ),
    [
      t(
        'Read one mark per beat. Check the second and fourth against the legend.',
        'Читайте по знаку на долю. Сверьте вторую и четвёртую с легендой.',
        'Lies ein Zeichen pro Schlag. Prüfe Schlag zwei und vier mit der Legende.',
      ),
      explanations[view],
    ],
    options,
    position,
  );
}

const context = [
  solve(
    t(
      'Why does the same top line not identify the highest course in every Renaissance lute book?',
      'Почему верхняя линия не всегда обозначает самый высокий хор ренессансной лютни?',
      'Warum bezeichnet die oberste Linie nicht in jedem Lautenbuch der Renaissance den höchsten Chor?',
    ),
    [
      t(
        'Find out which notation the book uses.',
        'Определите, какой системой пользуется книга.',
        'Prüfe das verwendete System.',
      ),
      t(
        'Compare French letters with the Italian numerical layout in this lesson.',
        'Сопоставьте французские буквы и итальянские цифры из урока.',
        'Vergleiche die französischen Buchstaben mit der italienischen Zahlenanordnung.',
      ),
    ],
    [
      [
        t(
          'A melody can only be written on the lowest line.',
          'Мелодия может идти только по нижней линии.',
          'Die Melodie steht immer ganz unten.',
        ),
        t(
          'A melody can move between courses. The layout identifies the course.',
          'Мелодия может переходить между хорами. Положение линии указывает хор.',
          'Eine Melodie kann den Chor wechseln. Die Linie bezeichnet den Chor.',
        ),
      ],
      [
        t(
          'The compared layouts reverse the course order.',
          'В этих системах порядок хоров противоположен.',
          'Die beiden Systeme ordnen die Chöre umgekehrt an.',
        ),
        t(
          'The French example puts the highest course at the top. The Italian example puts it at the bottom.',
          'Во французском примере высокий хор сверху, в итальянском снизу.',
          'Im französischen Beispiel steht der höchste Chor oben, im italienischen unten.',
        ),
      ],
      [
        t(
          'The line names a finger.',
          'Линия называет палец.',
          'Die Linie bezeichnet einen Finger.',
        ),
        t(
          'A course and a finger are separate choices.',
          'Хор и палец — разные параметры.',
          'Chor und Finger sind verschiedene Angaben.',
        ),
      ],
    ],
    1,
  ),
  solve(
    t(
      'In our jianpu exercise change 1 = G to 1 = C, keeping 1 2 3 2 in the same written rhythm. What changes?',
      'В нашем опыте цзяньпу смените 1 = G на 1 = C, сохранив 1 2 3 2 и ритм. Что изменится?',
      'Ändere in unserem Jianpu-Beispiel 1 = G in 1 = C und behalte 1 2 3 2 und den Rhythmus bei. Was ändert sich?',
    ),
    [
      t(
        'The digits give scale degrees.',
        'Цифры показывают ступени.',
        'Die Zahlen bezeichnen Tonstufen.',
      ),
      t(
        'Start the same major-scale pattern on the new first degree.',
        'Начните тот же мажорный рисунок от новой первой ступени.',
        'Beginne dasselbe Durmuster auf der neuen ersten Stufe.',
      ),
    ],
    [
      [
        t(
          'The sounding pitches.',
          'Звучащие высоты.',
          'Die klingenden Tonhöhen.',
        ),
        t(
          'The exercise now gives C4, D4, E4, D4. The contour and beat count stay the same.',
          'Теперь звучат [[до]], [[ре]], [[ми]], [[ре]] первой октавы. Рисунок и число долей прежние.',
          'Jetzt erklingen c′, d′, e′, d′. Kontur und Schlagzahl bleiben gleich.',
        ),
      ],
      [
        t(
          'The number of beats doubles.',
          'Число долей удвоится.',
          'Die Schlagzahl verdoppelt sich.',
        ),
        t(
          'The key marking changes no duration signs.',
          'Смена опоры не меняет знаков длительности.',
          'Die Tonartangabe ändert keine Dauerzeichen.',
        ),
      ],
      [
        t(
          'The digits now count frets.',
          'Цифры теперь обозначают лады.',
          'Die Zahlen zählen jetzt Bünde.',
        ),
        t(
          'This is still the ensemble’s numbered notation.',
          'Здесь по-прежнему принята цифровая запись ансамбля.',
          'Es bleibt die Zahlennotation des Ensembles.',
        ),
      ],
    ],
    0,
  ),
  solve(
    t(
      'A player sees an unfamiliar instrument-specific sign beside a jianpu number. What should the ensemble establish?',
      'Рядом с цифрой цзяньпу стоит незнакомый инструментальный знак. Что стоит выяснить ансамблю?',
      'Neben einer Jianpu-Zahl steht ein unbekanntes Instrumentenzeichen. Was sollte das Ensemble klären?',
    ),
    [
      t(
        'A degree alone says little about the playing technique.',
        'По ступени трудно определить приём игры.',
        'Die Tonstufe verrät wenig über die Spieltechnik.',
      ),
      t(
        'Recall what the ANU ensemble explains to its new players.',
        'Вспомните, что объясняют новичкам в ансамбле ANU.',
        'Denke an die Erläuterungen des ANU-Ensembles für neue Mitglieder.',
      ),
    ],
    [
      [
        t(
          'It must always mean a louder note.',
          'Это обязательно усиление.',
          'Es bedeutet immer lauter.',
        ),
        t(
          'An unknown sign cannot by itself establish the intended dynamic.',
          'По незнакомому знаку нельзя уверенно определить динамику.',
          'Das unbekannte Zeichen allein legt keine Dynamik fest.',
        ),
      ],
      [
        t(
          'It can be ignored in all Chinese repertories.',
          'Его можно пропускать во всей китайской музыке.',
          'Es ist in jeder chinesischen Musik entbehrlich.',
        ),
        t(
          'One score cannot define the practice of all repertories.',
          'Одна партитура не определяет правила всех традиций.',
          'Eine Partitur bestimmt nicht die Praxis aller Repertoires.',
        ),
      ],
      [
        t(
          'Check that part’s legend and ask a player to demonstrate.',
          'Свериться с пояснениями к партии и попросить исполнителя показать приём.',
          'Die Legende der Stimme prüfen und um eine Vorführung bitten.',
        ),
        t(
          'The ensemble reports explaining extra signs to newcomers. Keep the local reading tied to that practice.',
          'В ансамбле объясняют дополнительные знаки новичкам. Уточняйте значение в контексте этой практики.',
          'Das Ensemble erläutert Zusatzzeichen für neue Mitglieder. Prüfe ihre Bedeutung in dieser Praxis.',
        ),
      ],
    ],
    2,
  ),
  solve(
    t(
      'Our graphic row goes low, middle, high, middle in four equal beats. Which other version fits?',
      'В нашей графике идут низкий, средний, высокий и средний звуки на четырёх равных долях. Какая ещё версия подойдёт?',
      'Unsere Grafik zeigt tief, mittel, hoch, mittel auf vier gleichen Schlägen. Welche weitere Fassung passt?',
    ),
    [
      t(
        'The same height must return to the same pitch.',
        'Одной высоте точки соответствует один и тот же звук.',
        'Gleiche Höhe führt zum selben Ton.',
      ),
      t(
        'Compare the second and fourth pitches and locate the highest.',
        'Сравните второй и четвёртый звуки и найдите самый высокий.',
        'Vergleiche den zweiten und vierten Ton und finde den höchsten.',
      ),
    ],
    [
      [
        line([64, 69, 74, 67]),
        t(
          'The last pitch differs from the second.',
          'Последний звук отличается от второго.',
          'Der letzte Ton unterscheidet sich vom zweiten.',
        ),
      ],
      [
        line([64, 69, 74, 69]),
        t(
          'The third tone is highest and the middle level returns. Exact intervals were open.',
          'Третий звук выше всех, затем возвращается средний. Точные интервалы можно выбирать.',
          'Der dritte Ton ist am höchsten und die Mitte kehrt zurück. Die genauen Intervalle waren frei.',
        ),
      ],
      [
        line([69, 67, 74, 67]),
        t(
          'The first move descends. The drawing asks for a rise.',
          'Первый ход идёт вниз. По рисунку нужен подъём.',
          'Der erste Schritt führt abwärts. Die Zeichnung verlangt einen Anstieg.',
        ),
      ],
    ],
    1,
  ),
  solve(
    t(
      'Two graphic scores use space differently. How do you decide how long an event lasts?',
      'В двух графических партитурах по-разному используется пространство. Как определить длительность события?',
      'Zwei grafische Partituren nutzen den Raum unterschiedlich. Wie bestimmst du die Dauer eines Ereignisses?',
    ),
    [
      t(
        'Check each composer’s instructions.',
        'Сверьтесь с указаниями каждого автора.',
        'Lies die Anweisungen zum jeweiligen Werk.',
      ),
      t(
        'Feldman describes the space of an event. Vitkauskaitė also gives times for pages.',
        'Фелдман описывает протяжённость знака. Виткаускайте указывает также время страниц.',
        'Feldman beschreibt die Ausdehnung eines Zeichens. Vitkauskaitė nennt auch Seitenzeiten.',
      ),
    ],
    [
      [
        t(
          'Use the stated time rule and agree on any remaining choices.',
          'Применить указанное правило времени и согласовать остальное.',
          'Die angegebene Zeitregel anwenden und offene Fragen absprechen.',
        ),
        t(
          'A page time can constrain the whole without fixing each attack.',
          'Время страницы ограничивает целое, оставляя выбор отдельных вступлений.',
          'Die Dauer einer Seite kann den Rahmen setzen, ohne alle Einsätze festzulegen.',
        ),
      ],
      [
        t(
          'Every centimetre always means one second.',
          'Сантиметр всегда равен секунде.',
          'Ein Zentimeter bedeutet immer eine Sekunde.',
        ),
        t(
          'Such a conversion needs an explicit rule.',
          'Для такого пересчёта нужно явное правило.',
          'Dafür bräuchtest du eine ausdrückliche Regel.',
        ),
      ],
      [
        t(
          'Every graphic score has completely free timing.',
          'У любой графической партитуры время полностью свободно.',
          'Jede grafische Partitur lässt die Zeit völlig offen.',
        ),
        t(
          'Both examples specify aspects of time.',
          'В обоих примерах есть указания времени.',
          'Beide Beispiele enthalten Zeitvorgaben.',
        ),
      ],
    ],
    0,
  ),
];

export function tablatureQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative question index');
  const step = index % 20;
  const part = Math.floor(step / 4);
  return step % 4 === 3
    ? context[part]
    : decode(views[(part + (step % 4)) % views.length], step % 4);
}
