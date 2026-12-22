import { useId } from "react";

export interface Art { hue: number; variant: 0 | 1 | 2 | 3 }

/**
 * Original architectural illustration used as replaceable placeholder imagery.
 * Swap for <Image> with licensed photography in production.
 */
export default function ArchArt({ art, className = "", label }: { art: Art; className?: string; label?: string }) {
  const id = useId().replace(/:/g, "");
  const { hue, variant } = art;
  // Theme-aware: graphite skyline lit by the active palette's accent (see globals.css).
  const a = Math.abs(hue) % 2 === 0 ? "var(--art-a)" : "var(--art-b)";
  const sky1 = "#171818";
  const sky2 = `color-mix(in srgb, ${a} 38%, #171818)`;
  const glow = a;
  const b1 = "hsl(220 6% 9%)";
  const b2 = "hsl(220 6% 15%)";
  const b3 = "hsl(220 6% 23%)";

  const windows = (x: number, y: number, w: number, h: number, step = 14, on = 0.18) => {
    const els = [];
    for (let i = 0; i < Math.floor(w / step); i++)
      for (let j = 0; j < Math.floor(h / step); j++) {
        const lit = ((i * 7 + j * 13 + x) % 9) / 9 < on;
        els.push(<rect key={`${x}-${y}-${i}-${j}`} x={x + 5 + i * step} y={y + 6 + j * step} width={5} height={7} style={{ fill: lit ? glow : "#fff" }} opacity={lit ? 0.85 : 0.07} />);
      }
    return els;
  };

  return (
    <svg role="img" aria-label={label ?? "Architectural illustration"} viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: sky1 }} /><stop offset="0.75" style={{ stopColor: sky2 }} /><stop offset="1" style={{ stopColor: glow }} />
        </linearGradient>
        <radialGradient id={`g${id}`} cx="0.72" cy="0.78" r="0.5">
          <stop offset="0" style={{ stopColor: glow }} stopOpacity="0.55" /><stop offset="1" style={{ stopColor: glow }} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#s${id})`} />
      <rect width="800" height="600" fill={`url(#g${id})`} />
      {/* distant skyline */}
      <g fill={b3} opacity="0.55">
        {[40, 120, 200, 290, 380, 470, 560, 650, 720].map((x, i) => (
          <rect key={x} x={x} y={330 - ((i * 37) % 90)} width={55 + (i % 3) * 14} height={300} />
        ))}
      </g>
      {variant === 0 && (
        <g>
          <rect x="90" y="150" width="150" height="450" fill={b2} />{windows(90, 150, 150, 440)}
          <rect x="270" y="80" width="190" height="520" fill={b1} />{windows(270, 80, 190, 510, 14, 0.22)}
          <rect x="490" y="200" width="130" height="400" fill={b2} />{windows(490, 200, 130, 390)}
          <rect x="640" y="260" width="120" height="340" fill={b1} />{windows(640, 260, 120, 330)}
          <rect x="265" y="70" width="200" height="10" style={{ fill: glow }} opacity="0.5" />
        </g>
      )}
      {variant === 1 && (
        <g>
          {[60, 300, 540].map((x, i) => (
            <g key={x}>
              <polygon points={`${x},${330 + i * 10} ${x + 100},${250 + i * 10} ${x + 200},${330 + i * 10}`} fill={b1} />
              <rect x={x + 10} y={330 + i * 10} width="180" height={150 - i * 10} fill={b2} />
              <rect x={x + 30} y={360 + i * 10} width="40" height="60" style={{ fill: glow }} opacity="0.7" />
              <rect x={x + 120} y={360 + i * 10} width="50" height="50" style={{ fill: glow }} opacity="0.35" />
            </g>
          ))}
          <rect y="480" width="800" height="120" fill={b1} />
          <path d="M0 540 Q400 500 800 545 V600 H0Z" fill={b2} />
        </g>
      )}
      {variant === 2 && (
        <g>
          <polygon points="120,600 120,170 250,120 250,600" fill={b2} />
          <polygon points="250,600 250,120 400,170 400,600" fill={b1} />
          {Array.from({ length: 18 }).map((_, i) => <line key={i} x1="120" x2="400" y1={190 + i * 23} y2={190 + i * 23} style={{ stroke: glow }} strokeOpacity="0.14" />)}
          <rect x="450" y="250" width="110" height="350" fill={b2} />{windows(450, 250, 110, 340, 13, 0.3)}
          <rect x="580" y="320" width="150" height="280" fill={b1} />{windows(580, 320, 150, 270, 13, 0.15)}
        </g>
      )}
      {variant === 3 && (
        <g>
          <rect x="60" y="300" width="680" height="300" fill={b2} />
          <rect x="60" y="285" width="680" height="16" fill={b1} />
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i}>
              <path d={`M${95 + i * 82} 600 V450 a28 28 0 0 1 56 0 V600Z`} style={{ fill: glow }} opacity="0.55" />
              <rect x={100 + i * 82} y="330" width="46" height="60" fill="#fff" opacity="0.08" />
            </g>
          ))}
        </g>
      )}
      <rect y="560" width="800" height="40" fill={b1} opacity="0.85" />
    </svg>
  );
}
