import type { trailNames } from "@/lib/options";

/** The map is drawn 1440 units wide and scales with the page. */
export const MAP_WIDTH = 1440;

export type Trail = {
  name: (typeof trailNames)[number];
  height: number;
  colour: string;
  ink: string;
  heading: [x: number, y: number];
  /** The coloured ground behind the trail. */
  land: string;
  /** Dashes between works. The first one arrives from the trail before. */
  steps: string[];
  /** Where each work sits: left, top and width. Its picture decides the height. */
  spots: Record<string, [x: number, y: number, width: number]>;
};

export const trails: Trail[] = [
  {
    name: "Places",
    height: 1060,
    colour: "#EA2A66",
    ink: "#0B0B0D",
    heading: [40, 50],
    land: "M1134 230H1440V1030H1032V902H930V726H1083V470H991V326H1134Z",
    steps: ["M472 310C560 230 610 250 688 290", "M970 460C1010 410 1040 440 1068 490", "M1066 745C900 880 720 730 602 790"],
    spots: {
      "the-map-lied-first": [80, 160, 370],
      "untitled-crowned-figure": [710, 100, 240],
      "neon-urban-pulse": [1090, 340, 290],
      "down-the-hallway": [360, 730, 220],
    },
  },
  {
    name: "Characters",
    height: 960,
    colour: "#D2EA2A",
    ink: "#0B0B0D",
    heading: [610, 40],
    land: "M0 60H280V172H428V380H337V588H510V764H306V860H0Z",
    steps: [
      "M340 -210C240 -190 220 -60 230 80",
      "M494 300C540 230 580 240 618 280",
      "M892 270C940 220 1000 220 1048 250",
      "M1200 530C1200 590 1160 640 1124 680",
      "M1124 770C1140 790 1155 780 1172 750",
    ],
    spots: {
      "my-deadly-cupcake": [90, 110, 380],
      "too-bright-to-stay-hidden": [640, 170, 230],
      "super-saiyan": [1070, 110, 260],
      "untitled-anime-face": [900, 640, 200],
      "untitled-blue-ape": [1190, 600, 170],
    },
  },
  {
    name: "Heads",
    height: 1060,
    colour: "#00E9FF",
    ink: "#0B0B0D",
    heading: [640, 125],
    land: "M1200 120H1440V760H1150V660H1060V420H1200Z",
    steps: [
      "M1250 -45C1150 80 760 -90 504 130",
      "M504 340C540 280 570 290 602 330",
      "M870 340C900 300 930 300 958 340",
      "M1080 680C1040 770 900 710 822 790",
      "M580 800C500 860 440 750 360 750",
    ],
    spots: {
      "where-i-wait": [140, 60, 340],
      "celestial-disassembly": [620, 250, 230],
      "some-highs-stay-longer": [980, 190, 290],
      "psyche-drifters": [600, 680, 200],
      mondays: [110, 640, 230],
    },
  },
  {
    name: "Signals",
    height: 860,
    colour: "#2C46EA",
    ink: "#FFFFFF",
    heading: [520, 130],
    land: "M1134 40H1440V840H1032V712H930V536H1083V300H991V156H1134Z",
    steps: [
      "M300 -90C520 40 900 -40 1058 170",
      "M1058 330C1040 400 1010 400 982 420",
      "M748 480C720 420 700 430 672 500",
      "M438 540C420 490 400 490 382 510",
    ],
    spots: {
      "antidote-electric-cure": [1080, 110, 270],
      "before-it-meant-anything": [770, 330, 190],
      "prisms-of-the-unseen": [460, 420, 190],
      "whispers-in-the-sky": [110, 330, 250],
    },
  },
];
