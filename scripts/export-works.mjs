// Prints the built-in works as CMS records, one per line, so they can be imported once:
//   node scripts/export-works.mjs > works.ndjson
// It only prints. Importing changes the live CMS and needs Alex's approval.
// "rights" is left out on purpose: Ace answers that himself in the studio.
// Versions, subtitles and posting dates have no field in the CMS yet, so they stay in the code.
import { works } from "./load-works.mjs";

for (const { slug, image, alt, title, medium, series, room, note } of works) {
  console.log(
    JSON.stringify({
      _id: `work-${slug}`,
      _type: "artwork",
      title,
      medium,
      series,
      room,
      note,
      slug: { _type: "slug", current: slug },
      image: { _type: "image", alt, _sanityAsset: `image@${image}` },
      onSite: true,
    }),
  );
}
