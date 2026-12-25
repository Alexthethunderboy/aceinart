// The neon runs down the page at the angle of the van roof, each line with its own wobble.
const lines = [-560, -300, -90, 210, 420, 720].map((start, line) => {
  let d = "";
  for (let x = -40; x <= 1600; x += 10) {
    const wave = 15 * Math.sin(x / (26 + line * 3) + line * 2) + 9 * Math.sin(x / 61 + line);
    d += `${d ? "L" : "M"}${x} ${(start + x * 0.5 + wave).toFixed(1)}`;
  }
  return d;
});

/** Red neon behind the neon van's page. It switches on as the page opens. */
export function NeonLines() {
  return (
    <svg viewBox="0 0 1560 1400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
      {lines.map((d) => (
        <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} pathLength={1} className="neon blur-[6px]" stroke="#FF2A1A" strokeWidth="18" />
          <path d={d} pathLength={1} className="neon" stroke="#FFB9B2" strokeWidth="5" />
        </g>
      ))}
    </svg>
  );
}
