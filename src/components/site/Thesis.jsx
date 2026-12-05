// SEÇÃO DA TESE
// Explica as duas lentes do grupo: erros de IA e problemas mal resolvidos.
// Textos em src/data/content.js → "thesis".

import { content } from "@/data/content";
import Reveal from "@/components/site/Reveal";

const { thesis } = content;

export default function Thesis() {
  return (
    <section id="tese" className="relative border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                {thesis.eyebrow}
                <span className="h-px w-12 bg-primary/40" />
              </p>
              <h2 className="mt-5 font-heading text-4xl font-light leading-tight tracking-tight md:text-5xl">
                {thesis.title[0]}
                <br />
                {thesis.title[1]}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                {thesis.description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-px bg-border md:grid-cols-2">
              {thesis.lenses.map((lens, index) => (
                <Reveal key={lens.id} delay={index * 0.1}>
                  <div className="group relative h-full overflow-hidden bg-background p-8 transition-colors duration-300 hover:bg-card/60">
                    {/* numeral grande decorativo */}
                    <span className="pointer-events-none absolute -top-8 right-4 font-heading text-[7rem] leading-none text-foreground/[0.04] transition-colors duration-500 group-hover:text-primary/10">
                      {lens.id}
                    </span>

                    <span className="relative font-heading text-2xl italic text-primary">
                      {lens.id}
                    </span>
                    <h3 className="relative mt-4 font-heading text-2xl font-light text-foreground">
                      {lens.title}
                    </h3>
                    <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">
                      {lens.body}
                    </p>
                    <ul className="relative mt-6 space-y-2">
                      {lens.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/60"
                        >
                          <span className="h-1 w-1 bg-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}