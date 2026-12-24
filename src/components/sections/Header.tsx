"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background">
      <div className="mx-auto flex min-h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#conteudo" aria-label={`${brandConfig.name}, início`}>
          <Logo className="h-11 w-auto" />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {brandConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center font-medium text-muted hover:text-primary"
            >
              {link.name}
            </a>
          ))}
          <ButtonLink href="#contato" className="min-h-11 px-5 py-2">
            Fale conosco
          </ButtonLink>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 flex size-11 items-center justify-center lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-celular"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="menu-celular"
        aria-label="Principal"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y border-line bg-background px-5 pb-6 pt-2 shadow-lg sm:px-8 lg:hidden"
      >
        {brandConfig.navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex min-h-14 items-center border-b border-line text-lg font-medium"
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <ButtonLink href="#contato" className="mt-5 w-full" onClick={() => setMenuOpen(false)}>
          Fale conosco
        </ButtonLink>
      </nav>
    </header>
  );
}
