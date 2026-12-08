// SEÇÃO DE CONTATO
// Formulário que salva a mensagem na entidade "Mensagem" do banco.
// Textos e rótulos em src/data/content.js → "contact".
// Fluxo: idle (formulário) → sending (enviando) → done (mensagem de sucesso).

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import emailjs from "@emailjs/browser";
import { content } from "@/data/content";
import Reveal from "@/components/site/Reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const EMAILJS_SERVICE_ID = "service_8092jk8";
const EMAILJS_TEMPLATE_ID = "template_e0wbvll";
const EMAILJS_PUBLIC_KEY = "XmXRzhe2Dkl-Vd9yS";
const { contact } = content;
const { form: labels } = contact;
const emptyForm = { nome: "", email: "", mensagem: "" };

const fieldClass =
  "h-11 rounded-none border-border bg-background/60 text-sm transition-colors focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/25";

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (field) => (event) =>
    setForm({ ...form, [field]: event.target.value });

  async function handleSubmit(event) {
  event.preventDefault();
  setStatus("sending");
  setError("");

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        nome: form.nome,
        email: form.email,
        mensagem: form.mensagem,
      },
      {
        publicKey: EMAILJS_PUBLIC_KEY,
      }
    );

    setForm(emptyForm);
    setStatus("done");
  } catch (err) {
    console.error("Erro ao enviar contato:", err);
    setStatus("error");
    setError(labels.error);
  }
}

  return (
    <section id="contato" className="relative border-b border-border/60">
      <div className="pointer-events-none absolute right-0 top-0 h-[380px] w-[520px] rounded-full bg-primary/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                {contact.eyebrow}
                <span className="h-px w-16 bg-primary/40" />
              </p>
              <h2 className="mt-5 font-heading text-4xl font-light leading-tight tracking-tight md:text-6xl">
                {contact.title[0]}
                <br />
                {contact.title[1]}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                {contact.description}
              </p>
              <p className="mt-10 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                {contact.listLabel}
              </p>
              <ul className="mt-4 space-y-4 border-t border-border pt-6">
                {contact.list.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-xs leading-relaxed text-foreground/70"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              {status === "done" ? (
                <div className="flex h-full min-h-[320px] flex-col items-start justify-center border border-primary/40 bg-card/40 p-10">
                  <span className="flex h-11 w-11 items-center justify-center border border-primary/40 bg-primary/10">
                    <Check className="h-5 w-5 text-primary" />
                  </span>
                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                    {contact.success.label}
                  </p>
                  <h3 className="mt-4 font-heading text-3xl font-light text-foreground">
                    {contact.success.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {contact.success.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 border border-border px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/80 transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    {contact.success.action}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="border border-border bg-card/40 p-7 backdrop-blur-sm md:p-10"
                >
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label
                        htmlFor="nome"
                        className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground"
                      >
                        {labels.nome}
                      </Label>
                      <Input
                        id="nome"
                        required
                        value={form.nome}
                        onChange={handleChange("nome")}
                        placeholder={labels.nomePlaceholder}
                        className={fieldClass}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground"
                      >
                        {labels.email}
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange("email")}
                        placeholder={labels.emailPlaceholder}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="mt-6 space-y-2">
                    <Label
                      htmlFor="mensagem"
                      className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground"
                    >
                      {labels.mensagem}
                    </Label>
                    <Textarea
                      id="mensagem"
                      required
                      rows={6}
                      value={form.mensagem}
                      onChange={handleChange("mensagem")}
                      placeholder={labels.mensagemPlaceholder}
                      className="resize-none rounded-none border-border bg-background/60 text-sm transition-colors focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/25"
                    />
                  </div>

                  {error && (
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-destructive">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-8 inline-flex w-full items-center justify-center gap-2 bg-primary px-8 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-[0_20px_50px_-22px_rgba(212,175,55,0.65)] disabled:opacity-50 sm:w-auto"
                  >
                    {status === "sending" ? labels.sending : labels.submit}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}