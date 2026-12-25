"use client";

import { brandConfig } from "@/config/brand";
import { services } from "@/config/content";
import { Button } from "@/components/ui/Button";

const fieldStyles =
  "mt-1.5 block w-full rounded-lg border border-control bg-surface px-4 py-3 text-base text-foreground";

export function ContactForm() {
  // O site é estático, sem servidor: a mensagem segue pelo e-mail do visitante.
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();

    // Os links dos serviços trazem ?assunto=..., que vai para o assunto do e-mail.
    const subject = new URLSearchParams(window.location.search).get("assunto");
    const service = services.find(({ id }) => id === subject);
    const title = service ? `Contato pelo site: ${service.title}` : "Contato pelo site";

    const phone = field("telefone");
    const body = [
      field("mensagem"),
      "",
      `Nome: ${field("nome")}`,
      `E-mail: ${field("email")}`,
      ...(phone ? [`Telefone: ${phone}`] : []),
    ].join("\r\n");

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
        <label htmlFor="email" className="font-medium">
          Seu e-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={fieldStyles}
        />
      </div>
      <div>
        <label htmlFor="telefone" className="font-medium">
          Seu telefone <span className="font-normal text-on-deep-muted">(opcional)</span>
        </label>
        <input
          id="telefone"
          name="telefone"
          type="tel"
          autoComplete="tel"
          className={fieldStyles}
        />
      </div>
      <div>
        <label htmlFor="mensagem" className="font-medium">
          Sua mensagem
        </label>
        <textarea id="mensagem" name="mensagem" rows={5} required className={fieldStyles} />
      </div>
      <div>
        <Button type="submit" variant="onDeep" className="w-full sm:w-auto">
          Abrir no meu e-mail
        </Button>
        <p className="mt-3 text-on-deep-muted">
          Seu programa de e-mail abre com a mensagem pronta. Depois, é só enviar.
        </p>
      </div>
    </form>
  );
}
