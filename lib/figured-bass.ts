import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';
import { pitchAtStep } from './staff';
import type { SpelledPitch } from './notation';

const figures = {
  '': [3, 5, 8],
  '5/3': [3, 5, 8],
  '6': [3, 6, 8],
  '♭': [3, 5, 8],
  '♮': [3, 5, 8],
  '♯': [3, 5, 8],
  '♯6': [3, 6, 8],
  '6/5': [3, 5, 6],
  '6/4': [4, 6, 8],
  '4': [4, 5, 8],
  '3': [3, 5, 8],
  '7': [3, 5, 7],
} as const;
export type BassEvent = { bass: string; figure: keyof typeof figures };
export type BassStudy = {
  label: LocalText;
  hint: LocalText;
  events: readonly BassEvent[];
  signature?: 'G';
};
export type Grip = readonly string[];
export type Realization = readonly Grip[];
const plain = (text: string) => t(text, text, text);
const rise = t(
  'Kittel [17]. Take 3 with 6/5. Let the bass rise one step and the fifth above it fall one step.',
  'Киттель [17]. К 6/5 добавьте терцию. Бас поднимается на ступень, квинта над ним спускается на ступень.',
  'Kittel [17]. Ergänze 6/5 um die Terz. Führe den Bass eine Stufe aufwärts und die Quinte darüber eine Stufe abwärts.',
);
export const bassStudies: readonly BassStudy[] = [
  {
    label: t('Three positions', 'Три положения', 'Drei Lagen'),
    hint: t(
      'Kittel [2]. Play a third, fifth and octave. Try a different top note.',
      'Киттель [2]. Возьмите терцию, квинту и октаву. Смените верхнюю ноту.',
      'Kittel [2]. Spiele Terz, Quinte und Oktave. Wechsle den obersten Ton.',
    ),
    events: [{ bass: 'C3', figure: '5/3' }],
  },
  {
    label: t('A single 6', 'Одна цифра 6', 'Eine einzelne 6'),
    hint: t(
      'Here use Kittel [15]. Add the third and octave to the sixth. This particular doubling is part of the task.',
      'Здесь следуем Киттелю [15]. Добавьте к сексте терцию и октаву. Это удвоение задано условием.',
      'Hier gilt Kittel [15]. Ergänze zur Sexte die Terz und die Oktave. Diese Verdopplung gehört zur Aufgabe.',
    ),
    events: [{ bass: 'E3', figure: '6' }],
  },
  {
    label: t('Flat alone', 'Отдельный бемоль', 'Ein einzelnes Be'),
    hint: t(
      'Lower the third alone. Keep the bass, fifth and octave.',
      'Понизьте только терцию. Сохраните бас, квинту и октаву.',
      'Erniedrige nur die Terz. Behalte Bass, Quinte und Oktave.',
    ),
    events: [{ bass: 'G2', figure: '♭' }],
  },
  {
    label: t(
      'Cancel the signature',
      'Отмена ключевого знака',
      'Vorzeichnung aufheben',
    ),
    signature: 'G',
    hint: t(
      'The signature has one sharp. The natural cancels it for the third above this bass.',
      'При ключе один диез. Бекар отменяет его в терции над этим басом.',
      'Die Vorzeichnung hat ein Kreuz. Das Auflösungszeichen hebt es für die Terz über diesem Bass auf.',
    ),
    events: [{ bass: 'D3', figure: '♮' }],
  },
  {
    label: t('Sharp beside 6', 'Диез при цифре 6', 'Kreuz bei der 6'),
    hint: t(
      'Raise the sixth only. Add the unaltered third and octave.',
      'Повысьте только сексту. Добавьте неизменённые терцию и октаву.',
      'Erhöhe nur die Sexte. Ergänze die unveränderte Terz und Oktave.',
    ),
    events: [{ bass: 'A2', figure: '♯6' }],
  },
  {
    label: t(
      'Sharp alone, then a blank',
      'Один диез, затем без цифр',
      'Kreuz allein, dann ohne Ziffer',
    ),
    hint: t(
      'In this minor cadence raise the first third. Lead that voice up by a semitone. The blank means 5/3 here.',
      'В этом минорном обороте повысьте терцию первого созвучия. Ведите этот голос вверх на полутон. Без цифр здесь берём 5/3.',
      'Erhöhe in dieser Mollwendung die Terz des ersten Klangs. Führe diese Stimme einen Halbton aufwärts. Die leere Stelle steht hier für 5/3.',
    ),
    events: [
      { bass: 'E3', figure: '♯' },
      { bass: 'A2', figure: '' },
    ],
  },
  {
    label: t('Kittel · Rule 3', 'Киттель · правило 3', 'Kittel · Regel 3'),
    hint: rise,
    events: [
      { bass: 'B2', figure: '6/5' },
      { bass: 'C3', figure: '' },
    ],
  },
  {
    label: t(
      'Two moving voices',
      'Два подвижных голоса',
      'Zwei bewegte Stimmen',
    ),
    hint: t(
      'Keep the bass and its octave. Take the sixth down to the fifth and the fourth down to the third.',
      'Удержите бас и его октаву. Сексту ведите вниз в квинту, кварту вниз в терцию.',
      'Halte Bass und Oktave. Führe die Sexte abwärts zur Quinte und die Quarte abwärts zur Terz.',
    ),
    events: [
      { bass: 'G2', figure: '6/4' },
      { bass: 'G2', figure: '5/3' },
    ],
  },
  {
    label: t(
      'Prepare and resolve 4–3',
      'Приготовьте и разрешите 4–3',
      '4–3 vorbereiten und auflösen',
    ),
    hint: t(
      'Retain a note from the first chord as the fourth above the next bass. Resolve it down to the third while the other parts stay.',
      'Оставьте один звук первого аккорда как кварту над новым басом. Разрешите его вниз в терцию при неподвижных остальных голосах.',
      'Halte einen Ton des ersten Akkords als Quarte über dem neuen Bass. Löse ihn abwärts zur Terz auf, während die übrigen Stimmen liegen bleiben.',
    ),
    events: [
      { bass: 'C3', figure: '' },
      { bass: 'G2', figure: '4' },
      { bass: 'G2', figure: '3' },
    ],
  },
  {
    label: t('Avoid parallels', 'Избегайте параллелей', 'Parallelen vermeiden'),
    hint: t(
      'Two 5/3 chords a step apart. Try moving all three upper voices down as the bass moves up.',
      'Два трезвучия на соседних ступенях. Попробуйте направить три верхних голоса вниз при движении баса вверх.',
      'Zwei Dreiklänge im Sekundabstand. Versuche alle Oberstimmen abwärts zu führen, während der Bass steigt.',
    ),
    events: [
      { bass: 'C3', figure: '5/3' },
      { bass: 'D3', figure: '5/3' },
    ],
  },
  {
    label: t('A single 7', 'Одна цифра 7', 'Eine einzelne 7'),
    hint: t(
      'Kittel [25]. Play a complete seventh chord with third, fifth and seventh. Here we isolate the chord.',
      'Киттель [25]. Сыграйте полный септаккорд с терцией, квинтой и септимой. Здесь берём созвучие отдельно.',
      'Kittel [25]. Spiele den vollständigen Septakkord mit Terz, Quinte und Septime. Hier üben wir nur den einzelnen Klang.',
    ),
    events: [{ bass: 'G2', figure: '7' }],
  },
  {
    label: t('Transpose Rule 3', 'Перенесите правило 3', 'Regel 3 versetzen'),
    signature: 'G',
    hint: rise,
    events: [
      { bass: 'F#2', figure: '6/5' },
      { bass: 'G2', figure: '' },
    ],
  },
];
const letters = 'CDEFGAB';
const alterations = ['b', '', '#'];
function code(p: SpelledPitch) {
  return letters[p.letter] + alterations[p.accidental + 1] + p.octave;
}
export function readPitch(name: string) {
  const match = /^([A-G])([b#]?)([2-5])$/.exec(name);
  if (!match) throw new RangeError('Expected a spelled keyboard pitch');
  const [, step, alter, octave] = match;
  return pitchAtStep(
    letters.indexOf(step) + 7 * (Number(octave) - 4) - 2,
    'treble',
    alterations.indexOf(alter) - 1,
  );
}
function written(p: SpelledPitch) {
  return letters[p.letter] + alterations[p.accidental + 1];
}
export function expandBass(entry: BassEvent, signature?: 'G') {
  const bass = readPitch(entry.bass);
  if (!Object.hasOwn(figures, entry.figure))
    throw new RangeError('Unsupported figures');
  return figures[entry.figure].map((n) => {
    const step = 7 * (bass.octave - 4) + bass.letter - 2 + n - 1;
    const sign =
      n === 3 && ['♯', '♭', '♮'].includes(entry.figure)
        ? entry.figure
        : n === 6 && entry.figure === '♯6'
          ? '♯'
          : '';
    const alteration = sign
      ? sign === '♭'
        ? -1
        : sign === '♯'
          ? 1
          : 0
      : signature === 'G' && pitchAtStep(step, 'treble').letter === 3
        ? 1
        : 0;
    return { n, pitch: pitchAtStep(step, 'treble', alteration) };
  });
}
export const bassChoices = [
  'F#2',
  'G2',
  'A2',
  'B2',
  'C3',
  'D3',
  'E3',
  'F3',
  'F#3',
  'G3',
];
export function upperChoices(study: BassStudy) {
  const options = ['C', 'D', 'E', 'F', 'F#', 'G', 'A', 'B'];
  if (study.events[0].figure === '♭') options.push('Bb', 'A#');
  if (study.events[0].figure === '♯') options.push('G#', 'Ab');
  return [3, 4, 5]
    .flatMap((oct) => options.map((x) => x + oct))
    .filter((name) => {
      const midi = readPitch(name).midi;
      return midi >= 50 && midi <= 76;
    })
    .sort((a, b) => readPitch(a).midi - readPitch(b).midi);
}

const reasons = {
  incomplete: t(
    'Enter the bass and three upper notes.',
    'Укажите бас и три верхние ноты.',
    'Gib Bass und die drei oberen Töne ein.',
  ),
  bass: t(
    'Read the written bass again. Keep its exact octave and sign.',
    'Сверьте бас с записью, включая октаву и знак.',
    'Prüfe den notierten Bass mit Oktave und Vorzeichen.',
  ),
  order: t(
    'Arrange four distinct keys from low to high.',
    'Выберите четыре разные клавиши по порядку снизу вверх.',
    'Ordne vier verschiedene Tasten von tief nach hoch.',
  ),
  spacing: t(
    'Bring the upper voices closer. Here the three right-hand notes fit in one octave.',
    'Сблизьте верхние голоса. Для этой задачи три ноты правой руки должны поместиться в октаву.',
    'Rücke die Oberstimmen näher zusammen. Die rechte Hand soll hier in eine Oktave passen.',
  ),
  spelling: t(
    'Recheck the sign and letter. Count the named interval before applying a change.',
    'Проверьте знак и ступень. Сначала отсчитайте указанный интервал, затем примените изменение.',
    'Prüfe Vorzeichen und Stammton. Zähle erst das Intervall, dann ändere die Tonhöhe.',
  ),
  tones: t(
    'Check the three upper notes against the expanded figures. Include each requested member once.',
    'Сверьте верхние ноты с полной цифровкой. Каждую из трёх указанных нот возьмите один раз.',
    'Vergleiche die drei oberen Töne mit den ergänzten Ziffern. Spiele jeden geforderten Ton einmal.',
  ),
  parallel: t(
    'These voices move together between perfect fifths or octaves. Try a different top note or contrary motion.',
    'Эти голоса идут параллельными чистыми квинтами или октавами. Смените верхнюю ноту или попробуйте противоположное движение.',
    'Diese Stimmen bilden parallele reine Quinten oder Oktaven. Probiere einen anderen höchsten Ton oder Gegenbewegung.',
  ),
  resolution: t(
    'Keep the indicated motion in the same voice. Check preparation and resolution in the hint.',
    'Сохраните указанное движение в том же голосе. Сверьте приготовление и разрешение с подсказкой.',
    'Führe die verlangte Bewegung in derselben Stimme aus. Prüfe Vorbereitung und Auflösung im Hinweis.',
  ),
  leap: t(
    'For this exercise move each upper voice by at most four semitones. Try another position.',
    'В этом упражнении сдвиг каждого верхнего голоса до четырёх полутонов. Попробуйте другое положение.',
    'Bewege hier jede Oberstimme höchstens vier Halbtöne. Probiere eine andere Lage.',
  ),
  ok: t(
    'Bass, spelling, spacing and the required motions match. Compare another top voice.',
    'Бас, состав, расположение и заданные движения совпали. Сравните с другим верхним голосом.',
    'Bass, Schreibweise, Lage und geforderte Bewegungen stimmen. Vergleiche eine andere Oberstimme.',
  ),
};
type Reason = keyof typeof reasons;
function feedback(reason: Reason, index: number, voices: number[] = []) {
  const text = reasons[reason];
  const suffix = voices.length ? ' (' + voices.join(', ') + ')' : '';
  const value =
    reason === 'ok'
      ? text
      : t(
          'Chord ' + (index + 1) + suffix + '. ' + text.en,
          'Созвучие ' + (index + 1) + suffix + '. ' + text.ru,
          'Klang ' + (index + 1) + suffix + '. ' + text.de,
        );
  return { correct: reason === 'ok', reason, index, voices, feedback: value };
}
function transition(
  from: SpelledPitch[],
  to: SpelledPitch[],
  event: BassEvent,
  next: BassEvent,
  index: number,
) {
  const delta = from.map((p, i) => to[i].midi - p.midi);
  for (let low = 0; low < 3; low++) {
    for (let high = low + 1; high < 4; high++) {
      if (delta[low] * delta[high] <= 0) continue;
      const before = (from[high].midi - from[low].midi) % 12;
      const after = (to[high].midi - to[low].midi) % 12;
      if ((before === 7 || before === 0) && after === before)
        return feedback('parallel', index, [low + 1, high + 1]);
    }
  }
  for (let i = 1; i < 4; i++) {
    const part = from[i];
    const degree = ((part.letter - from[0].letter + 7) % 7) + 1;
    const move = delta[i];
    if (
      (event.figure === '6/5' && degree === 5 && move !== -1) ||
      (event.figure === '♯' && degree === 3 && move !== 1) ||
      (event.figure === '6/4' &&
        move !== (degree === 4 ? -1 : degree === 6 ? -2 : 0)) ||
      (next.figure === '4' && to[i].letter === 0 && move !== 0) ||
      (event.figure === '4' && move !== (degree === 4 ? -1 : 0))
    )
      return feedback('resolution', index, [i + 1]);
  }
  const leap = delta.findIndex((n, i) => i > 0 && Math.abs(n) > 4);
  return leap < 0 ? null : feedback('leap', index, [leap + 1]);
}
export function checkBass(study: BassStudy, line: Realization) {
  if (!line.length || line.length > study.events.length)
    throw new RangeError('Unexpected number of chords');
  let prev: SpelledPitch[] = [];
  for (const [i, grip] of line.entries()) {
    const event = study.events[i];
    if (grip.length !== 4 || grip.some((x) => !x))
      return feedback('incomplete', i);
    if (grip[0] !== event.bass) return feedback('bass', i, [1]);
    const chord = grip.map(readPitch);
    const order = chord.findIndex(
      (p, j) => j > 0 && p.midi <= chord[j - 1].midi,
    );
    if (order > 0) return feedback('order', i, [order, order + 1]);
    if (chord[3].midi - chord[1].midi > 12)
      return feedback('spacing', i, [2, 4]);
    const need = expandBass(event, study.signature).map((item) => item.pitch);
    for (let j = 1; j < 4; j++) {
      const p = chord[j];
      const found = need.findIndex((n) => written(n) === written(p));
      if (found < 0) {
        const sign = need.some(
          (n) => n.letter === p.letter || n.midi % 12 === p.midi % 12,
        );
        return feedback(sign ? 'spelling' : 'tones', i, [j + 1]);
      }
      need.splice(found, 1);
    }
    if (i > 0) {
      const issue = transition(prev, chord, study.events[i - 1], event, i);
      if (issue) return issue;
    }
    prev = chord;
  }
  return feedback('ok', line.length - 1);
}
function options(study: BassStudy, event: BassEvent) {
  const bass = readPitch(event.bass);
  const required = expandBass(event, study.signature).map((n) =>
    written(n.pitch),
  );
  const upper = upperChoices(study)
    .map(readPitch)
    .filter((p) => p.midi > bass.midi && required.includes(written(p)));
  const choices: Grip[] = [];
  for (let i = 0; i + 2 < upper.length; i++) {
    const hand = upper.slice(i, i + 3);
    choices.push([event.bass, ...hand.map(code)]);
  }
  return choices;
}
export function realizations(study: BassStudy): Realization[] {
  if (!bassStudies.includes(study))
    throw new RangeError('Expected a known bass study');
  let lines: Realization[] = [[]];
  for (const event of study.events) {
    const grips = options(study, event);
    lines = lines
      .flatMap((line) => grips.map((g) => [...line, g]))
      .filter((line) => checkBass(study, line).correct);
  }
  return lines;
}
export function lineStep(line: Realization, label: LocalText): ListenStep {
  if (!line.length || line.length > 4 || line.some((g) => g.length !== 4))
    throw new RangeError('Expected one to four four-part chords');
  return {
    label,
    midis: line.flat().map((n) => readPitch(n).midi),
    voicesPerChord: 4,
  };
}
export function sightChoices(study: BassStudy, index: number) {
  const model = realizations(study)[0];
  if (!Number.isInteger(index) || !model[index])
    throw new RangeError('No such chord');
  const answer = model[index];
  const bass =
    bassChoices[(bassChoices.indexOf(answer[0]) + 1) % bassChoices.length];
  const wrongBass = [bass, ...answer.slice(1)];
  const wrongMember = [...answer];
  const alternative = upperChoices(study).find((name) => {
    const p = readPitch(name);
    return (
      p.midi > readPitch(answer[1]).midi &&
      p.midi < readPitch(answer[3]).midi &&
      p.midi !== readPitch(answer[2]).midi
    );
  });
  wrongMember[2] = alternative ?? answer[1];
  const choices = [answer, wrongBass, wrongMember];
  const offset = (bassStudies.indexOf(study) + index) % 3;
  return [...choices.slice(offset), ...choices.slice(0, offset)];
}
export const figuredBassListening: readonly ListenStep[] = [5, 6, 7, 8].map(
  (i) => lineStep(realizations(bassStudies[i])[0], bassStudies[i].label),
);

function task(
  prompt: LocalText,
  clue: LocalText,
  rule: LocalText,
  right: LocalText,
  wrong: LocalText,
  why: LocalText,
): StudyQuestion {
  return {
    prompt,
    hints: [clue, rule],
    options: [
      { label: right, feedback: rule },
      { label: wrong, feedback: why },
    ],
    answer: 0,
  };
}
export function figuredBassQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const third = t('Third', 'Терция', 'Terz');
  const sixth = t('Sixth', 'Секста', 'Sexte');
  switch (index % 10) {
    case 0:
      return task(
        t(
          'What does an isolated sharp above a bass note affect in Kittel [14]?',
          'Что меняет отдельный диез над басом у Киттеля [14]?',
          'Was verändert ein einzelnes Kreuz über dem Bass bei Kittel [14]?',
        ),
        t(
          'Supply the omitted number.',
          'Восстановите пропущенную цифру.',
          'Ergänze die fehlende Ziffer.',
        ),
        t(
          'A sign without a number refers here to the third.',
          'Знак без цифры здесь относится к терции.',
          'Das Zeichen ohne Ziffer bezieht sich hier auf die Terz.',
        ),
        third,
        sixth,
        t(
          'Put the sharp beside 6 to change the sixth.',
          'Для изменения сексты поставьте диез при 6.',
          'Für die Sexte steht das Kreuz bei der 6.',
        ),
      );
    case 1:
      return task(
        t(
          'No key accidentals. Which pitch does ♯6 require above A?',
          'При ключе нет знаков. Какой звук обозначает ♯6 над [[ля]]?',
          'Keine Generalvorzeichen. Welchen Ton fordert ♯6 über a?',
        ),
        t(
          'Count six letter names including the bass.',
          'Считайте шесть названий, включая бас.',
          'Zähle sechs Stammtöne einschließlich Bass.',
        ),
        t(
          'A sixth above A is F. Apply the sharp there.',
          'Секста над [[ля]] — [[фа]]. Повышаем её до [[фа-диез]].',
          'Die Sexte über a ist f. Das Kreuz ergibt fis.',
        ),
        t('F♯', '[[фа-диез]]', 'fis'),
        t('C♯', '[[до-диез]]', 'cis'),
        t(
          'That is the raised third. The number 6 directs the sign elsewhere.',
          'Это повышенная терция. Знак относится к цифре 6.',
          'Das ist die erhöhte Terz. Das Zeichen gehört zur 6.',
        ),
      );
    case 2:
      return task(
        t(
          'One sharp in the signature. A natural stands alone above D. Which third?',
          'При ключе один диез. Над [[ре]] отдельный бекар. Какая терция нужна?',
          'Ein Kreuz als Vorzeichnung. Über d steht nur ein Auflösungszeichen. Welche Terz?',
        ),
        t(
          'Count three letter names before reading the accidental.',
          'Сначала отсчитайте три ступени.',
          'Zähle zuerst drei Stammtöne.',
        ),
        bassStudies[3].hint,
        t('F', '[[фа]]', 'f'),
        t('F♯', '[[фа-диез]]', 'fis'),
        t(
          'That follows the key signature but misses the cancellation.',
          'Так получится по ключевым знакам без учёта отмены.',
          'Das folgt der Vorzeichnung, übergeht aber die Auflösung.',
        ),
      );
    case 3:
      return task(
        t(
          'Complete 6/5 over the bass according to Rule 3. Which unprinted interval belongs?',
          'Дополните 6/5 по правилу 3. Какой интервал подразумевается?',
          'Ergänze 6/5 nach Regel 3. Welches Intervall fehlt im Druck?',
        ),
        t(
          'These are three different intervals in the right hand.',
          'В правой руке нужны три разных интервала над басом.',
          'Die rechte Hand braucht drei verschiedene Intervalle über dem Bass.',
        ),
        rise,
        third,
        t('Octave', 'Октава', 'Oktave'),
        t(
          'Doubling the bass here would leave out a chord member.',
          'Удвоение баса здесь вытеснит один из звуков аккорда.',
          'Eine Bassverdopplung würde einen Akkordton verdrängen.',
        ),
      );
    case 4:
      return task(
        t(
          'A horizontal 4–3 over one bass is read how?',
          'Как читать горизонтальную запись 4–3 над одним басом?',
          'Wie liest man 4–3 nebeneinander über einem Bass?',
        ),
        t(
          'Follow one voice in time.',
          'Проследите во времени за одним голосом.',
          'Verfolge eine Stimme in der Zeit.',
        ),
        t(
          'The fourth resolves down to the third in the same part.',
          'Кварта разрешается вниз в терцию в том же голосе.',
          'Die Quarte löst sich in derselben Stimme abwärts zur Terz auf.',
        ),
        t('In succession', 'Последовательно', 'Nacheinander'),
        t('At once', 'Одновременно', 'Gleichzeitig'),
        t(
          'A vertical stack would request simultaneous intervals.',
          'Вертикальный столбик задал бы одновременные интервалы.',
          'Für gleichzeitige Intervalle stünden die Ziffern übereinander.',
        ),
      );
    case 5:
      return task(
        t(
          'Which entry completes a single 7 in the full four-part model?',
          'Чем дополнить отдельную 7 в полном четырёхголосном варианте?',
          'Was ergänzt die einzelne 7 im vollständigen vierstimmigen Modell?',
        ),
        t('Retain the third.', 'Сохраните терцию.', 'Behalte die Terz.'),
        bassStudies[10].hint,
        plain('5/3'),
        plain('6/3'),
        t(
          'A sixth would replace the required fifth.',
          'Секста вытеснит нужную квинту.',
          'Eine Sexte würde die verlangte Quinte verdrängen.',
        ),
      );

    case 6:
      return task(
        t(
          'Do the figures determine which upper note has to be highest in an ordinary 5/3?',
          'Задают ли цифры верхнюю ноту обычного 5/3?',
          'Legen die Ziffern im gewöhnlichen 5/3 den höchsten Ton fest?',
        ),
        t(
          'Compare Kittel’s three positions.',
          'Сопоставьте три положения у Киттеля.',
          'Vergleiche Kittels drei Lagen.',
        ),
        bassStudies[0].hint,
        t('No', 'Нет', 'Nein'),
        t('Yes, always the fifth', 'Да, всегда квинта', 'Ja, immer die Quinte'),
        t(
          'The stack gives intervals over the bass without fixing this register.',
          'Столбик задаёт интервалы от баса без закрепления этого регистра.',
          'Die Ziffern bezeichnen Intervalle über dem Bass und legen dieses Register nicht fest.',
        ),
      );
    case 7:
      return task(
        t(
          'Two voices both rise by a tone while staying a perfect fifth apart. What does the exercise flag?',
          'Два голоса поднялись на тон, сохранив между собой чистую квинту. Что отметит проверка?',
          'Zwei Stimmen steigen beide um einen Ganzton im Abstand einer reinen Quinte. Was meldet die Übung?',
        ),
        t(
          'Compare the same pair at both attacks.',
          'Сравните одну и ту же пару при обеих атаках.',
          'Vergleiche dasselbe Paar bei beiden Einsätzen.',
        ),
        reasons.parallel,
        t('Parallel fifths', 'Параллельные квинты', 'Quintparallelen'),
        t(
          'A bass in the wrong octave',
          'Бас не в той октаве',
          'Bass in falscher Oktave',
        ),
        t(
          'This description gives no prescribed bass register. It specifies the motion of the pair.',
          'Регистр баса не задан. Описано движение пары голосов.',
          'Das Bassregister ist nicht vorgegeben. Beschrieben ist die Bewegung des Stimmenpaars.',
        ),
      );
    case 8:
      return task(
        t(
          'What comes first when reading a new continuo line?',
          'С чего начать чтение новой партии континуо?',
          'Was hilft zuerst beim Lesen einer neuen Continuostimme?',
        ),
        t(
          'Find the foundation and its rhythm.',
          'Найдите основу и её ритм.',
          'Suche die Grundlage und ihren Rhythmus.',
        ),
        t(
          'Read the bass and key signature, scan the next figures, then try simple grips in time.',
          'Прочитайте бас и знаки при ключе, просмотрите следующие цифры, затем возьмите простые созвучия в ритме.',
          'Lies Bass und Vorzeichnung, überblicke die nächsten Ziffern und spiele dann einfache Griffe im Puls.',
        ),
        t(
          'Follow bass and pulse',
          'Вести бас и пульс',
          'Bass und Puls verfolgen',
        ),
        t(
          'Start by adding ornaments',
          'Сразу добавлять украшения',
          'Mit Verzierungen beginnen',
        ),
        t(
          'Secure the bass and changes of harmony before adding detail.',
          'Сначала закрепите бас и смены гармонии.',
          'Sichere zuerst Bass und Harmoniewechsel.',
        ),
      );
    default:
      return task(
        t(
          'A bass has only a 6. Which additional intervals does Kittel [15] initially prescribe?',
          'При басе только 6. Какие интервалы добавляет Киттель в начале [15]?',
          'Über dem Bass steht nur 6. Welche Intervalle ergänzt Kittel am Anfang von [15]?',
        ),
        t(
          'Look for the specific historical model of doubling.',
          'Уточните удвоение именно в этом историческом образце.',
          'Prüfe die Verdopplung in genau diesem historischen Modell.',
        ),
        bassStudies[1].hint,
        plain('3 + 8'),
        plain('4 + 8'),
        t(
          'Taking the fourth would change the harmony to 6/4.',
          'Кварта изменила бы цифровку на 6/4.',
          'Die Quarte ergäbe eine andere Bezifferung, nämlich 6/4.',
        ),
      );
  }
}
