import { localizedText as text } from './i18n';
import { keyboardPitch } from './notation';

// Both windows include the complete groups of two and three black keys.
// Shifting the window keeps the left edge from giving away the answer.
const fromC = [60, 62, 64, 65, 67, 69, 71].map(keyboardPitch);
const fromF = [65, 67, 69, 71, 72, 74, 76].map(keyboardPitch);

export const keyQuestions = [
  { keys: fromC, target: 65 },
  { keys: fromF, target: 72 },
  { keys: fromC, target: 62 },
  { keys: fromF, target: 71 },
  { keys: fromC, target: 67 },
  { keys: fromF, target: 76 },
  { keys: fromC, target: 69 },
];

// In diatonic letter order, also used as the nonvisual descriptions of
// the unmarked white keys. A screen reader gets the geometry, not the answer.
export const keyPositions = [
  text('Left of the pair', 'Слева от пары', 'Links von der Zweiergruppe'),
  text(
    'Between the two black keys',
    'Между двумя чёрными',
    'Zwischen den beiden schwarzen Tasten',
  ),
  text('Right of the pair', 'Справа от пары', 'Rechts von der Zweiergruppe'),
  text(
    'Left of the group of three',
    'Слева от тройки',
    'Links von der Dreiergruppe',
  ),
  text(
    'Between the first and second of three',
    'Между первой и второй в тройке',
    'Zwischen der ersten und zweiten der Dreiergruppe',
  ),
  text(
    'Between the second and third of three',
    'Между второй и третьей в тройке',
    'Zwischen der zweiten und dritten der Dreiergruppe',
  ),
  text(
    'Right of the group of three',
    'Справа от тройки',
    'Rechts von der Dreiergruppe',
  ),
];

// Original examples, all on the same seven natural notes. The audio,
// visual trace and both answers refer to this one sequence of key presses.
export const listeningPatterns = [
  [62, 62, 67, 67],
  [65, 65, 65],
  [67, 67, 67, 64, 64],
  [64, 69, 69],
  [71, 71, 71, 71, 71, 69],
  [62, 62, 64, 64, 62],
].map((midis) => ({
  midis,
  label: text(
    'Play the pattern',
    'Прослушать последовательность',
    'Tonfolge abspielen',
  ),
  // Count from one in the exercise. Zero means no pitch change.
  firstChange: midis.findIndex((note) => note !== midis[0]) + 1,
}));
