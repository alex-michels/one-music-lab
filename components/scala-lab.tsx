'use client';
import { useId, useRef, useState } from 'react';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import {
  equalScale,
  linearKeys,
  readKbm,
  readScl,
  SCALE_BYTES,
  TuningFileError,
  tuneKey,
  type TuningScale,
  type KeyboardMap,
} from '@/lib/scala';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './scala-lab.module.css';

const errors: Record<TuningFileError['reason'] | 'read', LocalText> = {
  size: t(
    'Choose a text file up to 64 KiB.',
    'Выберите текстовый файл до 64 КиБ.',
    'Wähle eine Textdatei bis 64 KiB.',
  ),
  count: t(
    'Give 1–256 pitches after the description and count. Check that the number of rows matches.',
    'После описания и числа ступеней укажите от 1 до 256 высот. Сверьте число строк.',
    'Gib nach Beschreibung und Anzahl 1–256 Tonhöhen an. Prüfe die Zeilenzahl.',
  ),
  pitch: t(
    'Use a positive ratio such as 5/4 or cents such as 386.3.',
    'Нужно положительное отношение, например 5/4, или центы, например 386.3.',
    'Nutze ein positives Verhältnis wie 5/4 oder Cent wie 386.3.',
  ),
  period: t(
    'This lab needs a final pitch above 1/1.',
    'Здесь нужна последняя ступень выше 1/1.',
    'Die letzte Stufe muss hier höher als 1/1 sein.',
  ),
  mapping: t(
    'Check the seven header fields, the key range and the list of degrees or x.',
    'Проверьте семь полей заголовка, диапазон клавиш и список ступеней или x.',
    'Prüfe die sieben Kopfzeilen, den Tastenbereich und die Liste der Stufen oder x.',
  ),
  reference: t(
    'Assign a degree to the reference key and set its frequency from 1 to 20000 Hz.',
    'Назначьте опорной клавише ступень и частоту от 1 до 20 000 Гц.',
    'Weise der Bezugstaste eine Stufe und eine Frequenz von 1 bis 20000 Hz zu.',
  ),
  read: t(
    'Could not read the file. Try another local copy.',
    'Файл не прочитан. Попробуйте другую локальную копию.',
    'Lesen fehlgeschlagen. Versuche eine andere lokale Kopie.',
  ),
};
const scaleExample = '5/4 · 3/2 · 2/1\n3\n5/4\n3/2\n2/1';
const mapExample = '4\n0\n127\n60\n62\n550.0\n3\n0\nx\n1\n2';
const divisions = [12, 13, 19, 24, 31, 53];
const numberText = (value: number) => Number(value.toFixed(5)).toString();
const canPlay = (hz: number | null): hz is number =>
  hz !== null && hz >= 100 && hz <= 2050;

export function ScalaLab(props: WorkshopProps) {
  const { lang } = props;
  const heading = useId();
  const [scale, setScale] = useState<TuningScale>(() => equalScale(19, 2));
  const [map, setMap] = useState(linearKeys);
  const [selected, choose] = useState(71);
  const [period, setPeriod] = useState<2 | 3>(2);
  const [problem, report] = useState<TuningFileError | 'read' | null>(null);
  const [busy, reading] = useState(false);
  const ticket = useRef(0);
  function replace(nextScale: TuningScale, nextMap: KeyboardMap, key: number) {
    ticket.current++;
    reading(false);
    report(null);
    setScale(nextScale);
    setMap(nextMap);
    choose(key);
  }
  async function loadFile(kind: 'scl' | 'kbm', file: File) {
    const current = ++ticket.current;
    reading(true);
    report(null);
    try {
      if (file.size > SCALE_BYTES) throw new TuningFileError('size');
      // Keep a legacy Latin-1 description legible. All musical values are ASCII.
      const bytes = await file.arrayBuffer();
      if (ticket.current !== current) return;
      const decoded = new TextDecoder().decode(bytes);
      const data = decoded.includes('\uFFFD')
        ? new TextDecoder('windows-1252').decode(bytes)
        : decoded;
      if (kind === 'scl') setScale(readScl(data));
      else {
        const next = readKbm(data);
        setMap(next);
        choose(next.reference);
      }
    } catch (error) {
      if (ticket.current === current)
        report(error instanceof TuningFileError ? error : 'read');
    } finally {
      if (ticket.current === current) reading(false);
    }
  }
  const result = tuneKey(scale, map, selected);
  const hz = t('Hz', 'Гц', 'Hz')[lang];
  const ct = t('cents', 'центов', 'Cent')[lang];
  const start = Math.min(119, Math.max(0, selected - 4));
  const keys = Array.from({ length: 9 }, (_, i) => start + i);
  const sound =
    result && canPlay(result.hz) && canPlay(map.hz)
      ? [map.hz, result.hz]
      : null;
  const fmt = (n: number) => numberText(n) + ' ' + hz;
  const line = problem && problem !== 'read' ? problem.line : 0;
  const operation = t(
    'Starting key',
    'Начало раскладки',
    'Erste Taste des Musters',
  )[lang];
  const reference = t('Reference key', 'Опорная клавиша', 'Bezugstaste')[lang];
  const keyCaption = t('MIDI key', 'Клавиша MIDI', 'MIDI-Taste')[lang];
  return (
    <section
      className={'pitch-workshop ' + styles.lab}
      aria-labelledby={heading}
    >
      <h2 id={heading}>
        {
          t(
            'Which frequency will the key play?',
            'Какая частота прозвучит на клавише?',
            'Welche Frequenz hat die Taste?',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Start on key 60 at 220 Hz. In 19 equal steps per octave, predict the key one octave higher. Choose it below and check for 440 Hz.',
            'Начните с клавиши 60 при 220 Гц. Если в октаве 19 равных шагов, на какой клавише будет октава вверх? Выберите её ниже и проверьте, получится ли 440 Гц.',
            'Beginne auf Taste 60 bei 220 Hz. Auf welche Taste kommst du bei 19 gleichen Schritten pro Oktave eine Oktave höher? Prüfe unten, ob sie 440 Hz ergibt.',
          )[lang]
        }
      </p>
      <fieldset>
        <legend>
          {
            t(
              'Choose a period, then generate a scale',
              'Выберите период и постройте шкалу',
              'Periode wählen und Skala erzeugen',
            )[lang]
          }
        </legend>
        <div className="workshop-actions">
          <label>
            {
              t(
                'Period ratio',
                'Отношение частот периода',
                'Periodenverhältnis',
              )[lang]
            }
            <select
              value={period}
              onChange={(event) =>
                setPeriod(Number(event.currentTarget.value) as 2 | 3)
              }
            >
              <option value="2">2∶1</option>
              <option value="3">3∶1</option>
            </select>
          </label>
          {divisions.map((n) => (
            <button
              type="button"
              className="secondary-button"
              key={n}
              onClick={() => replace(equalScale(n, period), map, selected)}
            >
              {n} {t('steps', 'шаг.', 'Schritte')[lang]}
            </button>
          ))}
        </div>
        <p>
          {
            t(
              'Generating a scale keeps your mapping. Reset restores both.',
              'Построение шкалы сохраняет раскладку. Сброс восстанавливает обе настройки.',
              'Beim Erzeugen bleibt die Belegung erhalten. Zurücksetzen stellt beides wieder her.',
            )[lang]
          }
        </p>
        <div className="workshop-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() =>
              replace(readScl(scaleExample), readKbm(mapExample), 60)
            }
          >
            {
              t(
                'Try a gap on key 61',
                'Пример с пропуском клавиши 61',
                'Beispiel mit Lücke auf Taste 61',
              )[lang]
            }
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setPeriod(2);
              replace(equalScale(19, 2), linearKeys, 71);
            }}
          >
            {
              t('Reset both', 'Сбросить обе настройки', 'Beides zurücksetzen')[
                lang
              ]
            }
          </button>
        </div>
      </fieldset>
      <details>
        <summary>
          {
            t(
              'Use local .scl and .kbm files',
              'Открыть локальные .scl и .kbm',
              'Lokale .scl und .kbm öffnen',
            )[lang]
          }
        </summary>
        <p>
          {
            t(
              'Each file changes just one setting. Files stay here until you leave the lab. Nothing is uploaded. Limit 64 KiB per file, 1–256 pitches and up to 128 keys.',
              'Каждый файл меняет одну настройку. Данные остаются в лаборатории до ухода со страницы, без отправки в сеть. До 64 КиБ на файл, от 1 до 256 высот и до 128 клавиш.',
              'Jede Datei ändert eine Einstellung. Die Daten bleiben bis zum Verlassen im Labor, ohne Upload. Je Datei bis 64 KiB, 1–256 Tonhöhen und bis zu 128 Tasten.',
            )[lang]
          }
        </p>
        {(['scl', 'kbm'] as const).map((kind) => (
          <label key={kind}>
            {kind === 'scl'
              ? t('Scale', 'Шкала', 'Skala')[lang]
              : t('Keyboard map', 'Раскладка', 'Tastenbelegung')[lang]}{' '}
            (.{kind})
            <input
              type="file"
              accept={'.' + kind}
              disabled={busy}
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                event.currentTarget.value = '';
                if (file) void loadFile(kind, file);
              }}
            />
          </label>
        ))}
        <p>
          {
            t(
              'The two example files below use a reference of 550 Hz on key 62. Check keys 60 to 64.',
              'В двух файлах примера опорная клавиша 62 настроена на 550 Гц. Проверьте клавиши с 60 по 64.',
              'In beiden Beispieldateien gilt Taste 62 bei 550 Hz als Bezug. Prüfe die Tasten 60 bis 64.',
            )[lang]
          }
        </p>
        <div className={styles.examples}>
          <pre>.scl{'\n' + scaleExample}</pre>
          <pre>.kbm{'\n' + mapExample}</pre>
        </div>
      </details>
      {busy && (
        <output>{t('Reading…', 'Чтение…', 'Datei wird gelesen…')[lang]}</output>
      )}
      {problem && (
        <p role="alert">
          {line > 0
            ? t('Line', 'Строка', 'Zeile')[lang] + ' ' + line + '. '
            : ''}
          {errors[problem === 'read' ? 'read' : problem.reason][lang]}{' '}
          {
            t(
              'Previous settings retained.',
              'Сохранены прежние настройки.',
              'Bisherige Einstellungen bleiben erhalten.',
            )[lang]
          }
        </p>
      )}
      <h3>
        {scale.description ||
          t('Untitled scale', 'Шкала без названия', 'Unbenannte Skala')[lang]}
      </h3>
      <p>
        {t('Degrees', 'Ступеней', 'Stufen')[lang]} {scale.cents.length} ·{' '}
        {t('Period', 'Период', 'Periode')[lang]}{' '}
        {numberText(scale.cents[scale.cents.length - 1])} {ct}
      </p>
      <p>
        {operation} {map.middle} · {reference} {map.reference} = {fmt(map.hz)} ·{' '}
        {map.first}–{map.last}
      </p>
      <div className="workshop-controls">
        <label>
          {reference}
          <select
            value={map.reference}
            onChange={(event) => {
              const next = Number(event.currentTarget.value);
              setMap({ ...map, reference: next });
            }}
          >
            {Array.from({ length: 128 }, (_, i) => (
              <option
                key={i}
                value={i}
                disabled={i !== map.reference && !tuneKey(scale, map, i)}
              >
                {i}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Reference pitch', 'Частота опоры', 'Bezugsfrequenz')[lang]}
          <select
            value={map.hz}
            onChange={(event) =>
              setMap({ ...map, hz: Number(event.currentTarget.value) })
            }
          >
            {[...new Set([110, 220, 261.625565, 432, 440, 550, map.hz])]
              .sort((a, b) => a - b)
              .map((n) => (
                <option key={n} value={n}>
                  {fmt(n)}
                </option>
              ))}
          </select>
        </label>
        <label>
          {keyCaption}
          <select
            value={selected}
            onChange={(event) => choose(Number(event.currentTarget.value))}
          >
            {Array.from({ length: 128 }, (_, i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </label>
      </div>
      <table>
        <caption>
          {
            t(
              'Nearby keys · cents from reference',
              'Соседние клавиши · центы от опоры',
              'Nachbartasten · Cent zum Bezug',
            )[lang]
          }
        </caption>
        <thead>
          <tr>
            <th>MIDI</th>
            <th>{t('Degree', 'Ступень', 'Stufe')[lang]}</th>
            <th>{ct}</th>
            <th>{hz}</th>
          </tr>
        </thead>
        <tbody>
          {keys.map((key) => {
            const tone = tuneKey(scale, map, key);
            return (
              <tr
                key={key}
                aria-current={key === selected ? 'true' : undefined}
              >
                <th scope="row">{key}</th>
                {tone ? (
                  <>
                    <td>{tone.degree}</td>
                    <td>{numberText(tone.cents)}</td>
                    <td>{tone.hz === null ? '—' : numberText(tone.hz)}</td>
                  </>
                ) : (
                  <td colSpan={3}>×</td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      <output aria-atomic="true">
        {keyCaption} {selected} ·{' '}
        {result
          ? result.hz === null
            ? t(
                'Outside display range',
                'Вне диапазона индикации',
                'Außerhalb des Anzeigebereichs',
              )[lang]
            : fmt(result.hz)
          : t(
              '× Unmapped or outside the range',
              '× Без ступени или вне диапазона',
              '× Unbelegt oder außerhalb des Bereichs',
            )[lang]}
      </output>
      {result && !sound && (
        <p>
          {
            t(
              'Compare numbers only. Both tones must be within 100–2050 Hz to play.',
              'Сравните числа. Для прослушивания нужны две частоты от 100 до 2050 Гц.',
              'Vergleiche die Zahlen. Beide Töne müssen zur Wiedergabe zwischen 100 und 2050 Hz liegen.',
            )[lang]
          }
        </p>
      )}
      {sound && (
        <WorkshopPlayback
          {...props}
          key={sound.join('/')}
          steps={[
            {
              label: t(
                'Reference and chosen key',
                'Опора и выбранная клавиша',
                'Bezug und gewählte Taste',
              ),
              sineHertz: sound,
              level: 0.2,
            },
          ]}
        />
      )}
    </section>
  );
}
