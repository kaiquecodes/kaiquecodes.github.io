import { services } from "@/config/content";
import { LogoMark } from "@/components/ui/LogoMark";

// Trilhas que saem dos dois nós da direita do "K" e chegam a cada serviço.
// Coordenadas no viewBox 520 x 400; cada trilha termina na altura do seu link.
const branches = [
  { d: "M270.4 60.6 281 50h24", y: 50 },
  { d: "M270.4 76.4 285 91v94l15 15h5M270.4 323.6 285 309v-94l15-15", y: 200 },
  { d: "M270.4 339.4 281 350h24", y: 350 },
];

export function NeedsMap() {
  return (
    <nav aria-labelledby="necessidades" className="rounded-3xl bg-field p-4 min-[22.5rem]:p-5 sm:p-8">
      <h2 id="necessidades" className="text-xl font-semibold sm:text-2xl">
        Do que você precisa?
      </h2>
      <div className="relative mt-4 aspect-[520/400] w-full">
        <svg viewBox="0 0 520 400" aria-hidden="true" className="absolute inset-0 size-full">
          <g fill="none" stroke="var(--trace)" strokeWidth="3" strokeLinejoin="round">
            {branches.map(({ d }) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g fill="var(--surface)" stroke="var(--trace)" strokeWidth="3">
            {branches.map(({ y }) => (
              <circle key={y} cx="310" cy={y} r="5" />
            ))}
          </g>
          {/* Escala 0,34 do símbolo, centralizado na altura */}
          <LogoMark x={1.2} y={57.4} width={272} height={285.3} />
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
                className="flex min-h-11 items-center text-balance text-sm font-semibold leading-snug text-primary underline decoration-control underline-offset-4 hover:decoration-2 hover:decoration-primary min-[24rem]:text-[0.9375rem] sm:max-w-36 sm:text-lg"
              >
                {service.need}
              </a>
              <p className="hidden text-balance text-sm leading-snug text-muted sm:block">{service.needDetail}</p>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
