'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import {
  chordNotes,
  chordPitch,
  codes,
  codeChoices,
  contextStep,
  families,
  harmony,
  languages,
  reasonFor,
  recipes,
  settings,
  sizes,
  stack,
  stackStep,
  strategies,
  type Code,
} from '@/lib/chord-symbols';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';
import { NoteText } from './note-text';

const empty: Record<Code, string> = {
  lead: '',
  roman: '',
  role: '',
  figures: '',
};

export function ChordSymbolsLab(props: WorkshopProps) {
  const { lang } = props;
  const [bass, setBass] = useState(50);
  const [intervals, setIntervals] = useState([4, 4]);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState(empty);
  const [checked, setChecked] = useState(false);
  const [reset, setReset] = useState(0);
  const built = stack(bass, intervals);
  const item = harmony(index, open);
  const mismatch = codes.find((code) => answers[code] !== item[code]);
  const exercise = t('Chord', 'Аккорд', 'Akkord')[lang];
  const model = t('Example', 'Пример', 'Beispiel')[lang];
  function clear() {
    setAnswers(empty);
    setChecked(false);
  }
  function load(i: number) {
    setBass(recipes[i].bass);
    setIntervals(recipes[i].gaps);
  }
  const steps = [
    stackStep(built.notes, false),
    stackStep(built.notes, true),
    {
      label: t('Selected chord', 'Выбранный аккорд', 'Gewählter Akkord'),
      midis: item.tones,
      together: true,
    },
    contextStep(index, open, t('In context', 'В окружении', 'Im Zusammenhang')),
  ];
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'What can a symbol tell us?',
            'Что можно узнать по знаку?',
            'Was verrät ein Zeichen?',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'First build a sound from intervals. Then compare four readings of a tonal passage. Both experiments share the player below. You can work from the spelled notes alone.',
            'Сначала соберите созвучие по интервалам. Затем сопоставьте четыре способа чтения тонального отрывка. Проигрыватель для обоих опытов внизу. Все задания можно пройти по названиям нот.',
            'Baue zunächst einen Klang aus Intervallen. Vergleiche dann vier Lesarten eines tonalen Ausschnitts. Die Wiedergabe unten gilt für beide Versuche. Du kannst alle Aufgaben anhand der Tonnamen lösen.',
          )[lang]
        }
      </p>

      <fieldset>
        <legend>
          {
            t(
              'Compare adjacent voices',
              'Сравните соседние голоса',
              'Nachbarstimmen vergleichen',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Count letter names including both ends on the white keys. Use 2 for a second, 3 for a third, 4 for a fourth, 5 for a fifth. Compare examples 1 and 2, then build your own stack.',
              'Считайте названия белых клавиш с обеими границами. Выберите 2 для секунды, 3 для терции, 4 для кварты, 5 для квинты. Сопоставьте примеры 1 и 2, затем соберите своё созвучие.',
              'Zähle auf den weißen Tasten beide Randtöne mit. Wähle 2 für eine Sekunde, 3 für eine Terz, 4 für eine Quarte, 5 für eine Quinte. Vergleiche Beispiele 1 und 2 und baue dann einen eigenen Klang.',
            )[lang]
          }
        </p>
        <div className="workshop-actions">
          {recipes.map((recipe, i) => (
            <button
              type="button"
              className="secondary-button"
              key={i}
              onClick={() => load(i)}
            >
              {model} {i + 1} · {recipe.gaps.join(' + ')}
            </button>
          ))}
        </div>
        <div className="workshop-controls">
          <label>
            {t('Bottom note', 'Нижний звук', 'Tiefster Ton')[lang]}
            <select
              value={bass}
              onChange={(e) => setBass(Number(e.currentTarget.value))}
            >
              {[48, 50].map((n) => (
                <option key={n} value={n}>
                  {chordPitch(n)[lang]}
                </option>
              ))}
            </select>
          </label>
          {[0, 1, 2].map((i) => (
            <label key={i}>
              {t('Interval', 'Интервал', 'Intervall')[lang]} {i + 1}
              <select
                value={intervals[i] ?? 0}
                onChange={(e) => {
                  const n = Number(e.currentTarget.value);
                  const next = intervals.slice();
                  if (n === 0) next.pop();
                  else next[i] = n;
                  setIntervals(next);
                }}
              >
                {i === 2 && (
                  <option value={0}>
                    {
                      t(
                        'No fourth note',
                        'Без четвёртой ноты',
                        'Kein vierter Ton',
                      )[lang]
                    }
                  </option>
                )}
                {sizes.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <figure className="workshop-score">
          <svg viewBox="0 0 300 154" width="100%" aria-hidden="true">
            {built.notes.map((note, i) => {
              const x = 35 + (note - bass) * 10,
                y = 129 - 35 * i;
              return (
                <g key={i}>
                  {i > 0 && (
                    <line
                      x1={x - built.gaps[i - 1] * 10}
                      y1={y + 35}
                      x2={x}
                      y2={y}
                      stroke="currentColor"
                    />
                  )}
                  <circle cx={x} cy={y} r={8} fill="currentColor" />
                  <text x={x + 14} y={y + 5} fontSize={17} fill="currentColor">
                    {note - bass}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption>
            {
              t(
                'From the bass in semitones',
                'От баса в полутонах',
                'Halbtöne über dem Bass',
              )[lang]
            }{' '}
            · {built.notes.map((n) => n - bass).join(' · ')}
          </figcaption>
        </figure>
        <output aria-atomic="true">
          <NoteText lang={lang} text={chordNotes(built.notes)} />
          <br />
          {families[built.family][lang]} ·{' '}
          {
            t(
              'Adjacent semitones',
              'Шаги в полутонах',
              'Abstände in Halbtönen',
            )[lang]
          }{' '}
          · {built.gaps.join(' + ')}
          {built.augmented && (
            <>
              <br />
              <NoteText
                lang={lang}
                text={t(
                  'F to B is an augmented fourth, six semitones.',
                  'От [[фа]] до [[си]] увеличенная кварта, шесть полутонов.',
                  'F bis H ist eine übermäßige Quarte mit sechs Halbtönen.',
                )}
              />
            </>
          )}
          {built.repeated && (
            <>
              <br />
              {
                t(
                  'At least one pitch class repeats in a different octave. Count it once when comparing sets.',
                  'Хотя бы один звук повторяется в другой октаве. При сравнении наборов учтите его один раз.',
                  'Mindestens eine Tonklasse wiederholt sich in einer anderen Oktave. Zähle sie beim Mengenvergleich nur einmal.',
                )[lang]
              }
            </>
          )}
        </output>
        <details>
          <summary>
            {
              t(
                'What does the spacing leave open?',
                'Чего нельзя узнать по интервалам?',
                'Was bleibt bei den Abständen offen?',
              )[lang]
            }
          </summary>
          <p>
            <NoteText
              lang={lang}
              text={t(
                'D–G–C gives two fourths. C–G–D gives two fifths on the same classes. Mixed gaps may also hide a triad. Set D as bass and use 4 then 3 for D–G–B. This can be G major with the fifth in the bass. A tonal role needs a context.',
                'В [[ре]]–[[соль]]–[[до]] две кварты, а в [[до]]–[[соль]]–[[ре]] две квинты при тех же классах. За смешанными шагами может скрываться трезвучие. От [[ре]] возьмите 4 и 3. Получится [[ре]]–[[соль]]–[[си]]. Это можно понять как [[соль]] мажор с квинтовым тоном в басу. Для функции нужно окружение.',
                'D–G–C ergibt zwei Quarten, C–G–D zwei Quinten mit denselben Tonklassen. Gemischte Abstände können einen Dreiklang verbergen. Wähle D und dann 4 und 3 für D–G–H. Das lässt sich als G-Dur mit Quinte im Bass lesen. Für die Funktion brauchst du den Zusammenhang.',
              )}
            />
          </p>
        </details>
      </fieldset>

      <fieldset>
        <legend>
          {
            t(
              'One sound in different keys',
              'Одно созвучие в разных тональностях',
              'Ein Klang in verschiedenen Tonarten',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Keep the same voicing while comparing settings 1–3, then compare 4 and 5. The key is given. Treat the symbols as a keyboard demonstration. Each group sounds as one chord.',
              'Сохраняйте расположение, сравнивая случаи 1–3, затем сравните 4 и 5. Тональность дана. Представьте клавишный опыт, где каждая группа звучит как один аккорд.',
              'Behalte die Lage beim Vergleich der Fälle 1–3 bei. Vergleiche dann 4 und 5. Die Tonart steht fest. Stelle dir eine Tastendemonstration vor, in der jede Gruppe als ein Akkord erklingt.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          <label>
            {t('Setting', 'Контекст', 'Zusammenhang')[lang]}
            <select
              value={index}
              onChange={(e) => {
                setIndex(Number(e.currentTarget.value));
                clear();
              }}
            >
              {settings.map((entry, i) => (
                <option value={i} key={i}>
                  {i + 1} · {entry.key[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Voicing', 'Расположение', 'Lage')[lang]}
            <select
              value={open ? 'b' : 'a'}
              onChange={(e) => {
                setOpen(e.currentTarget.value === 'b');
                clear();
              }}
            >
              <option value="a">A</option>
              <option value="b">B</option>
            </select>
          </label>
        </div>
        <p>
          <NoteText lang={lang} text={item.key} /> ·{' '}
          {t('Find chord', 'Определите аккорд', 'Bestimme Akkord')[lang]}{' '}
          {item.focus + 1}.
        </p>
        <ol className="workshop-score">
          {item.rowNotes.map((tones, i) => (
            <li key={i}>
              <strong>
                {i === item.focus
                  ? exercise + ' ' + (i + 1) + ' · ?'
                  : item.row[i]}
              </strong>{' '}
              · <NoteText lang={lang} text={chordNotes(tones)} />
            </li>
          ))}
        </ol>
        <p>
          {
            t(
              'Use the lead-sheet names here. In the functional column a low 3 marks the third in the bass. For the last answer the bass is already given. Choose only the figure.',
              'Пользуйтесь буквенными символами аккордов. В функциональной записи нижняя 3 указывает терцовый тон в басу. В последнем ответе бас уже дан. Выберите только цифровку.',
              'Benutze hier die Akkordsymbole des Leadsheets. Bei den Funktionen bezeichnet die tiefgestellte 3 den Terzbass. Für die letzte Antwort ist der Bass vorgegeben. Wähle nur die Ziffer.',
            )[lang]
          }
        </p>
        <div className="workshop-controls">
          {codes.map((code) => (
            <label key={code}>
              {languages[code][lang]}
              {code === 'figures' && (
                <>
                  {' '}
                  · <NoteText lang={lang} text={item.bass} />
                </>
              )}
              <select
                value={answers[code]}
                onChange={(e) => {
                  setAnswers({ ...answers, [code]: e.currentTarget.value });
                  setChecked(false);
                }}
              >
                <option value="">
                  {t('Choose', 'Выберите', 'Wählen')[lang]}
                </option>
                {codeChoices[code].map((symbol) => (
                  <option key={symbol}>{symbol}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <details key={index}>
          <summary>
            {
              t(
                'Four reading rules',
                'Четыре правила чтения',
                'Vier Leseregeln',
              )[lang]
            }
          </summary>
          {codes.map((code) => (
            <p key={code}>
              <strong>{languages[code][lang]}</strong> ·{' '}
              <NoteText lang={lang} text={strategies[code]} />
            </p>
          ))}
        </details>
        <div className="workshop-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() => setChecked(true)}
          >
            {t('Check readings', 'Проверить записи', 'Lesarten prüfen')[lang]}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => {
              load(0);
              setIndex(0);
              setOpen(false);
              clear();
              setReset((n) => n + 1);
            }}
          >
            {t('Reset all', 'Сбросить всё', 'Alles zurücksetzen')[lang]}
          </button>
        </div>
        <output aria-atomic="true">
          {checked &&
            (mismatch ? (
              <>
                <strong>{languages[mismatch][lang]}</strong> ·{' '}
                <NoteText
                  lang={lang}
                  text={
                    answers[mismatch]
                      ? reasonFor(index, mismatch)
                      : strategies[mismatch]
                  }
                />
              </>
            ) : (
              <>
                {
                  t(
                    'All four readings fit.',
                    'Все четыре записи подходят.',
                    'Alle vier Lesarten passen.',
                  )[lang]
                }{' '}
                <NoteText lang={lang} text={item.reason} />
              </>
            ))}
        </output>
        <details key={`answer-${index}`}>
          <summary>
            {
              t(
                'Compare the four answers',
                'Сопоставить четыре ответа',
                'Vier Antworten vergleichen',
              )[lang]
            }
          </summary>
          <dl>
            {codes.map((code) => (
              <div key={code}>
                <dt>{languages[code][lang]}</dt>
                <dd>
                  <strong>
                    {code === 'figures' && (
                      <>
                        <NoteText lang={lang} text={item.bass} /> ·{' '}
                      </>
                    )}
                    {item[code]}
                  </strong>{' '}
                  · <NoteText lang={lang} text={reasonFor(index, code)} />
                </dd>
              </div>
            ))}
          </dl>
        </details>
      </fieldset>
      <WorkshopPlayback
        {...props}
        key={[bass, ...intervals, index, open, reset].join('/')}
        steps={steps}
      />
      <p>
        {
          t(
            'Transfer test. Give a partner only the bass with its figure and the key signature. Ask for a different arrangement above it. Which of your four answers would identify the top note?',
            'Задание на перенос. Оставьте другому музыканту только бас, цифровку и ключевые знаки. Попросите другое расположение верхних голосов. Какой из четырёх ответов определит верхний звук?',
            'Übertragung. Gib einer zweiten Person nur den Bass mit Ziffer und Vorzeichnung. Bitte um eine andere Anordnung der Oberstimmen. Welche deiner vier Antworten bestimmt den obersten Ton?',
          )[lang]
        }
      </p>
      <details>
        <summary>
          {
            t(
              'Check the argument',
              'Проверить объяснение',
              'Begründung prüfen',
            )[lang]
          }
        </summary>
        <p>
          {
            t(
              'Switch between A and B. The highest note changes, while all four symbols stay valid. State the common bass, identify the two top notes and explain why an exact performance needs more information.',
              'Переключите A и B. Верхний звук меняется, все четыре символа остаются верными. Назовите общий бас, оба верхних звука и объясните, каких указаний не хватает для точного исполнения.',
              'Wechsle zwischen A und B. Der oberste Ton wechselt, alle vier Zeichen bleiben gültig. Nenne den gemeinsamen Bass und beide Spitzentöne. Erkläre, welche Angaben für eine genaue Ausführung fehlen.',
            )[lang]
          }
        </p>
      </details>
    </section>
  );
}
