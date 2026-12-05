// SEÇÃO DO MUNTTROM
// Bloco de texto com as capacidades da IA e um terminal de exemplo.
// Textos e linhas do terminal em src/data/content.js → "munttron".

import { content } from "@/data/content";
import Reveal from "@/components/site/Reveal";

const { munttron } = content;

export default function Munttron() {
  return (
    <section id="munttron" className="relative overflow-hidden border-b border-border/60">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                {munttron.eyebrow}
                <span className="h-px w-16 bg-primary/40" />
              </p>
              <h2 className="mt-5 font-heading text-5xl font-light leading-none tracking-tight md:text-6xl">
                {munttron.name}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                {munttron.description}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-px bg-border sm:grid-cols-2">
              {munttron.capabilities.map((item, index) => (
                <Reveal key={item.label} delay={index * 0.06}>
                  <div className="group h-full bg-background p-5 transition-colors duration-300 hover:bg-card/70">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
                      {item.label}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-foreground/70 transition-colors group-hover:text-foreground/85">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative border border-border bg-card/40 shadow-[0_40px_120px_-70px_rgba(212,175,55,0.7)] backdrop-blur-sm">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-primary/70" />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/20" />
                  <span className="ml-3 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                    {munttron.sessionTitle}
                  </span>
                </div>

                <div className="space-y-3 p-5 font-mono text-[11px] leading-relaxed md:p-7 md:text-xs">
                  {munttron.session.map((line, index) => (
                    <p
                      key={index}
                      className={`flex gap-3 ${
                        index === munttron.session.length - 1
                          ? "text-primary"
                          : "text-foreground/80"
                      }`}
                    >
                      <span className="shrink-0 text-primary/80">{line.symbol}</span>
                      <span>{line.text}</span>
                    </p>
                  ))}
                  <p className="flex gap-3 text-foreground/60">
                    <span className="shrink-0 text-primary/80">$</span>
                    <span className="cursor-blink" />
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                {munttron.footer}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}