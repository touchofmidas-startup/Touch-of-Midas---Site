// RODAPÉ DO SITE
// Logo, assinatura, menu e ano automático.
// Textos em src/data/content.js → "footer" e "nav".

import { content } from "@/data/content";
import { Image } from "@/components/ui/image";
import { LOGO } from "@/components/site/Header";

const { footer, nav, brand } = content;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[280px] w-[620px] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-10 border-b border-border pb-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Image
                src={LOGO}
                alt={brand.name}
                className="h-12 w-12"
                fittingType="fit"
              />
              <div>
                <p className="font-heading text-xl font-light tracking-tight text-foreground">
                  {brand.name}
                </p>
                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.24em] text-muted-foreground">
                  {brand.lines}
                </p>
              </div>
            </div>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
              {brand.tagline}
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            {nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            © {new Date().getFullYear()} {footer.copyrightName}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            {footer.note}
          </p>
        </div>
      </div>
    </footer>
  );
}