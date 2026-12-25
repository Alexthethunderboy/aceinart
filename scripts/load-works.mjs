// Loads the built-in works outside Next, for scripts and tests. Pictures come back as file addresses.
import { registerHooks } from "node:module";

const root = new URL("../", import.meta.url);

registerHooks({
  resolve: (specifier, context, next) => {
    if (!specifier.startsWith("@/")) return next(specifier, context);
    const path = specifier.slice(2);
    return { url: new URL(/\.\w+$/.test(path) ? path : `${path}.ts`, root).href, shortCircuit: true };
  },
  load: (url, context, next) =>
    url.endsWith(".jpg") ? { format: "module", source: `export default ${JSON.stringify(url)}`, shortCircuit: true } : next(url, context),
});

export const { works } = await import("../lib/works.ts");
