import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/config/content";

export function Services() {
  return (
    <section id="servicos" className="border-t border-line bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Como podemos ajudar a sua empresa
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Você explica o problema. A parte técnica fica com a gente.
        </p>

        <div className="mt-10">
          {services.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid gap-x-10 gap-y-5 border-t border-line py-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
            >
              <div className="flex gap-5">
                <service.icon aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-primary" />
                <div>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-2 max-w-xl text-lg font-medium leading-snug">{service.benefit}</p>
                  <p className="mt-3 max-w-xl text-muted">{service.description}</p>
                  <p className="mt-3 max-w-xl text-muted">{service.audience}</p>
                  <Link
                    href={`/?assunto=${service.id}#contato`}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline decoration-control underline-offset-4 hover:decoration-primary"
                  >
                    {service.callToAction}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>
                </div>
              </div>
              <div className="pl-12 lg:pl-0">
                <h4 className="font-semibold">O que você recebe</h4>
                <ul className="mt-3 space-y-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
