// Prints the built-in works as CMS records, one per line, so they can be imported once:
//   node scripts/export-works.mjs > works.ndjson
// It only prints. Importing changes the live CMS and needs Alex's approval.
// "rights" is left out on purpose: Ace answers that himself in the studio.
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = new URL("../", import.meta.url);

// lib/works.ts imports pictures; here an import of one gives back its file address.
registerHooks({
  resolve: (specifier, context, next) =>
    specifier.startsWith("@/") ? { url: new URL(specifier.slice(2), root).href, shortCircuit: true } : next(specifier, context),
  load: (url, context, next) =>
    url.endsWith(".jpg")
      ? { format: "module", source: `export default ${JSON.stringify(pathToFileURL(fileURLToPath(url)).href)}`, shortCircuit: true }
      : next(url, context),
});

const { works } = await import("../lib/works.ts");
for (const { slug, image, alt, ...facts } of works) {
  console.log(
    JSON.stringify({
      _id: `work-${slug}`,
      _type: "artwork",
      ...facts,
      slug: { _type: "slug", current: slug },
      image: { _type: "image", alt, _sanityAsset: `image@${image}` },
      onSite: true,
    }),
  );
}
