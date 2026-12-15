import { localizedText as t, type LocalText } from './i18n';
import type { ListenStep } from './lesson-listening';
import { pitchName, spellPattern, type SpelledPitch } from './notation';

export const forms = {
  major: t('Major', 'Мажор', 'Dur'),
  natural: t('Natural minor', 'Натуральный минор', 'Natürliches Moll'),
  harmonic: t('Harmonic minor', 'Гармонический минор', 'Harmonisches Moll'),
  melodic: t('Melodic minor', 'Мелодический минор', 'Melodisches Moll'),
};
export type ScaleForm = keyof typeof forms;
export type Direction = 'up' | 'down';

// Signatures from seven flats to seven sharps. The columns have relative keys.
// This preserves written identity, including pairs on one tempered pitch.
const major = [
  'Cb',
  'Gb',
  'Db',
  'Ab',
  'Eb',
  'Bb',
  'F',
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
  'C#',
];
const minor = [
  'Ab',
  'Eb',
  'Bb',
  'F',
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
  'C#',
  'G#',
  'D#',
  'A#',
];
export const signatures = major.map((_, index) => index - 7);
const sharps = ['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#'];
const flats = ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb'];
const pattern = {
  major: [0, 2, 4, 5, 7, 9, 11, 12],
  natural: [0, 2, 3, 5, 7, 8, 10, 12],
  harmonic: [0, 2, 3, 5, 7, 8, 11, 12],
  melodic: [0, 2, 3, 5, 7, 9, 11, 12],
};
const syllables = {
  major: ['do', 're', 'mi', 'fa', 'sol', 'la', 'ti', 'do'],
  natural: ['do', 're', 'me', 'fa', 'sol', 'le', 'te', 'do'],
  harmonic: ['do', 're', 'me', 'fa', 'sol', 'le', 'ti', 'do'],
  melodic: ['do', 're', 'me', 'fa', 'sol', 'la', 'ti', 'do'],
};

function roots(form: ScaleForm) {
  if (!Object.hasOwn(forms, form)) throw new RangeError('Unknown scale');
  return form === 'major' ? major : minor;
}
function root(signature: number, form: ScaleForm) {
  if (!signatures.includes(signature))
    throw new RangeError('Unknown key signature');
  return roots(form)[signature + 7];
}

function written(name: string) {
  return spellPattern(name, { steps: [0], degrees: [0] })[0];
}

export function noteNames(notes: SpelledPitch[]): LocalText {
  return t(
    notes.map((n) => pitchName(n, 'en')).join(' · '),
    notes.map((n) => '[[' + pitchName(n, 'ru') + ']]').join(' · '),
    notes.map((n) => pitchName(n, 'de')).join(' · '),
  );
}
export function signatureNames(signature: number) {
  if (!signatures.includes(signature))
    throw new RangeError('Unknown key signature');
  if (signature === 0)
    return t('No sharps or flats', 'Без знаков', 'Keine Vorzeichen');
  return noteNames(
    (signature < 0 ? flats : sharps).slice(0, Math.abs(signature)).map(written),
  );
}

export function keyName(signature: number, form: ScaleForm) {
  const pitch = written(root(signature, form));
  const names = noteNames([pitch]);
  return form === 'major'
    ? t(names.en + ' major', names.ruMarkup + ' мажор', names.de + '-Dur')
    : t(
        names.en + ' minor',
        names.ruMarkup + ' минор',
        names.de.toLowerCase() + '-Moll',
      );
}

/** Keep the sounding tonic on a change of mode, even at the edge of the circle. */
export function sameTonic(signature: number, from: ScaleForm, to: ScaleForm) {
  const spelling = root(signature, from);
  const target = roots(to);
  const exact = target.indexOf(spelling);
  if (exact !== -1) return exact - 7;
  return (
    target.findIndex(
      (id) => (written(id).midi - written(spelling).midi) % 12 === 0,
    ) - 7
  );
}

/** At the seam, rewrite the current key enharmonically before taking a fifth. */
export function moveFifth(signature: number, step: 1 | -1) {
  if (!signatures.includes(signature) || (step !== 1 && step !== -1))
    throw new RangeError('Invalid fifth');
  const next = signature + step;
  if (next === 8) return -4;
  if (next === -8) return 4;
  return next;
}

export function scalePlan(
  signature: number,
  form: ScaleForm,
  direction: Direction,
) {
  if (direction !== 'up' && direction !== 'down')
    throw new RangeError('Unknown direction');
  const tonic = root(signature, form);
  const shape = form === 'melodic' && direction === 'down' ? 'natural' : form;
  const steps = pattern[shape];
  // C-flat and B are the same sounding tonic. Place them in the same register.
  const pitches = spellPattern(
    tonic,
    { steps, degrees: [0, 1, 2, 3, 4, 5, 6, 7] },
    tonic === 'Cb' ? 5 : 4,
  );
  const ascending = pitches.map((pitch, i) => ({
    ...pitch,
    degree: i + 1,
    syllable: syllables[shape][i],
    raised: form !== 'major' && steps[i] !== pattern.natural[i],
  }));
  const notes = direction === 'up' ? ascending : ascending.slice().reverse();
  return {
    ascending,
    notes,
    gaps: notes
      .slice(1)
      .map((pitch, i) => Math.abs(pitch.midi - notes[i].midi)),
  };
}

export const tasks = {
  signature: t(
    'Restore a key signature',
    'Восстановите ключевые знаки',
    'Vorzeichnung ergänzen',
  ),
  fifth: t('Move by a fifth', 'Шагните на квинту', 'Quintschritt'),
  tonic: t('Find the tonic', 'Найдите тонику', 'Grundton finden'),
  degree: t('Sing the next degree', 'Допойте ступень', 'Nächste Stufe singen'),
  form: t(
    'Compare minor scales',
    'Сравните виды минора',
    'Mollformen vergleichen',
  ),
};
export type ScaleTask = keyof typeof tasks;

type Choice = { label: LocalText; feedback: LocalText };
type Exercise = {
  prompt: LocalText;
  hints: [LocalText, LocalText];
  choices: Choice[];
  cue: SpelledPitch[];
  completed: SpelledPitch[];
};

// Rotate choices independently of the musical example. Choices are authored
// with the correct item first; feedback always explains the chosen spelling.
export function scaleQuestion(task: ScaleTask, index: number) {
  if (!Number.isSafeInteger(index) || index < 0 || !Object.hasOwn(tasks, task))
    throw new RangeError('Invalid scale question');
  const series = [2, -2, 0, 1, -1, 3, -4, -3, 4, -5, 5, 6, -6, 7, -7];
  const signature = series[index % series.length];
  const minors = ['natural', 'harmonic', 'melodic'] as const;
  const form: ScaleForm =
    task === 'form'
      ? minors[index % 3]
      : task === 'degree'
        ? (['major', 'harmonic', 'melodic', 'natural'] as const)[index % 4]
        : index % 2 === 0
          ? 'major'
          : 'natural';
  const direction = task === 'degree' && index % 3 === 2 ? 'down' : 'up';
  const plan = scalePlan(signature, form, direction);
  const notes = plan.ascending;
  const key = keyName(signature, form);
  const scale = forms[form];
  const keySigns = signatureNames(signature);

  function exercise(): Exercise {
    if (task === 'signature') {
      const step =
        signature === 7 || (signature !== -7 && index % 2 === 1) ? -1 : 1;
      const second = signature + step;
      const third =
        (index % 3 === 0 && Math.abs(signature) !== 7) || Math.abs(second) === 7
          ? signature - step
          : second + step;
      return {
        prompt: t(
          `Which key signature belongs to ${key.en}?`,
          `Какие знаки при ключе в тональности ${key.ruMarkup}?`,
          `Welche Vorzeichnung gehört zu ${key.de}?`,
        ),
        hints: [
          t(
            'Write one name per degree. In minor use the natural scale for the signature.',
            'Запишите каждую ступень один раз. В миноре ключевые знаки определяйте по натуральной гамме.',
            'Schreibe jeden Stammton einmal. In Moll gilt die natürliche Form für die Vorzeichnung.',
          ),
          t(
            'Follow the scale steps in semitones',
            'Пройдите шаги гаммы в полутонах',
            'Gehe die Halbtonschritte der Tonleiter durch',
          ),
        ],
        choices: [signature, second, third].map((s) => {
          const matching = keyName(s, form);
          return {
            label: signatureNames(s),
            feedback: t(
              `This signature gives ${matching.en}. Compare it with the notes of the requested scale.`,
              `Эти знаки дают ${matching.ruMarkup}. Сопоставьте их со звуками заданной гаммы.`,
              `Diese Vorzeichnung ergibt ${matching.de}. Vergleiche sie mit der gesuchten Tonleiter.`,
            ),
          };
        }),
        cue: notes.slice(0, 1),
        completed: notes,
      };
    }
    if (task === 'fifth') {
      const up = signature === -7 || (signature !== 7 && index % 4 < 2);
      const next = moveFifth(signature, up ? 1 : -1);
      const destination = scalePlan(next, form, 'up').ascending[0];
      return {
        prompt: up
          ? t(
              `From ${key.en}, go up a perfect fifth. Keep the mode.`,
              `От тональности ${key.ruMarkup} пройдите вверх на чистую квинту. Сохраните лад.`,
              `Gehe von ${key.de} eine reine Quinte aufwärts. Behalte das Tongeschlecht bei.`,
            )
          : t(
              `From ${key.en}, go down a perfect fifth. Keep the mode.`,
              `От тональности ${key.ruMarkup} пройдите вниз на чистую квинту. Сохраните лад.`,
              `Gehe von ${key.de} eine reine Quinte abwärts. Behalte das Tongeschlecht bei.`,
            ),
        hints: [
          up
            ? t(
                'Move one place clockwise.',
                'Один шаг по часовой стрелке.',
                'Ein Schritt im Uhrzeigersinn.',
              )
            : t(
                'Move one place counterclockwise.',
                'Один шаг против часовой стрелки.',
                'Ein Schritt gegen den Uhrzeigersinn.',
              ),
          t(
            'Count five names including the start, then check for seven semitones.',
            'Сосчитайте пять названий вместе с первым. Проверьте расстояние в семь полутонов.',
            'Zähle fünf Stammtöne einschließlich des ersten. Prüfe den Abstand von sieben Halbtönen.',
          ),
        ],
        choices: [next, signature, moveFifth(signature, up ? -1 : 1)].map(
          (s) => ({
            label: keyName(s, form),
            feedback:
              s === signature
                ? t(
                    'This is the starting key.',
                    'Это исходная тональность.',
                    'Das ist die Ausgangstonart.',
                  )
                : s === next
                  ? t(
                      'The tonic moved seven semitones in the requested direction.',
                      'Тоника сместилась на семь полутонов в нужную сторону.',
                      'Der Grundton hat sich um sieben Halbtöne in die gesuchte Richtung bewegt.',
                    )
                  : t(
                      'This neighbour lies in the opposite direction.',
                      'Эта соседняя тональность лежит в противоположной стороне.',
                      'Diese Nachbartonart liegt in der Gegenrichtung.',
                    ),
          }),
        ),
        cue: [notes[0]],
        completed: [
          notes[0],
          { ...destination, midi: notes[0].midi + (up ? 7 : -7) },
        ],
      };
    }
    if (task === 'tonic') {
      const mode = form === 'major' ? forms.major : t('Minor', 'Минор', 'Moll');
      const companion = scalePlan(
        signature,
        form === 'major' ? 'natural' : 'major',
        'up',
      ).ascending[0];
      const leading = scalePlan(
        signature,
        form === 'major' ? 'major' : 'harmonic',
        'up',
      ).ascending[6];
      const cue = [
        notes[2],
        notes[4],
        notes[3],
        notes[2],
        notes[1],
        { ...leading, midi: leading.midi - 12, octave: leading.octave - 1 },
      ];
      return {
        prompt: t(
          `${mode.en} · ${keySigns.en}. Sing the tonic that completes this phrase.`,
          `${mode.ru} · ${keySigns.ruMarkup ?? keySigns.ru}. Допойте фразу до тоники.`,
          `${mode.de} · ${keySigns.de}. Singe den Grundton zum Abschluss.`,
        ),
        hints: [
          t(
            'A major key and its relative minor share a signature. Use the mode in the prompt.',
            'Мажор и параллельный минор имеют общие ключевые знаки. Учтите лад в задании.',
            'Dur und paralleles Moll haben dieselbe Vorzeichnung. Beachte das gefragte Tongeschlecht.',
          ),
          t(
            'The final cue is a semitone below the tonic. In minor, degree 7 is raised here.',
            'Последний звук примера на полутон ниже тоники. В миноре здесь повышена VII ступень.',
            'Der letzte Ton liegt einen Halbton unter dem Grundton. In Moll ist hier die siebte Stufe erhöht.',
          ),
        ],
        choices: [
          {
            label: noteNames([notes[0]]),
            feedback: t(
              'The leading tone rises a semitone to degree 1.',
              'Вводный тон поднимается на полутон к I ступени.',
              'Der Leitton steigt einen Halbton zur ersten Stufe.',
            ),
          },
          {
            label: noteNames([companion]),
            feedback: t(
              'This is the tonic of the relative key.',
              'Это тоника параллельной тональности.',
              'Das ist der Grundton der Paralleltonart.',
            ),
          },
          {
            label: noteNames([notes[4]]),
            feedback: t(
              'This is degree 5, heard early in the phrase.',
              'Это V ступень. Она звучала в начале фразы.',
              'Das ist die fünfte Stufe. Sie erklang am Anfang der Phrase.',
            ),
          },
        ],
        cue,
        completed: [...cue, notes[0]],
      };
    }
    if (task === 'degree') {
      const degree = [6, 7, 6, 4, 3, 2, 7, 5][index % 8];
      const position = plan.notes.findIndex((n) => n.degree === degree);
      const cue = plan.notes.slice(0, position);
      const options = [degree, degree - 1, degree + 1];
      return {
        prompt: t(
          `${key.en} · ${scale.en}. Sing degree ${degree} to continue.`,
          `${key.ruMarkup} · ${scale.ru}. Продолжите гамму, спев ступень ${degree}.`,
          `${key.de} · ${scale.de}. Singe als Nächstes Stufe ${degree}.`,
        ),
        hints: [
          direction === 'up'
            ? t(
                'Go up one scale step.',
                'Двигайтесь на одну ступень вверх.',
                'Gehe eine Stufe aufwärts.',
              )
            : t(
                'Go down one scale step. Melodic minor descends like natural minor here.',
                'Двигайтесь на одну ступень вниз. Мелодический минор здесь спускается как натуральный.',
                'Gehe eine Stufe abwärts. Melodisches Moll fällt hier wie natürliches Moll.',
              ),
          t(
            'Count the last step in semitones',
            'Размер последнего шага в полутонах',
            'Letzter Schritt in Halbtönen',
          ),
        ],
        choices: options.map((d) => ({
          label: noteNames([notes[d - 1]]),
          feedback: t(
            `Your note is degree ${d} (${notes[d - 1].syllable}).`,
            `Вы выбрали ступень ${d} (слог ${notes[d - 1].syllable}).`,
            `Dein Ton gehört zu Stufe ${d} (${notes[d - 1].syllable}).`,
          ),
        })),
        cue,
        completed: [...cue, notes[degree - 1]],
      };
    }
    return {
      prompt: t(
        `${key.en}. Which form do degrees 5–8 outline on the way up?`,
        `${key.ruMarkup}. Какой вид минора дают ступени V–VIII при движении вверх?`,
        `${key.de}. Welche Mollform zeigen die Stufen 5–8 aufwärts?`,
      ),
      hints: [
        t(
          'Compare degrees 6 and 7 with natural minor.',
          'Сопоставьте VI и VII ступени с натуральным минором.',
          'Vergleiche Stufe 6 und 7 mit natürlichem Moll.',
        ),
        t(
          'Look for a three-semitone gap, or two consecutive whole steps from degree 5.',
          'Ищите три полутона подряд в одном шаге или два целых тона от V ступени.',
          'Suche einen Schritt von drei Halbtönen oder zwei Ganztonschritte ab Stufe 5.',
        ),
      ],
      choices: minors.map((f) => {
        const tail = noteNames(
          scalePlan(signature, f, 'up').ascending.slice(4),
        );
        return {
          label: forms[f],
          feedback: t(
            `${forms[f].en} would give ${tail.en}.`,
            `${forms[f].ru} даёт ${tail.ruMarkup}.`,
            `${forms[f].de} ergibt ${tail.de}.`,
          ),
        };
      }),
      cue: notes.slice(4),
      completed: notes,
    };
  }
  const problem = exercise();
  const correct = task === 'form' ? index % 3 : 0;
  const offset = (2 * (index % 3) + Math.floor(index / 3)) % 3;
  const answer = (correct + 3 - offset) % 3;
  const options = problem.choices
    .slice(offset)
    .concat(problem.choices.slice(0, offset));
  const steps: ListenStep[] = [
    {
      label: t('Hear the cue', 'Слушать задание', 'Vorgabe hören'),
      midis: problem.cue.map((n) => n.midi),
    },
    {
      label: t('Check by ear', 'Сверить на слух', 'Zum Vergleich hören'),
      midis: problem.completed.map((n) => n.midi),
    },
  ];
  return {
    prompt: problem.prompt,
    hints: problem.hints,
    hintNumbers:
      task === 'signature'
        ? plan.gaps.join(' – ')
        : task === 'degree'
          ? String(plan.gaps[problem.cue.length - 1])
          : '',
    signature,
    form,
    direction: direction as Direction,
    answer,
    options,
    cue: noteNames(problem.cue),
    completed: noteNames(problem.completed),
    steps,
  };
}
