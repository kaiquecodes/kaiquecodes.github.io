import { services } from "@/config/content";
import { LogoMark } from "@/components/ui/LogoMark";

// Trilhas que saem dos quatro braços do "K" e chegam a cada serviço.
// Coordenadas no viewBox 520 x 400; cada trilha termina na altura do seu link.
const branches = [
  { d: "M212 86l36-36h58", y: 50 },
  { d: "M268 120l30 30h8", y: 150 },
  { d: "M268 277l27-27h11", y: 250 },
  { d: "M212 311l39 39h55", y: 350 },
];

export function NeedsMap() {
  return (
    <nav aria-labelledby="necessidades" className="rounded-3xl bg-field p-5 sm:p-8">
      <h2 id="necessidades" className="text-xl font-semibold sm:text-2xl">
        Do que você precisa?
      </h2>
      <div className="relative mt-2 aspect-[520/400] w-full">
        <svg viewBox="0 0 520 400" aria-hidden="true" className="absolute inset-0 size-full">
          <g fill="none" stroke="var(--circuit-end)" strokeWidth="3" strokeLinejoin="round">
            {branches.map(({ d }) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g fill="var(--surface)" stroke="var(--circuit-end)" strokeWidth="3">
            {branches.map(({ y }) => (
              <circle key={y} cx="310" cy={y} r="5" />
            ))}
          </g>
          {/* Escala 2,3 do símbolo, deslocado 42 para baixo */}
          <LogoMark x={18.4} y={55.8} width={266.8} height={280.6} />
        </svg>
        <ul>
          {services.map((service, index) => (
            <li
              key={service.id}
              className="absolute left-[62%] right-0 -translate-y-1/2"
              style={{ top: `${branches[index].y / 4}%` }}
            >
              <a
                href={`#${service.id}`}
                className="flex min-h-11 items-center text-[0.9375rem] font-semibold leading-snug text-primary underline decoration-control underline-offset-4 hover:decoration-2 hover:decoration-primary sm:text-lg"
              >
                {service.need}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
