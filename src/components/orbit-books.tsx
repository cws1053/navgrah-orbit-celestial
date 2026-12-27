import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpenText, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type BookVerse = { lines: string; label: string };
export type BookChapter = {
  id: string;
  glyph: string;
  planet: string;
  title: string;
  summary: string;
  paragraphs: string[];
  verse?: BookVerse;
  reflection?: string;
};
export type Book = {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  coverGlyphs: string;
  description: string;
  chapters: BookChapter[];
};

const lampOfTheNineGrahas: Book = {
  id: "lamp-of-the-nine-grahas",
  title: "The Lamp of the Nine Grahas",
  subtitle: "A quiet introduction to reading the sky as a mirror",
  author: "Navgrah Orbit · Sample edition",
  coverGlyphs: "☉ ☽ ♂ ☿ ♃ ♀ ♄",
  description:
    "Nine grahas, nine ways of seeing. This sample volume walks through the Sun, Moon and planets as teachers of rhythm, courage and discernment — written to be read slowly, one chapter at a time.",
  chapters: [
    {
      id: "before-the-planets",
      glyph: "✦",
      planet: "THE OPENING",
      title: "Before the Planets, the Sky",
      summary: "Why the grahas are read as teachers rather than fortunes.",
      paragraphs: [
        "Long before calendars hung on kitchen walls, the sky was the first almanac. People watched the Sun rise, the Moon swell and thin, and a handful of bright wanderers drift against the fixed stars. In Sanskrit those wanderers were called grahas — a word that means both to grasp and to be grasped.",
        "This small book treats the nine grahas not as forces that decide our lives, but as nine mirrors in which to study our own. Each one holds a single clear idea: the Sun gives, the Moon reflects, Mars begins, Mercury sorts, Jupiter widens. Nothing more, and nothing less.",
        "Read slowly. One chapter a day is plenty. The aim is not to predict the week ahead but to notice which idea your own week is asking for — whether that is the courage to start, the patience to listen, or the wisdom to let something go.",
        "This is a sample edition, written to show how a book reads inside Navgrah Orbit. Treat every line here as an invitation to reflect, not as a forecast.",
      ],
      verse: {
        lines: "The sky keeps no secrets,\nit only repeats its questions.",
        label: "Sample verse",
      },
    },
    {
      id: "surya",
      glyph: "☉",
      planet: "SURYA · THE SUN",
      title: "The Centre That Gives",
      summary: "What the Sun teaches about attention, generosity and the self we bring to a room.",
      paragraphs: [
        "Of all the grahas, Surya is the simplest to see and the hardest to look at directly. Every morning it arrives without asking whether we feel ready, and every evening it leaves without waiting for our permission. That steadiness is the first thing the Sun teaches.",
        "Traditional astrology places the Sun at the heart of identity — not the small self we perform for others, but the quiet centre from which our attention actually comes. A day when you feel scattered is usually a day when that centre has gone missing.",
        "Notice how often generosity follows attention. When someone truly looks at us, we feel seen; when we truly look at someone, we begin to see them. The Sun does not choose whom to warm. That evenness is worth practising: give one person today the full brightness of your attention.",
        "The Sun also reminds us that light can be heavy. Too much heat and nothing grows; too little and the seed stays asleep. The art is not to shine brighter, but to be present at the hour that is needed.",
      ],
      verse: {
        lines:
          "Give without counting,\nwarm without keeping score —\nthe lamp does not ask\nwho deserves the morning.",
        label: "Sample verse",
      },
    },
    {
      id: "chandra",
      glyph: "☽",
      planet: "CHANDRA · THE MOON",
      title: "The Mind That Reflects",
      summary: "Why the Moon speaks of moods, memory and the gentle work of witnessing change.",
      paragraphs: [
        "Chandra is the graha closest to us and the one that changes shape most often. Sixteen times in a lunar month the Moon grows and thins, and yet it is the same Moon — a fact worth remembering whenever the mind insists that a feeling is permanent.",
        "Traditional readings treat the Moon as the mind: our moods, our memories, the weather of the inner world. Water has been the image for centuries, and a wise image it is. Water takes the shape of the vessel it is poured into, finds the lowest ground, and smooths itself again after the stone has dropped.",
        "You do not need a chart to work with Chandra. Feelings rise, notice them, let them pass, watch the next one arrive. This is not indifference; it is giving each mood its rightful turn. Most of the confusion in a difficult day comes from arguing with the weather instead of carrying a better umbrella.",
        "When a mood lingers, ask a softer question: what is this feeling asking to be witnessed? Often the answer is simple — a rest, a conversation, a walk under the actual night sky.",
      ],
      verse: {
        lines:
          "The moon has never argued\nwith its own waning.\nWatch it thin and trust\nit knows the way back.",
        label: "Sample verse",
      },
    },
    {
      id: "mangala",
      glyph: "♂",
      planet: "MANGALA · MARS",
      title: "The Courage to Begin",
      summary:
        "Mars is not anger. It is the first step, the courage to open the letter, and the strength to say no.",
      paragraphs: [
        "Mangala is often translated as the red one and associated with fire, effort and the courage to act. In practice, Mars is the graha that gets you to the starting line: the moment you decide to answer the difficult message instead of filing it away for another week.",
        "Courage is usually much smaller than we imagine. It is not a speech or a leap. It is a single sentence said out loud, a form started rather than finished, a boundary drawn once and held gently the next time it is tested.",
        "Fire that is tended warms a room; fire that is untended burns it. The same energy of Mangala carries a whole range of forms — decisive, protective, restless, resentful. What matters is direction. Before acting, ask: is this fire for a purpose, or only for a feeling?",
        "One useful practice for Mars: name the hardest thing on your list and make it five minutes smaller. A five-minute beginning is nearly always available, and beginnings have a way of continuing.",
      ],
      verse: {
        lines:
          "Strike the match\nfor the small task you have avoided.\nThe fire does not need\nto be impressive — only lit.",
        label: "Sample verse",
      },
    },
    {
      id: "guru",
      glyph: "♃",
      planet: "GURU · JUPITER",
      title: "The Teacher Who Widens",
      summary:
        "Jupiter's gift is perspective — the larger view that makes a hard day feel like one line in a long story.",
      paragraphs: [
        "Guru is the graha of wisdom, teaching and growth. The word itself means the one who removes darkness, and its classic symbol is not a sword but a lamp: wisdom that does not win an argument, simply makes the room clearer.",
        "Jupiter's movement is slow and steady. It does not rush past a lesson. Perhaps that is why tradition associates it with teachers who walk alongside students rather than standing above them — the one who asks a question and then waits.",
        "Perspective is the practical gift here. When something goes wrong, ask: how much of this will still be true in a season? Some griefs will remain, and deserve tenderness rather than perspective. But a great many daily troubles shrink simply by being given time.",
        "A teacher in this sense can be a person, a book, an hour of silence, or a walk at dusk. The only requirement is to be willing to be widened by something that does not already agree with you.",
      ],
      reflection:
        "Which idea in this book has stayed with you the longest? Write it down, and let it be a small lamp for the week ahead.",
    },
  ],
};

const theFiveGreatElements: Book = {
  id: "the-five-great-elements",
  title: "The Five Great Elements",
  subtitle: "Earth, water, fire, air and ether in an ordinary day",
  author: "Navgrah Orbit · Sample edition",
  coverGlyphs: "♁ ▽ △ ≈ ○",
  description:
    "Earth, water, fire, air and ether — the pancha mahabhuta — are not abstractions. This sample volume finds each element in a kitchen, a garden, a held breath and a quiet room, and asks what each has to teach about steadiness, flow, warmth, space and rest.",
  chapters: [
    {
      id: "prithvi",
      glyph: "♁",
      planet: "PRITHVI · EARTH",
      title: "The Ground You Stand On",
      summary:
        "Prithvi is not only soil. It is the steady, patient part of a life — habit, body, home and all that holds us up.",
      paragraphs: [
        "Begin with what is under your feet. Prithvi, the earth element, is the easiest of the five great elements to overlook because it does the quietest work: it carries weight. A floor, a meal, a friend who keeps their word — earth is present wherever something is dependable.",
        "In the classical scheme, earth is the densest of the elements. Smell is its sense and the nose its doorway. Walk into a garden after rain, or a kitchen at the hour bread is baking, and you meet Prithvi directly. It is the element of memory that lives in the body.",
        "Earth's teaching is patience. A seed does not hurry the harvest, and a habit does not build itself in a week. If there is something you want to stand on — a craft, a practice, a friendship — the work is almost never dramatic. It is done again, and again, until it becomes ground.",
        "To work with earth, make one small thing stable today. A surface cleared, a promise kept, a bedtime honoured. Steadiness is not the absence of change; it is the willingness to return to the same place after change has passed through.",
      ],
      verse: {
        lines:
          "A mountain does not argue\nwith the weather.\nIt simply stays,\nand lets the clouds pass over.",
        label: "Sample verse",
      },
    },
    {
      id: "jala",
      glyph: "▽",
      planet: "JALA · WATER",
      title: "The Wisdom of Going Low",
      summary:
        "Water teaches flexibility without weakness — how to move around a difficulty and still arrive.",
      paragraphs: [
        "Jala is the element of flow, and of a shape that has none of its own. Pour water into a cup and it is a cup; pour it into a riverbed and it is a riverbed. Nowhere in nature does water insist on its own outline — yet it wears down stone.",
        "Taste is its sense, and the tongue its doorway. Water always gathers downward, toward the lowest place a room or a landscape has to offer. Tradition reads this as humility: water does not compete for the high ground, and precisely for that reason it is the one thing every living creature needs.",
        "Feelings move like water too. When a difficult emotion arrives, the instinct is often to dam it, which only raises the level upstream. The older wisdom is to let it run: to name it, to notice where it wants to go, and to find the banks that will shape its course without stopping it.",
        "Water's practice is small enough for any day. Drink a glass slowly and taste it. Take the way that is not a fight when a fight is not needed. Wash something by hand. Flow is not a lack of direction; it is direction achieved by yielding.",
      ],
      verse: {
        lines:
          "The stream perfects\nits path by abandoning one,\nthen finding the next.\nIt has never had to arrive on time.",
        label: "Sample verse",
      },
    },
    {
      id: "agni",
      glyph: "△",
      planet: "AGNI · FIRE",
      title: "The Hearth and the Flame",
      summary:
        "Fire is warmth, digestion and the light of attention — best kept close to the hearth rather than let loose.",
      paragraphs: [
        "Agni is the fire in the household and the fire in the body. Its sense is sight, and its image is the small flame that transforms what is fed to it — wood into heat, food into strength, a day of scattered hours into a little clarity.",
        "The old fire was never allowed to wander. It was kept in a hearth, fed carefully, and banked at night so it could be raised again in the morning. That is the first lesson of Agni: energy is not a resource to be spent as fast as it appears, but a warmth to be tended.",
        "Digestion is the ordinary miracle of fire — not only of food, but of experience. A day is not yours just because you lived it; it becomes yours when you sit with it and it warms into understanding. Even a hard day can be digested, given enough quiet and a little heat.",
        "Guard your fire. Ask which of your engagements feed the hearth and which only burn fuel to keep burning. Then give the best of your warmth, in full, to a few things — a meal cooked for someone, a piece of work finished, a candle lit at the right hour.",
      ],
      verse: {
        lines:
          "Do not confuse the flame\nwith the blaze.\nOne lights a lamp\nfor someone else —\nthe other just wants to be seen.",
        label: "Sample verse",
      },
    },
    {
      id: "vayu",
      glyph: "≈",
      planet: "VAYU · AIR",
      title: "The Breath Between Things",
      summary:
        "Vayu is movement itself — breath, thought, and the gentle winds that keep a life from becoming still.",
      paragraphs: [
        "Vayu is the air that moves. Its sense is touch, and its presence is known with the skin. It carries everything the other elements release — the smoke from the fire, the fragrance of the earth, the moisture off the water — and so tradition calls it the messenger of the elements.",
        "Breath is Vayu's first gift. You can go a long while without food or drink, but only minutes without air. Yet breathing is so constant that it becomes invisible, which is precisely why the old teachers pointed at it. Watch three breaths and you have begun a practice.",
        "Air carries what it touches, and it also clears. A room aired in the morning becomes a different room; a problem spoken aloud often becomes a different problem. Sometimes the wise response to a heavy feeling is not to solve it but simply to let more air reach it.",
        "Vayu's lesson is movement without restlessness. Wind that stirs the leaves and wind that tears the roof are the same element, differently applied. Choose one closed window in your life today and open it — a conversation, a walk, a door that has been shut a long time.",
      ],
      verse: {
        lines:
          "What is carried on the wind\ncannot be held in a fist.\nOpen the hand —\nand the whole sky enters.",
        label: "Sample verse",
      },
    },
    {
      id: "akasha",
      glyph: "○",
      planet: "AKASHA · ETHER",
      title: "The Room That Holds It All",
      summary:
        "Ether is the space in which the other four elements appear — and the quiet room a life needs in order to be heard.",
      paragraphs: [
        "Akasha, the ether, is the subtlest of the five great elements. We cannot weigh it or hold it; its sense is sound, because sound is the one thing that needs a space to travel through. Every bell reminds us of it: the tone is the gift, and the silence around it is the element.",
        "Ether is the room that holds the others. Earth is a floor because of it, water a vessel before it overflows, fire an altar, air a courtyard. In the story of a life, Akasha is the empty space in a day — the unhurried margin in which something other than urgency can finally be heard.",
        "Most of us do not lack for activity, but for space. We fill every seam of the day, and then wonder why nothing seems to belong to us. The wisdom of Akasha is simple and hard: leave something empty. Let a morning begin unbidden, let a conversation have a pause, let a room have a corner with nothing in it.",
        "Listen for the ether in ordinary sounds — a clock, a bird, the soft hush between two sentences. For a moment the listener and the sound share the same space. That moment of rest is perhaps the greatest of the five elements, and it is available now.",
      ],
      reflection:
        "Of the five elements — earth, water, fire, air and ether — which is your day asking for more of? Choose one small practice from that chapter and keep it for a week.",
    },
  ],
};

export const sampleBook: Book = lampOfTheNineGrahas;
export const books: Book[] = [lampOfTheNineGrahas, theFiveGreatElements];

export function getBook(id: string) {
  return books.find((book) => book.id === id);
}

export function readingMinutes(book: Book) {
  const words = book.chapters.reduce(
    (total, chapter) => total + chapter.paragraphs.join(" ").split(/\s+/).length,
    0,
  );
  return Math.max(1, Math.round(words / 180));
}

function BookCover({ book }: { book: Book }) {
  return (
    <div className="orbit-book-cover" aria-hidden="true">
      <span className="orbit-book-cover-band">Sample edition</span>
      <div className="orbit-book-cover-centre">
        <span className="orbit-book-cover-glyphs">{book.coverGlyphs}</span>
        <strong className="orbit-book-cover-title">{book.title}</strong>
        <span className="orbit-book-cover-rule" />
        <small>{book.subtitle}</small>
      </div>
      <span className="orbit-book-cover-author">{book.author}</span>
    </div>
  );
}

export function BooksLibrary() {
  return (
    <div className="orbit-detail orbit-books">
      <header className="orbit-detail-intro">
        <span className="eyebrow">THE ORBIT LIBRARY</span>
        <h1>Books to read slowly</h1>
        <p>
          Short, considered volumes on the grahas, the elements and the everyday craft of paying
          attention. Open a book and it reads right here, inside Navgrah Orbit.
        </p>
      </header>
      {books.map((book) => (
        <section
          className="orbit-book-feature"
          key={book.id}
          aria-labelledby={`featured-${book.id}`}
        >
          <BookCover book={book} />
          <div className="orbit-book-info">
            <span className="eyebrow">
              SAMPLE EDITION · {book.chapters.length} CHAPTERS · {readingMinutes(book)} MIN READ
            </span>
            <h2 id={`featured-${book.id}`}>{book.title}</h2>
            <p className="orbit-book-subtitle">{book.subtitle}</p>
            <p className="orbit-book-description">{book.description}</p>
            <div className="orbit-book-actions">
              <Button variant="gold" asChild>
                <Link to="/books/$bookId" params={{ bookId: book.id }}>
                  Read in app <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <span className="orbit-caption">
                <BookOpenText aria-hidden="true" /> Opens in the Navgrah Orbit reader
              </span>
            </div>
            <h3 className="orbit-book-contents-title">Inside this book</h3>
            <ol className="orbit-book-contents">
              {book.chapters.map((chapter, index) => (
                <li key={chapter.id}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{chapter.title}</strong>
                    <small>{chapter.summary}</small>
                  </div>
                </li>
              ))}
            </ol>
            <p className="orbit-caption">
              Sample text for preview. Illustrative writing, not a prediction or a substitute for
              personal guidance.
            </p>
          </div>
        </section>
      ))}
      <p className="orbit-books-note">
        Two sample editions sit on the shelf for now. More volumes are being prepared while the
        next books are written.
      </p>
    </div>
  );
}

const textSizes = [
  { key: "compact", label: "Small" },
  { key: "standard", label: "Default" },
  { key: "large", label: "Large" },
] as const;

export function BookReader({ book }: { book: Book }) {
  const chapters = book.chapters;
  const [chapterIndex, setChapterIndex] = useState(0);
  const [sizeIndex, setSizeIndex] = useState(1);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const settled = useRef(false);
  const chapter = chapters[chapterIndex] ?? chapters[0];

  useEffect(() => {
    if (!settled.current) {
      settled.current = true;
      return;
    }
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [chapterIndex]);

  if (!chapter) return null;

  const goTo = (index: number) =>
    setChapterIndex(Math.min(Math.max(index, 0), chapters.length - 1));
  const atStart = chapterIndex === 0;
  const atEnd = chapterIndex === chapters.length - 1;
  const position = ((chapterIndex + 1) / chapters.length) * 100;
  const textSize = textSizes[sizeIndex] ?? textSizes[1];

  return (
    <div className="orbit-reader">
      <div className="orbit-reader-bar">
        <Button variant="celestial" size="sm" asChild>
          <Link to="/books">
            <ArrowLeft aria-hidden="true" /> Library
          </Link>
        </Button>
        <div className="orbit-reader-where">
          <span className="eyebrow">{book.title}</span>
          <span className="orbit-caption">
            Chapter {chapterIndex + 1} of {chapters.length}
          </span>
        </div>
        <div className="orbit-reader-tools" role="group" aria-label="Text size">
          <Button
            variant="celestial"
            size="icon"
            aria-label="Smaller text"
            disabled={sizeIndex === 0}
            onClick={() => setSizeIndex((index) => Math.max(0, index - 1))}
          >
            <Minus aria-hidden="true" />
          </Button>
          <span className="orbit-reader-size" aria-live="polite">
            {textSize.label}
          </span>
          <Button
            variant="celestial"
            size="icon"
            aria-label="Larger text"
            disabled={sizeIndex === textSizes.length - 1}
            onClick={() => setSizeIndex((index) => Math.min(textSizes.length - 1, index + 1))}
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div
        className="orbit-reader-progress"
        role="progressbar"
        aria-label="Book progress"
        aria-valuemin={1}
        aria-valuemax={chapters.length}
        aria-valuenow={chapterIndex + 1}
        aria-valuetext={`Chapter ${chapterIndex + 1} of ${chapters.length}`}
      >
        <span style={{ width: `${position}%` }} />
      </div>

      <div className="orbit-reader-layout">
        <nav className="orbit-reader-toc" aria-label="Book chapters">
          <span className="eyebrow">CONTENTS</span>
          <ol>
            {chapters.map((entry, index) => (
              <li key={entry.id}>
                <button
                  type="button"
                  aria-current={index === chapterIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                >
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span>{entry.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <article
          className="orbit-reader-page"
          key={chapter.id}
          data-size={textSize.key}
          aria-labelledby="reader-chapter-title"
        >
          <header className="orbit-reader-chapter-head">
            <span className="eyebrow">
              <span className="orbit-reader-glyph" aria-hidden="true">
                {chapter.glyph}
              </span>
              {chapter.planet}
            </span>
            <h2 id="reader-chapter-title" ref={headingRef} tabIndex={-1}>
              {chapter.title}
            </h2>
            <p className="orbit-reader-summary">{chapter.summary}</p>
          </header>

          <div className="orbit-reader-body">
            {chapter.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "orbit-reader-lead" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          {chapter.verse && (
            <blockquote className="orbit-reader-verse">
              <p>{chapter.verse.lines}</p>
              <cite>{chapter.verse.label}</cite>
            </blockquote>
          )}

          {chapter.reflection && (
            <aside className="orbit-reader-reflection">
              <span className="eyebrow">FOR REFLECTION</span>
              <p>{chapter.reflection}</p>
            </aside>
          )}

          <footer className="orbit-reader-turn">
            <Button variant="celestial" disabled={atStart} onClick={() => goTo(chapterIndex - 1)}>
              <ArrowLeft aria-hidden="true" /> Previous chapter
            </Button>
            <span className="orbit-caption">
              {chapterIndex + 1} / {chapters.length}
            </span>
            {atEnd ? (
              <Button variant="gold" asChild>
                <Link to="/books">
                  Back to library <BookOpenText aria-hidden="true" />
                </Link>
              </Button>
            ) : (
              <Button variant="gold" onClick={() => goTo(chapterIndex + 1)}>
                Next chapter <ArrowRight aria-hidden="true" />
              </Button>
            )}
          </footer>
        </article>
      </div>

      <p className="orbit-caption orbit-reader-note">
        Sample edition · Illustrative text for the in-app reader. Reading position stays in this
        session.
      </p>
    </div>
  );
}
