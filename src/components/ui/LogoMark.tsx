import { useId } from "react";

const traces = [
  "M14.9 13v46",
  "M14.8 72v45",
  "M28.4 31v27.5",
  "M25.8 67v37",
  "M39.1 13v109",
  "M49.5 83.5V58L62 47",
  "M68 41.3 92.3 19",
  "M98 32 59.6 65v20.5l7 6L92 117",
  "M85.5 58.5l31-24.7",
  "M68.7 76l30.8 28",
  "M74 66.8l15.3 12.5",
  "M96.5 84.8l20 17.5",
];

const nodes: [x: number, y: number, r: number][] = [
  [14.9, 13, 4.5],
  [14.7, 117, 5],
  [28.3, 31, 4],
  [25.8, 104, 3.7],
  [39.1, 13, 5],
  [39.1, 122, 4.7],
  [92.3, 19, 4.8],
  [98, 32, 3.9],
  [116.4, 33.8, 5],
  [92, 117, 4.7],
  [99.5, 104, 4],
  [116.5, 102.3, 4.7],
];

/** Símbolo "K" da logo em vetor. Sem fundo, serve para os dois temas. */
export function LogoMark(props: React.SVGProps<SVGSVGElement>) {
  const gradient = useId();

  return (
    <svg viewBox="8 6 116 122" aria-hidden="true" {...props}>
      <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="10" y1="20" x2="110" y2="115">
        <stop stopColor="var(--circuit-start)" />
        <stop offset="1" stopColor="var(--circuit-end)" />
      </linearGradient>
      <g
        fill="none"
        stroke={`url(#${gradient})`}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {traces.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill={`url(#${gradient})`}>
        {nodes.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
    </svg>
  );
}
