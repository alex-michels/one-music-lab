# Проверка справочных статей о нотной записи

15 декабря 2026 года, OpenAI Codex. Сопоставлены тексты EN/RU/DE из
[`lib/content/topics`](../lib/content/topics) с указанными ниже разделами
справочников. Номера относятся к [каталогу источников](../lib/content/sources.ts).
Для справочников без даты указана веб-редакция на день проверки. Для LilyPond
проверена английская ветка `v2.24`, страницы которой указывают выпуск
**2.24.4 stable-branch**. Номера разделов относятся к этому выпуску.

## Условные знаки и способы записи

- **`source-004`**. LilyPond Music Glossary,
  [§1.93 divisio](https://lilypond.org/doc/v2.24/Documentation/music-glossary/divisio), определение и четыре вида черты.
  В статье «Разделительные знаки хорала» речь идёт о григорианском пении.
  Разная протяжённость черты помогает членить напев на фразы и разделы.
  По такому знаку нельзя выводить размер такта.
- **`source-007`**. LilyPond Notation Reference,
  [§2.4.1 Common notation for fretted strings](https://lilypond.org/doc/v2.24/Documentation/notation/common-notation-for-fretted-strings),
  подраздел Default tablatures, первые два абзаца. В статье «Табулатура»
  линия соответствует струне, число на ней указывает лад. В источнике
  отдельно оговорены гитарный строй по умолчанию и историческая запись
  буквенными знаками. Перед чтением надо установить инструмент и строй.
- **`source-005`**. Saffron Hall,
  [Graphic Scores explained](https://www.saffronhall.com/articles/graphic-scores-explained), 11 мая 2022 года,
  вступление до Experience graphic scores for yourself и раздел John Cage.
  Статьи «Графическая нотация» и «Зачем расширять нотацию?» используют
  два наблюдения. В партитуре могут соседствовать линии, пятна, рисунки
  и слова. В одних произведениях задано время событий, в других часть
  решений принимает исполнитель. В описании Water Walk шкала сочетается
  с текстом и значками.
- **`source-035`**. Zach Gist и Chelsey Hamm, Open Music Theory, версия 2,
  VIVA Open Publishing, [Graphic Notation and Scores](https://viva.pressbooks.pub/openmusictheory/chapter/graphic-notation-and-scores/).
  На дату проверки глава находится в группе Chapters in Development.
  В разделе A Brief History of Graphic Notation, пример 2, форма страницы
  может иметь символический смысл. В Interpreting Graphic Scores with
  Instructions примеры 13 и 19 связывают инструкции со звуковой массой
  и движениями смычка. В Measuring Time and Hybrid Scores, пример 21 и
  пояснение к нему, интервалы между отметками времени неодинаковы.
  Отсюда практическое правило для статьи «Зачем расширять нотацию?» —
  прежде чем переводить расстояние в секунды, прочитайте пояснения автора.
  Возможность указать высоты между соседними полутонами проверена
  отдельно в LilyPond Notation Reference, [§1.1.1 Writing pitches](https://lilypond.org/doc/v2.24/Documentation/notation/writing-pitches),
  Accidentals, пример с четвертями тона, и [§1.1.3 Displaying pitches](https://lilypond.org/doc/v2.24/Documentation/notation/displaying-pitches),
  Key signature, пример `keyAlterations` с `SEMI-FLAT` (источник 023).

## Длительности, голоса и расположение станов

- **`source-020`**. LilyPond Music Glossary,
  [§2 Duration names notes and rests](https://lilypond.org/doc/v2.24/Documentation/music-glossary/duration-names-notes-and-rests), строки US и UK
  от целой до сто двадцать восьмой включительно. В статье о названиях
  длительностей сопоставлены американские и британские названия нот и
  соответствующих пауз. Например, американская четверть и британская
  crotchet имеют одну длительность. Таблица позволяет проверить и
  названия мелких длительностей, включая британское название 64-й.
- **`source-021`**. LilyPond Music Glossary,
  [§1.214 multi-measure rest](https://lilypond.org/doc/v2.24/Documentation/music-glossary/multi_002dmeasure-rest), основной абзац.
  В статье о многотактовых паузах для нескольких пустых тактов показаны
  сочетания знаков лонги, бревиса и целой паузы. Другая запись использует
  длинную горизонтальную черту. Число над знаком указывает количество тактов.
- **`source-022`**. LilyPond Notation Reference,
  [§2.2.1 Common notation for keyboards](https://lilypond.org/doc/v2.24/Documentation/notation/common-notation-for-keyboards#references-for-keyboards),
  References for keyboards, первые два абзаца, и Changing staff manually.
  Подтверждены объединение клавирных станов фигурной скобкой, отдельный
  третий стан для педали органа и переход голоса с одного стана на другой.
  Для статей о системе и акколаде использованы записи 075 и 076 из LilyPond Music
  Glossary [§1.306 system](https://lilypond.org/doc/v2.24/Documentation/music-glossary/system)
  и [§1.39 brace](https://lilypond.org/doc/v2.24/Documentation/music-glossary/brace).
  Система может состоять и из одного стана. Когда станов несколько, их
  читают совместно. Фигурная скобка встречается и в некоторых оркестровых
  партитурах.
- **`source-024`**. LilyPond Notation Reference,
  [§1.7.1 Inside the staff](https://lilypond.org/doc/v2.24/Documentation/notation/inside-the-staff#stems), Stems и два примера
  о выборе направления на средней линии. Статьи «Штиль» и «Направление
  штиля» различают наличие штиля и выбор его стороны. Определение
  вертикальной черты при головке дано в LilyPond Music Glossary,
  [§1.293 stem](https://lilypond.org/doc/v2.24/Documentation/music-glossary/stem).
  Для правил чтения важны ещё два источника.
  - Mark Gotham и др., Open Music Theory 2e, Humanities LibreTexts,
    редакция от 29 августа 2025 года,
    [§1.2 Notation of Notes, Clefs, and Ledger Lines](https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.02%3A_Notation_of_Notes_Clefs_and_Ledger_Lines),
    Stems and Beams, пример 5. Штиль вверх пишут справа, вниз — слева.
    Выше средней линии он обычно смотрит вниз, ниже — вверх.
  - Steinberg, Dorico Pro Help 6.2,
    [Stem direction](https://www.steinberg.help/r/dorico-pro/6.2/en/dorico/topics/notation_reference/notation_reference_stems/notation_reference_stems_direction_c.html),
    вводное правило и подразделы Single notes in single voices, Single
    notes in multiple voices, Chords in single voices и Beam groups in
    single voices. На средней линии отдельно стоящая нота инструментальной
    партии обычно получает штиль вниз. В вокальной партии программа
    по умолчанию направляет его вверх. Возможны изменения из-за соседних
    нот, групп под ребром и распределения голосов.

## Цифрованный бас и буквенные обозначения

- **`source-006`**. LilyPond Notation Reference,
  [§2.7.3 Figured bass](https://lilypond.org/doc/v2.24/Documentation/notation/figured-bass), Introduction to figured bass
  и Entering figured bass, первые примеры с 6 и 6/4. Подтверждены вид
  записи и размещение цифр при басовом голосе. Значение цифр поясняет
  LilyPond Music Glossary,
  [§1.129 figured bass](https://lilypond.org/doc/v2.24/Documentation/music-glossary/figured-bass).
  Отсчёт интервалов ведут от баса. Так, 6 требует сексты над басом.
- **`source-025`**. LilyPond Notation Reference,
  [§2.7.2 Displaying chords](https://lilypond.org/doc/v2.24/Documentation/notation/displaying-chords), Printing chord names и
  Customizing chord names, параметры `chordRootNamer`, `minorChordModifier`
  и `slashChordSeparator`. Буква обозначает основной тон, дополнительные
  знаки уточняют вид аккорда. За косой чертой может быть указан другой бас.

Для сопоставления этих двух статей проверены также Robert Hutchinson,
Music Theory for the 21st-Century Classroom, University of Puget Sound,
веб-издание на 15 декабря 2026 года,
[§6.2 Lead-Sheet Symbols](https://musictheory.pugetsound.edu/mt21c/LeadSheetSymbols.html)
(введение и таблица трезвучий),
[§16.1 Historical Context](https://musictheory.pugetsound.edu/mt21c/FiguredBassHistoricalContext.html)
(начало раздела и пояснение к рис. 16.1.2–16.1.3) и
[§16.2 Figured Bass Inversion Symbols](https://musictheory.pugetsound.edu/mt21c/FiguredBassInversionSymbols.html)
(первый абзац, рис. 16.2.1 и 16.2.3). Обе системы допускают выбор
расположения голосов, но обозначают аккорд по-разному. При разборе
цифрованного баса учитывайте ключевые знаки и возможные сокращения записи.

## Украшения

- **`source-026`**. LilyPond Notation Reference,
  [§1.2.6 Special rhythmic concerns](https://lilypond.org/doc/v2.24/Documentation/notation/special-rhythmic-concerns#grace-notes), Grace notes,
  примеры `grace`, `acciaccatura`, `appoggiatura`, `slashedGrace` и
  `afterGrace`. В статьях о форшлаге и нахшлаге различаются мелкие
  ноты перед основной нотой и после её вступления. Сопоставлены формы
  записи с перечёркнутым штилем и без черты. Параметры размещения нот
  в программе не задают единых правил исполнения для разных эпох.
- **`source-027`**. LilyPond Notation Reference,
  [§1.3.3 Expressive marks as lines](https://lilypond.org/doc/v2.24/Documentation/notation/expressive-marks-as-lines#arpeggio), Arpeggio,
  первые два примера. Звуки аккорда берут последовательно. Направление
  можно уточнить стрелкой вверх или вниз. Форму вертикальной волнистой
  линии прямо описывает также раздел Das Arpeggio источника 036.
- **`source-036`**. Markus Gorski, Lehrklänge, Kleines Lexikon,
  [Verzierungen](https://www.lehrklaenge.de/PHP/Lexikon/Verzierungen.php), немецкая веб-редакция без даты.
  В разделах Der Praller и Der Mordent различаются верхний и нижний
  вспомогательные звуки. Der Doppelschlag (Cadence) использует оба,
  Der Schleifer показывает быстрый подход снизу по ступеням. Вступление
  предупреждает о различиях в трактовке украшений. Форму знаков мордента
  дополнительно подтверждает Ben Dunnett, Music Theory Academy,
  [Ornamentation](https://www.musictheoryacademy.com/how-to-read-sheet-music/ornamentation/),
  раздел Mordent перед примером Upper and Lower Mordents Example,
  веб-редакция без даты. В показанной современной паре вертикальная
  черта отмечает вариант с нижним вспомогательным звуком.
- **`source-028`**. LilyPond Music Glossary,
  [§1.6 acciaccatura](https://lilypond.org/doc/v2.24/Documentation/music-glossary/acciaccatura), определение и описание мелкой
  восьмой с чертой через штиль и флажок. Раздел Die Acciaccatura
  источника 036 даёт другое употребление термина — промежуточный
  звук внутри арпеджированного аккорда. Исторический смысл в статье
  «Аччаккатура» подтверждает Roland Jackson,
  [Performance Practice: A Dictionary-Guide for Musicians](https://api.pageplace.de/preview/DT0400.9781136767708_A23880030/preview-9781136767708_A23880030.pdf#page=33),
  Routledge, 2005, ISBN 978-0-415-94139-6, статья Acciaccatura, страницы
  33–34 файла PDF, примеры A.4–A.7. В клавирной практике конца XVII —
  середины XVIII века встречался добавочный диссонирующий звук, который
  быстро отпускали, продолжая удерживать звуки аккорда.

## Границы проверки

Проверены конкретные пояснения к статьям. Тексты и примеры сторонних
изданий в рамках проверки в материалы курса не переносились. Соглашения
о высоте и времени в конкретной графической партитуре остаются открытым
вопросом до чтения её легенды. По источникам 026, 028 и 036 нельзя
назначить одну точную длительность
украшения для всех стилей. Чтобы решить, как исполнять конкретный
фрагмент, нужны указания к произведению и сведения о редакции.
