import type { StaticImageData } from "next/image";
import type { rooms, seriesNames } from "@/lib/options";
import theMap from "@/public/works/the-map-lied-first.jpg";
import theMapLine from "@/public/works/the-map-lied-first-line.jpg";
import crownedFigure from "@/public/works/untitled-crowned-figure.jpg";
import neonCity from "@/public/works/neon-urban-pulse.jpg";
import neonCityMagenta from "@/public/works/neon-urban-pulse-magenta.jpg";
import neonCityPlain from "@/public/works/neon-urban-pulse-black-and-white.jpg";
import hallway from "@/public/works/down-the-hallway.jpg";
import hallwayLine from "@/public/works/down-the-hallway-line.jpg";
import cupcake from "@/public/works/my-deadly-cupcake.jpg";
import tooBright from "@/public/works/too-bright-to-stay-hidden.jpg";
import saiyan from "@/public/works/super-saiyan.jpg";
import saiyanLine from "@/public/works/super-saiyan-line.jpg";
import animeFace from "@/public/works/untitled-anime-face.jpg";
import blueApe from "@/public/works/untitled-blue-ape.jpg";
import whereIWait from "@/public/works/where-i-wait.jpg";
import celestial from "@/public/works/celestial-disassembly.jpg";
import someHighs from "@/public/works/some-highs-stay-longer.jpg";
import psyche from "@/public/works/psyche-drifters.jpg";
import mondays from "@/public/works/mondays.jpg";
import antidote from "@/public/works/antidote-electric-cure.jpg";
import before from "@/public/works/before-it-meant-anything.jpg";
import beforeLime from "@/public/works/before-it-meant-anything-lime.jpg";
import prisms from "@/public/works/prisms-of-the-unseen.jpg";
import whispers from "@/public/works/whispers-in-the-sky.jpg";
import blueWall from "@/public/works/blue-wall-portrait.jpg";
import yellow from "@/public/works/yellow-portrait.jpg";
import neonVan from "@/public/works/neon-van-portrait.jpg";
import fourColour from "@/public/works/four-colour-portrait.jpg";
import interlocking from "@/public/works/notebook-interlocking-letters.jpg";
import blockFace from "@/public/works/notebook-block-face.jpg";
import crowned from "@/public/works/notebook-crowned-form.jpg";
import shaded from "@/public/works/notebook-shaded-blocks.jpg";
import stacked from "@/public/works/notebook-stacked-forms.jpg";
import spiked from "@/public/works/notebook-spiked-head.jpg";
import circles from "@/public/works/notebook-letters-and-circles.jpg";

export type Version = { label: string; image: StaticImageData; alt: string };

export type Work = {
  slug: string;
  /** Ace's own title on the four trails. The portraits and notebook pages carry working titles. */
  title: string;
  /** Who or what it shows, where the title doesn't say. */
  subtitle?: string;
  medium: string;
  series: (typeof seriesNames)[number];
  image: StaticImageData;
  alt: string;
  /** The colours its page takes, drawn from the work itself. */
  room: keyof typeof rooms;
  year?: string;
  /** When Ace first showed it online. He may have made it earlier. */
  posted?: string;
  /** Other versions of the same work, and what to call the main one beside them. */
  version?: string;
  others?: Version[];
  size?: string;
  note?: string;
  availability?: string;
};

const digital = "Digital edit of a photograph";

/** What to call a work where its title has to stand alone. */
export function fullTitle({ title, subtitle }: Pick<Work, "title" | "subtitle">) {
  return title === "Untitled" && subtitle ? `${title} (${subtitle.toLowerCase()})` : title;
}

/** The line under a title: what it shows and how many versions there are. */
export function describe({ subtitle, others }: Work) {
  return [subtitle, others && `${others.length + 1} versions`].filter(Boolean).join(", ");
}

/** The works that ship with the site. The CMS can change, hide or add to them: see lib/content.ts. */
export const works: Work[] = [
  {
    slug: "the-map-lied-first",
    title: "The Map Lied First",
    medium: "Digital art",
    series: "Places",
    image: theMap,
    room: "pink",
    posted: "December 2025",
    note: "Maybe it’s not confusion.\nMaybe it’s just what happens when you keep moving\nwithout asking who set the directions in the first place. I stayed inside the noise long enough to notice\nit was still beautiful.",
    alt: "Neon planets drift through dark space around bright green block faces. A jagged pink coastline of blocks, letters and arrows takes over the right side.",
    version: "Colour",
    others: [
      { label: "Line drawing", image: theMapLine, alt: "The same map as black outlines on white: block faces on the left, a stepped coastline with arrows on the right." },
    ],
  },
  {
    slug: "untitled-crowned-figure",
    title: "Untitled",
    subtitle: "Crowned figure",
    medium: "Digital art",
    series: "Places",
    image: crownedFigure,
    room: "purple",
    posted: "October 2025",
    alt: "A purple figure built from blocks, with a stepped roof, a triangle on top and rows of crosses at its base, stands on a grid that swirls into whirlpools.",
  },
  {
    slug: "neon-urban-pulse",
    title: "Neon Urban Pulse",
    medium: "Digital art",
    series: "Places",
    image: neonCity,
    room: "yellow",
    posted: "November 2025",
    note: "A city built from rhythm and repetition — where every block, window, and shadow is defined by patterns instead of concrete. Neon blocks, patterned streets — a city glowing in its own rhythm.",
    alt: "A corner of a city drawn in yellow and black. Every wall, window and street is filled with dots, grids or stripes.",
    version: "Yellow",
    others: [
      { label: "Magenta", image: neonCityMagenta, alt: "The same city at night in magenta and black, with some windows lit yellow." },
      { label: "Black and white, posted 2021", image: neonCityPlain, alt: "The same city in black and white, in a wider picture." },
    ],
  },
  {
    slug: "down-the-hallway",
    title: "Down the hallway",
    medium: "Digital art",
    series: "Places",
    image: hallway,
    room: "coral",
    posted: "February 2023",
    alt: "A long corridor of doors runs to a single point, in orange, red and purple patterns with yellow windows.",
    version: "Colour",
    others: [
      { label: "Black and white", image: hallwayLine, alt: "The same corridor in black and white patterns." },
    ],
  },
  {
    slug: "my-deadly-cupcake",
    title: "My deadly cupcake",
    medium: "Digital art",
    series: "Characters",
    image: cupcake,
    room: "green",
    posted: "January 2026",
    alt: "A green skull melts over a red cupcake case, topped with pink icing shaped like a small creature. Cobwebs, a spider, smoke and stars surround it.",
  },
  {
    slug: "too-bright-to-stay-hidden",
    title: "Too bright to stay hidden",
    subtitle: "Pikachu, a Pokémon character",
    medium: "Digital art",
    series: "Characters",
    image: tooBright,
    room: "yellow",
    posted: "April 2026",
    alt: "Pikachu, bright yellow and waving, floats in a dark hole broken through a rough black-and-white wall.",
  },
  {
    slug: "super-saiyan",
    title: "Super Saiyan",
    subtitle: "Dragon Ball character",
    medium: "Digital art",
    series: "Characters",
    image: saiyan,
    room: "pink",
    posted: "December 2022",
    alt: "A fighter with tall spiked yellow hair, white gloves and round earrings holds out both hands against bright pink.",
    version: "Colour",
    others: [
      { label: "Line drawing", image: saiyanLine, alt: "The same fighter as black lines on bright pink." },
    ],
  },
  {
    slug: "untitled-anime-face",
    title: "Untitled",
    subtitle: "Anime face",
    medium: "Digital art",
    series: "Characters",
    image: animeFace,
    room: "black",
    posted: "December 2025",
    alt: "A grinning face with sharp white eyes and spiked hair, drawn in black lines on dark grey and tilted to one side.",
  },
  {
    slug: "untitled-blue-ape",
    title: "Untitled",
    subtitle: "Blue ape",
    medium: "Digital art",
    series: "Characters",
    image: blueApe,
    room: "blue",
    posted: "January 2026",
    alt: "A brown ape with half-closed yellow eyes, a pink hat and gritted teeth floats on plain blue.",
  },
  {
    slug: "where-i-wait",
    title: "Where I Wait",
    medium: "Digital art",
    series: "Heads",
    image: whereIWait,
    room: "coral",
    posted: "December 2025",
    note: "Not lost. Just paused.",
    alt: "A small golden figure sits hugging its knees while a tall figure filled with stars stands behind it. Rippling coral, black and white lines close in around them.",
  },
  {
    slug: "celestial-disassembly",
    title: "Celestial Disassembly",
    medium: "Digital art",
    series: "Heads",
    image: celestial,
    room: "lime",
    posted: "December 2025",
    note: "A collision of life, death, and cosmic vision—shattered into a pixel-grid of color and distortion.\nThis piece explores how identity, memory, and mortality rupture and rearrange themselves,\nforming new patterns inside the universe we carry behind our eyes.",
    alt: "Skulls inside split helmets repeat across a grid of green, white and pastel squares.",
  },
  {
    slug: "some-highs-stay-longer",
    title: "Some highs stay longer than the moment.",
    medium: "Digital art",
    series: "Heads",
    image: someHighs,
    room: "black",
    posted: "January 2026",
    alt: "Skulls fused together glow yellow, orange and purple among dark spirals. Small white writing says: Get high on plants not chemicals.",
  },
  {
    slug: "psyche-drifters",
    title: "Psyche Drifters",
    medium: "Digital art",
    series: "Heads",
    image: psyche,
    room: "cyan",
    posted: "December 2025",
    note: "Drifting through dimensions of the mind.\nA surreal dive into shifting identities and liquid consciousness.\nThese drifting faces float through a psychedelic landscape, bending form, color, and emotion into a single visual pulse.\nA piece about duality, distortion, and the places our mind travels when reality loosens its grip.",
    alt: "Three glossy, half-melted faces drift over liquid shapes in red, navy, black and turquoise.",
  },
  {
    slug: "mondays",
    title: "Mondays",
    medium: "Digital drawing over a photograph",
    series: "Heads",
    image: mondays,
    room: "black",
    posted: "February 2023",
    alt: "A black-and-white photograph of a person whose own features are gone. Tired cartoon eyes and a flat mouth are drawn in their place.",
  },
  {
    slug: "antidote-electric-cure",
    title: "ANTIDOTE: Electric Cure",
    medium: "Digital art",
    series: "Signals",
    image: antidote,
    room: "red",
    posted: "November 2025",
    note: "A pixel-powered dose of energy.\n‘ANTIDOTE’ as a symbol of recharge, resistance, and comeback.\nThis piece explores the idea of finding power in the things that heal us — visually charged, pixelated, and symbolic.",
    alt: "The word ANTIDOTE in yellow pixel letters across a red field of pixel lightning bolts.",
  },
  {
    slug: "before-it-meant-anything",
    title: "Before It Meant Anything",
    medium: "Digital art",
    series: "Signals",
    image: before,
    room: "blue",
    posted: "December 2025",
    note: "Sometimes the hardest part isn’t starting.\nIt’s standing in front of it long enough to admit\nyou don’t know how. So I left it right where it was.",
    alt: "Thick pink and green letters reading STAR TON lie on rough ground, framed by a wide blue border.",
    version: "Blue",
    others: [
      { label: "Lime", image: beforeLime, alt: "The same letters in pink on yellow-green ground, framed by a wide lime border." },
    ],
  },
  {
    slug: "prisms-of-the-unseen",
    title: "Prisms of the Unseen",
    medium: "Digital art",
    series: "Signals",
    image: prisms,
    room: "purple",
    posted: "November 2025",
    note: "Floating prism-like structures bend, warp, and twist across a striped void — each one containing its own miniature universe: swirling galaxies, neon waves, hex-code patterns, and psychedelic distortions.\n\nThis work exists between architecture and hallucination — a place where color becomes structure and space becomes fluid.",
    alt: "Clear-edged prisms filled with flames, waves and hexagons float in front of dark vertical stripes with a rainbow edge.",
  },
  {
    slug: "whispers-in-the-sky",
    title: "Whispers in the Sky",
    medium: "Digital art",
    series: "Signals",
    image: whispers,
    room: "violet",
    posted: "December 2025",
    note: "When the sky starts to dream too. A quiet street under a sky that refuses to stay ordinary. Soft spirals drift across the clouds like thoughts escaping into the open air. Reality bends, colors shift, and the everyday becomes a gentle dream.\nA moment of stillness transformed into something otherworldly.",
    alt: "Soft spirals turn in a grey sky above low rooftops, power lines and purple palms, seen from under a purple canopy.",
  },
  {
    slug: "yellow-portrait",
    title: "Yellow portrait",
    medium: digital,
    series: "Portraits",
    image: yellow,
    room: "yellow",
    alt: "A person in a patterned headscarf, wraparound glasses and a white-trimmed polo shirt faces the camera. Everything except the grey lenses is tinted deep yellow.",
  },
  {
    slug: "four-colour-portrait",
    title: "Four colours",
    medium: digital,
    series: "Portraits",
    image: fourColour,
    room: "red",
    alt: "Four close crops of the same face in wraparound glasses, tinted green, yellow, red and purple. In the red panel the lenses are green.",
  },
  {
    slug: "blue-wall-portrait",
    title: "Blue wall",
    medium: digital,
    series: "Portraits",
    image: blueWall,
    room: "violet",
    alt: "A person looks upward against a violet-blue block wall. Swirling grey marbling replaces the face, and the emblem on the sweatshirt glows white.",
  },
  {
    slug: "neon-van-portrait",
    title: "Neon van",
    medium: digital,
    series: "Portraits",
    image: neonVan,
    room: "black",
    alt: "A person leans on a tilted black-and-white van, their jacket outlined in yellow and purple neon. Red lines ripple around them under an orange geometric sky.",
  },
  {
    slug: "notebook-crowned-form",
    title: "Crowned form",
    medium: "Pen and pencil on ruled paper",
    series: "Notebook",
    image: crowned,
    room: "paper",
    alt: "A symmetrical figure built from stepped blocks, topped with a small triangle, with rows of rectangles and crosses across its base.",
  },
  {
    slug: "notebook-block-face",
    title: "Block face",
    medium: "Pen and pencil on ruled paper",
    series: "Notebook",
    image: blockFace,
    room: "paper",
    alt: "A square-jawed character in purple pen with tall looping hair, blocky eyes, a zigzag mouth and a neck of linked diamonds.",
  },
  {
    slug: "notebook-spiked-head",
    title: "Spiked head",
    medium: "Pen on ruled paper",
    series: "Notebook",
    image: spiked,
    room: "paper",
    alt: "A small wide-headed character with four spikes of hair, two blocky eyes and a single tooth or neck below.",
  },
  {
    slug: "notebook-interlocking-letters",
    title: "Interlocking letters",
    medium: "Pen and pencil on ruled paper",
    series: "Notebook",
    image: interlocking,
    room: "paper",
    alt: "Angular block shapes that lock together like puzzle pieces, some shaded in pencil, surrounded by handwritten words.",
  },
  {
    slug: "notebook-shaded-blocks",
    title: "Shaded blocks",
    medium: "Pencil on ruled paper",
    series: "Notebook",
    image: shaded,
    room: "paper",
    alt: "Two rows of solid pencil blocks and stepped shapes, set out like letters on a line. They can be read as PUFF.",
  },
  {
    slug: "notebook-stacked-forms",
    title: "Stacked forms",
    medium: "Pencil on ruled paper",
    series: "Notebook",
    image: stacked,
    room: "paper",
    alt: "Pencil outlines of notched blocks stacked in a column, with a row of four small squares below.",
  },
  {
    slug: "notebook-letters-and-circles",
    title: "Letters and circles",
    medium: "Pencil on ruled paper",
    series: "Notebook",
    image: circles,
    room: "paper",
    alt: "Connected angular pencil forms surrounded by loose circles, squares and a triangle.",
  },
];
