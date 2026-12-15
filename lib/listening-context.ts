import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';
import { pitchName, spellPattern } from './notation';

type Line = {
  label: LocalText;
  midis: readonly number[];
  pulses: readonly (1 | 2)[];
  wave: 'sine' | 'triangle';
};
const pitchSet = spellPattern('C', {
  steps: [0, 2, 4, 5, 7],
  degrees: [0, 1, 2, 3, 4],
});
const originals = [
  {
    notes: [60, 64, 62, 62],
    other: [60, 65, 62, 62],
    lengths: [1, 2, 1, 2],
    retimed: [2, 1, 1, 2],
  },
  {
    notes: [67, 67, 62, 64],
    other: [67, 67, 60, 64],
    lengths: [2, 1, 2, 1],
    retimed: [2, 2, 1, 1],
  },
  {
    notes: [65, 64, 65, 67],
    other: [65, 62, 65, 67],
    lengths: [1, 1, 2, 2],
    retimed: [1, 2, 2, 1],
  },
] as const;
export const exampleCount = originals.length;

// These are original oscillator events. Neither of the interviewees performed them.
export function exampleSet(index: number): readonly Line[] {
  if (!Number.isInteger(index) || index < 0 || index >= exampleCount)
    throw new RangeError('Unknown demonstration');
  const { notes, other, lengths, retimed } = originals[index];
  return [
    {
      label: t('A · model', 'A · образец', 'A · Vorlage'),
      midis: notes,
      pulses: lengths,
      wave: 'triangle',
    },
    {
      label: t('B · comparison', 'B · сравнение', 'B · Vergleich'),
      midis: notes,
      pulses: retimed,
      wave: 'triangle',
    },
    {
      label: t('C · comparison', 'C · сравнение', 'C · Vergleich'),
      midis: other,
      pulses: lengths,
      wave: 'triangle',
    },
    {
      label: t('D · comparison', 'D · сравнение', 'D · Vergleich'),
      midis: notes,
      pulses: lengths,
      wave: 'sine',
    },
  ];
}
export const contextListening: readonly ListenStep[] = exampleSet(0);

export const layers = [
  t('Contour', 'Контур', 'Kontur'),
  t('Rhythm', 'Ритм', 'Rhythmus'),
  t('Pitches and rhythm', 'Высоты и ритм', 'Tonhöhen und Rhythmus'),
  t(
    'Event log with tone colour',
    'События с указанием тембра',
    'Ereignisse mit Klangfarbe',
  ),
];

const directions = [
  t('down', 'вниз', 'abwärts'),
  t('same', 'на месте', 'gleich'),
  t('up', 'вверх', 'aufwärts'),
];
const timbres = {
  triangle: t('triangle wave', 'треугольная волна', 'Dreieckwelle'),
  sine: t('sine wave', 'синусоида', 'Sinuswelle'),
};

// The line and its projections always come from the same score. A projection
// that omits an attribute cannot be used to decide that attribute is absent.
function describe(line: Line, layer: number) {
  const pitches = line.midis.map((m) => pitchSet.find((p) => p.midi === m)!);
  const changes = line.midis
    .slice(1)
    .map((m, i) => directions[1 + Math.sign(m - line.midis[i])]);
  function render(lang: 'en' | 'ru' | 'de') {
    if (layer === 0) return changes.map((c) => c[lang]).join(' · ');
    if (layer === 1) return line.pulses.join(' · ');
    const score = pitches
      .map((p, i) => {
        const name = pitchName(p, lang);
        const note = lang === 'ru' ? '[[' + name + ']]' : name;
        return note + ' × ' + line.pulses[i];
      })
      .join(' · ');
    return layer === 2 ? score : score + ' · ' + timbres[line.wave][lang];
  }
  return t(render('en'), render('ru'), render('de'));
}

export function compareContext(index: number, variant: number, layer: number) {
  if (
    !Number.isInteger(variant) ||
    variant < 1 ||
    variant > 3 ||
    !Number.isInteger(layer) ||
    !layers[layer]
  )
    throw new RangeError('Unknown comparison or transcription');
  const set = exampleSet(index);
  const a = set[0],
    b = set[variant];
  const first = describe(a, layer),
    second = describe(b, layer);
  const different = first.en !== second.en;
  const beat = a.pulses.findIndex((length, i) => length !== b.pulses[i]) + 1;
  const event = a.midis.findIndex((pitch, i) => pitch !== b.midis[i]) + 1;
  const explanation = [
    t(
      `The first duration change is at sound ${beat}. The pitches and wave stay the same. A rhythm row is enough to tell them apart.`,
      `Первое изменение длительности у звука №${beat}. Высоты и форма волны прежние. Различие видно уже в строке ритма.`,
      `Die erste Änderung der Dauer liegt bei Ton ${beat}. Tonhöhen und Welle bleiben gleich. Die Rhythmuszeile genügt für den Vergleich.`,
    ),
    t(
      `Pitch changes at sound ${event}. The direction stays the same. You need pitch names or exact intervals.`,
      `Высота меняется у звука №${event}. Направление движения сохраняется. Нужны названия нот или точные интервалы.`,
      `Die Tonhöhe ändert sich bei Ton ${event}. Die Richtung bleibt gleich. Du brauchst Tonnamen oder genaue Intervalle.`,
    ),
    t(
      'The pitches and durations match. Only the wave changes from triangle to sine. Look for its name in the event log.',
      'Высоты и длительности совпали. Изменилась только форма волны, с треугольной на синусоидальную. Её название есть в списке событий.',
      'Tonhöhen und Dauern stimmen überein. Nur die Welle wechselt von Dreieck zu Sinus. Ihr Name steht in der Ereignisliste.',
    ),
  ][variant - 1];
  return { steps: [a, b], first, second, different, explanation };
}

export const witnesses = [
  {
    name: t(
      'Manuel “Cowboy” Donley',
      'Мануэль «Ковбой» Донли',
      'Manuel „Cowboy“ Donley',
    ),
    account: t(
      'Tejano guitarist and bandleader Manuel Donley recalled playing by ear with others. Learning to read chords later helped him move forward.',
      'Мануэль Донли, гитарист и руководитель ансамбля в стиле техано, вспоминал, как играл с другими на слух. Позже ему очень помогло умение читать обозначения аккордов.',
      'Der Tejano-Gitarrist und Bandleiter Manuel Donley erinnerte sich an das gemeinsame Spielen nach Gehör. Später half ihm das Lesen von Akkorden weiter.',
    ),
    locator: t(
      'Josephine Reed, 21 August 2014 · Interview, question about learning to read and write music independently.',
      'Джозефин Рид, 21 августа 2014 г. Раздел Interview, вопрос о самостоятельном освоении музыкальной грамоты.',
      'Josephine Reed, 21. August 2014 · Interview, Frage zum selbstständigen Erlernen des Notenlesens und -schreibens.',
    ),
  },
  {
    name: t('Matthew Whitaker', 'Мэттью Уитакер', 'Matthew Whitaker'),
    account: t(
      'Jazz musician Matthew Whitaker described learning music by ear and checking especially difficult music against braille notation. He also recalled limited access to braille music for some styles.',
      'Джазовый музыкант Мэттью Уитакер рассказывал, что учит музыку на слух, а в сложных случаях сверяется с нотами по Брайлю. Он также говорил, что для некоторых стилей таких нот было мало.',
      'Der Jazzmusiker Matthew Whitaker beschrieb, wie er Musik nach Gehör lernt und bei besonders schwieriger Musik die Braillenoten prüft. Für manche Stile standen ihm nur wenige Braillenoten zur Verfügung.',
    ),
    locator: t(
      'Ann Meier Baker, 23 April 2020 · Fourth question, about learning by ear and reading braille music.',
      'Энн Мейер Бейкер, 23 апреля 2020 г. Четвёртый вопрос, об игре на слух и чтении нот по Брайлю.',
      'Ann Meier Baker, 23. April 2020 · Vierte Frage, zum Spiel nach Gehör und Lesen von Braillenoten.',
    ),
  },
];

const claims = [
  t(
    'He played by ear and also learned to read chords.',
    'Он играл на слух и научился читать обозначения аккордов.',
    'Er spielte nach Gehör und lernte auch Akkorde zu lesen.',
  ),
  t(
    'He consulted braille music to check difficult material.',
    'Он сверялся с нотами по Брайлю при разучивании сложной музыки.',
    'Er prüfte schwierige Musik anhand von Braillenoten.',
  ),
  t(
    'He recorded the four tones in this lab.',
    'Он записал четыре звука из этой лаборатории.',
    'Er nahm die vier Töne in diesem Labor auf.',
  ),
];
const interviewFeedback = [
  t(
    'This is Donley’s recollection of reading chords. It concerns his experience with other players.',
    'Это воспоминание Донли о чтении аккордов и его личном опыте игры с другими музыкантами.',
    'Das ist Donleys Erinnerung an das Lesen von Akkorden und seine Erfahrung beim gemeinsamen Spiel.',
  ),
  t(
    'Whitaker described checking with braille music. This tells us about his own learning strategy.',
    'О сверке с нотами по Брайлю говорил Уитакер. Это его личный способ учиться.',
    'Whitaker sprach von der Kontrolle mit Braillenoten. Das ist seine eigene Lernstrategie.',
  ),
  t(
    'The lab synthesizes original tones. Neither musician is performing here.',
    'Лаборатория синтезирует собственные звуки. В примерах никто из этих музыкантов не играет.',
    'Das Labor erzeugt eigene Töne. Keiner der beiden Musiker spielt hier.',
  ),
];
export function witnessQuestion(index: number): StudyQuestion {
  const witness = witnesses[index];
  if (!witness) throw new RangeError('Unknown interview');
  return {
    prompt: t(
      `Which statement is supported by ${witness.name.en}’s interview?`,
      `Какое утверждение подтверждает это интервью? Собеседник — ${witness.name.ru}.`,
      `Welche Aussage belegt das Interview mit ${witness.name.de}?`,
    ),
    hints: [
      t(
        'Name the speaker and the date. Separate the account from the lab sounds.',
        'Назовите собеседника и дату. Отделите рассказ от звуков лаборатории.',
        'Nenne die Person und das Datum. Trenne den Bericht von den Klängen des Labors.',
      ),
      t(
        'What did this person read to support learning by ear?',
        'Что именно читал музыкант в дополнение к игре на слух?',
        'Was las dieser Musiker zusätzlich zum Lernen nach Gehör?',
      ),
    ],
    options: claims.map((label, i) => ({
      label,
      feedback: interviewFeedback[i],
    })),
    answer: index,
  };
}

function difference(index: number, variant: number): StudyQuestion {
  const { first, second, explanation } = compareContext(index, variant, 3);
  const feedback = [
    t(
      'Check the numbers after the multiplication signs.',
      'Сверьте числа после знаков умножения.',
      'Vergleiche die Zahlen hinter den Malzeichen.',
    ),
    t(
      'Check each note name at the same position.',
      'Сравните названия нот на одинаковых местах.',
      'Vergleiche die Tonnamen an derselben Stelle.',
    ),
    t(
      'Compare the last words describing the sound source.',
      'Сравните последние слова, описывающие источник звука.',
      'Vergleiche die letzten Wörter zur Klangquelle.',
    ),
  ];
  return {
    prompt: t(
      `What changes? 1 · ${first.en}. 2 · ${second.en}.`,
      `Что меняется? 1 · ${first.ruMarkup}. 2 · ${second.ruMarkup}.`,
      `Was ändert sich? 1 · ${first.de}. 2 · ${second.de}.`,
    ),
    hints: [
      t(
        'Each number gives a length in eighth notes. Only one feature changes.',
        'Число даёт длительность в восьмых. Меняется только один признак.',
        'Jede Zahl gibt die Dauer in Achteln an. Nur ein Merkmal ändert sich.',
      ),
      t(
        'Compare names, lengths and waves separately, one group at a time.',
        'Сверьте по очереди названия нот, длительности и форму волны.',
        'Vergleiche nacheinander Tonnamen, Dauern und Wellenform.',
      ),
    ],
    options: [
      t('Timing', 'Ритм', 'Rhythmus'),
      t('Pitch', 'Высота', 'Tonhöhe'),
      t('Tone colour', 'Тембр', 'Klangfarbe'),
    ].map((label, i) => {
      const f = feedback[i];
      return {
        label,
        feedback: t(
          f.en + ' ' + explanation.en,
          f.ru + ' ' + explanation.ru,
          f.de + ' ' + explanation.de,
        ),
      };
    }),
    answer: variant - 1,
  };
}

function evidence(
  prompt: LocalText,
  hint: LocalText,
  options: [LocalText, LocalText][],
  answer: number,
): StudyQuestion {
  return {
    prompt,
    hints: [
      t(
        'Who supplied the evidence and what does it actually cover?',
        'Кто дал сведения и к чему именно они относятся?',
        'Von wem stammt der Beleg und was deckt er ab?',
      ),
      hint,
    ],
    options: options.map(([label, feedback]) => ({ label, feedback })),
    answer,
  };
}

const transfer = [
  evidence(
    t(
      'A new recording rises, falls and repeats a pitch. With only these directions, what can you reconstruct?',
      'В новой записи есть подъём, спуск и повтор звука. Что можно восстановить по этим направлениям?',
      'Eine neue Aufnahme steigt, fällt und wiederholt einen Ton. Was lässt sich aus diesen Richtungen rekonstruieren?',
    ),
    t(
      'Try a larger first jump. Can the directions stay the same?',
      'Увеличьте первый скачок. Сохранятся ли направления?',
      'Vergrößere den ersten Sprung. Bleiben die Richtungen möglich?',
    ),
    [
      [
        t('Exact pitches', 'Точные высоты', 'Genaue Tonhöhen'),
        t(
          'The starting pitch and interval sizes are both missing.',
          'Не хватает начальной высоты и величины интервалов.',
          'Anfangston und Intervallgrößen fehlen.',
        ),
      ],
      [
        t(
          'The path up, down, same',
          'Контур «вверх, вниз, на месте»',
          'Die Folge aufwärts, abwärts, gleich',
        ),
        t(
          'Three directions connect four sounds. Many sets of pitches fit.',
          'Три направления соединяют четыре звука. Подойдут разные наборы высот.',
          'Drei Richtungen verbinden vier Töne. Viele Tonfolgen passen.',
        ),
      ],
      [
        t(
          'The player’s intention',
          'Намерение исполнителя',
          'Die Absicht der spielenden Person',
        ),
        t(
          'Ask about the intention. A direction alone gives no motive for choosing it.',
          'О намерении стоит спросить. По направлению нельзя узнать причину выбора.',
          'Frage nach der Absicht. Eine Richtung allein erklärt den Grund der Wahl nicht.',
        ),
      ],
    ],
    1,
  ),
  evidence(
    t(
      'A teacher invites you to observe a rehearsal. What should happen before recording or sharing it?',
      'Преподаватель приглашает вас на репетицию. Как поступить перед записью или передачей записи другим?',
      'Du darfst bei einer Probe zusehen. Was klärst du vor der Aufnahme oder Weitergabe?',
    ),
    t(
      'Attendance, recording and publishing are different decisions.',
      'Посещение, запись и публикация — разные решения.',
      'Anwesenheit, Aufnahme und Veröffentlichung sind verschiedene Entscheidungen.',
    ),
    [
      [
        t(
          'Discuss consent, attribution and intended use with participants.',
          'Обсудить с участниками согласие, подпись и цели использования.',
          'Einverständnis, Namensnennung und Verwendung mit den Beteiligten besprechen.',
        ),
        t(
          'Agree what may be kept, shared and named. Revisit consent if the plan changes.',
          'Уточните, что можно хранить и передавать, чьи имена указывать. При изменении плана вернитесь к обсуждению.',
          'Kläre, was gespeichert, geteilt und namentlich genannt werden darf. Besprich Änderungen erneut.',
        ),
      ],
      [
        t(
          'Treat the invitation as consent to publish.',
          'Считать приглашение согласием на публикацию.',
          'Die Einladung als Freigabe zur Veröffentlichung verstehen.',
        ),
        t(
          'The invitation concerns observation. Ask separately about recording and sharing.',
          'Вас пригласили наблюдать. Запись и распространение обсудите отдельно.',
          'Die Einladung gilt der Beobachtung. Frage gesondert nach Aufnahme und Weitergabe.',
        ),
      ],
      [
        t(
          'Upload now and add the names later.',
          'Выложить сразу, имена добавить потом.',
          'Sofort hochladen und Namen später ergänzen.',
        ),
        t(
          'Participants may want privacy or may decline sharing altogether.',
          'Участники могут предпочесть анонимность или отказаться от публикации.',
          'Beteiligte möchten vielleicht anonym bleiben oder lehnen die Veröffentlichung ab.',
        ),
      ],
    ],
    0,
  ),
  evidence(
    t(
      'A local musician teaches a tune by demonstration. Your staff notation misses a pitch slide. What is a useful next step?',
      'Музыкант показывает мелодию ученику. В вашей нотной записи пропущено скольжение высоты. Что полезно сделать дальше?',
      'Eine Person zeigt eine Melodie. Deine Notenschrift lässt ein Gleiten der Tonhöhe aus. Wie gehst du weiter vor?',
    ),
    t(
      'A slide can matter even when the start and end notes match.',
      'Скольжение может быть важным и при тех же начальной и конечной нотах.',
      'Ein Gleiten kann trotz gleicher Anfangs- und Endtöne wichtig sein.',
    ),
    [
      [
        t(
          'Declare the performer out of tune.',
          'Объявить исполнение фальшивым.',
          'Die Ausführung als unsauber bewerten.',
        ),
        t(
          'The mismatch reveals a limit of your notation. Ask how pitch is shaped here.',
          'Расхождение выявило ограничение вашей записи. Узнайте, как здесь ведут звук.',
          'Die Abweichung zeigt eine Grenze deiner Notation. Frage nach der Gestaltung der Tonhöhe.',
        ),
      ],
      [
        t(
          'Conclude that the whole tradition rejects writing.',
          'Заключить, что вся традиция отвергает письмо.',
          'Auf eine Ablehnung von Schrift in der ganzen Tradition schließen.',
        ),
        t(
          'A single demonstration cannot establish how everyone learns.',
          'По одному показу нельзя судить о способах обучения всех музыкантов.',
          'Ein einzelnes Beispiel zeigt nicht, wie alle lernen.',
        ),
      ],
      [
        t(
          'Mark the slide and ask the player about its role.',
          'Отметить скольжение и спросить музыканта о его роли.',
          'Das Gleiten markieren und nach seiner Rolle fragen.',
        ),
        t(
          'A supplementary mark records what you noticed. The musician may explain its meaning.',
          'Дополнительный знак сохранит наблюдение. Музыкант может объяснить значение приёма.',
          'Ein Zusatzzeichen hält die Beobachtung fest. Die Person kann die Bedeutung erklären.',
        ),
      ],
    ],
    2,
  ),
  evidence(
    t(
      'A class member cannot use the loudspeaker. The task is to compare the timing of two entries. Which alternative preserves that task?',
      'Ученик не может пользоваться динамиком. Нужно сравнить время двух вступлений. Как сохранить учебную задачу?',
      'Ein Klassenmitglied kann den Lautsprecher nicht nutzen. Es soll zwei Einsatzzeiten vergleichen. Welche Alternative erhält die Aufgabe?',
    ),
    t(
      'What data would let you find the time difference?',
      'Какие данные позволят найти разницу во времени?',
      'Welche Angaben machen den Zeitunterschied bestimmbar?',
    ),
    [
      [
        t(
          'Louder playback only',
          'Только более громкое звучание',
          'Nur lautere Wiedergabe',
        ),
        t(
          'This still depends on the speaker. Provide the start times in text.',
          'Динамик по-прежнему нужен. Дайте время вступлений текстом.',
          'Das setzt weiterhin einen Lautsprecher voraus. Gib die Einsatzzeiten als Text an.',
        ),
      ],
      [
        t(
          'Labelled starts on one time scale, also given as text',
          'Время вступлений на общей шкале и в тексте',
          'Beschriftete Einsätze auf derselben Zeitskala und als Text',
        ),
        t(
          'A shared scale lets the learner compare order and separation without sound.',
          'На общей шкале можно сравнить порядок и промежуток без звука.',
          'Eine gemeinsame Skala macht Reihenfolge und Abstand ohne Ton vergleichbar.',
        ),
      ],
      [
        t('Instrument names', 'Названия инструментов', 'Instrumentennamen'),
        t(
          'These identify sound sources. The timing is still missing.',
          'Так можно назвать источники звука. Времени вступлений по-прежнему нет.',
          'Das benennt die Klangquellen. Die Einsatzzeiten fehlen weiterhin.',
        ),
      ],
    ],
    1,
  ),
];

export function contextQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const n = index % 15;
  if (n % 2 === 0 || n === 13) {
    const item = n === 13 ? 8 : Math.floor(n / 2);
    return difference(Math.floor(item / 3), 1 + (item % 3));
  }
  if (n < 4) return witnessQuestion((n - 1) / 2);
  return transfer[(n - 5) / 2];
}
