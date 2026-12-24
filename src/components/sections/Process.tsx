import { steps } from "@/config/content";

export function Process() {
  return (
    <section id="como-trabalhamos" className="bg-field py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Você acompanha cada etapa do projeto
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Da primeira conversa ao sistema no ar, você vê o andamento, opina e ajusta.
        </p>

        <ol className="mt-12 grid lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.title}
              className="relative border-l-[3px] border-primary pb-9 pl-8 last:pb-0 lg:border-l-0 lg:border-t-[3px] lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[0.6875rem] top-1 size-[1.1875rem] rounded-full border-[3px] border-primary bg-field lg:-top-[0.6875rem] lg:left-0"
              />
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
