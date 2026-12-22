"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { limites, limparContato, validarContato, type DadosContato, type ErrosContato } from "@/lib/validarContato";

type Estado = { tipo: "parado" | "enviando" | "ok" | "erro"; mensagem?: string };

const campo =
  "w-full rounded-2xl border bg-midnight/60 px-4 py-3 text-base text-branco placeholder:text-suave/60 outline-none transition-colors focus:border-violeta focus:bg-midnight aria-[invalid=true]:border-vermelho";

// Formulário de contato: valida no navegador, envia para /api/contato e mostra o resultado.
export function FormularioContato() {
  const [estado, setEstado] = useState<Estado>({ tipo: "parado" });
  const [erros, setErros] = useState<ErrosContato>({});

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const bruto = Object.fromEntries(new FormData(form));
    const dados = limparContato(bruto);
    const encontrados = validarContato(dados);
    setErros(encontrados);
    if (Object.keys(encontrados).length) {
      setEstado({ tipo: "erro", mensagem: "Revise os campos destacados." });
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }

    setEstado({ tipo: "enviando" });
    try {
      const resposta = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...dados, site: bruto.site }),
      });
      const retorno = await resposta.json();
      if (!resposta.ok) {
        if (retorno.erros) setErros(retorno.erros);
        throw new Error(retorno.erro);
      }
      form.reset();
      setEstado({ tipo: "ok", mensagem: "Mensagem enviada! Vou responder o mais breve possível." });
    } catch (erro) {
      setEstado({ tipo: "erro", mensagem: erro instanceof Error && erro.message ? erro.message : "Não foi possível enviar. Tente pelo WhatsApp ou e-mail." });
    }
  }

  const props = (nome: keyof DadosContato) => ({
    id: `contato-${nome}`,
    name: nome,
    "aria-invalid": Boolean(erros[nome]),
    "aria-describedby": erros[nome] ? `erro-${nome}` : undefined,
    className: `${campo} ${erros[nome] ? "border-vermelho" : "border-white/12"}`,
  });

  return (
    <form onSubmit={enviar} noValidate className="relative flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[.04] p-6 backdrop-blur-xl sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contato-nome" className="mb-2 block text-sm font-medium">Nome</label>
          <input {...props("nome")} autoComplete="name" maxLength={limites.nome} placeholder="Seu nome" />
          <Erro nome="nome" mensagem={erros.nome} />
        </div>
        <div>
          <label htmlFor="contato-email" className="mb-2 block text-sm font-medium">E-mail</label>
          <input {...props("email")} type="email" autoComplete="email" maxLength={limites.email} placeholder="voce@exemplo.com" />
          <Erro nome="email" mensagem={erros.email} />
        </div>
      </div>
      <div>
        <label htmlFor="contato-assunto" className="mb-2 block text-sm font-medium">Assunto</label>
        <input {...props("assunto")} maxLength={limites.assunto} placeholder="Ex.: orçamento de um site" />
        <Erro nome="assunto" mensagem={erros.assunto} />
      </div>
      <div>
        <label htmlFor="contato-mensagem" className="mb-2 block text-sm font-medium">Mensagem</label>
        <textarea {...props("mensagem")} rows={5} maxLength={limites.mensagemMax} placeholder="Conte um pouco sobre o seu projeto" />
        <Erro nome="mensagem" mensagem={erros.mensagem} />
      </div>

      {/* Armadilha para robôs: invisível para pessoas */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contato-site">Não preencha</label>
        <input id="contato-site" name="site" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={estado.tipo === "enviando"}
        className="gradiente-marca group inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 font-semibold text-puro shadow-[0_10px_30px_-10px_rgba(85,65,232,.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(240,77,173,.7)] disabled:translate-y-0 disabled:opacity-70"
      >
        {estado.tipo === "enviando" ? (
          <>
            <LoaderCircle size={18} className="animate-spin" /> Enviando...
          </>
        ) : (
          <>
            Enviar mensagem <Send size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>

      <p role="status" aria-live="polite" className="min-h-6 text-[15px]">
        {estado.tipo === "ok" && (
          <span className="inline-flex items-center gap-2 text-emerald-300 claro:text-emerald-700">
            <CircleCheck size={18} /> {estado.mensagem}
          </span>
        )}
        {estado.tipo === "erro" && (
          <span className="inline-flex items-center gap-2 text-[#ff8a98] claro:text-[#c4183a]">
            <CircleAlert size={18} /> {estado.mensagem}
          </span>
        )}
      </p>
    </form>
  );
}

function Erro({ nome, mensagem }: { nome: keyof DadosContato; mensagem?: string }) {
  if (!mensagem) return null;
  return (
    <p id={`erro-${nome}`} className="mt-1.5 text-sm text-[#ff8a98] claro:text-[#c4183a]">
      {mensagem}
    </p>
  );
}
