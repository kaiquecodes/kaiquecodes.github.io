import { ButtonLink } from "@/components/ui/Button";
import { NeedsMap } from "@/components/ui/NeedsMap";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:py-20">
      <div>
        <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
          Software sob medida e consultoria em TI para a sua empresa
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Criamos sistemas, aplicativos e sites, e melhoramos os que você já usa. Também temos
          produtos próprios, prontos para clínicas, salões e lojas.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#contato">Falar sobre meu projeto</ButtonLink>
          <ButtonLink href="#produtos" variant="secondary">
            Ver produtos prontos
          </ButtonLink>
        </div>
      </div>
      <NeedsMap />
    </section>
  );
}
