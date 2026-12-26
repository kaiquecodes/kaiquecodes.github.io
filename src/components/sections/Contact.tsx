import { ContactForm } from "@/components/ui/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function Contact() {
  return (
    <section id="contato" className="on-deep bg-deep py-16 text-on-deep lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Conte o que você precisa
          </h2>
          <p className="mt-5 max-w-lg text-lg text-on-deep-muted">
            Não é necessário ter o projeto totalmente definido. Descreva o problema a ser resolvido
            e o resultado que deseja alcançar.
          </p>
        </div>
        <div>
          <ContactForm />
          <div className="mt-8 border-t border-deep-line pt-6">
            <p className="text-on-deep-muted">Se preferir, escreva direto para</p>
            <CopyEmail />
          </div>
        </div>
      </div>
    </section>
  );
}
