// SEÇÃO DO TOPO (HERO)
// Título grande, descrição, linha de status e botões de ação.
// Todos os textos vêm de src/data/content.js → "hero".

import { ArrowRight } from "lucide-react";
import { content } from "@/data/content";
import Reveal from "@/components/site/Reveal";

const { hero } = content;

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      {/* brilho dourado atrás do título */}
      <div className="pointer-events-none absolute left-1/2 top-[-220px] h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[170px] animate-glow" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-24 text-center md:pb-32 md:pt-32">
        <Reveal>
          <span className="inline-flex items-center gap-3 border border-primary/25 bg-primary/5 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.3em] text-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            {hero.eyebrow}
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-9 font-heading text-[2.6rem] font-light leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl [text-wrap:balance]">
            {hero.title} <em className="italic text-gold">{hero.titleAccent}</em>.
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {hero.description}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {hero.actions.map((action) => (
              <a
                key={action.href}
                href={action.href}
                className={
                  action.primary
                    ? "group inline-flex w-full items-center justify-center gap-2 bg-primary px-8 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_20px_50px_-22px_rgba(212,175,55,0.65)] sm:w-auto"
                    : "inline-flex w-full items-center justify-center gap-2 border border-border px-8 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/80 transition-all duration-300 hover:border-primary/60 hover:text-primary sm:w-auto"
                }
              >
                {action.label}
                {action.primary && (
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                )}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <p className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border border-border/70 bg-card/30 px-5 py-3 font-mono text-[10px] tracking-[0.14em] text-muted-foreground">
            <span className="text-primary">$</span>
            <span>{hero.status[0]}</span>
            <span className="text-border">|</span>
            <span>{hero.status[1]}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}