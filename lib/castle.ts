/** How far a castle edge reaches beyond a picture of this width. */
export function castleReach(width: number) {
  return Math.max(8, width * 0.04) + 4;
}

/** The uneven battlements around a work, drawn outside the picture so none of it is covered. The same seed gives the same edge. */
export function castle(width: number, height: number, seed: number) {
  const reach = castleReach(width);
  const depth = reach - 4;
  const gap = Math.max(16, width * 0.085);
  const w = width + 2 * reach;
  const h = height + 2 * reach;

  let state = seed * 9301 + 7;
  const wobble = () => ((state = (state * 9301 + 49297) % 233280) / 233280) * 2 - 1;

  /** Teeth along one side: where each starts and ends, and how far its top sits from the outer line. */
  const teeth = (length: number) => {
    const count = Math.max(2, Math.round(length / (gap * 3)));
    const size = (length - gap * (count + 1)) / count;
    return Array.from({ length: count }, (_, i) => {
      const start = gap + i * (size + gap);
      return [start + wobble() * gap * 0.45, start + size + wobble() * gap * 0.45, Math.abs(wobble()) * depth * 0.5];
    });
  };

  const points = [
    ...teeth(w).flatMap(([a, b, top]) => [[a, depth], [a, top], [b, top], [b, depth]]),
    [w - depth, depth],
    ...teeth(h).flatMap(([a, b, top]) => [[w - depth, a], [w - top, a], [w - top, b], [w - depth, b]]),
    [w - depth, h - depth],
    ...teeth(w).flatMap(([a, b, top]) => [[w - a, h - depth], [w - a, h - top], [w - b, h - top], [w - b, h - depth]]),
    [depth, h - depth],
    ...teeth(h).flatMap(([a, b, top]) => [[depth, h - a], [top, h - a], [top, h - b], [depth, h - b]]),
    [depth, depth],
  ];
  return `M${points.map(([x, y]) => `${(x - reach).toFixed(1)} ${(y - reach).toFixed(1)}`).join("L")}Z`;
}
