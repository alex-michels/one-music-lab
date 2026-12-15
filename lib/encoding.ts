import type { StudyQuestion } from './foundation-study';
import type { ListenStep } from './lesson-listening';
import { localizedText as t, type LocalText } from './i18n';
import { frequencyForMidi } from './music';
import { describeBar, type Bar } from './score-exchange';

export const examples: readonly { label: LocalText; bar: Bar }[] = [
  {
    label: t(
      'A · Dot and natural',
      'А · Точка и бекар',
      'A · Punkt und Auflösungszeichen',
    ),
    bar: [
      { letter: 3, alter: 1, ticks: 6 },
      { letter: 4, alter: 0, ticks: 2 },
      { letter: 3, alter: 0, ticks: 8 },
    ],
  },
  {
    label: t('B · Two dots', 'Б · Две точки', 'B · Zwei Punkte'),
    bar: [
      { letter: 6, alter: -1, ticks: 14 },
      { letter: 5, alter: 0, ticks: 2 },
    ],
  },
  {
    label: t(
      'C · Repeated sharp pitch',
      'В · Повтор повышенной ноты',
      'C · Wiederholter erhöhter Ton',
    ),
    bar: [
      { letter: 3, alter: 1, ticks: 4 },
      { letter: 3, alter: 1, ticks: 4 },
      { letter: 3, alter: 0, ticks: 8 },
    ],
  },
  {
    label: t(
      'D · Same key, two spellings',
      'Г · Одна клавиша, два написания',
      'D · Eine Taste, zwei Schreibweisen',
    ),
    bar: [
      { letter: 0, alter: 1, ticks: 8 },
      { letter: 1, alter: -1, ticks: 8 },
    ],
  },
];
export function playBar(bar: Bar, label: LocalText): ListenStep {
  const notes = describeBar(bar);
  return {
    label,
    synth: () => {
      const sampleRate = 12000;
      const pcm = new Float32Array(sampleRate);
      let start = 0;
      for (const { pitch, ticks } of notes) {
        const length = ticks * 750;
        const frequency = frequencyForMidi(pitch.midi);
        for (let i = 0; i < length; i++) {
          const ramp = Math.min(i, length - i - 1, 120);
          pcm[start + i] =
            0.13 *
            (1 - Math.cos((Math.PI * ramp) / 120)) *
            Math.sin((2 * Math.PI * frequency * i) / sampleRate);
        }
        start += length;
      }
      return { pcm, sampleRate };
    },
  };
}
export const encodingListening: readonly ListenStep[] = examples.map(
  ({ bar, label }) => playBar(bar, label),
);
function question(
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
const count = (n: number) => t(String(n), String(n), String(n));
export function encodingQuestion(index: number): StudyQuestion {
  if (!Number.isSafeInteger(index) || index < 0)
    throw new RangeError('Expected a non-negative study index');
  const units = [8, 16, 24][Math.floor(index / 8) % 3];
  switch (index % 8) {
    case 0:
      return question(
        t(
          'MusicXML. A quarter occupies ' +
            units +
            ' units. Which duration gives an ordinary dotted eighth?',
          'MusicXML. В четверти ' +
            units +
            ' ед. Какое значение duration у обычной восьмой с точкой?',
          'MusicXML. Eine Viertel hat ' +
            units +
            ' Einheiten. Welchen duration-Wert hat eine gewöhnliche punktierte Achtel?',
        ),
        t(
          'Halve the quarter, then add half the result.',
          'Возьмите половину четверти и прибавьте половину результата.',
          'Halbiere die Viertel und addiere die Hälfte des Ergebnisses.',
        ),
        t(
          'An eighth plus a sixteenth takes three quarters of one beat here.',
          'Восьмая и шестнадцатая вместе занимают три четверти этой доли.',
          'Achtel und Sechzehntel dauern hier zusammen drei Viertel eines Schlags.',
        ),
        count((units * 3) / 4),
        count(units / 2),
        t(
          'That is the undotted eighth. Add the dot to the spelling and extend the duration.',
          'Это восьмая без точки. Добавьте точку в записи и удлините ноту.',
          'Das ist die einfache Achtel. Ergänze den Punkt und verlängere die Dauer.',
        ),
      );
    case 1:
      return question(
        t(
          'A sharp pitch repeats within the bar in the same octave. No new sign is printed. What stays in MusicXML?',
          'Повтор повышенной ноты в том же такте и той же октаве без нового знака. Что сохранится в MusicXML?',
          'Ein um einen Halbton erhöhter Ton wiederholt sich im selben Takt und in derselben Oktave ohne neues Zeichen. Was bleibt in MusicXML?',
        ),
        t(
          'Separate the pitch from the mark on the staff.',
          'Разделите высоту и знак у ноты.',
          'Trenne Tonhöhe und Zeichen im System.',
        ),
        t(
          'The pitch is still raised one semitone. The written accidental is omitted here.',
          'Звук по-прежнему выше на полутон. Знак у второй ноты здесь пропускаем.',
          'Der Ton bleibt um einen Halbton erhöht. Hier entfällt das zweite Versetzungszeichen.',
        ),
        t('alter = 1', 'alter = 1', 'alter = 1'),
        t('alter = 0', 'alter = 0', 'alter = 0'),
        t(
          'Zero would return to the natural pitch. This would require a natural in this example.',
          'Ноль вернул бы основную ступень. В нашем примере тогда нужен бекар.',
          'Null würde den Stammton wiederherstellen. Hier wäre dafür ein Auflösungszeichen nötig.',
        ),
      );
    case 2:
      return question(
        t(
          'An MEI note has dur="4" and dots="2". What completes a full 2/4 bar?',
          'У ноты MEI dur="4" и dots="2". Чем дополнить такт 2/4?',
          'Eine MEI-Note trägt dur="4" und dots="2". Was füllt den 2/4-Takt auf?',
        ),
        t(
          'Count eight sixteenths in the bar.',
          'В такте восемь шестнадцатых.',
          'Zähle acht Sechzehntel im Takt.',
        ),
        t(
          'The note fills 4 + 2 + 1 sixteenths. One remains.',
          'Нота занимает 4 + 2 + 1 шестнадцатых. Осталась одна.',
          'Die Note belegt 4 + 2 + 1 Sechzehntel. Eine bleibt übrig.',
        ),
        t('One sixteenth', 'Одна шестнадцатая', 'Eine Sechzehntel'),
        t('One eighth', 'Одна восьмая', 'Eine Achtel'),
        t(
          'That would work after only one dot. The second dot adds a sixteenth.',
          'Так получилось бы с одной точкой. Вторая добавляет шестнадцатую.',
          'Das passt bei nur einem Punkt. Der zweite fügt eine Sechzehntel hinzu.',
        ),
      );
    case 3:
      return question(
        t(
          'Two notes return with the same piano key but a different letter and sign. Did this exchange preserve spelling?',
          'При возврате сохранилась клавиша, но изменились название ступени и знак. Сохранилось ли написание?',
          'Nach dem Austausch ist die Klaviertaste gleich, aber Stammton und Zeichen wechseln. Blieb die Schreibweise erhalten?',
        ),
        t(
          'Check the staff position as well as playback.',
          'Проверьте положение на стане и звучание.',
          'Prüfe neben der Wiedergabe die Position im System.',
        ),
        t(
          'A different letter moves the notehead. Equal temperament can hide this change from the ear.',
          'Другая ступень сдвигает головку. В равномерной темперации разницу можно не услышать.',
          'Ein anderer Stammton verschiebt den Kopf. In gleichstufiger Stimmung kann der Unterschied unhörbar bleiben.',
        ),
        t('No', 'Нет', 'Nein'),
        t('Yes', 'Да', 'Ja'),
        t(
          'Playback alone cannot verify the accidental and the staff position.',
          'По одному звучанию нельзя проверить знак и позицию на стане.',
          'Die Wiedergabe allein prüft weder Zeichen noch Position.',
        ),
      );
    case 4:
      return question(
        t(
          'All durations match after typesetting. One notehead moves right to leave room for a flat. What changed?',
          'После набора длительности совпадают. Головку сдвинули вправо, чтобы поместился бемоль. Что изменилось?',
          'Nach dem Satz stimmen alle Dauern. Ein Kopf rückt nach rechts, um für ein ♭ Platz zu lassen. Was hat sich geändert?',
        ),
        t(
          'Look for a difference on the page.',
          'Ищите изменение на странице.',
          'Suche die Änderung auf dem Blatt.',
        ),
        t(
          'Horizontal space can accommodate signs. Here attack times follow the durations.',
          'При расстановке учитывают место для знаков. Здесь время атак задают длительности.',
          'Der Satz reserviert Platz für Zeichen. Hier bestimmen die Dauern die Einsätze.',
        ),
        t('Spacing', 'Расстановка нот', 'Abstände'),
        t('Tempo', 'Темп', 'Tempo'),
        t(
          'A wider gap alone does not specify a tempo change.',
          'Промежуток сам по себе не задаёт перемену темпа.',
          'Ein größerer Abstand allein legt keinen Tempowechsel fest.',
        ),
      );
    case 5:
      return question(
        t(
          'MusicXML says eighth with one dot but duration is 4 at divisions 8. Keep the written value in this exercise. What needs repair?',
          'В MusicXML восьмая с точкой, но duration = 4 при divisions = 8. Для этой задачи сохраните написанную длительность. Что исправить?',
          'MusicXML zeigt eine punktierte Achtel, aber duration ist 4 bei divisions 8. Der notierte Wert soll bleiben. Was änderst du?',
        ),
        t(
          'One eighth is four units.',
          'На восьмую приходится четыре единицы.',
          'Eine Achtel zählt vier Einheiten.',
        ),
        t(
          'The dot adds two units. Confirm that the entire bar still adds to sixteen.',
          'Точка добавляет две единицы. Проверьте сумму по такту, должно получиться шестнадцать.',
          'Der Punkt fügt zwei Einheiten hinzu. Prüfe für den ganzen Takt die Summe sechzehn.',
        ),
        t('duration → 6', 'duration → 6', 'duration → 6'),
        t('duration → 8', 'duration → 8', 'duration → 8'),
        t(
          'Eight units make a quarter, too long for this spelling.',
          'Восемь единиц составляют четверть. Это длиннее указанной ноты.',
          'Acht Einheiten ergeben eine Viertel. Das ist zu lang.',
        ),
      );
    case 6:
      return question(
        t(
          'The local reader rejects a complete two-part score. Which conclusion is justified?',
          'Местный редактор отклонил полную партитуру двух партий. Какой вывод обоснован?',
          'Der lokale Leser weist eine vollständige Partitur mit zwei Stimmen zurück. Welcher Schluss ist zulässig?',
        ),
        t(
          'Compare the lab limits with the format.',
          'Сопоставьте рамки опыта с возможностями формата.',
          'Vergleiche die Grenzen des Labors mit dem Format.',
        ),
        t(
          'The lab handles a single line. Keep the original and make a separate supported example.',
          'Здесь одна строка. Сохраните оригинал и сделайте отдельный подходящий пример.',
          'Hier wird eine einzelne Linie gelesen. Bewahre das Original und erstelle ein eigenes passendes Beispiel.',
        ),
        t(
          'Outside this profile',
          'Вне учебного профиля',
          'Außerhalb dieses Profils',
        ),
        t('Invalid XML', 'Некорректный XML', 'Ungültiges XML'),
        t(
          'The local check cannot determine the validity of an entire score under a full schema.',
          'Местная проверка не определяет соответствие всей партитуры полной схеме.',
          'Die lokale Prüfung beurteilt nicht die Gültigkeit nach einem vollständigen Schema.',
        ),
      );
    default:
      return question(
        t(
          'An altered note returns to its natural pitch within the same bar. Which MEI attribute displays the cancellation?',
          'Повышенную ноту в том же такте возвращают к основной высоте. Как показать в MEI отмену знака?',
          'Ein erhöhter Ton kehrt im selben Takt zum Stammton zurück. Welches MEI-Attribut zeigt die Auflösung?',
        ),
        t(
          'Choose a written accidental.',
          'Нужен видимый знак.',
          'Wähle ein geschriebenes Zeichen.',
        ),
        t(
          'The written natural is accid="n". Check for it before the head.',
          'Бекар записывается как accid="n". Ищите его перед головкой.',
          'Das Auflösungszeichen steht als accid="n" vor dem Kopf.',
        ),
        t('accid="n"', 'accid="n"', 'accid="n"'),
        t('accid.ges="n"', 'accid.ges="n"', 'accid.ges="n"'),
        t(
          'The gestural attribute alone records the inflection for performance without specifying a visible sign.',
          'Атрибут исполнения сам по себе задаёт высоту без указания видимого знака.',
          'Das Attribut für die Ausführung allein bestimmt die Alteration ohne sichtbares Zeichen.',
        ),
      );
  }
}
