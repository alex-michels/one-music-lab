import type { StudyTopic } from './content/adapters';
import { random } from './exercises';
import { shuffle } from './notation-tasks';
import { localizedText as text, type LocalText } from './i18n';
import { soundQuestion } from './first-sound';
import { cadenceQuestion } from './cadences';
import { motiveQuestion } from './motives';
import { songQuestion } from './song-form';
import { planQuestion } from './practice-plan';
import { copyQuestion } from './ear-copy';
import { contextQuestion } from './listening-context';
import { beatsQuestion } from './beats';
import { temperamentQuestion } from './temperaments';
import { scalaQuestion } from './scala-study';
import { stringsQuestion } from './strings';
import { resonanceQuestion } from './resonance';
import { modesQuestion } from './modes';
import { hearingQuestion } from './hearing';
import { spatialQuestion } from './spatial';
import { samplingQuestion } from './sampling';
import { filtersQuestion } from './filters';
import { synthesisQuestion } from './synthesis';
import { effectsQuestion } from './effects';
import { midiQuestion } from './midi';
import { accentsQuestion } from './accents';
import { ensembleQuestion } from './ensemble';
import { neumesQuestion } from './neumes';
import { tablatureQuestion } from './tablature';
import { encodingQuestion } from './encoding';
import { modalCenterQuestion } from './modal-center';
import { collectionsQuestion } from './collections';
import { cyclesQuestion } from './cycles';
import { seventhsQuestion } from './sevenths';
import { alteredQuestion } from './altered';
import { chordSymbolsQuestion } from './chord-symbols';
import { figuredBassQuestion } from './figured-bass';
import { frequencyForMidi } from './music';
import { pitchName, spellPattern, type SpelledPitch } from './notation';
import { patterns } from './learning';

export type StudyQuestion = {
  prompt: LocalText;
  hints: [LocalText, LocalText];
  options: { label: LocalText; feedback: LocalText }[];
  answer: number;
};

function notes(...pitches: SpelledPitch[]): LocalText {
  return text(
    pitches.map((p) => pitchName(p, 'en')).join(' – '),
    pitches.map((p) => '[[' + pitchName(p, 'ru') + ']]').join(' – '),
    pitches.map((p) => pitchName(p, 'de')).join(' – '),
  );
}

function hz(n: number) {
  const value = Number(n.toFixed(2)).toString();
  const comma = value.replace('.', ',');
  return text(value + ' Hz', comma + ' Гц', comma + ' Hz');
}

function tuning(index: number): StudyQuestion {
  const reference = [432, 442, 415, 444][index % 4];
  const offset = [12, -12, 4, 7, -12, 7, 12, 4][index % 8];
  const midi = 69 + offset;
  const target = hz(frequencyForMidi(midi, reference));
  const exponent = '2^(' + offset + '/12)';
  const result = text(
    'The number of steps from A4 is ' +
      offset +
      '. Multiply ' +
      reference +
      ' by ' +
      exponent +
      ' to get ' +
      target.en +
      ' (rounded if needed).',
    'Сдвиг от [[ля]] первой октавы в полутонах равен ' +
      offset +
      '. Умножьте ' +
      reference +
      ' на ' +
      exponent +
      '. Получится ' +
      target.ru +
      ' с учётом округления.',
    'Der Abstand von a′ in Halbtönen beträgt ' +
      offset +
      '. Multipliziere ' +
      reference +
      ' mit ' +
      exponent +
      '. Das ergibt gegebenenfalls gerundet ' +
      target.de +
      '.',
  );
  return {
    prompt: text(
      'Set A4 (MIDI 69) to ' +
        reference +
        ' Hz. Which frequency fits MIDI ' +
        midi +
        ' in twelve-tone equal temperament?',
      'Настройте [[ля]] первой октавы (MIDI 69) на ' +
        reference +
        ' Гц. Какова частота ноты MIDI ' +
        midi +
        ' в двенадцатиступенной равномерной темперации?',
      'Stimme a′ (MIDI 69) auf ' +
        reference +
        ' Hz. Welche Frequenz hat MIDI ' +
        midi +
        ' in der zwölfstufigen gleichstufigen Stimmung?',
    ),
    hints: [
      text(
        'Subtract 69 from the target note number. Keep the sign.',
        'Вычтите 69 из номера нужной ноты. Сохраните знак разности.',
        'Ziehe 69 von der gesuchten Notennummer ab. Beachte das Vorzeichen.',
      ),
      text(
        'Multiply the new reference by ' +
          exponent +
          '. An octave up doubles the frequency, an octave down halves it.',
        'Умножьте новую опорную частоту на ' +
          exponent +
          '. На октаву вверх частота удваивается, на октаву вниз делится пополам.',
        'Multipliziere den neuen Kammerton mit ' +
          exponent +
          '. Eine Oktave höher verdoppelt sich die Frequenz, eine tiefer halbiert sie sich.',
      ),
    ],
    options: [
      { label: target, feedback: result },
      {
        label: hz(frequencyForMidi(midi)),
        feedback: text(
          'That would use the old 440 Hz reference. ' + result.en,
          'Так получилось бы при прежней опоре 440 Гц. ' + result.ruMarkup,
          'Das wäre das Ergebnis mit dem alten Kammerton von 440 Hz. ' +
            result.de,
        ),
      },
      {
        label: hz(frequencyForMidi(69 - offset, reference)),
        feedback: text(
          'That goes in the opposite direction. ' + result.en,
          'Такой сдвиг направлен в обратную сторону. ' + result.ruMarkup,
          'Das führt in die Gegenrichtung. ' + result.de,
        ),
      },
    ],
    answer: 0,
  };
}

function timbre(index: number): StudyQuestion {
  const base = [110, 220, 165, 330, 200][index % 5];
  const harmonic = [3, 5, 4, 2][index % 4];
  // The target may be the highest, lowest or middle partial shown.
  const neighbours = [
    [1, 2],
    [4, 6],
    [5, 6],
    [1, 3],
  ][index % 4];
  const ratio = harmonic + ' × ' + base + ' = ' + harmonic * base;
  return {
    prompt: text(
      'In a harmonic spectrum with fundamental ' +
        base +
        ' Hz, which frequency belongs to harmonic k = ' +
        harmonic +
        '?',
      'Основная частота гармонического спектра равна ' +
        base +
        ' Гц. Найдите частоту гармоники с номером k = ' +
        harmonic +
        '.',
      'Ein harmonisches Spektrum hat die Grundfrequenz ' +
        base +
        ' Hz. Welche Frequenz hat die Harmonische mit k = ' +
        harmonic +
        '?',
    ),
    hints: [
      text(
        'The fundamental itself has number 1.',
        'Основной тон сам считается первой гармоникой.',
        'Der Grundton selbst trägt die Nummer 1.',
      ),
      text(
        'Multiply the fundamental frequency by k.',
        'Умножьте основную частоту на k.',
        'Multipliziere die Grundfrequenz mit k.',
      ),
    ],
    options: [harmonic, ...neighbours].map((k) => ({
      label: hz(k * base),
      feedback: text(
        'That component has k = ' +
          k +
          '. For the requested harmonic the calculation is ' +
          ratio +
          ' Hz.',
        'У выбранной составляющей k = ' +
          k +
          '. Для искомой гармоники получаем ' +
          ratio +
          ' Гц.',
        'Diese Komponente hat k = ' +
          k +
          '. Für die gesuchte Harmonische ergibt sich ' +
          ratio +
          ' Hz.',
      ),
    })),
    answer: 0,
  };
}

function intervals(index: number): StudyQuestion {
  const tonic = ['C', 'D', 'F', 'G', 'Bb'][index % 5];
  const third = index % 3;
  const options = [
    text('Major third', 'Большая терция', 'Große Terz'),
    text('Minor third', 'Малая терция', 'Kleine Terz'),
    text('Augmented second', 'Увеличенная секунда', 'Übermäßige Sekunde'),
  ];
  const pitches = spellPattern(tonic, {
    steps: [0, third === 0 ? 4 : 3],
    degrees: [0, third === 2 ? 1 : 2],
  });
  const pair = notes(...pitches);
  const reasons = [
    text(
      'Three letter names and four semitones give a major third.',
      'Три ступени и четыре полутона дают большую терцию.',
      'Drei Stammtonstufen und vier Halbtöne ergeben eine große Terz.',
    ),
    text(
      'Three letter names and three semitones give a minor third.',
      'Три ступени и три полутона дают малую терцию.',
      'Drei Stammtonstufen und drei Halbtöne ergeben eine kleine Terz.',
    ),
    text(
      'Two letter names and three semitones give an augmented second.',
      'Две ступени и три полутона дают увеличенную секунду.',
      'Zwei Stammtonstufen und drei Halbtöne ergeben eine übermäßige Sekunde.',
    ),
  ];
  const reason = reasons[third];
  return {
    prompt: text(
      'Name this ascending interval as written. ' + pair.en,
      'Назовите восходящий интервал с учётом написания. ' + pair.ruMarkup,
      'Benenne das aufsteigende Intervall anhand der Schreibweise. ' + pair.de,
    ),
    hints: [
      text(
        'Count letter names from the lower note through the upper one, ignoring accidentals for now.',
        'Сначала без знаков посчитайте ступени от нижней до верхней включительно.',
        'Zähle zuerst die Stammtonstufen einschließlich beider Töne ohne Vorzeichen.',
      ),
      text(
        'A third spans three names. Then count semitone steps, starting at zero.',
        'Терция охватывает три ступени. Теперь посчитайте полутоны, начав с нуля.',
        'Eine Terz umfasst drei Stufen. Zähle nun die Halbtonschritte ab null.',
      ),
    ],
    options: options.map((label, i) => ({
      label,
      feedback:
        i === third
          ? reason
          : text(
              'For your choice, use this test. ' +
                reasons[i].en +
                ' Now count in ' +
                pair.en +
                '. ' +
                reason.en,
              'Проверьте выбранный интервал. ' +
                reasons[i].ru +
                ' Теперь посчитайте в паре ' +
                pair.ruMarkup +
                '. ' +
                reason.ru,
              'Prüfe deine Wahl. ' +
                reasons[i].de +
                ' Zähle nun bei ' +
                pair.de +
                '. ' +
                reason.de,
            ),
    })),
    answer: third,
  };
}

function scales(index: number): StudyQuestion {
  const examples = [
    ['G', 6],
    ['F', 3],
    ['D', 2],
    ['D', 3],
    ['Bb', 3],
    ['B', 2],
    ['D', 6],
    ['F', 2],
    ['E', 2],
    ['G', 3],
    ['A', 6],
    ['C', 6],
  ] as const;
  const [tonic, gap] = examples[index % examples.length];
  const scale = spellPattern(tonic, patterns.scales[0]);
  const missing = scale[gap];
  const withSign = (accidental: number) => ({
    ...missing,
    midi: missing.midi - missing.accidental + accidental,
    accidental,
  });
  // A natural target needs genuine alternatives too. Repeating the natural
  // spelling or showing a lone natural among two unrelated names gives it away.
  const natural = missing.accidental === 0;
  const sameLetter =
    natural || index % examples.length === 4 || index % examples.length === 6;
  const otherSign = missing.accidental > 0 ? -1 : 1;
  const alternative = sameLetter
    ? withSign(otherSign)
    : spellPattern(tonic, {
        steps: [missing.midi - scale[0].midi],
        degrees: [gap + missing.accidental],
      })[0];
  const row = notes(...scale);
  const sequence = (lang: 'en' | 'ru' | 'de') =>
    scale
      .map((p, i) =>
        i === gap
          ? '…'
          : lang === 'ru'
            ? '[[' + pitchName(p, lang) + ']]'
            : pitchName(p, lang),
      )
      .join(' – ');
  const reason = text(
    'The major pattern in semitones is 2–2–1–2–2–2–1. ' + row.en,
    'Шаги мажорной гаммы в полутонах равны 2–2–1–2–2–2–1. ' + row.ruMarkup,
    'Das Durmuster in Halbtönen lautet 2–2–1–2–2–2–1. ' + row.de,
  );
  return {
    prompt: text(
      'Which spelling completes this ascending major scale? ' + sequence('en'),
      'Как записать пропущенную ступень восходящей мажорной гаммы? ' +
        sequence('ru'),
      'Welche Schreibweise ergänzt die aufsteigende Durtonleiter? ' +
        sequence('de'),
    ),
    hints: [
      text(
        'Before the octave, use each letter once.',
        'До октавы каждое название ступени встречается один раз.',
        'Verwende bis zur Oktave jeden Stammton einmal.',
      ),
      text(
        'Half steps connect degrees III–IV and VII–VIII. The other steps are whole tones.',
        'Полутоны находятся между III и IV, VII и VIII ступенями. Остальные шаги равны тону.',
        'Zwischen III und IV sowie VII und VIII liegen Halbtonschritte. Alle anderen Schritte sind Ganztonschritte.',
      ),
    ],
    options: [
      { label: notes(missing), feedback: reason },
      {
        label: notes(withSign(natural ? -1 : 0)),
        feedback: text(
          'The letter fits. Check the distances to both neighbours. ' +
            reason.en,
          'Название ступени верно. Проверьте расстояния до обоих соседних звуков. ' +
            reason.ruMarkup,
          'Der Stammton stimmt. Prüfe die Abstände zu beiden Nachbartönen. ' +
            reason.de,
        ),
      },
      {
        label: notes(alternative),
        feedback: sameLetter
          ? text(
              'Check the sign. Count the semitones up from the previous degree. ' +
                reason.en,
              'Проверьте знак. Отсчитайте полутоны вверх от предыдущей ступени. ' +
                reason.ruMarkup,
              'Prüfe das Vorzeichen. Zähle die Halbtöne von der vorigen Stufe aufwärts. ' +
                reason.de,
            )
          : text(
              'That is the same piano key in equal temperament, but this spelling repeats a letter. ' +
                reason.en,
              'В равномерной темперации это та же клавиша, но повторяется название другой ступени. ' +
                reason.ruMarkup,
              'Das ist in gleichstufiger Stimmung dieselbe Taste, aber ein Stammton kommt doppelt vor. ' +
                reason.de,
            ),
      },
    ],
    answer: 0,
  };
}

function chords(index: number): StudyQuestion {
  const [root, third, fifth] = spellPattern(
    ['C', 'D', 'G', 'Bb', 'A'][index % 5],
    patterns.chords[index % 2],
  );
  const ordered = [root, third, fifth];
  const bass = (index + 1) % 3;
  const askBass = index % 4 === 1 || index % 4 === 2;
  const sounding = notes(...ordered.slice(bass), ...ordered.slice(0, bass));
  const stacked = notes(...ordered);
  const part = [
    text('Root position', 'Основной вид', 'Grundstellung'),
    text('First inversion', 'Первое обращение', 'Erste Umkehrung'),
    text('Second inversion', 'Второе обращение', 'Zweite Umkehrung'),
  ][bass];
  const low = notes(ordered[bass]);
  const base = notes(root);
  const roles = [
    text(
      'You chose the root.',
      'Вы выбрали основной тон.',
      'Du hast den Grundton gewählt.',
    ),
    text(
      'You chose the third of the chord.',
      'Вы выбрали терцовый тон аккорда.',
      'Du hast die Akkordterz gewählt.',
    ),
    text(
      'You chose the fifth of the chord.',
      'Вы выбрали квинтовый тон аккорда.',
      'Du hast die Akkordquinte gewählt.',
    ),
  ];
  const explanation = text(
    part.en +
      '. In thirds the notes are ' +
      stacked.en +
      ', so the root is ' +
      base.en +
      '. The bass as played is ' +
      low.en +
      '.',
    part.ru +
      '. По терциям звуки располагаются так — ' +
      stacked.ruMarkup +
      '. Основной тон — ' +
      base.ruMarkup +
      '. В исходном примере бас — ' +
      low.ruMarkup +
      '.',
    part.de +
      '. In Terzen geschichtet ergibt sich ' +
      stacked.de +
      '. Der Grundton ist ' +
      base.de +
      ', der gespielte Basston ist ' +
      low.de +
      '.',
  );
  return {
    prompt: askBass
      ? text(
          'The notes run from low to high. Which is the bass? ' + sounding.en,
          'Звуки записаны снизу вверх. Какой из них в басу? ' +
            sounding.ruMarkup,
          'Die Töne stehen von tief nach hoch. Welcher ist der Basston? ' +
            sounding.de,
        )
      : text(
          'The notes run from low to high. Which is the root of this triad? ' +
            sounding.en,
          'Звуки записаны снизу вверх. Какой из них основной тон трезвучия? ' +
            sounding.ruMarkup,
          'Die Töne stehen von tief nach hoch. Welcher ist der Grundton des Dreiklangs? ' +
            sounding.de,
        ),
    hints: [
      text(
        'Only in root position do the root and bass coincide.',
        'Основной тон и бас совпадают только в основном виде трезвучия.',
        'Nur in der Grundstellung stimmen Grundton und Basston überein.',
      ),
      text(
        'For the bass, take the first note as given. For the root, stack the three notes in thirds first.',
        'Бас дан первым. Чтобы найти основной тон, сначала расположите три звука по терциям.',
        'Der Basston steht zuerst. Für den Grundton schichte die Töne zunächst in Terzen.',
      ),
    ],
    options: ordered.map((p, i) => ({
      label: notes(p),
      feedback: text(
        roles[i].en + ' ' + explanation.en,
        roles[i].ru + ' ' + explanation.ruMarkup,
        roles[i].de + ' ' + explanation.de,
      ),
    })),
    answer: askBass ? bass : 0,
  };
}

const generators = {
  sound: soundQuestion,
  tuning,
  intervals,
  scales,
  chords,
  cadences: cadenceQuestion,
  motives: motiveQuestion,
  'song-form': songQuestion,
  'practice-plan': planQuestion,
  'ear-copy': copyQuestion,
  'listening-context': contextQuestion,
  beats: beatsQuestion,
  temperaments: temperamentQuestion,
  scala: scalaQuestion,
  strings: stringsQuestion,
  resonance: resonanceQuestion,
  'acoustic-modes': modesQuestion,
  hearing: hearingQuestion,
  spatial: spatialQuestion,
  sampling: samplingQuestion,
  filters: filtersQuestion,
  synthesis: synthesisQuestion,
  effects: effectsQuestion,
  midi: midiQuestion,
  accents: accentsQuestion,
  ensemble: ensembleQuestion,
  neumes: neumesQuestion,
  tablature: tablatureQuestion,
  encoding: encodingQuestion,
  'modal-center': modalCenterQuestion,
  collections: collectionsQuestion,
  cycles: cyclesQuestion,
  sevenths: seventhsQuestion,
  altered: alteredQuestion,
  'chord-symbols': chordSymbolsQuestion,
  'figured-bass': figuredBassQuestion,
  timbre,
};

/** A reproducible sequence with a different answer order on each pass. */
export function studyQuestion(topic: StudyTopic, index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const item = generators[topic](index);
  // A cyclic shift can line up with a repeating set of musical answers and
  // make a button permanently wrong. Preserve the choice and its feedback
  // as a pair when changing the order, including across language switches.
  const options = shuffle(random(index), item.options);
  return {
    ...item,
    options,
    answer: options.indexOf(item.options[item.answer]),
  };
}
