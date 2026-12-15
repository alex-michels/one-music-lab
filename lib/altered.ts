import type { StudyQuestion } from './foundation-study';
import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import { pitchName, spellPattern, type SpelledPitch } from './notation';

export const voiceNames = [
  t('Bass', 'Бас', 'Bass'),
  t('Tenor', 'Тенор', 'Tenor'),
  t('Alto', 'Альт', 'Alt'),
  t('Soprano', 'Сопрано', 'Sopran'),
];
export const shifts = [
  t('Original', 'Исходная высота', 'Original'),
  t('Up a major second', 'Вверх на большую секунду', 'Große Sekunde aufwärts'),
  t('Up a perfect fourth', 'Вверх на чистую кварту', 'Reine Quarte aufwärts'),
];
type Shape = {
  label: LocalText;
  reason: LocalText;
  tone: string;
  minor: boolean;
  // Tones are ordered bass to soprano. The accented event is always the
  // penultimate chord, except in the delayed German resolution.
  chords: string[];
  focus: number;
  moving: number;
  alternatives: [number, number];
};
const augmented = 'Eb3 G3 Eb4 B4';
const neighbour = 'Eb3 G3 Eb4 C5';
const dominant = 'G2 D3 B3 G4';
const german = 'Ab2 Eb3 C4 F#4';
const complete = 'G2 B3 F4 D5';
const incompleteEnd = 'C3 C4 E4 C5';
const shapes: Shape[] = [
  {
    label: t(
      'Augmented dominant',
      'Увеличенная доминанта',
      'Übermäßige Dominante',
    ),
    reason: t(
      'The fifth of V rises chromatically, then continues up to the third of I. The bass moves down a fifth to the tonic.',
      'Квинта доминанты повышается и идёт ещё на полтона вверх к терции тоники. Бас спускается на квинту к тонике.',
      'Die Dominantquinte steigt chromatisch und geht einen weiteren Halbton aufwärts zur Tonikaterz. Der Bass fällt um eine Quinte zur Tonika.',
    ),
    tone: 'Ab',
    minor: false,
    chords: ['Eb3 G3 Eb4 Bb4', augmented, 'Ab2 Ab3 Eb4 C5'],
    focus: 1,
    moving: 3,
    alternatives: [1, 9],
  },
  {
    label: t(
      'Neighbor within the tonic',
      'Вспомогательный оборот на тонике',
      'Wechselton in der Tonika',
    ),
    reason: t(
      'Only the soprano moves. The root of the minor tonic dips a semitone and returns. The bass stays on its third. This supports an embellishment of i⁶.',
      'Движется только сопрано. Основной тон минорной тоники спускается на полтона и возвращается. Бас остаётся на её терции. Это поддерживает чтение как украшения i⁶.',
      'Nur der Sopran bewegt sich. Der Grundton der Molltonika sinkt um einen Halbton und kehrt zurück. Der Bass bleibt auf der Tonikaterz. Das spricht für eine Umspielung von i⁶.',
    ),
    tone: 'C',
    minor: true,
    chords: [neighbour, augmented, neighbour],
    focus: 1,
    moving: 1,
    alternatives: [0, 2],
  },
  {
    label: t(
      'Leading-tone seventh in first inversion',
      'Вводный септаккорд в первом обращении',
      'Leittonseptakkord in erster Umkehrung',
    ),
    reason: t(
      'The alto is the leading tone and rises a semitone. The tenor carries the diminished seventh and falls a semitone. The bass reaches the third of the minor tonic.',
      'Вводный тон в альте поднимается на полтона. Уменьшённая септима в теноре опускается на полтона. Бас приходит на терцию минорной тоники.',
      'Der Leitton im Alt steigt einen Halbton. Die verminderte Septime im Tenor fällt einen Halbton. Der Bass erreicht die Terz der Molltonika.',
    ),
    tone: 'C',
    minor: true,
    chords: ['D3 Ab3 B3 F4', 'Eb3 G3 C4 Eb4'],
    focus: 0,
    moving: 2,
    alternatives: [3, 13],
  },
  {
    label: t(
      'Leading-tone seventh in root position',
      'Вводный септаккорд в основном виде',
      'Leittonseptakkord in Grundstellung',
    ),
    reason: t(
      'The leading tone is now in the bass and rises a semitone. The alto carries the diminished seventh and falls a semitone. The new tonic is major.',
      'Теперь вводный тон в басу идёт на полтона вверх. Уменьшённая септима в альте идёт на полтона вниз. Новая тоника мажорная.',
      'Der Leitton im Bass steigt jetzt einen Halbton. Die verminderte Septime im Alt sinkt einen Halbton. Die neue Tonika ist in Dur.',
    ),
    tone: 'Eb',
    minor: false,
    chords: ['D3 Ab3 Cb4 F4', 'Eb3 G3 Bb3 Eb4'],
    focus: 0,
    moving: 2,
    alternatives: [2, 8],
  },
  {
    label: t(
      'Italian sixth to V',
      'Итальянская секста к V',
      'Italienische Sexte zur V',
    ),
    reason: t(
      'The outside voices expand to the dominant root in two octaves. The doubled tonic splits, tenor up to degree 2 and alto down to the leading tone.',
      'Крайние голоса расходятся к основному тону доминанты в разных октавах. От удвоенной тоники тенор идёт вверх на II ступень, альт вниз на вводный тон.',
      'Die Außenstimmen gehen zum Dominantgrundton in zwei Oktavlagen auseinander. Von der verdoppelten Tonika steigt der Tenor zur zweiten Stufe und der Alt fällt zum Leitton.',
    ),
    tone: 'C',
    minor: true,
    chords: ['Ab2 C3 C4 F#4', dominant],
    focus: 0,
    moving: 1,
    alternatives: [5, 6],
  },
  {
    label: t(
      'French sixth to V',
      'Французская секста к V',
      'Französische Sexte zur V',
    ),
    reason: t(
      'The outer voices each move a semitone outward. Degree 2 in the tenor stays in place as the fifth of V.',
      'Крайние голоса расходятся на полтона каждый. В теноре II ступень остаётся на месте и становится квинтой доминанты.',
      'Die Außenstimmen gehen je einen Halbton nach außen. Der Tenor hält die zweite Stufe als Quinte der Dominante.',
    ),
    tone: 'C',
    minor: true,
    chords: ['Ab2 D3 C4 F#4', dominant],
    focus: 0,
    moving: 1,
    alternatives: [4, 7],
  },
  {
    label: t(
      'German sixth via cadential 6/4',
      'Немецкая секста через кадансовый квартсекстаккорд',
      'Deutsche Sexte über den Kadenzquartsextakkord',
    ),
    reason: t(
      'The bass descends first while both inner voices hold. They then step down over the stationary bass to form V. The bass and tenor avoid consecutive perfect fifths.',
      'Бас спускается первым, оба средних голоса остаются. Затем они спускаются на ступень при выдержанном басе к V. Так бас и тенор избегают параллельных чистых квинт.',
      'Der Bass fällt zuerst, beide Mittelstimmen bleiben liegen. Dann gehen sie über dem liegenden Bass abwärts zur V. So vermeiden Bass und Tenor parallele reine Quinten.',
    ),
    tone: 'C',
    minor: true,
    chords: [german, 'G2 Eb3 C4 G4', dominant],
    focus: 0,
    moving: 1,
    alternatives: [7, 8],
  },
  {
    label: t(
      'German sixth straight to V',
      'Немецкая секста прямо к V',
      'Deutsche Sexte direkt zur V',
    ),
    reason: t(
      'The bass and tenor descend together from one perfect fifth to another. This direct version demonstrates the parallels many part-writing exercises avoid. Compare the delayed version.',
      'Бас и тенор вместе спускаются от одной чистой квинты к другой. Прямой путь показывает параллели, которых избегают во многих учебных работах. Сравните с промежуточным аккордом.',
      'Bass und Tenor fallen gemeinsam von einer reinen Quinte zur nächsten. Der direkte Weg zeigt die Parallelen, die viele Satzübungen vermeiden. Vergleiche den Weg mit Zwischenakkord.',
    ),
    tone: 'C',
    minor: true,
    chords: [german, dominant],
    focus: 0,
    moving: 1,
    alternatives: [6, 5],
  },
  {
    label: t(
      'Enharmonic dominant seventh',
      'Энгармонический доминантсептаккорд',
      'Enharmonischer Dominantseptakkord',
    ),
    reason: t(
      'The highest note is a minor seventh above the root, displaced an octave. It falls to the third of the new tonic. The enharmonic raised fourth would normally rise to V in the German reading.',
      'Верхняя нота — малая септима от основного тона октавой выше. Она спускается к терции новой тоники. При чтении немецкой сексты та же клавиша как повышенная IV ступень обычно шла бы вверх к V.',
      'Der oberste Ton ist die um eine Oktave versetzte kleine Septime über dem Grundton. Er fällt zur Terz der neuen Tonika. Als erhöhte vierte Stufe der deutschen Sexte stiege derselbe Ton meist zur V.',
    ),
    tone: 'Db',
    minor: false,
    chords: ['Ab2 Eb3 C4 Gb4', 'Db2 Db3 Db4 F4'],
    focus: 0,
    moving: 3,
    alternatives: [6, 7],
  },
  {
    label: t(
      'Dominant seventh with raised fifth',
      'Доминантсептаккорд с повышенной квинтой',
      'Dominantseptakkord mit erhöhter Quinte',
    ),
    reason: t(
      'The altered fifth rises by semitone while the seventh falls. They reach the third of the tonic in two octaves. The last chord has no fifth.',
      'Изменённая квинта повышается ещё на полтона, септима спускается. Оба голоса приходят к терции тоники в разных октавах. В последнем аккорде нет квинты.',
      'Die alterierte Quinte steigt einen Halbton, die Septime fällt. Beide erreichen die Tonikaterz in zwei Oktavlagen. Im Schlussakkord fehlt die Quinte.',
    ),
    tone: 'C',
    minor: false,
    chords: [complete, 'G2 B3 F4 D#5', 'C3 C4 E4 E5'],
    focus: 1,
    moving: 3,
    alternatives: [10, 0],
  },
  {
    label: t(
      'Dominant seventh with lowered fifth',
      'Доминантсептаккорд с пониженной квинтой',
      'Dominantseptakkord mit erniedrigter Quinte',
    ),
    reason: t(
      'The lowered fifth continues down a semitone to the tonic. The leading tone in the tenor moves up a semitone to the same pitch class.',
      'Пониженная квинта идёт ещё на полтона вниз к тонике. Вводный тон в теноре идёт к той же ступени на полтона вверх.',
      'Die erniedrigte Quinte fällt einen Halbton weiter zum Grundton der Tonika. Der Leitton im Tenor steigt einen Halbton zur selben Tonklasse.',
    ),
    tone: 'C',
    minor: false,
    chords: [complete, 'G2 B3 F4 Db5', incompleteEnd],
    focus: 1,
    moving: 3,
    alternatives: [9, 11],
  },
  {
    label: t(
      'Complete V7 to incomplete I',
      'Полный V7 к неполной тонике',
      'Vollständiger V7 zur unvollständigen I',
    ),
    reason: t(
      'All four members of V7 sound. The tenor rises to the tonic while the soprano falls a whole step to it. The final tonic has its root three times and no fifth.',
      'В V7 представлены все четыре звука. Тенор поднимается к тонике, сопрано спускается к ней на целый тон. В тонике три основных тона, квинты нет.',
      'Alle vier Töne von V7 erklingen. Der Tenor steigt zum Grundton der Tonika, der Sopran sinkt einen Ganzton dorthin. Im Zielakkord steht der Grundton dreimal, die Quinte fehlt.',
    ),
    tone: 'C',
    minor: false,
    chords: [complete, incompleteEnd],
    focus: 0,
    moving: 3,
    alternatives: [12, 10],
  },
  {
    label: t('V7 without fifth', 'V7 без квинты', 'V7 ohne Quinte'),
    reason: t(
      'The bass and soprano double the dominant root. Its third rises and its seventh falls. The soprano stays to supply the fifth of the tonic.',
      'Бас и сопрано удваивают основной тон доминанты. Её терция идёт вверх, септима вниз. Сопрано остаётся, давая квинту тоники.',
      'Bass und Sopran verdoppeln den Dominantgrundton. Die Terz steigt, die Septime fällt. Der Sopran bleibt als Quinte der Tonika liegen.',
    ),
    tone: 'C',
    minor: false,
    chords: ['G2 B3 F4 G4', 'C3 C4 E4 G4'],
    focus: 0,
    moving: 3,
    alternatives: [13, 11],
  },
  {
    label: t(
      'Leading-tone triad or rootless V7',
      'Вводное трезвучие или V7 без основного тона',
      'Leittondreiklang oder verkürzter V7',
    ),
    reason: t(
      'The three distinct notes form vii°⁶. One functional reading supplies an implied dominant root. Here the leading tone rises, the bass falls to the tonic and degree 4 in the tenor rises to 5.',
      'Три разных звука дают vii°⁶. В одной функциональной трактовке подразумевают отсутствующий основной тон доминанты. Здесь вводный тон поднимается, бас спускается к тонике, тенор идёт с IV ступени на V.',
      'Die drei verschiedenen Töne bilden vii°⁶. Eine funktionale Deutung ergänzt den fehlenden Dominantgrundton gedanklich. Hier steigt der Leitton, der Bass fällt zum Tonikagrundton und der Tenor steigt von Stufe 4 zu 5.',
    ),
    tone: 'C',
    minor: false,
    chords: ['D3 F3 D4 B4', 'C3 G3 E4 C5'],
    focus: 0,
    moving: 3,
    alternatives: [12, 2],
  },
];
export const shapeNames = shapes.map((s) => s.label);
export const caseCount = shapes.length * shifts.length;
export const movements = [-2, -1, 0, 1, 2];
export function writtenSigns(notes: SpelledPitch[]) {
  const active = new Map<number, number>();
  return notes.map((n) => {
    const pos = n.octave * 7 + n.letter;
    const previous = active.get(pos) ?? 0;
    active.set(pos, n.accidental);
    return previous !== n.accidental;
  });
}
export const amount = (n: number) =>
  n > 0 ? '+' + n : String(n).replace('-', '−');
const moveBy = [
  { steps: [0], degrees: [0] },
  { steps: [2], degrees: [1] },
  { steps: [5], degrees: [3] },
];
function pitch(raw: string, shift: number) {
  return spellPattern(
    raw.slice(0, -1),
    moveBy[shift],
    Number(raw.slice(-1)),
  )[0];
}
function localName(n: SpelledPitch) {
  return t(
    pitchName(n, 'en'),
    '[[' + pitchName(n, 'ru') + ']]',
    pitchName(n, 'de'),
  );
}
function tonality(p: SpelledPitch, minor: boolean) {
  const n = localName(p);
  return t(
    n.en + (minor ? ' minor' : ' major'),
    n.ruMarkup + (minor ? ' минор' : ' мажор'),
    minor ? n.de.toLowerCase() + '-Moll' : n.de + '-Dur',
  );
}
export function alteredRoute(id: number, shift: number) {
  if (
    !Number.isInteger(id) ||
    !shapes[id] ||
    !Number.isInteger(shift) ||
    !moveBy[shift]
  )
    throw new RangeError('Choose an available sonority and transposition');
  const { chords, label, tone, minor, focus, moving, reason } = shapes[id];
  const key = tonality(pitch(tone + '3', shift), minor);
  const rows = chords.map((chord) =>
    chord.split(' ').map((code) => pitch(code, shift)),
  );
  const lines = voiceNames.map((name, i) => {
    const notes = rows.map((row) => row[i]);
    const delta = notes[focus + 1].midi - notes[focus].midi;
    return { name, notes, delta };
  });
  // Keep a harmonic attack vertical. Only the independent voice button
  // plays a horizontal sequence.
  const ensemble: ListenStep = {
    label: t('Whole progression', 'Вся последовательность', 'Ganze Folge'),
    midis: rows.flatMap((row) => row.map((n) => n.midi)),
    voicesPerChord: 4,
  };
  const focusChord: ListenStep = {
    label: t(
      'Marked chord only',
      'Только отмеченный аккорд',
      'Nur markierter Akkord',
    ),
    midis: rows[focus].map((n) => n.midi),
    together: true,
  };
  const solos: ListenStep[] = lines.map((line) => ({
    label: line.name,
    midis: line.notes.map((n) => n.midi),
  }));
  // The added root is an optional analytical comparison. The four-part
  // exercise and its sounding chord retain their original notes.
  const inferred = id === 2 || id === 13 ? pitch('G2', shift) : null;
  const comparison: ListenStep[] = inferred
    ? [
        {
          label: t(
            'With implied root',
            'Добавить основной тон',
            'Mit gedachtem Grundton',
          ),
          midis: [inferred.midi, ...focusChord.midis],
          together: true,
        },
      ]
    : [];
  return {
    key,
    label,
    reason,
    rows,
    lines,
    moving,
    focus,
    ensemble,
    focusChord,
    solos,
    inferred,
    comparison,
  };
}
export type AlteredRoute = ReturnType<typeof alteredRoute>;
function marked(id: number, label: LocalText): ListenStep {
  return { ...alteredRoute(id, 0).ensemble, label };
}
export const alteredListening: readonly ListenStep[] = [
  marked(
    0,
    t('Augmented dominant', 'Увеличенная доминанта', 'Übermäßige Dominante'),
  ),
  marked(
    1,
    t('Lower neighbor', 'Нижний вспомогательный звук', 'Unterer Wechselton'),
  ),
  marked(6, t('German sixth', 'Немецкая секста', 'Deutsche Sexte')),
  marked(
    8,
    t(
      'Seventh instead of sixth',
      'Септима вместо сексты',
      'Septime statt Sexte',
    ),
  ),
];
const validate = (index: number) => {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Choose a non-negative example number');
};
function choices(id: number, offset: number) {
  const pool = [id, ...shapes[id].alternatives];
  return pool.map((_, i) => pool[(i + 3 - offset) % 3]);
}
export function alteredTask(index: number) {
  validate(index);
  const n = index % caseCount;
  const shift = Math.floor(n / shapes.length);
  // Five is coprime to fourteen. Visit each case once per shift while
  // separating neighbouring comparison examples in the exercise.
  const id = (n * 5 + shift * 3) % shapes.length;
  const route = alteredRoute(id, shift);
  const options = choices(id, (id * 2 + shift + 1) % 3);
  return { id, route, shift, options };
}
export type AlteredTask = ReturnType<typeof alteredTask>;
export function checkAltered(
  task: AlteredTask,
  motion: number,
  reading: number,
) {
  if (!movements.includes(motion) || !task.options.includes(reading))
    return 'missing';
  const { route } = task;
  if (motion !== route.lines[route.moving].delta) return 'motion';
  return reading === task.id ? 'correct' : 'reading';
}
function voiceSummary(route: AlteredRoute, i: number) {
  const line = route.lines[i];
  const notes = line.notes.map(localName);
  return t(
    line.name.en + ' ' + notes.map((p) => p.en).join('–'),
    line.name.ru + ' ' + notes.map((p) => p.ruMarkup).join('–'),
    line.name.de + ' ' + notes.map((p) => p.de).join('–'),
  );
}
function decision(id: number): StudyQuestion {
  const r = alteredRoute(id, 0);
  const summary = voiceNames.map((_, i) => voiceSummary(r, i));
  const answer = (id * 2 + 2) % 3;
  const origin = r.rows[r.focus].map(localName);
  return {
    prompt: t(
      r.key.en +
        '. ' +
        summary.map((s) => s.en).join(' · ') +
        '. How does chord ' +
        (r.focus + 1) +
        ' work here?',
      r.key.ruMarkup +
        '. ' +
        summary.map((s) => s.ruMarkup).join(' · ') +
        '. Какова роль аккорда №' +
        (r.focus + 1) +
        '?',
      r.key.de +
        '. ' +
        summary.map((s) => s.de).join(' · ') +
        '. Welche Rolle spielt Akkord ' +
        (r.focus + 1) +
        '?',
    ),
    hints: [
      t(
        'Read up from the bass. The marked notes are ' +
          origin.map((p) => p.en).join('–') +
          '.',
        'От баса вверх в этом аккорде идут ' +
          origin.map((p) => p.ruMarkup).join('–') +
          '.',
        'Lies vom Bass aufwärts. Die markierten Töne sind ' +
          origin.map((p) => p.de).join('–') +
          '.',
      ),
      t(
        'Check the next move in this line · ' + summary[r.moving].en,
        'Проверьте следующий шаг в этой партии · ' + summary[r.moving].ruMarkup,
        'Prüfe den nächsten Schritt in dieser Stimme · ' + summary[r.moving].de,
      ),
    ],
    options: choices(id, answer).map((j) => ({
      label: shapes[j].label,
      feedback: j === id ? r.reason : contrast(r, j),
    })),
    answer,
  };
}

function contrast(route: AlteredRoute, other: number) {
  const comparison = alteredRoute(other, 0);
  const cue = voiceSummary(comparison, comparison.moving);
  return t(
    route.reason.en +
      ' For comparison, in the example you selected follow ' +
      cue.en +
      '.',
    route.reason.ru +
      ' Для сравнения в выбранном вами варианте проследите за линией · ' +
      cue.ruMarkup +
      '.',
    route.reason.de +
      ' Zum Vergleich verfolge in deinem gewählten Beispiel diese Stimme · ' +
      cue.de +
      '.',
  );
}

const theory: StudyQuestion[] = [
  {
    prompt: t(
      'On the equal-tempered keyboard, what are the smallest upward shifts preserving the pitch classes of an augmented triad and a fully diminished seventh respectively?',
      'При каком наименьшем сдвиге вверх в равномерной темперации сохраняются высотные классы увеличенного трезвучия и уменьшённого септаккорда соответственно?',
      'Bei welcher kleinsten Verschiebung aufwärts bleiben in gleichstufiger Stimmung die Tonklassen von übermäßigem Dreiklang und vermindertem Septakkord jeweils gleich?',
    ),
    answer: 1,
    hints: [
      t(
        'Ignore octave and spelling for this question.',
        'В этом вопросе отвлекитесь от октавы и написания.',
        'Lass hier Oktave und Schreibweise außer Acht.',
      ),
      t(
        'Divide twelve by the number of evenly spaced sounds.',
        'Разделите двенадцать на число равномерно распределённых звуков.',
        'Teile zwölf durch die Zahl der gleichmäßig verteilten Töne.',
      ),
    ],
    options: [
      {
        label: t('3 and 4 semitones', '3 и 4 полутона', '3 und 4 Halbtöne'),
        feedback: t(
          'This reverses the order. The triad has three equal gaps, each spanning four semitones.',
          'Порядок обратный. В трезвучии три равных промежутка по четыре полутона.',
          'Die Reihenfolge ist vertauscht. Der Dreiklang hat drei gleiche Abstände von je vier Halbtönen.',
        ),
      },
      {
        label: t('4 and 3 semitones', '4 и 3 полутона', '4 und 3 Halbtöne'),
        feedback: t(
          'The positions 0, 4, 8 cycle at four. The positions 0, 3, 6, 9 cycle at three. The written intervals can differ.',
          'Позиции 0, 4, 8 переходят друг в друга при сдвиге на четыре. Для 0, 3, 6, 9 достаточно трёх. По записи интервалы могут различаться.',
          'Die Positionen 0, 4, 8 gehen nach vier Halbtönen ineinander über. Für 0, 3, 6, 9 genügen drei. Die geschriebenen Intervalle können abweichen.',
        ),
      },
      {
        label: t(
          '12 and 12 semitones',
          '12 и 12 полутонов',
          '12 und 12 Halbtöne',
        ),
        feedback: t(
          'An octave always works in this model. Here smaller shifts permute the same pitch classes.',
          'Октава подходит для любого набора в этой модели. Здесь те же звуки получаются и при меньших сдвигах.',
          'Eine Oktave funktioniert in diesem Modell immer. Hier vertauschen kleinere Schritte bereits dieselben Tonklassen.',
        ),
      },
    ],
  },
  {
    prompt: t(
      'In C minor, add G beneath B–D–F–A♭. Which reading explains the four upper notes as a shortened dominant?',
      'В [[до]] миноре добавьте [[соль]] под [[си]]–[[ре]]–[[фа]]–[[ля-бемоль]]. Какая трактовка объясняет четыре верхних звука как сокращённую доминанту?',
      'Ergänze in c-Moll ein G unter H–D–F–As. Welche Lesart erklärt die vier oberen Töne als verkürzte Dominante?',
    ),
    answer: 2,
    hints: [
      t(
        'Count thirds upward from the added bass.',
        'Считайте терции от добавленного баса.',
        'Zähle Terzen vom ergänzten Bass aus.',
      ),
      t(
        'The top note lies thirteen semitones above this G in a closed stack of thirds.',
        'При тесном терцовом построении верхняя нота выше этого [[соль]] на тринадцать полутонов.',
        'Im engen Terzaufbau liegt der oberste Ton dreizehn Halbtöne über diesem G.',
      ),
    ],
    options: [
      {
        label: t('V7 without fifth', 'V7 без квинты', 'V7 ohne Quinte'),
        feedback: t(
          'D, the fifth above G, is present. The implied tone was G itself.',
          'Квинта от [[соль]] — [[ре]] — уже есть. Подразумевался сам звук [[соль]].',
          'D als Quinte über G ist vorhanden. Ergänzt wurde G selbst.',
        ),
      },
      {
        label: t(
          'V7 without root',
          'V7 без основного тона',
          'V7 ohne Grundton',
        ),
        feedback: t(
          'That explains B–D–F but leaves A♭ unexplained. This extra member is a minor ninth above G.',
          'Так объясняются [[си]]–[[ре]]–[[фа]]. Остаётся [[ля-бемоль]], малая нона от [[соль]].',
          'Das erklärt H–D–F. As bleibt übrig, die kleine None über G.',
        ),
      },
      {
        label: t(
          'V7(♭9) without root',
          'V7(♭9) без основного тона',
          'V7(♭9) ohne Grundton',
        ),
        feedback: t(
          'The minor ninth remains above an implied G. A scale-degree analysis names the sounding four notes vii°7.',
          'Малая нона берётся от подразумеваемого [[соль]]. По ступеням четыре звучащие ноты дают vii°7.',
          'Die kleine None bezieht sich auf ein gedachtes G. In Stufenschreibweise ergeben die vier klingenden Töne vii°7.',
        ),
      },
    ],
  },
  {
    prompt: t(
      'What can the name French sixth tell us on its own?',
      'Что позволяет установить само название французская секста?',
      'Was sagt allein der Name französische Sexte aus?',
    ),
    answer: 0,
    hints: [
      t(
        'Compare the three fillings of the sixth.',
        'Сопоставьте три варианта заполнения сексты.',
        'Vergleiche die drei Füllungen der Sexte.',
      ),
      t(
        'Which variant retains degree 2 when moving to V?',
        'В каком варианте сохраняется II ступень при движении к V?',
        'Welche Variante hält die zweite Stufe beim Übergang zur V?',
      ),
    ],
    options: [
      {
        label: t(
          'Degree 2 is included',
          'Есть II ступень',
          'Die zweite Stufe ist enthalten',
        ),
        feedback: t(
          'Degree 2 distinguishes the French type. In the example it stays as the fifth of V.',
          'II ступень отличает французский вид. В примере она сохраняется как квинта доминанты.',
          'Die zweite Stufe kennzeichnet die französische Form. Hier bleibt sie als Dominantquinte liegen.',
        ),
      },
      {
        label: t(
          'The piece comes from France',
          'Пьеса происходит из Франции',
          'Das Stück stammt aus Frankreich',
        ),
        feedback: t(
          'The geographical name describes a chord type. Historical origin needs separate evidence.',
          'Географическое имя указывает на вид аккорда. Для вывода о происхождении нужны другие данные.',
          'Der geografische Name bezeichnet einen Akkordtyp. Die Herkunft braucht eigene Belege.',
        ),
      },
      {
        label: t(
          'The bass must be degree 2',
          'В басу обязательно II ступень',
          'Die zweite Stufe muss im Bass liegen',
        ),
        feedback: t(
          'Look at the bass separately. In our model the lowered sixth is below degree 2.',
          'Проверьте бас отдельно. В нашей модели пониженная VI ступень ниже II.',
          'Prüfe den Bass für sich. In diesem Modell liegt die erniedrigte sechste Stufe unter der zweiten.',
        ),
      },
    ],
  },
];
export function alteredQuestion(index: number): StudyQuestion {
  validate(index);
  const i = index % (shapes.length + theory.length);
  return i < shapes.length ? decision(i) : theory[i - shapes.length];
}
