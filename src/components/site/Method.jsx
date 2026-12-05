// SEÇÃO DO MÉTODO
// Lista as etapas do processo, uma linha por etapa.
// Textos em src/data/content.js → "method".

import { content } from "@/data/content";
import Reveal from "@/components/site/Reveal";

const { method } = content;

export default function Method() {
  return (
    <section id="metodo" className="relative border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                {method.eyebrow}
                <span className="h-px w-16 bg-primary/40" />
              </p>
              <h2 className="mt-5 font-heading text-4xl font-light leading-tight tracking-tight md:text-6xl">
                {method.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {method.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 border-t border-border">
          {method.steps.map((step, index) => (
            <Reveal key={step.id} delay={index * 0.06}>
              <div className="group relative grid gap-4 border-b border-border py-8 transition-colors duration-300 hover:bg-card/40 md:grid-cols-12 md:items-baseline md:gap-8">
                {/* barra dourada que cresce no hover */}
                <span className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100" />

                <span className="pl-4 font-mono text-[10px] tracking-[0.25em] text-primary transition-transform duration-300 group-hover:translate-x-1 md:col-span-1">
                  {step.id}
                </span>
                <h3 className="pl-4 font-heading text-2xl font-light text-foreground md:col-span-3 md:text-3xl">
                  {step.title}{" "}
                  <span className="font-mono text-[10px] font-normal tracking-[0.1em] text-primary/70">
                    {step.fn}
                  </span>
                </h3>
                <p className="pl-4 text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-foreground/75 md:col-span-8">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}