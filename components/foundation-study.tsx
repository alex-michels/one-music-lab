'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Source } from '@/lib/content/schema';
import { hashOf, type Lang } from '@/lib/client-store';
import { localizedText as text, translator } from '@/lib/i18n';
import type { studies } from '@/lib/content/adapters';
import { studyQuestion } from '@/lib/foundation-study';
import { AnswerMark } from './answer-mark';
import { NoteText } from './note-text';
import { PracticeHints } from './practice-coach';

/** A short self-check. No notation ledger entries, listening grades or mastery claims. */
export function FoundationStudy({
  lang,
  study,
  inline = false,
}: {
  lang: Lang;
  study: (typeof studies)[number];
  inline?: boolean;
}) {
  const topic = study.topicId;
  const t = translator(lang);
  const first = inline ? 0 : 1;
  const [index, setIndex] = useState(first);
  const [chosen, setChosen] = useState<number | null>(null);
  const [hints, setHints] = useState(0);
  const prompt = useRef<HTMLParagraphElement>(null);
  const feedback = useRef<HTMLOutputElement>(null);
  // Wait for React to replace the contents before moving keyboard focus.
  // On first paint the route owns focus, including for a deep link.
  useEffect(() => {
    if (chosen !== null) feedback.current!.focus();
    else if (index !== first) prompt.current!.focus();
  }, [chosen, index, first]);
  const item = studyQuestion(topic, index);
  const correct = chosen === item.answer;
  const href = (lens: 'read' | 'play' | 'drill' | 'define') =>
    hashOf({ lang, topic, lens, anchor: null });
  return (
    <section
      className="foundation-study inline-exercise"
      aria-label={study.label[lang]}
    >
      <h2 className="eyebrow">
        <NoteText text={study.label} lang={lang} />
      </h2>
      <p className="exercise-prompt" tabIndex={-1} ref={prompt}>
        <NoteText text={item.prompt} lang={lang} />
      </p>
      <PracticeHints
        lang={lang}
        hints={item.hints}
        shown={hints}
        onHint={() => setHints(hints + 1)}
        answered={chosen !== null}
      />
      <div className="answer-grid">
        {item.options.map((option, i) => (
          <button
            type="button"
            key={i}
            disabled={chosen !== null}
            className={
              chosen !== null && i === item.answer
                ? 'answer-correct'
                : i === chosen
                  ? 'answer-wrong'
                  : ''
            }
            onClick={() => setChosen(i)}
          >
            <span>
              <NoteText text={option.label} lang={lang} />
            </span>
            {chosen !== null && i === item.answer ? (
              <AnswerMark kind="correct" lang={lang} />
            ) : i === chosen ? (
              <AnswerMark kind="chosen" lang={lang} />
            ) : null}
          </button>
        ))}
      </div>
      {chosen !== null && (
        <>
          <output
            ref={feedback}
            tabIndex={-1}
            aria-live="off"
            className={
              correct ? 'answer-feedback correct' : 'answer-feedback incorrect'
            }
          >
            <strong>
              {correct
                ? t('That’s right.', 'Верно.')
                : t('Not quite.', 'Не совсем.')}
            </strong>{' '}
            {!correct && (
              <>
                {text('You chose', 'Ваш выбор', 'Deine Wahl')[lang]} —{' '}
                <NoteText text={item.options[chosen].label} lang={lang} />.{' '}
              </>
            )}
            {text('Correct answer', 'Верный ответ', 'Richtige Antwort')[lang]} —{' '}
            <NoteText text={item.options[item.answer].label} lang={lang} />.{' '}
            <NoteText text={item.options[chosen].feedback} lang={lang} />
          </output>
          <button
            className="primary-button"
            type="button"
            onClick={() => {
              setIndex(index + 1);
              setChosen(null);
              setHints(0);
            }}
          >
            {
              text(
                'Try a different example',
                'Другой пример',
                'Anderes Beispiel',
              )[lang]
            }
          </button>
        </>
      )}
      <div className="study-links">
        {inline ? (
          <a className="text-button" href={href('drill')}>
            {
              text(
                'Practise this topic',
                'Потренировать эту тему',
                'Dieses Thema üben',
              )[lang]
            }
          </a>
        ) : (
          <>
            <a className="text-button" href={href('read')}>
              {text('Read the lesson', 'Читать урок', 'Lektion lesen')[lang]}
            </a>
            <a className="text-button" href={href('play')}>
              {
                text('Open the lab', 'Открыть лабораторию', 'Labor öffnen')[
                  lang
                ]
              }
            </a>
            <a className="text-button" href={href('define')}>
              {
                text(
                  'Review terms',
                  'Повторить термины',
                  'Begriffe nachschlagen',
                )[lang]
              }
            </a>
          </>
        )}
      </div>
      {!inline && <ReadingList lang={lang} sources={study.sources} />}
    </section>
  );
}

/** Separate records can point to different examples on the same book page. */
export function ReadingList({
  lang,
  sources,
}: {
  lang: Lang;
  sources: readonly Source[];
}) {
  const t = translator(lang);
  return (
    <details className="lesson-sources">
      <summary>{t('Further reading', 'Для дальнейшего чтения')}</summary>
      <ul>
        {sources.map((source) => (
          <li key={source.id} lang={source.locales[0]}>
            <a
              className="source-link"
              href={source.url}
              target="_blank"
              rel="noreferrer"
            >
              {source.title}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <p>
              {source.edition} · {source.locator}
            </p>
          </li>
        ))}
      </ul>
    </details>
  );
}
