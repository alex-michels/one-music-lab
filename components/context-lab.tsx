'use client';
import { useState } from 'react';
import { localizedText as t } from '@/lib/i18n';
import type { Lang } from '@/lib/client-store';
import {
  compareContext,
  exampleCount,
  layers,
  witnesses,
  witnessQuestion,
} from '@/lib/listening-context';
import { donleyUrl, whitakerUrl } from '@/lib/content/context-sources';
import { phraseTiming } from '@/lib/phrase-timing';
import { NoteText } from './note-text';
import { WorkshopPlayback, type WorkshopProps } from './workshop-playback';

type Comparison = ReturnType<typeof compareContext>;

function EventLog({ lang, pair }: { lang: Lang; pair: Comparison }) {
  return (
    <details>
      <summary>
        {
          t(
            'Read both sound plans without audio',
            'Сравнить оба варианта без звука',
            'Beide Klangfolgen ohne Ton vergleichen',
          )[lang]
        }
      </summary>
      <p>
        {
          t(
            'Each bar below starts with a note and spans its written duration. Height tracks pitch. The wave name identifies the synthesized tone colour. Read the start times in seconds under each line.',
            'Каждая полоска начинается вместе с нотой и занимает её записанную длительность. Чем выше полоска, тем выше звук. Название волны указывает на синтезированный тембр. Под строками — время начала звуков в секундах.',
            'Jeder Balken beginnt mit einem Ton und zeigt seine notierte Dauer. Die Höhe zeigt die Tonhöhe. Der Wellenname kennzeichnet die synthetische Klangfarbe. Unter jeder Zeile stehen die Einsatzzeiten in Sekunden.',
          )[lang]
        }
      </p>
      {pair.steps.map((line, i) => {
        const { events } = phraseTiming(line.pulses, line.midis.length);
        const times = events
          .map((event) =>
            lang === 'en'
              ? String(event.start)
              : String(event.start).replace('.', ','),
          )
          .join(' · ');
        return (
          <figure key={line.label.en} className="workshop-score">
            <figcaption>
              <strong>{line.label[lang]}</strong>
              <p>
                <NoteText text={[pair.first, pair.second][i]} lang={lang} />
              </p>
              <p>
                {
                  t(
                    'Starts in seconds',
                    'Начало в секундах',
                    'Einsätze in Sekunden',
                  )[lang]
                }{' '}
                · {times}
              </p>
            </figcaption>
            <svg
              viewBox="0 0 300 94"
              width="510"
              aria-hidden="true"
              focusable="false"
            >
              {Array.from({ length: 7 }, (_, position) => (
                <path
                  key={position}
                  d={`M${position * 50} 4 V90`}
                  stroke="currentColor"
                  opacity=".3"
                  strokeDasharray="3 3"
                />
              ))}
              {line.midis.map((m, pos) => {
                const x = (events[pos].start / 0.375) * 50;
                const y = 77 - (m - 60) * 9;
                return (
                  <rect
                    key={pos}
                    x={x + 2}
                    y={y}
                    width={line.pulses[pos] * 50 - 4}
                    height={11}
                    rx="3"
                    fill="var(--c-link)"
                  />
                );
              })}
            </svg>
          </figure>
        );
      })}
      <p>
        {
          t(
            'The written span includes a short release gap. The log describes our model. A wave name alone cannot recreate how a listener experiences it.',
            'В записанный отрезок входит короткий зазор между звуками. Здесь описана наша модель. Название волны само по себе не передаёт слухового впечатления.',
            'Die notierte Dauer schließt eine kurze Pause zwischen den Tönen ein. Die Liste beschreibt unser Modell. Ein Wellenname allein gibt den Höreindruck nicht wieder.',
          )[lang]
        }
      </p>
    </details>
  );
}

function CheckWriting({ lang, pair }: { lang: Lang; pair: Comparison }) {
  const [picked, choose] = useState<boolean | null>(null);
  const [hint, showHint] = useState(false);
  return (
    <fieldset>
      <legend>
        {
          t(
            'Can these two written rows distinguish the sounds?',
            'Можно ли различить варианты по этим двум строкам?',
            'Unterscheiden diese zwei Zeilen die Klangfolgen?',
          )[lang]
        }
      </legend>
      {pair.steps.map((step, i) => (
        <p key={step.label.en} className="workshop-score">
          <strong>{step.label[lang]}</strong>
          {' · '}
          <NoteText lang={lang} text={[pair.first, pair.second][i]} />
        </p>
      ))}
      <div className="workshop-actions">
        {[
          t(
            'Yes, the rows differ',
            'Да, строки различаются',
            'Ja, die Zeilen unterscheiden sich',
          ),
          t('No, they match', 'Нет, они совпадают', 'Nein, sie sind gleich'),
        ].map((label, i) => (
          <button
            key={label.en}
            type="button"
            className="secondary-button"
            aria-pressed={picked === (i === 0)}
            onClick={() => choose(i === 0)}
          >
            {label[lang]}
          </button>
        ))}
        <button
          type="button"
          className="secondary-button"
          aria-expanded={hint}
          onClick={() => showHint(!hint)}
        >
          {
            t('Comparison hint', 'Подсказка к сравнению', 'Vergleichshinweis')[
              lang
            ]
          }
        </button>
      </div>
      {hint && (
        <p>
          {
            t(
              'Ignore the A, B, C and D labels. Compare only what is written after them. Which feature might be missing?',
              'Не учитывайте подписи A, B, C и D. Сравните только то, что записано после них. Какого признака может не хватать?',
              'Lass die Kennzeichnungen A, B, C und D außer Acht. Vergleiche nur das, was danach steht. Welches Merkmal könnte fehlen?',
            )[lang]
          }
        </p>
      )}
      <output aria-atomic="true">
        {picked !== null && (
          <>
            {picked === pair.different
              ? t('Correct.', 'Верно.', 'Richtig.')[lang]
              : t('Compare again.', 'Сравните ещё раз.', 'Vergleiche erneut.')[
                  lang
                ]}{' '}
            {pair.different
              ? t(
                  'The rows differ.',
                  'Строки различаются.',
                  'Die Zeilen unterscheiden sich.',
                )[lang]
              : t(
                  'The rows match although the sounds differ.',
                  'Строки совпадают, хотя звучание различается.',
                  'Die Zeilen sind gleich, obwohl die Klänge verschieden sind.',
                )[lang]}{' '}
            {pair.explanation[lang]}
          </>
        )}
      </output>
    </fieldset>
  );
}

function Interview({ lang, index }: { lang: Lang; index: number }) {
  const [choice, choose] = useState<number | null>(null);
  const [hint, setHint] = useState(0);
  const witness = witnesses[index];
  const question = witnessQuestion(index);
  return (
    <>
      <article className="workshop-score">
        <strong>{witness.name[lang]}</strong>
        <p>{witness.account[lang]}</p>
        <p>{witness.locator[lang]}</p>
        <a
          className="source-link"
          href={[donleyUrl, whitakerUrl][index]}
          target="_blank"
          rel="noreferrer"
        >
          {
            t(
              'Read the NEA interview in English',
              'Интервью на сайте Национального фонда искусств США, на английском',
              'Interview bei der NEA auf Englisch lesen',
            )[lang]
          }
        </a>
      </article>
      <fieldset>
        <legend>{question.prompt[lang]}</legend>
        <div className="workshop-actions">
          {question.options.map(({ label }, i) => (
            <button
              type="button"
              key={label.en}
              className="secondary-button"
              aria-pressed={choice === i}
              onClick={() => choose(i)}
            >
              {label[lang]}
            </button>
          ))}
        </div>
        <div className="workshop-actions">
          <button
            type="button"
            className="secondary-button"
            disabled={hint === 2}
            onClick={() => setHint(hint + 1)}
          >
            {t('Source hint', 'Подсказка к источнику', 'Quellenhinweis')[lang]}{' '}
            · {hint}/2
          </button>
        </div>
        <output>
          {question.hints.slice(0, hint).map((item) => (
            <p key={item.en}>{item[lang]}</p>
          ))}
        </output>
        <output aria-atomic="true">
          {choice !== null && (
            <>
              {choice === question.answer
                ? t('Supported.', 'Подтверждается.', 'Belegt.')[lang]
                : t(
                    'This account does not support that.',
                    'Этот рассказ такого вывода не подтверждает.',
                    'Das belegt dieser Bericht nicht.',
                  )[lang]}{' '}
              {question.options[choice].feedback[lang]}
            </>
          )}
        </output>
      </fieldset>
    </>
  );
}

export function ContextLab(props: WorkshopProps) {
  const { lang } = props;
  const [index, setIndex] = useState(0);
  const [variant, setVariant] = useState(1);
  const [layer, setLayer] = useState(0);
  const [speaker, setSpeaker] = useState(0);
  const [revision, setRevision] = useState(0);
  const pair = compareContext(index, variant, layer);
  const full = compareContext(index, variant, 3);
  const sampleKey = [revision, index, variant].join('-');
  function reset() {
    setIndex(0);
    setVariant(1);
    setLayer(0);
    setSpeaker(0);
    setRevision(revision + 1);
  }
  return (
    <section className="pitch-workshop">
      <h2>
        {
          t(
            'What did the notation leave out?',
            'Что осталось за пределами записи?',
            'Was lässt die Notation aus?',
          )[lang]
        }
      </h2>
      <p>
        {
          t(
            'These are original electronic examples. They illustrate one change at a time. Neither interviewee performed them. Listen or open the written sound plans. Then decide which notation reveals the change.',
            'Это собственные электронные примеры программы. За один раз меняется один признак. Музыканты из интервью эти примеры не исполняли. Послушайте или раскройте описание звуков. Решите, какая запись показывает изменение.',
            'Das sind eigene elektronische Beispiele. Jeweils ein Merkmal ändert sich. Die interviewten Musiker haben sie nicht gespielt. Höre zu oder öffne die Beschreibung. Entscheide, welche Schreibweise den Unterschied zeigt.',
          )[lang]
        }
      </p>
      <p>
        <NoteText
          lang={lang}
          text={t(
            'All notes are between middle C and the G above it. Each number counts eighth notes. E × 2 means a quarter note on E. There are 80 quarter-note beats per minute.',
            'Все ноты находятся между [[до]] и [[соль]] первой октавы. Число указывает количество восьмых. Например, [[ми]] × 2 означает четверть на ноте [[ми]]. Темп — 80 четвертей в минуту.',
            'Alle Töne liegen zwischen dem eingestrichenen C und G. Jede Zahl zählt Achtel. E × 2 steht für eine Viertelnote auf E. Das Tempo beträgt 80 Viertel pro Minute.',
          )}
        />
      </p>
      <div className="workshop-controls">
        <label>
          {t('Example', 'Пример', 'Beispiel')[lang]}
          <select
            value={index}
            onChange={(event) => setIndex(Number(event.target.value))}
          >
            {Array.from({ length: exampleCount }, (_, i) => (
              <option value={i} key={i}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Pair', 'Пара', 'Paar')[lang]}
          <select
            value={variant}
            onChange={(event) => setVariant(Number(event.target.value))}
          >
            {['A / B', 'A / C', 'A / D'].map((pairLabel, i) => (
              <option key={pairLabel} value={i + 1}>
                {pairLabel}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Notation', 'Вид записи', 'Schreibweise')[lang]}
          <select
            value={layer}
            onChange={(event) => setLayer(Number(event.target.value))}
          >
            {layers.map((l, i) => (
              <option key={l.en} value={i}>
                {l[lang]}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="secondary-button" onClick={reset}>
          {
            t('Reset the lab', 'Сбросить лабораторию', 'Labor zurücksetzen')[
              lang
            ]
          }
        </button>
      </div>
      <WorkshopPlayback {...props} key={sampleKey} steps={pair.steps} />
      <EventLog key={revision} lang={lang} pair={full} />
      <CheckWriting key={sampleKey + '-' + layer} lang={lang} pair={pair} />
      <p>
        {
          t(
            'Keep the same pair and change the notation. Could you reconstruct both versions from the shorter row? Try another example and name one detail you would add.',
            'Оставьте ту же пару и смените вид записи. Можно ли восстановить обе версии по короткой строке? Возьмите другой пример и назовите одну деталь, которую вы добавили бы.',
            'Lass das Paar stehen und ändere die Schreibweise. Könntest du beide Fassungen aus der kürzeren Zeile rekonstruieren? Probiere ein anderes Beispiel und benenne ein Detail, das du ergänzen würdest.',
          )[lang]
        }
      </p>
      <h3>
        {
          t(
            'How did the musician learn?',
            'Как учился музыкант?',
            'Wie lernte der Musiker?',
          )[lang]
        }
      </h3>
      <p>
        {
          t(
            'No row above shows how a person learned a piece. Compare these two interview summaries. Find one point they share and one difference in how writing helped.',
            'В строках выше нет сведений о том, как человек учил пьесу. Сравните два пересказа интервью. Что общего в рассказах и в чём различается роль записи?',
            'Keine Zeile oben zeigt, wie jemand ein Stück gelernt hat. Vergleiche diese beiden Zusammenfassungen von Interviews. Wo stimmen die Berichte überein und welche unterschiedliche Rolle spielt Schrift?',
          )[lang]
        }
      </p>
      <label>
        {t('Interview', 'Интервью', 'Interview')[lang]}
        <select
          value={speaker}
          onChange={(event) => setSpeaker(Number(event.target.value))}
        >
          {witnesses.map((w, i) => (
            <option value={i} key={w.name.en}>
              {w.name[lang]}
            </option>
          ))}
        </select>
      </label>
      <Interview key={revision + '-' + speaker} lang={lang} index={speaker} />
      <h3>
        {
          t(
            'Try this at a rehearsal',
            'Перенесите приём на репетицию',
            'Übertrage die Methode auf eine Probe',
          )[lang]
        }
      </h3>
      <p>
        {
          t(
            'Imagine a player repeats a phrase and a partner copies it. Describe the sequence. Ask how they learned it and which details matter. Leave claims about the whole tradition open. If a partner cannot hear the example, agree on another way to compare the entries.',
            'Представьте, что музыкант повторяет фразу, а партнёр её подхватывает. Опишите порядок действий. Спросите, как они учили фразу и какие детали важны. Воздержитесь от выводов обо всей традиции. Если партнёр не слышит пример, договоритесь о другом способе сравнить вступления.',
            'Stell dir vor, jemand wiederholt eine Phrase und eine zweite Person spielt sie nach. Beschreibe den Ablauf. Frage, wie beide die Phrase gelernt haben und welche Details zählen. Lass Aussagen über die ganze Tradition offen. Falls jemand das Beispiel nicht hören kann, vereinbart einen anderen Weg zum Vergleich der Einsätze.',
          )[lang]
        }
      </p>
    </section>
  );
}
