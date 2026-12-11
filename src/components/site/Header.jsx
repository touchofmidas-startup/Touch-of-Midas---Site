// CABEÇALHO FIXO
// Logo, menu e botão de contato. No celular o menu abre em lista.
// Ao rolar a página o cabeçalho fica mais compacto.
// LOGO = caminho da imagem; menu em src/data/content.js → "nav".

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { content } from "@/data/content";

export const LOGO =
  "https://media.base44.com/images/public/user_6b0f3b3276db94f5d594249f/b397569f433fd96703e718795dd35ab5_TouchofMidas-logo.png";

const { brand, nav, headerCta } = content;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border/80 bg-background/95 backdrop-blur-xl"
          : "border-border/40 bg-background/70 backdrop-blur-md"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-300 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <a href="#top" className="group flex items-center gap-3">
          <Image
            src={LOGO}
            alt={brand.name}
            className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
            fittingType="fit"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/80 transition-colors group-hover:text-foreground">
            {brand.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 after:content-[''] hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a
            href={headerCta.href}
            className="border border-primary/60 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_16px_40px_-20px_rgba(212,175,55,0.8)]"
          >
            {headerCta.label}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="text-foreground transition-colors hover:text-primary md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-navigation" className="border-t border-border/60 bg-background px-6 py-4 md:hidden">
          <nav aria-label="Navegação principal para dispositivos móveis" className="flex flex-col gap-4">
            {nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href={headerCta.href}
              onClick={() => setOpen(false)}
              className="border border-primary/60 px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-primary"
            >
              {headerCta.label}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}