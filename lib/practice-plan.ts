import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';

export const patterns = {
  A: {
    midis: [60, 62, 64, 62],
    label: t(
      'A · C4 – D4 – E4 – D4',
      'A · [[до]] – [[ре]] – [[ми]] – [[ре]]',
      'A · c′ – d′ – e′ – d′',
    ),
  },
  B: {
    midis: [60, 64, 62, 60],
    label: t(
      'B · C4 – E4 – D4 – C4',
      'B · [[до]] – [[ми]] – [[ре]] – [[до]]',
      'B · c′ – e′ – d′ – c′',
    ),
  },
  X: {
    midis: [64, 62, 60, 62],
    label: t(
      'X · E4 – D4 – C4 – D4',
      'X · [[ми]] – [[ре]] – [[до]] – [[ре]]',
      'X · e′ – d′ – c′ – d′',
    ),
  },
} as const;
// Reserve the third phrase for the transfer check in the workshop.
export const planListening: readonly ListenStep[] = [patterns.A, patterns.B];
export type Pattern = keyof typeof patterns;
export const schedules = {
  blocked: ['A', 'A', 'B', 'B'],
  interleaved: ['A', 'B', 'A', 'B'],
} as const;
export type Order = keyof typeof schedules;
export type JournalEntry = {
  order: Order;
  goal: string;
  cue: string;
  finished: number;
  answers: string[];
  followUp: null | {
    at: number;
    recall: string;
    transfer: string;
    reflection: string;
  };
};

export function compareContour(id: Pattern, answer: string) {
  const notes = patterns[id].midis;
  const target = notes.slice(1).map((next, i) => (next > notes[i] ? '↑' : '↓'));
  const first = target.findIndex((direction, i) => answer[i] !== direction);
  return {
    target: target.join(''),
    first,
    matches: target.filter((direction, i) => answer[i] === direction).length,
  };
}

export function roundScore(row: JournalEntry) {
  return schedules[row.order].filter(
    (id, i) => compareContour(id, row.answers[i]).matches === 3,
  ).length;
}

export const diaryKey = 'oml.practice-plan.v1';
export const maxEntries = 24;
export const maxNote = 200;
const validText = (s: unknown) => typeof s === 'string' && s.length <= maxNote;
const answer = (s: unknown) => typeof s === 'string' && /^[↑↓]{3}$/u.test(s);
const time = (n: number) =>
  Number.isSafeInteger(n) && n >= 0 && n <= 8640000000000000;
function validEntry(row: JournalEntry) {
  if (
    !row ||
    Object.keys(row).length !== 6 ||
    (row.order !== 'blocked' && row.order !== 'interleaved') ||
    !validText(row.goal) ||
    !validText(row.cue) ||
    !time(row.finished) ||
    !Array.isArray(row.answers) ||
    row.answers.length !== 4 ||
    !row.answers.every(answer)
  )
    return false;
  const check = row.followUp;
  return (
    check === null ||
    (check &&
      Object.keys(check).length === 4 &&
      time(check.at) &&
      answer(check.recall) &&
      answer(check.transfer) &&
      validText(check.reflection))
  );
}

export function encodeDiary(rows: JournalEntry[]) {
  return JSON.stringify({ version: 1, entries: rows });
}
export function decodeDiary(value: string): JournalEntry[] {
  if (value.length > 100000) throw new RangeError('Diary too large');
  const data = JSON.parse(value);
  if (
    !data ||
    data.version !== 1 ||
    Object.keys(data).length !== 2 ||
    !Array.isArray(data.entries) ||
    data.entries.length > maxEntries ||
    !data.entries.every(validEntry)
  )
    throw new TypeError('Unknown practice diary');
  return data.entries;
}

// Cases exercise the distinction named in the prompt. Individual goals and
// reflections in the lab deliberately have no automatic right/wrong score.
function caseOf(
  prompt: LocalText,
  clue: LocalText,
  rule: LocalText,
  best: LocalText,
  alternative: LocalText,
  issue: LocalText,
): StudyQuestion {
  return {
    prompt,
    hints: [clue, rule],
    options: [
      { label: best, feedback: rule },
      { label: alternative, feedback: issue },
    ],
    answer: 0,
  };
}
const cases = [
  caseOf(
    t(
      'How can you check whether you remember a four-note contour?',
      'Как проверить, запомнили ли вы контур из четырёх звуков?',
      'Wie prüfst du, ob du dir die Kontur von vier Tönen gemerkt hast?',
    ),
    t(
      'What can you compare with the model?',
      'Что можно сверить с образцом?',
      'Was kannst du mit der Vorlage vergleichen?',
    ),
    t(
      'Four notes give three moves. Hide the model and check each move afterwards.',
      'У четырёх звуков три хода. Скройте образец и затем сверьте каждый ход.',
      'Vier Töne ergeben drei Bewegungen. Verdecke die Vorlage und prüfe danach jede Bewegung.',
    ),
    t(
      'Draw the three directions from memory',
      'Восстановить три направления по памяти',
      'Drei Richtungen aus dem Gedächtnis zeichnen',
    ),
    t(
      'Record the time spent listening',
      'Записать время прослушивания',
      'Die Hörzeit notieren',
    ),
    t(
      'Time records effort. To check memory, produce the contour before looking.',
      'Время показывает затраты. Для проверки памяти восстановите контур до просмотра.',
      'Die Dauer zeigt den Aufwand. Für die Gedächtnisprobe zeichne vor dem Nachsehen die Kontur.',
    ),
  ),
  caseOf(
    t(
      'For B the model is ↑ ↓ ↓. You drew ↑ ↑ ↓. Which pair should you isolate first?',
      'Для B дано ↑ ↓ ↓. Вы записали ↑ ↑ ↓. Какую пару выделить сначала?',
      'Die Vorlage für B lautet ↑ ↓ ↓. Du hast ↑ ↑ ↓ gezeichnet. Welches Paar übst du zuerst?',
    ),
    t(
      'Each arrow links two notes.',
      'Каждая стрелка связывает два звука.',
      'Jeder Pfeil verbindet zwei Töne.',
    ),
    t(
      'Only the second arrow differs. Practise notes 2–3, then put them back into B.',
      'Различается вторая стрелка. Разберите звуки 2–3, затем верните их в B.',
      'Nur der zweite Pfeil weicht ab. Übe Ton 2–3 und füge sie wieder in B ein.',
    ),
    t('Notes 2–3', 'Звуки 2–3', 'Ton 2–3'),
    t('Notes 3–4', 'Звуки 3–4', 'Ton 3–4'),
    t(
      'The last move already falls in both versions. Compare the middle arrow.',
      'Последний ход в обоих вариантах вниз. Сравните среднюю стрелку.',
      'Die letzte Bewegung fällt bereits in beiden Fassungen. Vergleiche den mittleren Pfeil.',
    ),
  ),
  caseOf(
    t(
      'Compare A A B B with alternating tasks. Which order keeps the workload equal?',
      'Сравните A A B B с чередованием. В каком порядке объём работы сохранён?',
      'Vergleiche A A B B mit abwechselnden Aufgaben. Welche Folge erhält den Umfang?',
    ),
    t(
      'Count each letter separately.',
      'Считайте каждую букву отдельно.',
      'Zähle jeden Buchstaben einzeln.',
    ),
    t(
      'Two attempts per pattern keep the number of trials constant while the order changes.',
      'По две попытки на рисунок сохраняют число проб при смене порядка.',
      'Zwei Versuche je Muster halten die Zahl der Versuche bei geänderter Reihenfolge gleich.',
    ),
    t('A B A B', 'A B A B', 'A B A B'),
    t('A B A B A', 'A B A B A', 'A B A B A'),
    t(
      'An extra A changes both order and amount. Drop the last A.',
      'Лишняя A меняет порядок и объём. Уберите последнюю A.',
      'Ein zusätzliches A ändert Reihenfolge und Umfang. Streiche das letzte A.',
    ),
  ),
  caseOf(
    t(
      'Which plan spaces practice of A across sessions?',
      'Как распределить работу над A по разным занятиям?',
      'Welcher Plan verteilt A auf mehrere Einheiten?',
    ),
    t(
      'Track when you return to A.',
      'Проследите, когда вы возвращаетесь к A.',
      'Achte darauf, wann du zu A zurückkehrst.',
    ),
    t(
      'A return on a later day separates the sessions. The gap here is a trial choice.',
      'Возврат в другой день разделяет занятия. Длину паузы здесь выбирают для пробы.',
      'Die Rückkehr an einem anderen Tag trennt die Einheiten. Den Abstand wählst du versuchsweise.',
    ),
    t('A today, A tomorrow', 'A сегодня, A завтра', 'A heute, A morgen'),
    t(
      'A B A without a break today',
      'A B A сегодня без перерыва',
      'A B A heute ohne Pause',
    ),
    t(
      'A B A switches tasks within one sitting. Schedule another session for A.',
      'A B A меняет задания в одном занятии. Запланируйте ещё одно занятие с A.',
      'A B A wechselt die Aufgabe innerhalb einer Einheit. Plane eine weitere Einheit mit A.',
    ),
  ),
  caseOf(
    t(
      'You expected to miss the last move. Only the first was wrong. How can your diary guide the next try?',
      'Вы ожидали ошибку в конце, но ошиблись только в начале. Что записать для следующей попытки?',
      'Du hast am Ende einen Fehler erwartet. Nur der Anfang war falsch. Wie hilft dein Eintrag beim nächsten Versuch?',
    ),
    t(
      'Separate prediction and observation.',
      'Разделите прогноз и наблюдение.',
      'Trenne Vermutung und Beobachtung.',
    ),
    t(
      'Revise the prediction against your answer and target the actual mismatch.',
      'Сверьте прогноз с ответом и займитесь фактическим расхождением.',
      'Vergleiche die Vermutung mit deiner Antwort und übe die tatsächliche Abweichung.',
    ),
    t(
      'Note the mismatch and check the first pair',
      'Отметить расхождение и проверить первую пару',
      'Abweichung notieren und das erste Paar prüfen',
    ),
    t(
      'Keep the original plan for the last pair',
      'Сохранить прежний план для последней пары',
      'Beim Plan für das letzte Paar bleiben',
    ),
    t(
      'The last pair matched. Record where prediction and performance diverged.',
      'Последняя пара совпала. Отметьте, где результат разошёлся с прогнозом.',
      'Das letzte Paar stimmte. Halte fest, wo Vermutung und Ergebnis auseinanderlagen.',
    ),
  ),
  caseOf(
    t(
      'After a break, which task probes transfer of contour reading?',
      'Какое задание после паузы проверяет перенос навыка чтения контура?',
      'Welche Aufgabe prüft nach einer Pause den Transfer beim Lesen einer Kontur?',
    ),
    t(
      'Keep the skill and change the material.',
      'Сохраните навык и смените материал.',
      'Behalte die Fertigkeit bei und ändere das Material.',
    ),
    t(
      'Tracing an unfamiliar melody applies the same comparisons to new notes.',
      'Определяя контур незнакомой мелодии, вы применяете те же сравнения к другим звукам.',
      'Bei einer unbekannten Melodie wendest du dieselben Vergleiche auf andere Töne an.',
    ),
    t(
      'Trace a new four-note melody',
      'Определить контур новой мелодии из четырёх звуков',
      'Die Kontur einer neuen Viertonfolge bestimmen',
    ),
    t(
      'Recall A without help',
      'Вспомнить A без подсказки',
      'A ohne Hilfe abrufen',
    ),
    t(
      'Unassisted recall of A checks retention. Also try a different phrase.',
      'Воспроизведение A проверяет сохранение в памяти. Попробуйте также другую фразу.',
      'Der freie Abruf von A prüft das Behalten. Versuche zusätzlich eine andere Phrase.',
    ),
  ),
  caseOf(
    t(
      'You missed yesterday’s session. Which plan gives a concrete cue for restarting?',
      'Вчера вы пропустили занятие. В каком плане есть конкретный сигнал для возвращения?',
      'Gestern fiel das Üben aus. Welcher Plan gibt einen konkreten Anlass zum Wiedereinstieg?',
    ),
    t(
      'Identify a familiar event.',
      'Найдите привычное событие.',
      'Suche ein vertrautes Ereignis.',
    ),
    t(
      'Link one small action to a recurring situation that fits your day.',
      'Свяжите одно небольшое действие с привычной ситуацией своего дня.',
      'Verbinde eine kleine Handlung mit einer vertrauten Alltagssituation.',
    ),
    t(
      'Recall A after breakfast',
      'Вспомнить A после завтрака',
      'Nach dem Frühstück A abrufen',
    ),
    t(
      'Work harder next time',
      'В следующий раз стараться больше',
      'Mich nächstes Mal mehr anstrengen',
    ),
    t(
      'The intention leaves the start open. Name a moment and an action.',
      'Намерение оставляет начало неопределённым. Укажите момент и действие.',
      'Der Vorsatz lässt den Anfang offen. Nenne einen Anlass und eine Handlung.',
    ),
  ),
  caseOf(
    t(
      'You scored 2/4 in blocks, then 4/4 alternating the same patterns. What can you conclude?',
      'Сначала вы получили 2/4 в блоках, затем 4/4 с чередованием тех же рисунков. Какой вывод обоснован?',
      'Erst 2/4 im Block, dann 4/4 im Wechsel mit denselben Mustern. Was kannst du schließen?',
    ),
    t(
      'What else changed on the second run?',
      'Что ещё изменилось во второй серии?',
      'Was änderte sich außerdem in der zweiten Runde?',
    ),
    t(
      'The second score is higher. Familiarity also changed, so the cause is uncertain.',
      'Второй результат выше. Знакомство с примерами тоже изменилось, поэтому причина неясна.',
      'Der zweite Wert ist höher. Auch die Vertrautheit änderte sich, die Ursache bleibt offen.',
    ),
    t(
      'The second round went better',
      'Во второй серии результат выше',
      'Die zweite Runde lief besser',
    ),
    t(
      'Switching tasks caused the improvement',
      'Чередование вызвало улучшение',
      'Der Wechsel verursachte den Fortschritt',
    ),
    t(
      'You already knew the patterns on the second round. Reverse the order next time and compare after a break.',
      'Во второй серии рисунки уже знакомы. В другой раз поменяйте порядок серий и сравните после паузы.',
      'In der zweiten Runde kanntest du die Muster schon. Kehre die Reihenfolge um und vergleiche nach einer Pause.',
    ),
  ),
];
export function planQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  return cases[index % cases.length];
}
