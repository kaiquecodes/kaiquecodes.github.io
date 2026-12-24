import { ButtonLink } from "@/components/ui/Button";
import { NeedsMap } from "@/components/ui/NeedsMap";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:py-20">
      <div>
        <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
          Software feito para o jeito que a sua empresa trabalha
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Troque planilhas, retrabalho e sistemas lentos por tecnologia que ajuda a sua equipe.
          Criamos sistemas, aplicativos e sites sob medida e modernizamos o que você já usa.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#contato">Falar sobre meu projeto</ButtonLink>
          <ButtonLink href="#servicos" variant="secondary">
            Ver os serviços
          </ButtonLink>
        </div>
      </div>
      <NeedsMap />
    </section>
  );
}
