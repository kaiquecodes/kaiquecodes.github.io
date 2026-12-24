"use client";

import { useSearchParams } from "next/navigation";
import { brandConfig } from "@/config/brand";
import { services } from "@/config/content";
import { Button } from "@/components/ui/Button";

const fieldStyles =
  "mt-1.5 block w-full rounded-lg border border-control bg-surface px-4 py-3 text-base text-foreground";

/** Preenche o assunto quando a pessoa chega por um link de serviço (?assunto=...). */
export function ContactFormFromUrl() {
  const subject = useSearchParams().get("assunto") ?? "";
  return <ContactForm subject={subject} />;
}

export function ContactForm({ subject = "" }: { subject?: string }) {
  const initialSubject = services.some((service) => service.id === subject) ? subject : "";

  // O site é estático, sem servidor: a mensagem segue pelo e-mail do visitante.
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = services.find(({ id }) => id === data.get("assunto"));
    const title = `Contato pelo site: ${service?.title ?? "quero orientação"}`;
    const body = `${data.get("mensagem")}\n\n${data.get("nome")}`;
    window.location.href = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="nome" className="font-medium">
          Seu nome
        </label>
        <input id="nome" name="nome" autoComplete="name" required className={fieldStyles} />
      </div>
      <div>
        <label htmlFor="assunto" className="font-medium">
          Do que você precisa?
        </label>
        <select
          key={initialSubject}
          id="assunto"
          name="assunto"
          defaultValue={initialSubject}
          className={fieldStyles}
        >
          <option value="">Ainda não sei, quero orientação</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.need}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="mensagem" className="font-medium">
          O que você quer resolver?
        </label>
        <p id="mensagem-exemplo" className="text-on-deep-muted">
          Por exemplo: controlamos os pedidos em planilha e perdemos informação.
        </p>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          required
          aria-describedby="mensagem-exemplo"
          className={fieldStyles}
        />
      </div>
      <div>
        <Button type="submit" variant="onDeep" className="w-full sm:w-auto">
          Continuar no meu e-mail
        </Button>
        <p className="mt-3 text-on-deep-muted">
          Seu programa de e-mail abre com a mensagem pronta. É só conferir e enviar.
        </p>
      </div>
    </form>
  );
}
