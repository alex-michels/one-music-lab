'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  models,
  periods,
  type Period,
  range,
  tonics,
  positions,
  analyse,
  compareModel,
  assessPhrase,
  collectionPitch,
  keyboard,
  collectionStep,
} from '@/lib/collections';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

function Circle({
  period,
  ordered,
  changed,
  mirror,
  amount,
}: {
  period: Period;
  ordered: readonly number[];
  changed: readonly number[];
  mirror: boolean;
  amount: number;
}) {
  function point(place: number, radius: number) {
    const angle = (place * 2 * Math.PI) / period;
    return {
      x: 146 + Math.sin(angle) * radius,
      y: 146 - Math.cos(angle) * radius,
    };
  }
  const first = point(amount / 2, 115),
    second = point((amount + period) / 2, 115);
  return (
    <svg viewBox="0 0 292 292" width={292} aria-hidden="true">
      {mirror && (
        <line
          x1={first.x}
          y1={first.y}
          x2={second.x}
          y2={second.y}
          stroke="currentColor"
          strokeDasharray="4 4"
        />
      )}
      {[72, 102].map((r) => (
        <circle
          key={r}
          r={r}
          cx={146}
          cy={146}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.55}
        />
      ))}
      {range(period).map((n) => {
        const outer = point(n, 102),
          inner = point(n, 72);
        return (
          <g key={n}>
            <text
              {...point(n, 130)}
              textAnchor="middle"
              dominantBaseline="central"
              fill="currentColor"
              fontSize="18"
            >
              {n}
            </text>
            {ordered.includes(n) && (
              <circle cx={outer.x} cy={outer.y} r={9} fill="currentColor" />
            )}
            {changed.includes(n) && (
              <rect
                x={inner.x - 7}
                y={inner.y - 7}
                width={14}
                height={14}
                fill="var(--c-surface-sunk)"
                stroke="currentColor"
                strokeWidth={3}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

const blank = [0, 0, 0, 0, 0];
export function CollectionsLab(props: WorkshopProps) {
  const { lang } = props;
  const [tonic, setTonic] = useState(60);
  const [selected, setSelected] = useState(0);
  const [offsets, setOffsets] = useState(() => positions(models[0].gaps, 12));
  const [mirror, setMirror] = useState(false);
  const [amount, setAmount] = useState(2);
  const [phrase, setPhrase] = useState(blank);
  const [check, setCheck] = useState(false);
  const [grade, setGrade] = useState(false);
  const [reset, setReset] = useState(0);
  const model = models[selected];
  const { period } = model;
  const slots = range(period);
  const data = analyse(offsets, period, amount, mirror);
  const upward = [...data.ordered, data.closing];
  const transformed = [...data.changed, data.changed[0] + period];
  const changedPhrase = phrase.map((n) => data.mapping[n]);
  const show = (a: readonly number[]) =>
    a.join(' · ') || t('none', 'нет', 'keine')[lang];
  function edit(next: number[]) {
    setOffsets(next);
    setCheck(false);
    setGrade(false);
  }
  function changeModel(index: number) {
    setSelected(index);
    edit([0]);
    setAmount(1);
    setMirror(false);
    setPhrase(blank);
  }
  const steps = [
    collectionStep(t('My cycle', 'Мой цикл', 'Mein Zyklus'), tonic, upward),
    collectionStep(
      t('After the operation', 'После преобразования', 'Nach der Abbildung'),
      tonic,
      transformed,
    ),
    collectionStep(t('My phrase', 'Моя фраза', 'Meine Phrase'), tonic, phrase),
    collectionStep(
      t('Transformed phrase', 'Преобразованная фраза', 'Veränderte Phrase'),
      tonic,
      changedPhrase,
    ),
  ];
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'Build, turn and reflect',
            'Соберите, поверните и отразите',
            'Bauen, drehen und spiegeln',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Position 0 is your chosen starting pitch. Each position adds one equal-tempered semitone. The period is the distance to the next start. Our short periods are experiments. The keyboard keeps one name per key for comparison.',
            'Позиция 0 — выбранный начальный звук. Каждая позиция добавляет один полутон равномерной темперации. Период — расстояние до следующего начала. Короткие периоды придуманы для опыта. У каждой клавиши здесь одно название для сравнения.',
            'Position 0 ist dein gewählter Ausgangston. Jede Position erhöht um einen gleichstufigen Halbton. Die Periode reicht bis zum nächsten Anfang. Die kurzen Perioden sind Versuche. Jede Taste trägt zum Vergleich nur einen Namen.',
          )[lang]
        }
      </p>

      <fieldset>
        <legend>
          {
            t(
              'Build from steps',
              'Постройте по шагам',
              'Aus Schritten aufbauen',
            )[lang]
          }
        </legend>
        <div className="workshop-controls">
          <label>
            {
              t(
                'Tonic for this exercise',
                'Тоника для опыта',
                'Grundton der Übung',
              )[lang]
            }
            <select
              value={tonic}
              onChange={(e) => {
                setTonic(Number(e.currentTarget.value));
                setCheck(false);
                setGrade(false);
              }}
            >
              {tonics.map((n) => (
                <option key={n} value={n}>
                  {collectionPitch(n)[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {
              t(
                'Period in semitones',
                'Период в полутонах',
                'Periode in Halbtönen',
              )[lang]
            }
            <select
              value={period}
              onChange={(e) => {
                const p = Number(e.currentTarget.value);
                changeModel(models.findIndex((m) => m.period === p));
              }}
            >
              {periods.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label>
            {t('Target', 'Цель', 'Ziel')[lang]}
            <select
              value={selected}
              onChange={(e) => changeModel(Number(e.currentTarget.value))}
            >
              {models.map(
                (m, i) =>
                  m.period === period && (
                    <option key={i} value={i}>
                      {m.name[lang]}
                    </option>
                  ),
              )}
            </select>
          </label>
        </div>
        <p>
          {
            t(
              'Changing period or target clears the editor. A tonic change keeps your intervals. Start at 0 and add these steps, including the return.',
              'Смена периода или цели очищает редактор. Смена тоники сохраняет интервалы. От нуля прибавляйте эти шаги, включая замыкающий.',
              'Ein Wechsel von Periode oder Ziel leert den Editor. Ein Grundtonwechsel behält die Intervalle bei. Addiere ab null diese Schritte bis zur Rückkehr.',
            )[lang]
          }{' '}
          <strong>{model.gaps.join('–')}</strong>
        </p>
        <div className="workshop-controls">
          {slots.map((n) => (
            <button
              type="button"
              className={
                offsets.includes(n) ? 'primary-button' : 'secondary-button'
              }
              aria-pressed={offsets.includes(n)}
              key={n}
              disabled={n === 0}
              onClick={() =>
                edit(
                  offsets.includes(n)
                    ? offsets.filter((v) => v !== n)
                    : [...offsets, n],
                )
              }
            >
              {n} · <NoteText lang={lang} text={collectionPitch(tonic + n)} />
            </button>
          ))}
        </div>
        <p>
          {t('Your positions', 'Ваши позиции', 'Deine Positionen')[lang]} ·{' '}
          {show(data.ordered)}
          <br />
          {t('Your steps', 'Ваши шаги', 'Deine Schritte')[lang]} ·{' '}
          {data.gaps.join('–')}
        </p>
        <div className="workshop-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() => setCheck(true)}
          >
            {t('Check steps', 'Проверить шаги', 'Schritte prüfen')[lang]}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => edit([0])}
          >
            {t('Keep only 0', 'Оставить 0', 'Nur 0 behalten')[lang]}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => edit(positions(model.gaps, period))}
          >
            {t('Load example', 'Загрузить пример', 'Beispiel laden')[lang]}
          </button>
        </div>
        <output aria-atomic="true">
          {check && compareModel(model, offsets)[lang]}
        </output>
      </fieldset>

      <fieldset>
        <legend>
          {
            t('Test a symmetry', 'Проверьте симметрию', 'Symmetrie prüfen')[
              lang
            ]
          }
        </legend>
        <p>
          {
            t(
              'Predict whether every mark will line up. Add the index to every position for a shift. For a reflection subtract each position from the index. Wrap around the circle in either direction.',
              'Предскажите, совпадут ли все метки. При сдвиге к каждой позиции прибавьте индекс. При отражении из индекса вычтите каждую позицию. В обоих направлениях считайте по кругу.',
              'Sage voraus, ob alle Markierungen zusammenfallen. Addiere zum Verschieben den Index zu jeder Position. Ziehe zum Spiegeln jede Position vom Index ab. Zähle in beiden Richtungen im Kreis.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('Operation', 'Действие', 'Operation')[lang]}
            <select
              value={mirror ? 'mirror' : 'shift'}
              onChange={(e) => setMirror(e.currentTarget.value === 'mirror')}
            >
              <option value="shift">
                {t('Shift', 'Сдвиг', 'Verschiebung')[lang]}
              </option>
              <option value="mirror">
                {t('Reflection', 'Отражение', 'Spiegelung')[lang]}
              </option>
            </select>
          </label>
          <label>
            {t('Index', 'Индекс', 'Index')[lang]}
            <select
              value={amount}
              onChange={(e) => setAmount(Number(e.currentTarget.value))}
            >
              {slots.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>
        <figure className="workshop-score">
          <Circle
            period={period}
            ordered={data.ordered}
            changed={data.changed}
            mirror={mirror}
            amount={amount}
          />
          <figcaption>
            {
              t(
                'Outer dots, original',
                'Внешние точки, исходные позиции',
                'Punkte außen, Original',
              )[lang]
            }{' '}
            · {show(data.ordered)}
            <br />
            {
              t(
                'Inner squares, result',
                'Внутренние квадраты, результат',
                'Quadrate innen, Ergebnis',
              )[lang]
            }{' '}
            · {show(data.changed)}
          </figcaption>
        </figure>
        <output aria-atomic="true">
          {data.added.length === 0 ? (
            t(
              'The sets coincide. Check the order separately.',
              'Наборы совпали. Порядок проверяйте отдельно.',
              'Die Mengen stimmen überein. Prüfe die Reihenfolge getrennt.',
            )[lang]
          ) : (
            <>
              {t('Removed', 'Исчезли', 'Entfallen')[lang]} ·{' '}
              {show(data.removed)}
              <br />
              {t('Added', 'Появились', 'Hinzugekommen')[lang]} ·{' '}
              {show(data.added)}
            </>
          )}
        </output>
        <details key={selected}>
          <summary>
            {
              t(
                'All symmetries of my selection',
                'Все симметрии выбранного набора',
                'Alle Symmetrien meiner Auswahl',
              )[lang]
            }
          </summary>
          <p>
            {
              t(
                'Matching shifts within a turn, excluding 0',
                'Сдвиги до полного оборота без 0',
                'Passende Verschiebungen vor dem Umlauf ohne 0',
              )[lang]
            }{' '}
            · {show(data.shifts)}
            <br />
            {
              t(
                'Matching reflection indices',
                'Индексы подходящих отражений',
                'Passende Spiegelungsindizes',
              )[lang]
            }{' '}
            · {show(data.reflections)}
            <br />
            {
              t(
                'Distinct transposed sets, including the original',
                'Разных переносов с учётом исходного набора',
                'Verschiedene Transpositionen mit Original',
              )[lang]
            }{' '}
            · {data.distinct}
          </p>
        </details>
      </fieldset>

      <fieldset>
        <legend>
          {
            t(
              'Compose five notes',
              'Сочините пять звуков',
              'Fünf Töne gestalten',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Match the target and use at least three different positions from it. End on 0. Include one move up or down between consecutive notes with this size in semitones',
              'Постройте заданный набор и используйте из него не меньше трёх разных позиций. Закончите на 0. Добавьте между соседними звуками ход вверх или вниз. Его величина в полутонах',
              'Bilde die Zielmenge und nutze mindestens drei verschiedene Positionen daraus. Schließe auf 0. Gehe zwischen zwei aufeinanderfolgenden Tönen aufwärts oder abwärts um diese Anzahl an Halbtönen',
            )[lang]
          }{' '}
          · <strong>{model.leap}</strong>.
        </p>
        <div className="workshop-controls">
          {phrase.map((n, i) => (
            <label key={i}>
              {t('Note', 'Звук', 'Ton')[lang]} {i + 1}
              <select
                value={n}
                onChange={(e) => {
                  const next = Number(e.currentTarget.value);
                  setPhrase(phrase.map((v, k) => (i === k ? next : v)));
                  setGrade(false);
                }}
              >
                {slots.map((v) => (
                  <option key={v} value={v}>
                    {v} · {collectionPitch(tonic + v)[lang]}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <p>
          {
            t(
              'Melodic moves in semitones',
              'Ходы мелодии в полутонах',
              'Melodische Schritte in Halbtönen',
            )[lang]
          }{' '}
          · {show(phrase.slice(1).map((n, i) => n - phrase[i]))}
        </p>
        <details key={selected}>
          <summary>
            {t('Phrase hint', 'Подсказка к фразе', 'Hinweis zur Phrase')[lang]}
          </summary>
          <p>
            {
              t(
                'Find the required gap in the step pattern. Play its two ends in succession and add another marked note before your return. A rest or an accent can strengthen the ending when you perform it.',
                'Найдите требуемый ход в последовательности шагов. Возьмите подряд обе его границы и добавьте ещё один отмеченный звук перед возвратом. В исполнении попробуйте подчеркнуть конец паузой или акцентом.',
                'Suche den Abstand im Schrittmuster. Spiele beide Randtöne nacheinander und ergänze vor der Rückkehr einen weiteren markierten Ton. Versuche beim Spielen, das Ende mit einer Pause oder einem Akzent hervorzuheben.',
              )[lang]
            }
          </p>
        </details>
        <div className="workshop-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() => setGrade(true)}
          >
            {t('Check phrase', 'Проверить фразу', 'Phrase prüfen')[lang]}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => {
              setTonic(60);
              changeModel(0);
              setAmount(2);
              edit(positions(models[0].gaps, 12));
              setReset((n) => n + 1);
            }}
          >
            {t('Reset all', 'Сбросить всё', 'Alles zurücksetzen')[lang]}
          </button>
        </div>
        <output aria-atomic="true">
          {grade && assessPhrase(model, offsets, phrase)[lang]}
        </output>
      </fieldset>
      <h3>
        {
          t(
            'Compare by ear or by reading',
            'Сравните на слух или по записи',
            'Hörend oder lesend vergleichen',
          )[lang]
        }
      </h3>
      <p>
        {
          t(
            'Read both sets in ascending order, returning one period above their lowest note. Then compare the two phrases in attack order. Each new position wraps into the chosen period, so a rise can cross the boundary and sound lower. Each attack is one eighth at 80 quarter notes per minute.',
            'Прочитайте оба набора по возрастанию с возвратом на период выше нижнего звука. Сравните фразы в порядке вступлений. Позиции возвращаются внутрь выбранного периода, поэтому при переходе границы движение вверх может прозвучать вниз. Каждый звук занимает восьмую при темпе 80 четвертей в минуту.',
            'Lies beide Mengen aufsteigend mit Rückkehr eine Periode über ihrem tiefsten Ton. Vergleiche die Phrasen in der Reihenfolge der Einsätze. Die neuen Positionen liegen innerhalb der Periode. Beim Überschreiten der Grenze kann ein Aufstieg daher abwärts klingen. Jeder Ton dauert eine Achtel bei 80 Vierteln pro Minute.',
          )[lang]
        }
      </p>
      <ol>
        {[upward, transformed, phrase, changedPhrase].map((row, i) => (
          <li key={i}>
            <strong>{steps[i].label[lang]}</strong> ·{' '}
            <NoteText lang={lang} text={keyboard(tonic, row)} />
          </li>
        ))}
      </ol>
      <WorkshopPlayback
        {...props}
        key={[
          reset,
          selected,
          tonic,
          amount,
          mirror,
          offsets.join('.'),
          phrase.join('.'),
        ].join('/')}
        steps={steps}
      />
      <p>
        {
          t(
            'Try a new tonic with the same positions. Describe one change and one constant. Before naming a tradition, ask for a recording, the performers and the setting.',
            'Перенесите те же позиции от другой тоники. Назовите одно изменение и одно совпадение. Прежде чем назвать традицию, уточните запись, исполнителей и обстановку.',
            'Versuche dieselben Positionen mit einem neuen Grundton. Nenne eine Änderung und eine Konstante. Frage nach Aufnahme, Mitwirkenden und Kontext, bevor du eine Tradition benennst.',
          )[lang]
        }
      </p>
    </section>
  );
}
