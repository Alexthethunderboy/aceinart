import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import sharp from "sharp";
import { castle, castleReach } from "../lib/castle.ts";
import { MAP_WIDTH, trails } from "../lib/map.ts";
import { rooms, seriesNames, trailNames } from "../lib/options.ts";
import { works } from "../scripts/load-works.mjs";

const { widths } = JSON.parse(readFileSync("lib/picture-sizes.json", "utf8"));
const pictures = (work) => [work.image, ...(work.others ?? []).map(({ image }) => image)];

/** Every spot on the map, in map units, with room for its castle edge. */
async function spots({ spots: places }) {
  return Promise.all(
    Object.entries(places).map(async ([slug, [x, y, width]]) => {
      const size = await sharp(fileURLToPath(works.find((work) => work.slug === slug).image)).metadata();
      const reach = castleReach(width);
      return { slug, left: x - reach, top: y - reach, right: x + width + reach, bottom: y + (width * size.height) / size.width + reach };
    }),
  );
}

test("every work has its own address and the facts its page needs", () => {
  assert.equal(new Set(works.map(({ slug }) => slug)).size, works.length);
  for (const { slug, title, alt, note = "", series, room } of works) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(title.length <= 60, `${slug}: title`);
    assert.ok(alt.length >= 40 && alt.length <= 300, `${slug}: description is ${alt.length} long`);
    assert.ok(note.length <= 500, `${slug}: note`);
    assert.ok(seriesNames.includes(series) && room in rooms, slug);
  }
});

test("every untitled work says what it shows", () => {
  for (const work of works.filter(({ title }) => title === "Untitled")) assert.ok(work.subtitle, work.slug);
});

test("every picture has every size the site asks for", () => {
  for (const file of works.flatMap(pictures)) {
    const name = file.slice(file.lastIndexOf("/") + 1).replace(".jpg", "");
    for (const width of widths) assert.ok(existsSync(`public/sized/${name}-${width}.webp`), `${name} at ${width}: run node scripts/size-pictures.mjs`);
  }
});

test("addresses people may have saved still lead to a work", () => {
  const old = [
    "yellow-portrait", "four-colour-portrait", "blue-wall-portrait", "neon-van-portrait", "notebook-crowned-form", "notebook-block-face",
    "notebook-spiked-head", "notebook-interlocking-letters", "notebook-shaded-blocks", "notebook-stacked-forms", "notebook-letters-and-circles",
  ];
  for (const slug of old) assert.ok(works.some((work) => work.slug === slug), slug);
});

test("the map and the list walk the trails in the same order", () => {
  assert.deepEqual(trails.map(({ name }) => name), [...trailNames]);
  const onTrails = works.filter(({ series }) => trailNames.includes(series)).map(({ slug }) => slug);
  assert.deepEqual(trails.flatMap((trail) => Object.keys(trail.spots)), onTrails);
  assert.equal(onTrails.length, 18);
  for (const trail of trails) for (const slug of Object.keys(trail.spots)) assert.equal(works.find((work) => work.slug === slug).series, trail.name);
});

test("no work on the map covers another or leaves the map", async () => {
  const LABEL = 60;
  for (const trail of trails) {
    const placed = await spots(trail);
    for (const [i, a] of placed.entries()) {
      assert.ok(a.left >= 0 && a.right <= MAP_WIDTH && a.top >= 0 && a.bottom + LABEL <= trail.height, `${a.slug} leaves ${trail.name}`);
      for (const b of placed.slice(i + 1)) {
        const apart = a.right <= b.left || b.right <= a.left || a.bottom + LABEL <= b.top || b.bottom + LABEL <= a.top;
        assert.ok(apart, `${a.slug} meets ${b.slug}`);
      }
    }
  }
});

test("a castle edge stays outside its picture and never changes", () => {
  for (const [width, height, seed] of [[370, 463, 3], [170, 227, 17], [290, 290, 5]]) {
    const edge = castle(width, height, seed);
    assert.equal(edge, castle(width, height, seed));
    for (const [x, y] of edge.slice(1, -1).split("L").map((point) => point.split(" ").map(Number))) {
      assert.ok(x <= 0 || x >= width || y <= 0 || y >= height, `${x},${y} is inside`);
    }
  }
});
