'use client';
import { useState } from 'react';
import { glyphs } from '@/lib/glyphs';
import { localizedText as t } from '@/lib/i18n';
import { pitchLabel } from '@/lib/notation';
import { staffStep, stemDirection } from '@/lib/staff';
import {
  describeBar,
  readBar,
  readScoreFile,
  scoreLimit,
  ScoreError,
  writeBar,
  exchange,
  type Bar,
} from '@/lib/score-exchange';
import { examples, playBar } from '@/lib/encoding';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './encoding-lab.module.css';

type Lang = WorkshopProps['lang'];
const names = { musicxml: 'MusicXML', mei: 'MEI' };
const soundLabel = t('Checked bar', 'Проверенный такт', 'Geprüfter Takt');
const durations = {
  16: t('Half', 'Половинная', 'Halbe'),
  14: t(
    'Double-dotted quarter',
    'Четверть с двумя точками',
    'Doppelt punktierte Viertel',
  ),
  12: t('Dotted quarter', 'Четверть с точкой', 'Punktierte Viertel'),
  8: t('Quarter', 'Четверть', 'Viertel'),
  6: t('Dotted eighth', 'Восьмая с точкой', 'Punktierte Achtel'),
  4: t('Eighth', 'Восьмая', 'Achtel'),
  2: t('Sixteenth', 'Шестнадцатая', 'Sechzehntel'),
} as Record<number, ReturnType<typeof t>>;
const signs = {
  sharp: t('Sharp', 'Диез', 'Kreuz'),
  flat: t('Flat', 'Бемоль', 'Be'),
  natural: t('Natural', 'Бекар', 'Auflösungszeichen'),
  none: t('No sign', 'Без знака', 'Ohne Zeichen'),
};
const symbols = {
  sharp: glyphs.accidentalSharp,
  flat: glyphs.accidentalFlat,
  natural: glyphs.accidentalNatural,
};

function BarView({
  bar,
  lang,
  spaced,
}: {
  bar: Bar;
  lang: Lang;
  spaced: boolean;
}) {
  const notes = describeBar(bar);
  let edge = 65;
  const positions: { x: number; step: number; y: number; up: boolean }[] = [];
  for (const { ticks, sign, dots, pitch } of notes) {
    if (spaced && sign) edge += 12;
    const x = edge;
    const step = staffStep(pitch, 'treble');
    edge += spaced ? 28 + 2 * ticks + 5 * dots : 48;
    positions.push({
      x,
      step,
      y: 76 - step * 5,
      up: stemDirection(step) === 'up',
    });
  }
  return (
    <figure className="workshop-score">
      <svg
        viewBox={'0 0 ' + (edge + 6) + ' 117'}
        aria-hidden="true"
        fill="currentColor"
      >
        {[36, 46, 56, 66, 76].map((y) => (
          <path key={y} stroke="currentColor" d={'M1 ' + y + 'H' + edge} />
        ))}
        <path
          d={'M' + edge + ' 36v40'}
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d={glyphs.gClef} transform="translate(2 66) scale(.04 -.04)" />
        <text x="35" y="53" fontSize="21" fontWeight="bold" textAnchor="middle">
          2
        </text>
        <text x="35" y="73" fontSize="21" fontWeight="bold" textAnchor="middle">
          4
        </text>
        {notes.map(({ sign, type, dots }, i) => {
          const { x, step, y, up } = positions[i];
          const stemX = up ? 5.8 : -5.8;
          const tip = up ? -35 : 35;
          const flags = type === '16th' ? 2 : type === 'eighth' ? 1 : 0;
          return (
            <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
              {step === -2 && <path d="M-10 0H10" stroke="currentColor" />}
              {sign && (
                <path
                  d={symbols[sign]}
                  transform="translate(-22 0) scale(.04 -.04)"
                />
              )}
              <path
                d={type === 'half' ? glyphs.noteheadHalf : glyphs.noteheadBlack}
                transform="translate(-6 0) scale(.04 -.04)"
              />
              <line
                x1={stemX}
                y1="0"
                x2={stemX}
                y2={tip}
                stroke="currentColor"
              />
              {Array.from({ length: flags }, (_, j) => (
                <path
                  key={j}
                  d={glyphs.flag8thUp}
                  transform={
                    'translate(' +
                    (stemX - 0.5) +
                    ' ' +
                    (tip + (up ? 8 : -8) * j) +
                    ') scale(.04 ' +
                    (up ? '-.035' : '.035') +
                    ')'
                  }
                />
              ))}
              {Array.from({ length: dots }, (_, j) => (
                <circle
                  key={j}
                  cx={14 + j * 6}
                  cy={step % 2 === 0 ? -5 : 0}
                  r="1.65"
                />
              ))}
            </g>
          );
        })}
      </svg>
      <figcaption>
        {
          (spaced
            ? t(
                'Space for signs, dots and duration',
                'Учтены знаки, точки и длительности',
                'Raum für Zeichen, Punkte und Dauer',
              )
            : t(
                'Equal distance between heads',
                'Равные промежутки между головками',
                'Gleiche Kopfabstände',
              ))[lang]
        }{' '}
        · {notes.map((n) => n.ticks).join(' + ')} = 16
      </figcaption>
      <table>
        <caption>
          {
            t(
              '2/4 · 8 units per quarter',
              '2/4 · 8 единиц на четверть',
              '2/4 · 8 Einheiten je Viertel',
            )[lang]
          }
        </caption>
        <thead>
          <tr>
            {[
              t('Pitch', 'Высота', 'Tonhöhe'),
              t('Written sign', 'Знак', 'Zeichen'),
              t('Value', 'Длительность', 'Wert'),
            ].map((title) => (
              <th key={title.en} scope="col">
                {title[lang]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {notes.map(({ pitch, sign, ticks }, i) => (
            <tr key={i}>
              <td>
                <NoteText text={pitchLabel(pitch, lang)} lang={lang} pitch />
              </td>
              <td>{signs[sign ?? 'none'][lang]}</td>
              <td>
                {durations[ticks][lang]} · {ticks}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

const issues = {
  size: t(
    'Use at most 8192 UTF-8 bytes.',
    'Предел файла или текста 8192 байта UTF-8.',
    'Höchstens 8192 UTF-8-Bytes.',
  ),
  encoding: t(
    'Cannot read this file. Choose plain UTF-8 XML.',
    'Не удалось прочитать файл. Выберите текст XML в UTF-8.',
    'Datei nicht lesbar. Wähle unkomprimiertes XML in UTF-8.',
  ),
  markup: t(
    'Use the plain template without declarations other than its XML line, entities or comments.',
    'Используйте шаблон без дополнительных объявлений, сущностей и комментариев.',
    'Nutze die Vorlage ohne zusätzliche Deklarationen, Entitäten und Kommentare.',
  ),
  format: t(
    'Expected score-partwise or mei with version and header.',
    'Нужен корень score-partwise или mei с версией и заголовком.',
    'Erwartet wird score-partwise oder mei mit Version und Kopf.',
  ),
  structure: t(
    'Compare with the exact template. Check tags, attributes, octave 4 and signs.',
    'Сверьте с точным шаблоном теги, атрибуты, номер октавы 4 и знаки.',
    'Vergleiche Elemente, Attribute, Oktave 4 und Zeichen mit der genauen Vorlage.',
  ),
  pitch: t(
    'Use one of the seven letters with at most a single flat or sharp.',
    'Нужна одна из семи ступеней максимум с одним бемолем или диезом.',
    'Nutze einen Stammton mit höchstens einem Be oder Kreuz.',
  ),
  duration: t(
    'Check the base value and dots. One quarter takes 8 units, a dotted eighth takes 6.',
    'Сверьте основную длительность и точки. Четверть занимает 8 единиц, восьмая с точкой 6.',
    'Prüfe Grundwert und Punkte. Eine Viertel hat 8 Einheiten, eine punktierte Achtel 6.',
  ),
  meter: t(
    'Add all notes. A complete 2/4 bar here needs exactly 16 units and at most eight notes.',
    'Сложите длительности. В полном такте 2/4 здесь ровно 16 единиц и не более восьми нот.',
    'Addiere die Werte. Ein voller 2/4-Takt hat hier genau 16 Einheiten und höchstens acht Noten.',
  ),
  sign: t(
    'Check the previous alteration of this letter. Show a change, omit a repeated sign and mark a cancellation.',
    'Проверьте предыдущий знак у той же ступени. Покажите смену и отмену, при повторе знак опустите.',
    'Prüfe die letzte Alteration dieses Stammtons. Zeige Änderung und Auflösung, lasse wiederholte Zeichen weg.',
  ),
};
const start = writeBar(examples[0].bar, 'musicxml');
const broken = [
  {
    label: t(
      'Repair 1 · Duration',
      'Исправьте 1 · Длительность',
      'Reparatur 1 · Dauer',
    ),
    text: start.replace('<duration>6', '<duration>4'),
  },
  {
    label: t(
      'Repair 2 · Bar length',
      'Исправьте 2 · Сумма такта',
      'Reparatur 2 · Taktfüllung',
    ),
    text: writeBar(examples[1].bar, 'mei').replace('dur="16"', 'dur="8"'),
  },
  {
    label: t(
      'Repair 3 · Cancellation',
      'Исправьте 3 · Отмена знака',
      'Reparatur 3 · Auflösung',
    ),
    text: start.replace('<accidental>natural</accidental>', ''),
  },
];

export function EncodingLab({ lang, listen, stopSound }: WorkshopProps) {
  const [accepted, setAccepted] = useState(() => readBar(start));
  const [draft, setDraft] = useState(start);
  const [issue, setIssue] = useState<ScoreError | null>(null);
  const [pending, setPending] = useState(false);
  const [editing, setEditing] = useState(false);
  const [spaced, setSpaced] = useState(true);
  const [sample, setSample] = useState('0');
  const { bar, format } = accepted;
  const formats = ['musicxml', 'mei'] as const;
  const transfers = formats.map((f) => ({ ...exchange(bar, f), format: f }));
  const verified = transfers.every((s) => s.matches);
  function apply(input: string) {
    try {
      const next = readBar(input);
      setAccepted(next);
      setEditing(false);
      setIssue(null);
    } catch (error) {
      setIssue(error as ScoreError);
    }
  }
  function edit(text: string, choice = '') {
    setSample(choice);
    setEditing(true);
    setIssue(null);
    setDraft(text.slice(0, scoreLimit + 1));
  }
  function choose(choice: string) {
    const i = Number(choice);
    const input =
      i < examples.length
        ? writeBar(examples[i].bar, format)
        : broken[i - examples.length].text;
    edit(input, choice);
    apply(input);
  }
  async function upload(file: File) {
    setPending(true);
    try {
      const text = await readScoreFile(file);
      edit(text);
      apply(text);
    } catch (error) {
      setIssue(error as ScoreError);
    } finally {
      setPending(false);
    }
  }
  const draftLabel = t('XML draft', 'Черновик XML', 'XML-Entwurf');
  const checkLabel = t(
    'Check and import',
    'Проверить и принять',
    'Prüfen und übernehmen',
  );
  const preserved = t(
    'The checked bar is unchanged.',
    'Проверенный такт не изменился.',
    'Der geprüfte Takt bleibt unverändert.',
  );
  const note = t('Note', 'Нота', 'Note');
  const status = pending
    ? t('Reading…', 'Чтение…', 'Lesen…')[lang]
    : issue
      ? (issue.position ? note[lang] + ' ' + issue.position + '. ' : '') +
        issues[issue.reason][lang] +
        ' ' +
        preserved[lang]
      : editing
        ? t(
            'Draft only. Check it before exporting.',
            'Это черновик. Проверьте его перед экспортом.',
            'Entwurf. Prüfe ihn vor dem Export.',
          )[lang]
        : names[format] +
          ' · ' +
          t('Imported locally', 'Принято локально', 'Lokal übernommen')[lang];
  return (
    <section className={'pitch-workshop ' + styles.lab}>
      <h2>
        {
          t('Exchange one bar', 'Обмен одним тактом', 'Einen Takt austauschen')[
            lang
          ]
        }
      </h2>
      <p>
        {
          t(
            'Start with A. Follow the first note from XML to the staff. Load the other format, compare the dots, then repair a broken example. Work on a copy.',
            'Начните с А. Проследите путь первой ноты из XML на стан. Загрузите другой формат, сравните точки и исправьте пример с ошибкой. Работайте с копией.',
            'Beginne mit A. Verfolge die erste Note vom XML zum System. Lade das andere Format, vergleiche die Punkte und repariere ein fehlerhaftes Beispiel. Arbeite an einer Kopie.',
          )[lang]
        }
      </p>
      <details>
        <summary>
          {
            t(
              'What can I import?',
              'Что можно загрузить?',
              'Was kann ich einlesen?',
            )[lang]
          }
        </summary>
        <p>
          {
            t(
              'Use the exact MusicXML 4.0 or MEI 5.1 template below. Change only notes. Plain UTF-8 up to 8192 bytes. No archives, DTD, links, comments, extra attributes, chords, rests or ties. A valid score can be outside this profile.',
              'Используйте точный шаблон MusicXML 4.0 или MEI 5.1 ниже. Меняйте только ноты. Текст UTF-8 до 8192 байт. Без архивов, DTD, ссылок, комментариев, добавочных атрибутов, аккордов, пауз и лиг. Корректная партитура может выходить за эти рамки.',
              'Nutze genau die folgende Vorlage für MusicXML 4.0 oder MEI 5.1. Ändere nur Noten. UTF-8 bis 8192 Bytes. Keine Archive, DTD, Links, Kommentare, zusätzlichen Attribute, Akkorde, Pausen oder Bögen. Auch eine gültige Partitur kann außerhalb dieses Profils liegen.',
            )[lang]
          }
        </p>
        <p>
          {
            t(
              'One line, octave 4, single sharp or flat, natural for cancellation. Half, quarter, eighth, sixteenth. One dot on a quarter or eighth, two on a quarter. Total 16 units.',
              'Один голос, первая октава (код 4), одинарные диез и бемоль, бекар для отмены. Половинная, четверть, восьмая, шестнадцатая. Одна точка у четверти или восьмой, две у четверти. Всего 16 единиц.',
              'Eine Stimme, eingestrichene Oktave (Code 4), einfaches Kreuz oder Be, Auflösungszeichen. Halbe, Viertel, Achtel, Sechzehntel. Ein Punkt bei Viertel oder Achtel, zwei bei Viertel. Insgesamt 16 Einheiten.',
            )[lang]
          }
        </p>
      </details>
      <fieldset disabled={pending}>
        <legend>
          {
            t(
              'Input stays on this device',
              'Ввод остаётся на устройстве',
              'Eingabe bleibt auf diesem Gerät',
            )[lang]
          }
        </legend>
        <div className="workshop-controls">
          <label>
            {t('Load example', 'Загрузить пример', 'Beispiel laden')[lang]}
            <select value={sample} onChange={(e) => choose(e.target.value)}>
              <option value="" disabled>
                {t('Custom', 'Свой текст', 'Eigener Text')[lang]}
              </option>
              {[...examples, ...broken].map(({ label }, i) => (
                <option key={i} value={i}>
                  {label[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {
              t(
                'Open a local file',
                'Открыть файл с устройства',
                'Lokale Datei öffnen',
              )[lang]
            }
            <input
              type="file"
              accept=".musicxml,.xml,.mei"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (file) void upload(file);
              }}
            />
          </label>
        </div>
        <label>
          {draftLabel[lang]}
          <textarea
            value={draft}
            rows={10}
            spellCheck={false}
            onChange={(e) => edit(e.target.value)}
          />
        </label>
        <div className="workshop-actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => apply(draft)}
          >
            {checkLabel[lang]}
          </button>
          {transfers.map((s) => (
            <button
              type="button"
              className="secondary-button"
              key={s.format}
              onClick={() => {
                edit(s.text);
                apply(s.text);
              }}
            >
              {
                t(
                  'Replace draft with',
                  'Заменить черновик на',
                  'Entwurf ersetzen durch',
                )[lang]
              }{' '}
              {names[s.format]}
            </button>
          ))}
        </div>
      </fieldset>
      <output>{status}</output>
      <h3>
        {soundLabel[lang]} · {names[format]}
      </h3>
      <label>
        <input
          type="checkbox"
          checked={spaced}
          onChange={(e) => setSpaced(e.target.checked)}
        />
        {
          t(
            ' Adjust horizontal spacing',
            ' Подобрать интервалы между нотами',
            ' Horizontale Abstände anpassen',
          )[lang]
        }
      </label>
      <BarView bar={bar} lang={lang} spaced={spaced} />
      <WorkshopPlayback
        {...{ lang, listen, stopSound }}
        key={transfers[0].text}
        steps={[playBar(bar, soundLabel)]}
      />
      <p>
        {
          t(
            'Round trip of the checked bar through both formats. Compare letters, inflections and durations in order.',
            'Возврат проверенного такта через оба формата. Сверяем ступени, альтерацию и длительности по порядку.',
            'Rückweg des geprüften Takts durch beide Formate. Vergleiche Stammtöne, Alterationen und Dauern der Reihe nach.',
          )[lang]
        }{' '}
        <strong>
          {verified
            ? t('Match', 'Совпадают', 'Übereinstimmung')[lang]
            : t('Mismatch', 'Расхождение', 'Abweichung')[lang]}
        </strong>
      </p>
      {verified && !editing && !pending && !issue && (
        <div className="workshop-actions">
          {transfers.map((s) => (
            <a
              key={s.format}
              href={
                'data:application/xml;charset=utf-8,' +
                encodeURIComponent(s.text)
              }
              download={'bar.' + s.format}
            >
              {t('Download', 'Скачать', 'Herunterladen')[lang]}{' '}
              {names[s.format]}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
