import { useId } from "react";

// Coordenadas em pixels da imagem original da logo (2000 x 2000).
const thickTraces = [
  "M650.5 547v355",
  "M831.5 547V860L1143.2 531H1371",
  "M1370 548 1038.1 898.7 1370 1287",
  "M831.5 1290V1113.7L915.4 1025.1 1154.3 1304.5H1371",
];

const thinTraces = [
  "M771 619V930",
  "M713.5 712V985",
  "M1100 665 713.5 1073.3V1212",
  "M771.5 1285V1092.5L916.8 938.9 1176 1239.5h58",
  "M1219 621 958 896.8 1169 1144.5",
];

const thickNodes = [
  [650.5, 531.5],
  [650.5, 917.5],
  [650.5, 1305.5],
  [831.5, 531.5],
  [831.5, 1305.5],
  [1386.5, 531.5],
  [1386.5, 1305.5],
];

const thinNodes = [
  [713, 698.5],
  [771, 605.5],
  [1114.5, 650],
  [1233.5, 605.5],
  [713, 1226],
  [1182.5, 1160.5],
  [1247.5, 1239.5],
];

/** Símbolo "K" da logo, sem o nome da empresa. Fundo transparente. */
export function LogoMark(props: React.SVGProps<SVGSVGElement>) {
  const gradient = useId();
  const paint = `url(#${gradient})`;

  return (
    <svg viewBox="618 499 800 839" aria-hidden="true" {...props}>
      <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="618" x2="1418" y1="0" y2="0">
        <stop stopColor="#9131e8" />
        <stop offset=".27" stopColor="#5b6aef" />
        <stop offset=".53" stopColor="#3d9cf4" />
        <stop offset="1" stopColor="#27d4f0" />
      </linearGradient>
      <g fill="none" stroke={paint} strokeMiterlimit="10">
        <g strokeWidth="21.5">
          {thickTraces.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g strokeWidth="13">
          {thinTraces.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g strokeWidth="16">
          {thickNodes.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="23.5" />
          ))}
        </g>
        <g strokeWidth="12">
          {thinNodes.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="20" />
          ))}
        </g>
      </g>
      <path
        fill={paint}
        d="M639.7 1290V1049L713 971.6 764.5 921h13V934L661.3 1056.7V1290Z"
      />
    </svg>
  );
}
