"use client";

import { useState } from "react";
import { brandConfig } from "@/config/brand";
import { services } from "@/config/content";
import { Button } from "@/components/ui/Button";

const fieldStyles =
  "mt-1.5 block w-full rounded-lg border border-control bg-surface px-4 py-3 text-base text-foreground";

const { email, web3formsKey } = brandConfig.contact;

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  // O site é estático, sem servidor: o Web3Forms recebe a mensagem e envia para o e-mail da empresa.
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.get("telefone")) data.delete("telefone");

    // Os links dos serviços trazem ?assunto=..., que vai para o assunto do e-mail.
    const serviceId = new URLSearchParams(window.location.search).get("assunto");
    const service = services.find(({ id }) => id === serviceId);

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          access_key: web3formsKey,
          from_name: `Site ${brandConfig.name}`,
          subject: service ? `Contato pelo site: ${service.title}` : "Contato pelo site",
        }),
        signal: AbortSignal.timeout(20_000),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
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
      {/* Armadilha para robôs: fica invisível, e o Web3Forms descarta o envio se vier marcada. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
      <div>
        <Button
          type="submit"
          variant="onDeep"
          aria-disabled={status === "sending"}
          className="w-full aria-disabled:cursor-wait aria-disabled:opacity-70 sm:w-auto"
        >
          {status === "sending" ? "Enviando..." : "Enviar mensagem"}
        </Button>
        <div role="status" className="font-medium">
          {status === "sent" && (
            <p className="mt-3">Mensagem enviada. Vamos responder pelo e-mail que você informou.</p>
          )}
          {status === "error" && (
            <p className="mt-3">
              Não foi possível enviar. Tente de novo ou escreva para{" "}
              <a href={`mailto:${email}`} className="underline underline-offset-4">
                {email}
              </a>
              .
            </p>
          )}
        </div>
        <p className="mt-3 text-sm text-on-deep-muted">
          Usamos seus dados só para responder ao seu contato. O envio é feito pelo serviço Web3Forms.
        </p>
      </div>
    </form>
  );
}
