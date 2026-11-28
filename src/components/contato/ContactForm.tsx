"use client";

import { useState } from "react";
import Link from "next/link";
import { contatoLanding } from "@/config/contato-landing";
import { sendFormspree, validateBaseForm } from "@/lib/formspree";
import { cn } from "@/lib/utils";

type FormErrors = {
  nome?: string;
  email?: string;
  assunto?: string;
  mensagem?: string;
  submit?: string;
};

const field =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3.5 text-[15px] text-ink placeholder-slate-400 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4 disabled:opacity-60";
const ok = "border-ink/15 hover:border-ink/30 focus:border-brand-500 focus:ring-brand-500/15";
const bad = "border-red-400 focus:border-red-500 focus:ring-red-500/15";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [subject, setSubject] = useState("");
  const busy = status === "submitting";

  const validate = (data: Record<string, string>): FormErrors => {
    const base = validateBaseForm({
      name: data.nome ?? "",
      email: data.email ?? "",
      message: data.mensagem ?? "",
    });
    const err: FormErrors = {};
    if (base.name) err.nome = base.name;
    if (base.email) err.email = base.email;
    if (base.message) err.mensagem = base.message;
    if (!data.assunto?.trim()) err.assunto = "Assunto é obrigatório.";
    return err;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      nome: String(fd.get("nome") ?? ""),
      email: String(fd.get("email") ?? ""),
      assunto: subject,
      mensagem: String(fd.get("mensagem") ?? ""),
    };

    const err = validate(data);
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      await sendFormspree({
        name: data.nome.trim(),
        email: data.email.trim(),
        subject: `Contato - ${data.assunto}`,
        message: data.mensagem.trim(),
      });
      setStatus("success");
      setSubject("");
      form.reset();
    } catch {
      setStatus("error");
      setErrors({ submit: "Não foi possível enviar, tente novamente" });
    }
  };

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status" aria-live="polite">
        <span className="df-enter flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={2.4} viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h2 className="font-display mt-6 text-2xl font-extrabold tracking-tight text-ink">
          {contatoLanding.success.title}
        </h2>
        <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-slate-600">{contatoLanding.success.text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-xl border border-ink/15 bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-500/40 hover:bg-brand-50"
          >
            Enviar outra mensagem
          </button>
          <Link
            href="/"
            className="rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className="block text-sm font-semibold text-ink">
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            placeholder="Seu nome completo"
            disabled={busy}
            aria-invalid={!!errors.nome}
            aria-describedby={errors.nome ? "nome-error" : undefined}
            className={cn(field, errors.nome ? bad : ok)}
          />
          {errors.nome && (
            <p id="nome-error" className="mt-1.5 text-sm text-red-600">
              {errors.nome}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="voce@exemplo.com"
            disabled={busy}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(field, errors.email ? bad : ok)}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <fieldset aria-describedby={errors.assunto ? "assunto-error" : undefined}>
        <legend className="block text-sm font-semibold text-ink">Assunto</legend>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Assunto">
          {contatoLanding.subjects.map((s) => {
            const active = subject === s;
            return (
              <label key={s} className="cursor-pointer">
                <input
                  type="radio"
                  name="assunto-opcao"
                  value={s}
                  checked={active}
                  disabled={busy}
                  onChange={() => setSubject(s)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/25",
                    active
                      ? "border-ink bg-ink text-white shadow-md shadow-ink/20"
                      : "border-ink/15 bg-white text-slate-600 hover:border-brand-500/50 hover:text-ink"
                  )}
                >
                  {s}
                </span>
              </label>
            );
          })}
        </div>
        {errors.assunto && (
          <p id="assunto-error" className="mt-2 text-sm text-red-600">
            {errors.assunto}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="mensagem" className="block text-sm font-semibold text-ink">
          Mensagem
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={6}
          placeholder="Conte brevemente a sua necessidade ou dúvida."
          disabled={busy}
          aria-invalid={!!errors.mensagem}
          aria-describedby={errors.mensagem ? "mensagem-error" : undefined}
          className={cn(field, "resize-y", errors.mensagem ? bad : ok)}
        />
        {errors.mensagem && (
          <p id="mensagem-error" className="mt-1.5 text-sm text-red-600">
            {errors.mensagem}
          </p>
        )}
      </div>

      {status === "error" && errors.submit && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3" role="alert" aria-live="polite">
          <p className="text-sm font-medium text-red-700">{errors.submit}</p>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-500">
          Veja como tratamos os seus dados na{" "}
          <Link href="/legal/privacidade" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
            Política de Privacidade
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={busy}
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-ink px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-ink/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-navy-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 disabled:translate-y-0 disabled:opacity-70"
        >
          {busy ? "Enviando..." : "Enviar mensagem"}
          {!busy && (
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}
