'use client';
import type { Lang } from '@/lib/client-store';
import type { ListenPlan, ListenStep } from '@/lib/lesson-listening';
import { LessonExamples } from './lesson-listen';

export type WorkshopProps = {
  lang: Lang;
  listen?: (plan: ListenPlan) => Promise<void>;
  stopSound?: () => void;
};

/**
 * The same instrument and stop control as the lesson. At zero volume the
 * page omits both callbacks and offers the visual exercise on its own.
 */
export function WorkshopPlayback({
  lang,
  listen,
  stopSound,
  steps,
  onScheduled,
}: WorkshopProps & {
  steps: readonly ListenStep[];
  onScheduled?: (plan: ListenPlan, index: number) => void;
}) {
  if (!listen || !stopSound || !steps.length) return null;
  return (
    <LessonExamples
      lang={lang}
      play={listen}
      stop={stopSound}
      steps={steps}
      namedTuning={false}
      onScheduled={onScheduled}
    />
  );
}
