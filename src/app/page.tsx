import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
// import { Products } from "@/components/sections/Products";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-surface focus:px-4 focus:py-3"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Services />
        {/*
          Produtos: fora do site temporariamente. Para reativar:
          1. Descomente <Products /> aqui, o import acima e o link em config/brand.ts.
          2. Volte os fundos: Process sem bg-field (seção e círculos com bg-background)
             e About com "border-t border-line bg-surface".
          3. Se quiser, volte a citar os produtos no texto e no botão do Hero.
        */}
        {/* <Products /> */}
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
