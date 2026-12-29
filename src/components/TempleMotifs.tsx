import type { RefObject } from "react";

interface SvgClassProps {
  className?: string;
}

/** Minimalist Chola Tiger Seal (Puli Mudra) — compact brand version. */
export function PuliMudraMark({ className }: SvgClassProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.3" />
      <circle
        cx="24"
        cy="24"
        r="17.5"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeDasharray="2 2"
      />
      <path
        d="M14 29 C16 23, 21 19, 27 18 C30 17.5, 33 19, 34 22 C31 22.5, 29 24, 29 27 L33 31 M25 22 L21 31 M18 25 L14 21 M28 18 L31 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="29.5" cy="19.5" r="1" fill="currentColor" />
    </svg>
  );
}

/** Royal Chola Tiger Seal (Puli Mudra) for the footer sign-off. */
export function PuliMudraSeal({ className }: SvgClassProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      role="img"
      aria-label="Chola Tiger Seal (Puli Mudra)"
    >
      <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="1.5" />
      <circle
        cx="48"
        cy="48"
        r="38"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />
      <circle cx="48" cy="48" r="32" stroke="currentColor" strokeWidth="1" />
      <path d="M48 22 V28 M40 27 Q48 22 56 27" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M28 58 C32 46, 42 38, 54 36 C60 35, 66 38, 68 44 C62 45, 58 48, 58 54 L66 62 M50 44 L42 62 M36 50 L28 42 M56 36 L62 30"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
      <circle cx="59" cy="39" r="1.5" fill="currentColor" />
      <line x1="30" y1="68" x2="66" y2="68" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Mathematical Imperial Chola Srivimana line-art tower. */
export function SrivimanaSvg({
  svgRef,
  className,
}: {
  svgRef?: RefObject<SVGSVGElement | null>;
  className?: string;
}) {
  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 600 680"
      fill="none"
      aria-hidden="true"
    >
      <line x1="300" y1="24" x2="300" y2="62" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="300" cy="48" r="5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M286 68 Q300 54 314 68 Z" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M254 118 C254 82, 276 68, 300 68 C324 68, 346 82, 346 118 Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M276 118 C276 86, 288 70, 300 68 C312 70, 324 86, 324 118"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <rect x="266" y="118" width="68" height="22" stroke="currentColor" strokeWidth="1.2" />
      <line x1="288" y1="118" x2="288" y2="140" stroke="currentColor" strokeWidth="0.9" />
      <line x1="312" y1="118" x2="312" y2="140" stroke="currentColor" strokeWidth="0.9" />
      {/* Tala 1 */}
      <rect x="236" y="140" width="128" height="36" stroke="currentColor" strokeWidth="1.2" />
      <path d="M288 176 V154 A12 12 0 0 1 312 154 V176" stroke="currentColor" strokeWidth="1" />
      <rect x="246" y="152" width="18" height="24" stroke="currentColor" strokeWidth="0.9" />
      <rect x="336" y="152" width="18" height="24" stroke="currentColor" strokeWidth="0.9" />
      {/* Tala 2 */}
      <rect x="206" y="176" width="188" height="44" stroke="currentColor" strokeWidth="1.2" />
      <path d="M284 220 V192 A16 16 0 0 1 316 192 V220" stroke="currentColor" strokeWidth="1" />
      <rect x="220" y="192" width="24" height="28" stroke="currentColor" strokeWidth="0.9" />
      <rect x="356" y="192" width="24" height="28" stroke="currentColor" strokeWidth="0.9" />
      {/* Tala 3 */}
      <rect x="174" y="220" width="252" height="52" stroke="currentColor" strokeWidth="1.2" />
      <path d="M280 272 V240 A20 20 0 0 1 320 240 V272" stroke="currentColor" strokeWidth="1" />
      <rect x="192" y="238" width="30" height="34" stroke="currentColor" strokeWidth="0.9" />
      <rect x="236" y="242" width="24" height="30" stroke="currentColor" strokeWidth="0.8" />
      <rect x="340" y="242" width="24" height="30" stroke="currentColor" strokeWidth="0.8" />
      <rect x="378" y="238" width="30" height="34" stroke="currentColor" strokeWidth="0.9" />
      {/* Tala 4 */}
      <rect x="142" y="272" width="316" height="62" stroke="currentColor" strokeWidth="1.2" />
      <path d="M276 334 V296 A24 24 0 0 1 324 296 V334" stroke="currentColor" strokeWidth="1" />
      <rect x="162" y="294" width="36" height="40" stroke="currentColor" strokeWidth="0.9" />
      <rect x="216" y="298" width="32" height="36" stroke="currentColor" strokeWidth="0.8" />
      <rect x="352" y="298" width="32" height="36" stroke="currentColor" strokeWidth="0.8" />
      <rect x="402" y="294" width="36" height="40" stroke="currentColor" strokeWidth="0.9" />
      {/* Tala 5 */}
      <rect x="110" y="334" width="380" height="74" stroke="currentColor" strokeWidth="1.2" />
      <path d="M272 408 V364 A28 28 0 0 1 328 364 V408" stroke="currentColor" strokeWidth="1" />
      <line x1="110" y1="350" x2="490" y2="350" stroke="currentColor" strokeWidth="0.8" />
      <rect x="134" y="362" width="44" height="46" stroke="currentColor" strokeWidth="0.9" />
      <rect x="422" y="362" width="44" height="46" stroke="currentColor" strokeWidth="0.9" />
      {/* Sanctum Base & Stepped Adhishthana */}
      <rect x="80" y="408" width="440" height="128" stroke="currentColor" strokeWidth="1.3" />
      <line x1="80" y1="428" x2="520" y2="428" stroke="currentColor" strokeWidth="0.9" />
      <line x1="140" y1="428" x2="140" y2="536" stroke="currentColor" strokeWidth="0.9" />
      <line x1="200" y1="428" x2="200" y2="536" stroke="currentColor" strokeWidth="0.9" />
      <line x1="400" y1="428" x2="400" y2="536" stroke="currentColor" strokeWidth="0.9" />
      <line x1="460" y1="428" x2="460" y2="536" stroke="currentColor" strokeWidth="0.9" />
      <rect x="258" y="446" width="84" height="90" stroke="currentColor" strokeWidth="1.2" />
      <rect x="272" y="460" width="56" height="76" stroke="currentColor" strokeWidth="0.9" />
      <rect x="54" y="536" width="492" height="24" stroke="currentColor" strokeWidth="1.3" />
      <rect x="34" y="560" width="532" height="26" stroke="currentColor" strokeWidth="1.3" />
      <line x1="16" y1="586" x2="584" y2="586" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Minimalist Bronze Agal Vilakku (oil lamp) SVG. */
export function AgalVilakkuSvg({ className }: SvgClassProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path
        d="M40 10 C45 20, 50 26, 50 33 C50 38.5, 45.5 43, 40 43 C34.5 43, 30 38.5, 30 33 C30 26, 35 20, 40 10 Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M40 22 C42.5 27, 44 30, 44 33.5 C44 36, 42.2 38, 40 38 C37.8 38, 36 36, 36 33.5 C36 30, 37.5 27, 40 22 Z"
        fill="currentColor"
        opacity="0.45"
      />
      <path
        d="M16 46 H64 C61 56, 52 60, 40 60 C28 60, 19 56, 16 46 Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line x1="40" y1="60" x2="40" y2="68" stroke="currentColor" strokeWidth="1.5" />
      <path d="M26 68 H54 L58 72 H22 L26 68 Z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Pulli Kolam hairline section divider. */
export function KolamDivider() {
  return (
    <div className="kolam-divider" aria-hidden="true">
      <div className="kolam-divider__line" />
      <svg className="kolam-divider__motif" viewBox="0 0 64 24" fill="none">
        <circle cx="16" cy="12" r="1.6" fill="currentColor" />
        <circle cx="32" cy="12" r="1.6" fill="currentColor" />
        <circle cx="48" cy="12" r="1.6" fill="currentColor" />
        <path
          d="M8 12 C8 4, 24 4, 24 12 C24 20, 40 20, 40 12 C40 4, 56 4, 56 12 C56 20, 40 20, 40 12 C40 4, 24 4, 24 12 C24 20, 8 20, 8 12 Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <div className="kolam-divider__line" />
    </div>
  );
}

const WHEEL_SPOKES = Array.from({ length: 16 }, (_, i) => {
  const rad = ((i * 360) / 16) * (Math.PI / 180);
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return {
    i,
    x1: (180 + cos * 54).toFixed(1),
    y1: (180 + sin * 54).toFixed(1),
    x2: (180 + cos * 134).toFixed(1),
    y2: (180 + sin * 134).toFixed(1),
    mx: (180 + cos * 151).toFixed(1),
    my: (180 + sin * 151).toFixed(1),
    px1: (180 + cos * 22).toFixed(1),
    py1: (180 + sin * 22).toFixed(1),
    px2: (180 + cos * 42).toFixed(1),
    py2: (180 + sin * 42).toFixed(1),
  };
});

/** 16-spoke Darasuram stone chariot wheel rendered declaratively in React. */
export function DarasuramWheel({
  svgRef,
  className,
}: {
  svgRef?: RefObject<SVGSVGElement | null>;
  className?: string;
}) {
  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 360 360"
      fill="none"
      role="img"
      aria-label="Carved Darasuram Stone Chariot Wheel"
    >
      <circle cx="180" cy="180" r="168" stroke="currentColor" strokeWidth="1.6" />
      <circle
        cx="180"
        cy="180"
        r="158"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="6 4"
      />
      <circle cx="180" cy="180" r="144" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="180" cy="180" r="134" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="180" cy="180" r="54" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="180" cy="180" r="42" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="180" cy="180" r="22" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="180" cy="180" r="7" fill="currentColor" />
      <g stroke="currentColor">
        {WHEEL_SPOKES.map((s) => (
          <g key={s.i}>
            <line
              x1={s.x1}
              y1={s.y1}
              x2={s.x2}
              y2={s.y2}
              strokeWidth={s.i % 2 === 0 ? "1.6" : "1.0"}
            />
            <circle
              cx={s.mx}
              cy={s.my}
              r={s.i % 2 === 0 ? "3.2" : "2.0"}
              fill="none"
              strokeWidth="1.1"
            />
            <line
              x1={s.px1}
              y1={s.py1}
              x2={s.px2}
              y2={s.py2}
              strokeWidth="0.9"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
