"use client";

import { useState } from "react";
import { brandConfig } from "@/config/brand";

const { email } = brandConfig.contact;

export function CopyEmail() {
  const [status, setStatus] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("E-mail copiado");
    } catch {
      setStatus("Não foi possível copiar. Selecione o endereço e copie manualmente.");
    }
  };

  return (
    <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
      <a
        href={`mailto:${email}`}
        className="flex min-h-11 items-center font-semibold underline underline-offset-4 [overflow-wrap:anywhere] min-[22.5rem]:text-lg"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="min-h-11 rounded-lg border border-on-deep-muted px-4 font-medium transition-colors hover:bg-deep-line"
      >
        Copiar e-mail
      </button>
      <span role="status" className="text-on-deep-muted">
        {status}
      </span>
    </div>
  );
}
