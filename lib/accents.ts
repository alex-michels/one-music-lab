import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export type Meter = '2/4' | '3/4' | '6/8';
export type AccentPattern = 'even' | 'pairs' | 'triples';
export type RhythmLine = {
  meter: Meter;
  pickup: boolean;
  notes: readonly boolean[];
  /** One-based position of the left note of the tie. Zero means no tie. */
  tie: number;
  pattern: AccentPattern;
};
export const markings: Record<AccentPattern, readonly number[]> = {
  even: [],
  pairs: [1, 3, 5],
  triples: [1, 4],
};
export function regroup(
  meter: '3/4' | '6/8',
  pattern: AccentPattern,
): RhythmLine {
  return {
    meter,
    pattern,
    notes: [true, true, true, true, true, true],
    pickup: false,
    tie: 0,
  };
}

export const exercises: readonly {
  label: LocalText;
  hint: LocalText;
  why: LocalText;
  line: RhythmLine;
}[] = [
  {
    label: t('1 · Inside 2/4', '1 · Внутри 2/4', '1 · Im 2/4-Takt'),
    hint: t(
      'Hold the second eighth over beat 2, then attack the last eighth.',
      'Удержите вторую восьмую на второй доле и вновь вступите на последней восьмой.',
      'Halte die zweite Achtel über den Beginn der zweiten Zählzeit und setze auf der letzten Achtel neu ein.',
    ),
    why: t(
      'The sound starts on the “and” of 1 and replaces the attack on 2.',
      'Звук начинается на «и» после первой доли и продолжается без новой атаки на второй.',
      'Der Ton beginnt auf dem „und“ nach eins und ersetzt den Einsatz auf zwei.',
    ),
    line: {
      meter: '2/4',
      pickup: false,
      notes: [true, true, true, true],
      tie: 2,
      pattern: 'even',
    },
  },
  {
    label: t(
      '2 · With rests in 3/4',
      '2 · Паузы в 3/4',
      '2 · Pausen im 3/4-Takt',
    ),
    hint: t(
      'Divide into three pairs. Keep the end of the first and last pairs silent. Hold from the end of the middle pair.',
      'Разбейте запись на три пары. В конце первой и последней пары нужны паузы. Удержите звук с конца средней пары.',
      'Bilde drei Paare. Lass die erste und letzte Gruppe mit einer Pause enden. Halte den Ton vom Ende des mittleren Paars weiter.',
    ),
    why: t(
      'The “and” of 2 carries over 3. Beat 3 is lighter than beat 1, but stronger than the preceding offbeat.',
      'Звук с «и» после второй доли переходит на третью. Третья доля легче первой, но весомее предшествующего «и».',
      'Das „und“ nach zwei klingt über die drei. Die dritte Zählzeit ist leichter als die erste, aber schwerer als das vorherige „und“.',
    ),
    line: {
      meter: '3/4',
      pickup: false,
      notes: [true, false, true, true, true, false],
      tie: 4,
      pattern: 'even',
    },
  },
  {
    label: t(
      '3 · Across a barline',
      '3 · Через тактовую черту',
      '3 · Über den Taktstrich',
    ),
    hint: t(
      'The first eighth is a pickup. Count “and | 1 and 2 and”. Keep the sound through the downbeat before the rest.',
      'Первая восьмая — затакт. Считайте «и | раз и два и». Удержите звук на сильной доле до паузы.',
      'Die erste Achtel ist ein Auftakt. Zähle „und | eins und zwei und“. Halte den Ton über die Eins bis zur Pause.',
    ),
    why: t(
      'The pickup and the first eighth in the full bar share one attack. The barline marks the downbeat even without a new sound.',
      'На затакт и первую восьмую полного такта приходится одна атака. Черта отмечает сильную долю даже без нового вступления.',
      'Auftakt und erste Achtel des vollen Taktes haben einen gemeinsamen Einsatz. Auch ohne neuen Ton bleibt die Eins am Taktstrich erkennbar.',
    ),
    line: {
      meter: '2/4',
      pickup: true,
      notes: [true, true, false, true, true],
      tie: 1,
      pattern: 'even',
    },
  },
];

/** The writing exercise uses one fixed pitch and at most one tie. */
export function validTie(line: RhythmLine) {
  const { meter, pickup, notes, tie, pattern } = line;
  const count = (meter === '2/4' ? 4 : 6) + Number(pickup);
  if (
    !['2/4', '3/4', '6/8'].includes(meter) ||
    typeof pickup !== 'boolean' ||
    count > 6 ||
    notes.length !== count ||
    Array.from(notes).some((n) => typeof n !== 'boolean') ||
    !Number.isInteger(tie) ||
    tie < 0 ||
    tie >= count ||
    !Object.hasOwn(markings, pattern)
  )
    throw new RangeError('Choose a supported rhythm line');
  return tie === 0 || (notes[tie - 1] && notes[tie]);
}

export type Stroke = { start: number; length: number; marked: boolean };
export function strokes(line: RhythmLine): Stroke[] {
  if (!validTie(line)) throw new RangeError('A tie needs two notes');
  const events: Stroke[] = [];
  for (const [i, note] of line.notes.entries()) {
    if (!note || (line.tie > 0 && i === line.tie)) continue;
    events.push({
      start: i,
      length: line.tie === i + 1 ? 2 : 1,
      marked: markings[line.pattern].includes(i + 1),
    });
  }
  return events;
}

/** One numbered eighth per cell. The pickup, if present, precedes the full bar. */
export function beamGroups(line: RhythmLine) {
  const groups: number[][] = [];
  const size = line.meter === '6/8' ? 3 : 2;
  for (let i = Number(line.pickup); i < line.notes.length; i += size) {
    const group = Array.from({ length: size }, (_, j) => i + j);
    if (group.every((index) => line.notes[index])) groups.push(group);
  }
  return groups;
}

export const tieIssue = t(
  'A rest cannot carry a tie. Use notes at both ends or move the tie.',
  'Лига не соединяется с паузой. Поставьте ноты на обоих концах или перенесите лигу.',
  'Eine Pause kann keinen Haltebogen tragen. Setze an beide Enden Noten oder verschiebe den Bogen.',
);

type Exercise = (typeof exercises)[number];
export function checkWriting(
  goal: Exercise,
  notes: readonly boolean[],
  tie: number,
) {
  const draft = { ...goal.line, notes, tie };
  const retry = (feedback: LocalText) => ({ correct: false, feedback });
  if (!validTie(draft)) return retry(tieIssue);
  const mismatch = notes.findIndex((value, i) => value !== goal.line.notes[i]);
  if (mismatch >= 0) {
    const pos = mismatch + 1;
    return retry(
      goal.line.notes[mismatch]
        ? t(
            'Position ' +
              pos +
              ' needs a notehead. A held sound also needs a written note after the tie.',
            'На позиции ' +
              pos +
              ' нужна нота. Для продолжения звука второй конец лиги тоже ставят у ноты.',
            'An Position ' +
              pos +
              ' fehlt ein Notenkopf. Auch der gehaltene Ton braucht am Bogenende eine Note.',
          )
        : t(
            'Position ' + pos + ' must be silent. Use an eighth rest.',
            'На позиции ' + pos + ' нужна тишина. Поставьте восьмую паузу.',
            'Position ' + pos + ' bleibt stumm. Setze eine Achtelpause.',
          ),
    );
  }
  if (tie === 0)
    return retry(
      t(
        'The written values fit, but the long sound starts again. Connect its two eighths.',
        'Длительности записаны, но долгий звук атакуется дважды. Соедините его восьмые лигой.',
        'Die Werte stimmen, aber der lange Ton setzt erneut ein. Verbinde seine beiden Achtel.',
      ),
    );
  if (tie !== goal.line.tie)
    return retry(
      t(
        'Your tie removes the attack at position ' +
          (tie + 1) +
          '. Find the single long sound in the target.',
        'Ваша лига убрала атаку на позиции ' +
          (tie + 1) +
          '. Найдите в образце единственный долгий звук.',
        'Dein Bogen entfernt den Einsatz an Position ' +
          (tie + 1) +
          '. Suche in der Vorlage den einzigen langen Ton.',
      ),
    );
  return { correct: true, feedback: goal.why };
}

const samplesPerEighth = 2400;
function playLine(line: RhythmLine, label: LocalText): ListenStep {
  const sequence = strokes(line);
  const count = line.notes.length;
  return {
    label,
    synth: () => {
      const sampleRate = 12000;
      const pcm = new Float32Array(samplesPerEighth * count);
      for (const { start, length, marked } of sequence) {
        const size = length * samplesPerEighth;
        for (let i = 0; i < size; i++) {
          const edge = Math.min(i, size - i - 1, 240);
          const envelope = 0.5 - 0.5 * Math.cos((Math.PI * edge) / 240);
          pcm[start * samplesPerEighth + i] =
            (marked ? 0.34 : 0.16) *
            envelope *
            Math.sin((2 * Math.PI * 440 * i) / sampleRate);
        }
      }
      return { sampleRate, pcm };
    },
  };
}
export function lineSteps(line: RhythmLine): readonly ListenStep[] {
  if (!validTie(line) || !line.notes.some(Boolean)) return [];
  return [playLine(line, t('My line', 'Моя запись', 'Meine Notenzeile'))];
}
export function writingSteps(
  goal: Exercise,
  line: RhythmLine,
): readonly ListenStep[] {
  return [
    playLine(goal.line, t('Target', 'Образец', 'Vorlage')),
    ...lineSteps(line),
  ];
}
export const accentsListening: readonly ListenStep[] = [
  playLine(
    regroup('6/8', 'triples'),
    t('6/8 · 1 and 4', '6/8 · 1 и 4', '6/8 · 1 und 4'),
  ),
  playLine(
    regroup('6/8', 'pairs'),
    t(
      '6/8 · temporary pairs',
      '6/8 · временные пары',
      '6/8 · vorübergehende Paare',
    ),
  ),
  playLine(
    regroup('3/4', 'pairs'),
    t('New 3/4 · 1, 3, 5', 'Новый размер 3/4 · 1, 3, 5', 'Neu 3/4 · 1, 3, 5'),
  ),
  playLine(
    exercises[0].line,
    t(
      '2/4 · held over 2',
      '2/4 · лига на вторую долю',
      '2/4 · über die Zwei gehalten',
    ),
  ),
];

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
const hemiola = t('Hemiola', 'Гемиола', 'Hemiole');
const change = t(
  'Written meter change',
  'Смена размера в записи',
  'Notierter Taktwechsel',
);
const count = (n: number) => t(String(n), String(n), String(n));
export function accentsQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const round = Math.floor(index / 8);
  const beats = 2 + (round % 3);
  switch (index % 8) {
    case 0:
      return task(
        t(
          'A single quarter pickup leads into ' +
            beats +
            '/4. On which beat number does it begin?',
          'Перед размером ' +
            beats +
            '/4 одна затактовая четверть. На какой счёт она начинается?',
          'Eine Viertel als Auftakt führt in den ' +
            beats +
            '/4-Takt. Auf welcher Zählzeit beginnt sie?',
        ),
        t(
          'Count backward from the first downbeat.',
          'Отсчитайте назад от первой сильной доли.',
          'Zähle vom ersten Taktanfang zurück.',
        ),
        t(
          'A single quarter fills the last beat of the imagined previous bar.',
          'Одна четверть занимает последнюю долю воображаемого предыдущего такта.',
          'Eine Viertel füllt die letzte Zählzeit des gedachten vorherigen Taktes.',
        ),
        count(beats),
        count(1),
        t(
          'Count 1 falls after the pickup at the start of the full bar.',
          'Счёт «раз» приходится после затакта на начало полного такта.',
          'Die Eins folgt dem Auftakt am Beginn des vollen Taktes.',
        ),
      );
    case 1:
      return task(
        t(
          'What supports calling an opening a general upbeat in Riemann’s analysis?',
          'Что позволяет говорить о генеральном затакте в анализе Римана?',
          'Was spricht bei Riemann für einen Generalauftakt?',
        ),
        t(
          'Which span of music does the opening prepare?',
          'Что именно подготавливает начало?',
          'Welchen Abschnitt bereitet der Beginn vor?',
        ),
        t(
          'Listen for the start of a larger unit and ask whether the opening leads toward it.',
          'Найдите начало крупного построения и проверьте, ведёт ли к нему вступление.',
          'Suche den Beginn einer größeren Einheit und prüfe, ob die Einleitung darauf hinführt.',
        ),
        t(
          'Its role in preparing a larger unit',
          'Подготовка целого построения',
          'Die Vorbereitung einer größeren Einheit',
        ),
        t(
          'An incomplete first bar alone',
          'Только неполнота первого такта',
          'Allein ein unvollständiger erster Takt',
        ),
        t(
          'The number of written beats by itself does not establish a formal function.',
          'По числу записанных долей нельзя установить функцию в форме.',
          'Die Zahl der notierten Schläge allein bestimmt die Funktion in der Form nicht.',
        ),
      );
    case 2: {
      const compound = round % 2 === 0;
      const meter = compound ? '6/8' : '3/4';
      return task(
        t(
          'Number six eighths from 1 to 6. Which positions begin the usual beats in ' +
            meter +
            '?',
          'Пронумеруйте шесть восьмых от 1 до 6. Где обычно начинаются доли в ' +
            meter +
            '?',
          'Nummeriere sechs Achtel von 1 bis 6. Wo beginnen die üblichen Zählzeiten im ' +
            meter +
            '-Takt?',
        ),
        t(
          'Count eighths per beat.',
          'Посчитайте восьмые в доле.',
          'Zähle die Achtel pro Schlag.',
        ),
        compound
          ? t(
              'The two dotted-quarter beats each span three eighths.',
              'Каждая из двух четвертей с точкой занимает три восьмые.',
              'Jede der beiden punktierten Viertel umfasst drei Achtel.',
            )
          : t(
              'Three quarter beats each span two eighths.',
              'Каждая из трёх четвертей занимает две восьмые.',
              'Jede der drei Viertel umfasst zwei Achtel.',
            ),
        compound
          ? t('1, 4', '1, 4', '1, 4')
          : t('1, 3, 5', '1, 3, 5', '1, 3, 5'),
        compound
          ? t('1, 3, 5', '1, 3, 5', '1, 3, 5')
          : t('1, 4', '1, 4', '1, 4'),
        t(
          'That grouping fits the other meter in the lab. Both bars have the same total length at the same eighth pulse.',
          'Такая группировка соответствует другому размеру лаборатории. При одинаковой восьмой длительности тактов равны.',
          'Diese Gruppierung passt zur anderen Taktart im Labor. Bei gleicher Achteldauer sind beide Takte gleich lang.',
        ),
      );
    }
    case 3:
      return task(
        t(
          'A performer emphasizes the “and” after 1 in 2/4. Where is the written downbeat?',
          'В размере 2/4 исполнитель выделил «и» после первой доли. Где сильная доля по записи?',
          'Im 2/4-Takt wird das „und“ nach eins betont. Wo bleibt der notierte Taktschwerpunkt?',
        ),
        t(
          'Look for the barline.',
          'Найдите тактовую черту.',
          'Suche den Taktstrich.',
        ),
        t(
          'The first beat remains the metrical anchor even when a later attack is louder.',
          'Первая доля сохраняет метрическую опору, даже если следующий звук громче.',
          'Die erste Zählzeit bleibt der metrische Bezug, selbst wenn der nächste Einsatz lauter ist.',
        ),
        t('On 1', 'На «раз»', 'Auf eins'),
        t('On the “and”', 'На «и»', 'Auf dem „und“'),
        t(
          'The emphasis can create syncopation without moving the barline.',
          'Выделение слабого времени может создать синкопу без перемещения тактовой черты.',
          'Die Betonung einer leichten Stelle kann ohne Verschiebung des Taktstrichs eine Synkope bilden.',
        ),
      );
    case 4: {
      const beat = (round % 2) + 1;
      const left = 2 * beat;
      const pair = (n: number) =>
        t(n + ' → ' + (n + 1), n + ' → ' + (n + 1), n + ' → ' + (n + 1));
      return task(
        t(
          'In 3/4, number six eighths 1–6. Hold the “and” of ' +
            beat +
            ' into the next beat. Where does the tie go?',
          'В размере 3/4 пронумеруйте восьмые от 1 до 6. Удержите «и» после доли ' +
            beat +
            ' до середины следующей доли. Где нужна лига?',
          'Nummeriere im 3/4-Takt die Achtel von 1 bis 6. Halte das „und“ nach ' +
            beat +
            ' bis in die nächste Zählzeit. Wohin gehört der Haltebogen?',
        ),
        t(
          'Each beat contains two positions.',
          'В каждой доле две позиции.',
          'Jede Zählzeit umfasst zwei Positionen.',
        ),
        t(
          'The tie begins on an even position and ends at the next odd position.',
          'Лига начинается на чётной позиции и ведёт к следующей нечётной.',
          'Der Bogen beginnt auf einer geraden Position und führt zur folgenden ungeraden.',
        ),
        pair(left),
        pair(left - 1),
        t(
          'That tie starts on the beat and ends before the next one.',
          'Такая лига начинается на доле и не переходит на следующую.',
          'Dieser Bogen beginnt auf dem Schlag und reicht nicht in den nächsten hinein.',
        ),
      );
    }
    case 5:
      return task(
        t(
          'A passage stays in 6/8. Between bars grouped in threes, one bar stresses eighths 1, 3 and 5. What does that suggest?',
          'Отрывок сохраняет 6/8. Между тактами с группами по три в одном такте выделены восьмые 1, 3 и 5. О чём это говорит?',
          'Ein Abschnitt bleibt im 6/8-Takt. Zwischen Takten mit Dreiergruppen betont ein Takt die Achtel 1, 3 und 5. Was liegt nahe?',
        ),
        t(
          'Compare the two layers.',
          'Сопоставьте два слоя.',
          'Vergleiche die beiden Ebenen.',
        ),
        t(
          'The written grouping 3 + 3 supports a temporary layer 2 + 2 + 2.',
          'Поверх записанной группировки 3 + 3 временно звучит 2 + 2 + 2.',
          'Über dem notierten 3 + 3 erklingt vorübergehend 2 + 2 + 2.',
        ),
        hemiola,
        change,
        t(
          'The signature stays in place. A different accent alone cannot prove a written change.',
          'Знак размера сохраняется. По акцентам нельзя доказать смену размера в записи.',
          'Die Taktangabe bleibt stehen. Ein anderer Akzent allein belegt keinen notierten Wechsel.',
        ),
      );
    case 6:
      return task(
        t(
          'After 6/8 the score explicitly sets 3/4 and continues in pairs of eighths. What can you confirm?',
          'После 6/8 в партитуре указан размер 3/4, дальше восьмые идут парами. Что можно подтвердить?',
          'Nach 6/8 steht ausdrücklich 3/4 und die Achtel bleiben paarweise gruppiert. Was ist gesichert?',
        ),
        t(
          'Use the signature and the following bars.',
          'Смотрите на знак размера и следующие такты.',
          'Prüfe Taktangabe und Folgetakte.',
        ),
        t(
          'The new signature establishes three quarter beats in the score.',
          'Новый знак размера задаёт в записи три четвертные доли.',
          'Die neue Taktangabe legt drei Viertelschläge fest.',
        ),
        change,
        t(
          'Only a passing accent against unchanged 6/8',
          'Только временный акцент при неизменных 6/8',
          'Nur ein Akzent bei unverändertem 6/8-Takt',
        ),
        t(
          'Here the score itself changes. A similar sound can also arise with the earlier signature.',
          'Здесь меняется сама запись. Похожее звучание возможно и при прежнем размере.',
          'Hier ändert sich die Notation selbst. Ein ähnlicher Klang wäre auch mit der alten Taktangabe möglich.',
        ),
      );
    default:
      return task(
        t(
          'A single eighth pickup is tied to the first eighth of the full bar at the same pitch. How many attacks?',
          'Затактовая восьмая связана лигой с первой восьмой полного такта на той же высоте. Сколько атак?',
          'Eine Auftaktachtel ist mit der ersten gleich hohen Achtel im vollen Takt durch einen Haltebogen verbunden. Wie viele Einsätze?',
        ),
        t(
          'Follow the curve across the barline.',
          'Проследите за дугой через черту.',
          'Folge dem Bogen über den Taktstrich.',
        ),
        t(
          'One attack lasts a quarter across the barline.',
          'Один звук с одной атакой длится четверть через тактовую черту.',
          'Ein Einsatz klingt über den Taktstrich insgesamt eine Viertel lang.',
        ),
        count(1),
        count(2),
        t(
          'The second head extends the first sound. A fresh attack would break the tie.',
          'Вторая головка продлевает первый звук. Новая атака нарушила бы лигу.',
          'Der zweite Kopf verlängert den ersten Ton. Ein neuer Einsatz würde die Bindung aufheben.',
        ),
      );
  }
}
