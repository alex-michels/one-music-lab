'use client';
import { useMemo, useState } from 'react';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import {
  bypass,
  compareEffects,
  corrections,
  effectControls,
  effectSteps,
  recipes,
  stages,
  type Effects,
} from '@/lib/effects';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import styles from './effects-lab.module.css';

const names = {
  eq: t('1 · EQ at 1320 Hz', '1 · Эквалайзер, 1320 Гц', '1 · EQ bei 1320 Hz'),
  ratio: t('2 · Compression', '2 · Компрессия', '2 · Kompression'),
  delay: t('3 · One repeat', '3 · Один повтор', '3 · Eine Wiederholung'),
  tail: t('4 · Room RT60', '4 · Время реверберации', '4 · Nachhallzeit'),
};
const off = t('Off', 'Выкл.', 'Aus');
const ms = t('ms', 'мс', 'ms');
const db = t('dB', 'дБ', 'dB');

export function EffectsLab(props: WorkshopProps) {
  const { lang } = props;
  const [settings, setSettings] = useState(bypass);
  const [task, setTask] = useState(0);
  const [checked, check] = useState(false);
  const { dry, wet } = useMemo(() => compareEffects(settings), [settings]);
  // Both rows share a scale. A quiet repeat must remain visible on a phone.
  const scale = 54 / Math.max(...dry.peaks, ...wet.peaks);
  const recipe = recipes[task];
  const mistake = stages.find((key) => settings[key] !== recipe.target[key]);
  const decimal = (n: number) =>
    n.toLocaleString(lang, {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    });
  const local = (label: LocalText) => label[lang];
  function format(key: keyof Effects, value: number) {
    if (key === 'eq') return (value > 0 ? '+' : '') + value + ' ' + local(db);
    if (key === 'ratio') return value + '∶1';
    return value === 0 ? local(off) : value + ' ' + local(ms);
  }
  function change(next: Effects) {
    setSettings(next);
    check(false);
  }
  return (
    <section className={'pitch-workshop ' + styles.rack}>
      <h2>
        {local(
          t(
            'The same two notes, before and after',
            'Две ноты до и после обработки',
            'Zwei Töne vor und nach der Bearbeitung',
          ),
        )}
      </h2>
      <p>
        {local(
          t(
            'First compare A and B with all stages off. Change one control at a time. Watch the second attack at 300 ms, then the gap after the notes. Listening is optional.',
            'Сначала сравните A и B при выключенной обработке. Меняйте по одному параметру. Следите за вторым вступлением на 300 мс и за паузой после нот. Можно работать без звука.',
            'Vergleiche A und B zuerst ohne Bearbeitung. Ändere einen Regler nach dem anderen. Beobachte den zweiten Einsatz bei 300 ms und die Pause nach den Tönen. Hören ist freiwillig.',
          ),
        )}
      </p>
      <fieldset>
        <legend>
          {local(
            t('Set up the chain', 'Настройте цепь', 'Stelle die Kette ein'),
          )}{' '}
          · {task + 1}/{recipes.length}
        </legend>
        <p>{local(recipe.title)}</p>
        <div className="workshop-controls">
          {stages.map((key) => (
            <label key={key}>
              {local(names[key])}
              <select
                value={settings[key]}
                onChange={(event) =>
                  change({ ...settings, [key]: Number(event.target.value) })
                }
              >
                {effectControls[key].map((v) => (
                  <option key={v} value={v}>
                    {format(key, v)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <figure className={'workshop-score ' + styles.plot}>
          <svg viewBox="0 0 310 168" aria-hidden="true">
            {[dry, wet].map(({ peaks }, row) => (
              <g key={row} transform={'translate(23,' + (row * 72 + 62) + ')'}>
                <text x="-20" y="-17">
                  {row === 0 ? 'A' : 'B'}
                </text>
                <path d="M0 1h280" stroke="currentColor" />
                {peaks.map((v, n) => (
                  <rect
                    key={n}
                    x={n * 4}
                    y={-scale * v}
                    width="3"
                    height={scale * v}
                  />
                ))}
              </g>
            ))}
            {[0, 300, 700, 1400].map((n) => (
              <g key={n} transform={'translate(' + (23 + n / 5) + ',0)'}>
                <path
                  d="M0 4v135"
                  strokeDasharray="2 4"
                  stroke="currentColor"
                  opacity=".4"
                />
                <text y="156" textAnchor={n === 1400 ? 'end' : 'middle'}>
                  {n}
                </text>
              </g>
            ))}
          </svg>
          <figcaption>
            {local(
              t(
                'Peak in each 20 ms block on one scale. Time in ms.',
                'Пики за каждые 20 мс в одном масштабе. Время в мс.',
                'Spitzen je 20 ms im selben Maßstab. Zeit in ms.',
              ),
            )}
          </figcaption>
        </figure>
        <output>
          {local(
            t(
              'Whole clip RMS',
              'RMS всего фрагмента',
              'Effektivwert des ganzen Ausschnitts',
            ),
          )}{' '}
          · A {decimal(dry.rms)} · B {decimal(wet.rms)}.{' '}
          {local(t('Peak', 'Пик', 'Spitze'))} · A{' '}
          {decimal(Math.max(...dry.peaks))} · B{' '}
          {decimal(Math.max(...wet.peaks))}.{' '}
          {local(
            t('Peak after 500 ms', 'Пик после 500 мс', 'Spitze nach 500 ms'),
          )}{' '}
          · A {decimal(Math.max(...dry.peaks.slice(25)))} · B{' '}
          {decimal(Math.max(...wet.peaks.slice(25)))}.
        </output>
        <p>
          {local(
            t(
              'Same RMS does not guarantee equal perceived loudness. The numbers refer to digital samples before the volume control.',
              'При одинаковом RMS воспринимаемая громкость может различаться. Числа описывают цифровые отсчёты до регулятора громкости.',
              'Trotz gleichem Effektivwert kann die Lautheit verschieden sein. Die Zahlen beziehen sich auf die Samples vor dem Lautstärkeregler.',
            ),
          )}
        </p>
        <WorkshopPlayback
          key={JSON.stringify(settings)}
          {...props}
          steps={effectSteps(settings)}
        />
        <div className={styles.actions}>
          <button type="button" onClick={() => check(true)}>
            {local(
              t('Check settings', 'Проверить настройки', 'Einstellung prüfen'),
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setTask((task + 1) % recipes.length);
              change(bypass);
            }}
          >
            {local(t('Next task', 'Другое задание', 'Nächste Aufgabe'))}
          </button>
          <button type="button" onClick={() => change(bypass)}>
            {local(t('Reset chain', 'Сбросить цепь', 'Kette zurücksetzen'))}
          </button>
        </div>
        <output>
          {checked &&
            (mistake
              ? local(names[mistake]) + ' · ' + local(corrections[mistake])
              : local(
                  t(
                    'All four settings fit. Compare the peaks and the spaces between notes with A. Which change survives the level match?',
                    'Все четыре настройки подходят. Сравните с A пики и промежутки между нотами. Какое изменение сохранилось после выравнивания?',
                    'Alle vier Einstellungen passen. Vergleiche Spitzen und Pausen mit A. Welche Änderung bleibt nach dem Abgleich bestehen?',
                  ),
                ))}
        </output>
      </fieldset>
    </section>
  );
}
