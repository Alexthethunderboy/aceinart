import type { StaticImageData } from "next/image";
import type { rooms, seriesNames } from "@/lib/options";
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

export type Work = {
  slug: string;
  /** Descriptive working title until Ace supplies the real one. */
  title: string;
  medium: string;
  series: (typeof seriesNames)[number];
  image: StaticImageData;
  alt: string;
  /** The colours its page takes, drawn from the work itself. */
  room: keyof typeof rooms;
  year?: string;
  size?: string;
  note?: string;
  availability?: string;
};

const digital = "Digital edit of a photograph";

/** The works that ship with the site. The CMS can change, hide or add to them: see lib/content.ts. */
export const works: Work[] = [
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
