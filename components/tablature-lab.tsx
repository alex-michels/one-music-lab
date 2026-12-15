'use client';
import { useState } from 'react';
import { localizedText as t, type LocalText } from '@/lib/i18n';
import {
  draw,
  explanations,
  heights,
  line,
  names,
  patterns,
  reading,
  readingStep,
  tone,
  views,
  type View,
} from '@/lib/tablature';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

const clues: Record<View, LocalText> = {
  guitar: t(
    'Top line, first string. Open E4. Count semitones from zero.',
    'Верхняя линия, первая струна. Открытая [[ми]] первой октавы. Считайте полутоны от нуля.',
    'Oberste Linie, erste Saite. Leer e′. Zähle Halbtöne ab null.',
  ),
  lute: t(
    'Top line, first course. Open G4. Count from a as zero.',
    'Верхняя линия, первый хор. Открытая [[соль]] первой октавы. Считайте от a как от нуля.',
    'Oberste Linie, erster Chor. Leer g′. Zähle ab a gleich null.',
  ),
  organ: t(
    'One voice. Each lower-case letter has one horizontal stroke above it. Use the octave of middle C.',
    'Один голос. Над каждой строчной буквой одна горизонтальная черта. Возьмите первую октаву.',
    'Eine Stimme. Über jedem Kleinbuchstaben steht ein waagerechter Strich. Nimm die eingestrichene Oktave.',
  ),
  jianpu: t(
    'Use the major scale. For this bar put 1 in the octave of middle C. The digits have no duration marks.',
    'Берите ступени мажора. В этом такте поместите 1 в первую октаву. У цифр нет добавочных знаков длительности.',
    'Nimm die Durtonleiter. Lege die 1 für diesen Takt in die eingestrichene Oktave. Die Zahlen haben keine zusätzlichen Dauerzeichen.',
  ),
  drawing: t(
    'Read one dot per beat. For the check, use G4, A4, B4 from low to high. For your own version choose any three ascending pitches and keep the same one for each level.',
    'Читайте по точке на долю. Для проверки берите снизу вверх [[соль]], [[ля]], [[си]] первой октавы. Для своего варианта выберите три любых звука по возрастанию и закрепите каждый за одним уровнем.',
    'Lies einen Punkt pro Schlag. Nimm für die Prüfung von unten nach oben g′, a′, h′. Wähle für deine Fassung drei beliebige aufsteigende Töne und behalte je Höhe denselben Ton.',
  ),
};
const facts = {
  fret: t(
    'String or course and fret',
    'Струна или хор и лад',
    'Saite oder Chor und Bund',
  ),
  pitch: t(
    'Pitch letter and octave',
    'Буква звука и октава',
    'Tonbuchstabe und Oktave',
  ),
  degree: t(
    'Scale degree in a given key',
    'Ступень в заданной тональности',
    'Stufe in der angegebenen Tonart',
  ),
  height: t('Relative height', 'Относительная высота', 'Relative Höhe'),
  technique: t(
    'Exact playing technique',
    'Точный приём игры',
    'Genaue Spieltechnik',
  ),
};
const encoded: Record<View, keyof typeof facts> = {
  guitar: 'fret',
  lute: 'fret',
  organ: 'pitch',
  jianpu: 'degree',
  drawing: 'height',
};
const cMajor = t(
  'With 1 = C, the first three degrees of this major scale are C4, D4 and E4.',
  'При 1 = C первые три ступени этого мажора — [[до]], [[ре]] и [[ми]] первой октавы.',
  'Mit 1 = C ergeben die ersten drei Stufen dieser Durtonleiter c′, d′ und e′.',
);
const spacing = [40, 120, 200, 280];

function Strip({
  view,
  levels,
  symbols,
  lang,
}: {
  view: View;
  levels: readonly number[];
  symbols: readonly string[];
  lang: WorkshopProps['lang'];
}) {
  const strings = view === 'lute' || view === 'guitar';
  const graphic = view === 'drawing';
  const caption = graphic ? levels.map((n) => heights[n][lang]) : symbols;
  const height = graphic ? 112 : strings ? 140 : 70;
  return (
    <figure className="workshop-score">
      <svg viewBox={`0 0 320 ${height}`} width="100%" aria-hidden="true">
        {strings &&
          [28, 48, 68, 88, 108, 128].map((y) => (
            <line key={y} x1={4} x2={316} y1={y} y2={y} stroke="currentColor" />
          ))}
        {graphic &&
          [20, 56, 92].map((y) => (
            <line
              key={y}
              x1={4}
              x2={316}
              y1={y}
              y2={y}
              stroke="currentColor"
              strokeDasharray="3 5"
            />
          ))}
        {spacing.map((x, i) =>
          graphic ? (
            <circle
              key={x}
              cx={x}
              cy={92 - 36 * levels[i]}
              r={9}
              fill="currentColor"
            />
          ) : (
            <g key={x}>
              {strings && (
                <rect
                  x={x - 16}
                  y={7}
                  width={32}
                  height={38}
                  fill="var(--c-surface-sunk)"
                />
              )}
              {view === 'organ' && (
                <line
                  x1={x - 12}
                  x2={x + 12}
                  y1={13}
                  y2={13}
                  stroke="currentColor"
                  strokeWidth={2}
                />
              )}
              <text
                x={x}
                y={strings ? 36 : 46}
                textAnchor="middle"
                fill="currentColor"
                fontSize={30}
              >
                {symbols[i]}
              </text>
            </g>
          ),
        )}
      </svg>
      <figcaption>
        {names[view][lang]} · {caption.join(' · ')}
      </figcaption>
    </figure>
  );
}

const empty = [0, 0, 0, 0];
export function TablatureLab(props: WorkshopProps) {
  const { lang } = props;
  const [view, setView] = useState<View>('guitar');
  const [phrase, setPhrase] = useState(0);
  const [moved, setMoved] = useState(false);
  const [dots, setDots] = useState<readonly number[]>(patterns[0]);
  const [guesses, setGuesses] = useState(empty);
  const [fact, setFact] = useState('');
  const [checked, setChecked] = useState(false);
  const [revision, setRevision] = useState(0);
  function clear() {
    setGuesses(empty);
    setFact('');
    setChecked(false);
    setRevision((n) => n + 1);
  }
  const item = reading(view, dots, moved);
  const graphic = view === 'drawing';
  const { levels, midis: expected } = item;
  const wide = draw(levels, true);
  const wrong = expected.findIndex((n, i) => n !== guesses[i]);
  const rule = view === 'jianpu' && moved ? cMajor : explanations[view];
  const supplied = encoded[view];
  const beat = t('Beat', 'Доля', 'Schlag')[lang];
  const steps = [
    readingStep(
      t('Read the strip', 'Прочтение схемы', 'Streifen spielen'),
      expected,
    ),
  ];
  if (guesses.every(Boolean))
    steps.push(readingStep(t('My notes', 'Мои ноты', 'Meine Töne'), guesses));
  if (graphic)
    steps.push(
      readingStep(
        t('Second interpretation', 'Второе прочтение', 'Zweite Deutung'),
        wide,
      ),
    );

  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'Play the instructions',
            'Сыграйте по инструкции',
            'Nach Anleitung spielen',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'Tap four equal beats from left to right. Hum the pitches or trace them by hand. Our strips share a bar of 4/4 at 80 quarter notes per minute. We give the rhythm separately for the tablatures.',
            'Отстучите четыре равные доли слева направо. Напойте звуки или покажите высоты рукой. У всех схем такт 4/4, 80 четвертей в минуту. Для табулатур ритм задан отдельно.',
            'Klopfe vier gleiche Schläge von links nach rechts. Summe die Töne oder zeige ihre Höhen mit der Hand. Alle Streifen haben einen 4/4-Takt mit 80 Vierteln pro Minute. Für die Tabulaturen geben wir den Rhythmus gesondert an.',
          )[lang]
        }
      </p>
      <fieldset>
        <legend>
          {t('Read one bar', 'Прочитайте такт', 'Einen Takt lesen')[lang]}
        </legend>
        <div className="workshop-controls">
          <label>
            {t('Notation', 'Запись', 'Notation')[lang]}
            <select
              value={view}
              onChange={(e) => {
                setView(e.currentTarget.value as View);
                clear();
              }}
            >
              {views.map((v) => (
                <option key={v} value={v}>
                  {names[v][lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('Starting phrase', 'Исходная фраза', 'Ausgangsphrase')[lang]}
            <select
              value={phrase}
              onChange={(e) => {
                const index = Number(e.currentTarget.value);
                setPhrase(index);
                setDots(patterns[index]);
                clear();
              }}
            >
              {patterns.map((_, i) => (
                <option value={i} key={i}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
          {dots !== patterns[phrase] && (
            <button
              className="secondary-button"
              type="button"
              onClick={() => {
                setDots(patterns[phrase]);
                clear();
              }}
            >
              {
                t(
                  'Restore phrase',
                  'Вернуть образец',
                  'Vorlage wiederherstellen',
                )[lang]
              }
            </button>
          )}
          {view === 'jianpu' && (
            <label>
              {t('Heading', 'Заголовок', 'Kopfzeile')[lang]}
              <select
                value={moved ? 'C' : 'G'}
                onChange={(e) => {
                  setMoved(e.currentTarget.value === 'C');
                  clear();
                }}
              >
                <option value="G">1 = G</option>
                <option value="C">1 = C</option>
              </select>
            </label>
          )}
        </div>
        <p>
          <NoteText lang={lang} text={clues[view]} />
        </p>
        <Strip view={view} levels={levels} symbols={item.symbols} lang={lang} />
        {graphic && (
          <>
            <p>
              {
                t(
                  'Move the dots to compose your own bar. Switch notation to check how to write it. Choosing a starting phrase replaces your work.',
                  'Переместите точки и сочините такт. Смените систему записи, чтобы проверить, как его записать. Выбор исходной фразы заменит ваш рисунок.',
                  'Verschiebe die Punkte für einen eigenen Takt. Wechsle die Notation, um seine Schreibweise zu prüfen. Die Wahl einer Ausgangsphrase ersetzt deine Zeichnung.',
                )[lang]
              }
            </p>
            <div className="workshop-controls">
              {dots.map((level, i) => (
                <label key={i}>
                  {t('Dot', 'Точка', 'Punkt')[lang]} {i + 1}
                  <select
                    value={level}
                    onChange={(e) => {
                      const next = Number(e.currentTarget.value);
                      setDots(dots.map((v, j) => (j === i ? next : v)));
                      clear();
                    }}
                  >
                    {heights.map((height, k) => (
                      <option key={k} value={k}>
                        {height[lang]}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <p>
              <NoteText
                lang={lang}
                text={t(
                  'Another possible mapping from low to high is E4, A4, D5. Read the bar again with that rule.',
                  'Другой вариант снизу вверх — [[ми]] и [[ля]] первой октавы, [[ре]] второй. Прочитайте такт ещё раз по этому правилу.',
                  'Eine weitere Zuordnung von unten nach oben ist e′, a′, d″. Lies den Takt noch einmal nach dieser Regel.',
                )}
              />
            </p>
          </>
        )}
      </fieldset>

      <fieldset>
        <legend>
          {
            t(
              'What would you play?',
              'Что вы сыграете?',
              'Was würdest du spielen?',
            )[lang]
          }
        </legend>
        <div className="workshop-controls">
          {guesses.map((value, i) => (
            <label key={i}>
              {beat} {i + 1}
              <select
                value={value}
                onChange={(e) => {
                  const next = Number(e.currentTarget.value);
                  setGuesses(guesses.map((v, j) => (j === i ? next : v)));
                  setChecked(false);
                }}
              >
                <option value={0}>
                  {t('Choose', 'Выберите', 'Wählen')[lang]}
                </option>
                {item.palette.map((n) => (
                  <option key={n} value={n}>
                    {tone(n)[lang]}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <label>
          {
            t(
              'What do the signs specify directly?',
              'Что указывают сами знаки?',
              'Was geben die Zeichen unmittelbar an?',
            )[lang]
          }
          <select
            value={fact}
            onChange={(e) => {
              setFact(e.currentTarget.value);
              setChecked(false);
            }}
          >
            <option value="">{t('Choose', 'Выберите', 'Wählen')[lang]}</option>
            {Object.entries(facts).map(([key, label]) => (
              <option key={key} value={key}>
                {label[lang]}
              </option>
            ))}
          </select>
        </label>
        <details key={revision}>
          <summary>
            {
              t(
                'Hint for this strip',
                'Подсказка к схеме',
                'Hinweis zum Streifen',
              )[lang]
            }
          </summary>
          <p>
            <NoteText lang={lang} text={rule} />
          </p>
        </details>
        <div className="workshop-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() => setChecked(true)}
          >
            {t('Check my reading', 'Проверить чтение', 'Lesart prüfen')[lang]}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => {
              setView('guitar');
              setPhrase(0);
              setMoved(false);
              setDots(patterns[0]);
              clear();
            }}
          >
            {t('Start over', 'Начать заново', 'Neu beginnen')[lang]}
          </button>
        </div>
        <output aria-atomic="true">
          {checked &&
            (wrong !== -1 ? (
              <>
                {beat} {wrong + 1} ·{' '}
                {guesses[wrong] === 0 ? (
                  t(
                    'Choose a pitch for this beat.',
                    'Выберите звук для этой доли.',
                    'Wähle für diesen Schlag einen Ton.',
                  )[lang]
                ) : (
                  <>
                    {
                      t(
                        'Read its sign again.',
                        'Прочитайте знак ещё раз.',
                        'Lies das Zeichen noch einmal.',
                      )[lang]
                    }{' '}
                    <NoteText lang={lang} text={rule} />
                  </>
                )}
              </>
            ) : fact !== supplied ? (
              <>
                {
                  t(
                    'Your four notes match. Now identify what the signs give before you translate them into notes.',
                    'Все четыре звука совпали. Теперь определите, что задают знаки до перевода в ноты.',
                    'Deine vier Töne stimmen. Bestimme nun, was die Zeichen vor der Übertragung in Töne angeben.',
                  )[lang]
                }{' '}
                <NoteText lang={lang} text={clues[view]} />
              </>
            ) : (
              <>
                {
                  t('Both parts match.', 'Обе части верны.', 'Beides stimmt.')[
                    lang
                  ]
                }{' '}
                {facts[supplied][lang]} ·{' '}
                <NoteText lang={lang} text={line(expected)} />
              </>
            ))}
        </output>
        <WorkshopPlayback
          {...props}
          key={`${revision}/${guesses.join('-')}`}
          steps={steps}
        />
        <details key={`solution-${revision}`}>
          <summary>
            {
              t(
                'Compare without sound',
                'Сверить без звука',
                'Stumm vergleichen',
              )[lang]
            }
          </summary>
          <p>
            <NoteText lang={lang} text={line(expected)} />
          </p>
          {graphic && (
            <p>
              <NoteText lang={lang} text={line(wide)} />
            </p>
          )}
          <p>
            {facts[supplied][lang]} · <NoteText lang={lang} text={rule} />
          </p>
        </details>
      </fieldset>
      <fieldset>
        <legend>
          {
            t(
              'Pass a bar to another player',
              'Передайте такт другому музыканту',
              'Einen Takt weitergeben',
            )[lang]
          }
        </legend>
        <p>
          {
            t(
              'Choose the graphic score and change two dots. Write a legend a second player could use. Give two different readings. Then rewrite one for guitar or in jianpu. What would you demonstrate in person?',
              'Выберите графическую партитуру и измените две точки. Напишите легенду для другого музыканта. Дайте два разных прочтения. Одно перепишите для гитары или в цзяньпу. Что вы покажете лично?',
              'Wähle die grafische Partitur und verändere zwei Punkte. Schreibe eine Legende für eine zweite Person. Gib zwei verschiedene Lesarten an. Übertrage eine davon in Gitarren-TAB oder Jianpu. Was würdest du persönlich vormachen?',
            )[lang]
          }
        </p>
        <details>
          <summary>
            {
              t(
                'Self-check and sample handover',
                'Самопроверка и пример пояснения',
                'Selbstprüfung mit Beispiel',
              )[lang]
            }
          </summary>
          <ol>
            <li>
              {
                t(
                  'Four equal attacks. Each repeated level returns to its pitch within a version. If all dots are in the middle, select a different middle pitch for the second version.',
                  'Четыре вступления через равные промежутки. При возврате на уровень в одной версии звук повторяется. Если все точки посередине, во второй версии замените средний звук.',
                  'Vier gleichmäßig verteilte Einsätze. Dieselbe Höhe ergibt innerhalb einer Fassung immer denselben Ton. Liegen alle Punkte in der Mitte, ändere in der zweiten Fassung den mittleren Ton.',
                )[lang]
              }
            </li>
            <li>
              <NoteText
                lang={lang}
                text={t(
                  'State the tuning or key. For high, low, high, low try B4, G4, B4, G4. This gives 7 3 7 3 on the E4 string or 3 1 3 1 in our G major example.',
                  'Назовите настройку или тональность. В рисунке высоко, низко, высоко, низко возьмите [[си]], [[соль]], [[си]], [[соль]] первой октавы. Получатся 7 3 7 3 на струне [[ми]] первой октавы или 3 1 3 1 в нашем [[соль]] мажоре.',
                  'Nenne Stimmung oder Tonart. Probiere für hoch, tief, hoch, tief die Töne h′, g′, h′, g′. Das ergibt 7 3 7 3 auf der e′-Saite oder 3 1 3 1 in unserem G-Dur.',
                )}
              />
            </li>
            <li>
              {
                t(
                  'Separate one written constraint from an agreement. Here the dots give the order of heights. I would demonstrate a softer attack on beats two and four. Ask about unfamiliar signs in the actual part.',
                  'Разделите предписание и договорённость. Здесь точки дают порядок высот. На второй и четвёртой долях я бы показал более мягкую атаку. Уточните незнакомые знаки в реальной партии.',
                  'Trenne Vorgabe und Absprache. Die Punkte geben hier die Höhenfolge an. Auf Schlag zwei und vier würde ich einen weicheren Anschlag vormachen. Frage bei unbekannten Zeichen in der echten Stimme nach.',
                )[lang]
              }
            </li>
          </ol>
        </details>
      </fieldset>
    </section>
  );
}
