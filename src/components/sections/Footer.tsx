import { brandConfig } from "@/config/brand";

export function Footer() {
  return (
    <footer className="on-deep border-t border-deep-line bg-deep text-on-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-7">
          {brandConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              {link.name}
            </a>
          ))}
        </nav>
        <p className="text-sm text-on-deep-muted">
          © {new Date().getFullYear()} {brandConfig.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
