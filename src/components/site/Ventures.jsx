// SEÇÃO DAS STARTUPS
// Mostra um cartão por startup do portfólio.
// Os textos e a lista ficam em src/data/content.js → "ventures".
// statusStyles = cor da etiqueta de status de cada startup.

import { content } from "@/data/content";
import Reveal from "@/components/site/Reveal";

const { ventures } = content;

const statusStyles = {
  "Em operação": "border-primary/50 bg-primary/10 text-primary",
  MVP: "border-foreground/25 bg-foreground/5 text-foreground/70",
  "Em validação": "border-border bg-secondary/60 text-muted-foreground",
};

export default function Ventures() {
  return (
    <section id="startups" className="relative border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              {ventures.eyebrow}
              <span className="h-px w-16 bg-primary/40" />
            </p>
            <h2 className="mt-5 font-heading text-4xl font-light leading-tight tracking-tight md:text-6xl [text-wrap:balance]">
              {ventures.title}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
              {ventures.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {ventures.items.map((venture, index) => (
            <Reveal key={venture.id} delay={index * 0.08}>
              <article className="group relative flex h-full flex-col overflow-hidden border border-border/80 bg-gradient-to-b from-card/60 to-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_36px_70px_-40px_rgba(212,175,55,0.45)]">
                {/* linha dourada que aparece no hover */}
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground">
                    venture_{venture.id}
                  </span>
                  <span
                    className={`border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] ${
                      statusStyles[venture.status] ?? "border-border text-muted-foreground"
                    }`}
                  >
                    {venture.status}
                  </span>
                </div>

                <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.22em] text-primary">
                  {venture.lens}
                </p>
                <h3 className="mt-2 font-heading text-3xl font-light text-foreground">
                  {venture.name}
                </h3>

                <div className="mt-7 border-l border-primary/40 pl-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                    O problema
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                    {venture.problem}
                  </p>
                </div>

                <div className="mt-5 border-l border-border pl-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                    A solução
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {venture.solution}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                    motor
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
                    {venture.engine}
                  </span>
                </div>

                {/* número grande decorativo no fundo do cartão */}
                <span className="pointer-events-none absolute -bottom-6 right-3 font-heading text-7xl leading-none text-foreground/[0.03] transition-colors duration-500 group-hover:text-primary/[0.06]">
                  {venture.id}
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {ventures.footer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}