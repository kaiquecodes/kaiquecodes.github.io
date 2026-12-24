import { Suspense } from "react";
import { ContactForm, ContactFormFromUrl } from "@/components/ui/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function Contact() {
  return (
    <section id="contato" className="on-deep bg-deep py-16 text-on-deep lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Vamos tirar o seu projeto do papel?
          </h2>
          <p className="mt-5 max-w-lg text-lg text-on-deep-muted">
            Conte o que atrapalha a sua empresa hoje ou o que você quer criar. Não precisa ter tudo
            definido: ajudamos a transformar a ideia em um plano.
          </p>
          <p className="mt-8 text-on-deep-muted">Prefere escrever direto? Nosso e-mail é</p>
          <CopyEmail />
        </div>
        <Suspense fallback={<ContactForm />}>
          <ContactFormFromUrl />
        </Suspense>
      </div>
    </section>
  );
}
