import { brandConfig } from "@/config/brand";
import { principles } from "@/config/content";

export function About() {
  return (
    <section id="sobre" className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Um parceiro de tecnologia, da ideia à entrega
          </h2>
          <p className="mt-5 text-lg text-muted">
            A {brandConfig.name} é uma fábrica de software e consultoria em TI de São Paulo. Cuidamos
            do desenho das telas, do desenvolvimento e da implantação na nuvem, para você não ter de
            coordenar vários fornecedores.
          </p>
          <dl className="mt-8 space-y-4 border-t border-line pt-6">
            <div>
              <dt className="text-sm text-muted">Razão social</dt>
              <dd className="font-medium">{brandConfig.legalName}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Endereço</dt>
              <dd className="font-medium">
                {brandConfig.contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-7 lg:pt-2">
          {principles.map((principle) => (
            <div key={principle.title}>
              <h3 className="text-xl font-semibold">{principle.title}</h3>
              <p className="mt-1.5 text-muted">{principle.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
