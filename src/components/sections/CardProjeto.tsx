"use client";

import { useRef } from "react";
import { ArrowUpRight, CodeXml, ExternalLink, FlaskConical, Lightbulb, Mountain, Target, X } from "lucide-react";
import type { Projeto } from "@/content/projetos";
import { CapaProjeto } from "@/components/visual/CapaProjeto";

// Card de projeto. "Ver detalhes" abre uma janela (dialog nativo: fecha com Esc e é acessível)
// com problema, solução, desafios e links.
export function CardProjeto({ projeto, destaque = false }: { projeto: Projeto; destaque?: boolean }) {
  const janela = useRef<HTMLDialogElement>(null);
  const p = projeto;

  return (
    <article
      className={`group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[.035] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_30px_80px_-30px_rgba(85,65,232,.6)] ${
        destaque ? "lg:grid lg:grid-cols-[1.15fr_1fr]" : "flex flex-col"
      }`}
    >
      <div className={destaque ? "h-64 lg:h-full" : "h-56"}>
        <CapaProjeto projeto={p} grande={destaque} />
      </div>
      {p.demonstrativo && (
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-midnight/70 px-3 py-1 text-sm backdrop-blur-md">
          <FlaskConical size={14} /> Demonstração
        </span>
      )}

      <div className={`flex flex-1 flex-col gap-4 p-6 sm:p-7 ${destaque ? "lg:justify-center lg:p-10" : ""}`}>
        <h3 className={`font-display font-semibold tracking-tight ${destaque ? "text-3xl" : "text-2xl"}`}>{p.nome}</h3>
        <p className="text-suave">{p.resumo}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
          {p.tecnologias.map((t) => (
            <li key={t} className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1 text-sm">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
          <button
            type="button"
            onClick={() => janela.current?.showModal()}
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-branco transition-colors hover:text-rosa"
          >
            Ver detalhes <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-suave hover:text-branco">
              <ExternalLink size={16} /> Demonstração ao vivo
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-suave hover:text-branco">
              <CodeXml size={16} /> Código
            </a>
          )}
        </div>
      </div>

      <dialog
        ref={janela}
        aria-labelledby={`titulo-${p.slug}`}
        onClick={(e) => e.target === janela.current && janela.current?.close()}
        className="janela m-auto w-[min(680px,calc(100vw-32px))] rounded-3xl border border-white/15 bg-midnight-2 p-0 text-branco backdrop:bg-midnight/80 backdrop:backdrop-blur-sm"
      >
        <div className="max-h-[85svh] overflow-y-auto p-6 sm:p-9">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              {p.demonstrativo && <p className="mb-2 text-sm text-rosa">Conteúdo de demonstração</p>}
              <h3 id={`titulo-${p.slug}`} className="font-display text-3xl font-semibold tracking-tight">
                {p.nome}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => janela.current?.close()}
              aria-label="Fechar detalhes"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>

          <dl className="flex flex-col gap-6">
            <Bloco icone={<Target size={18} className="text-rosa" />} titulo="Problema">
              <p>{p.problema}</p>
            </Bloco>
            <Bloco icone={<Lightbulb size={18} className="text-azul" />} titulo="Solução">
              <p>{p.solucao}</p>
            </Bloco>
            <Bloco icone={<Mountain size={18} className="text-[#a99dff] claro:text-violeta" />} titulo="Principais desafios">
              <ul className="list-disc space-y-1 pl-5">
                {p.desafios.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Bloco>
            <Bloco icone={<CodeXml size={18} className="text-vermelho" />} titulo="Tecnologias">
              <p>{p.tecnologias.join(" · ")}</p>
            </Bloco>
          </dl>

          {(p.demo || p.github) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer" className="gradiente-marca inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold text-puro">
                  <ExternalLink size={16} /> Ver demonstração
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 font-semibold hover:bg-white/10">
                  <CodeXml size={16} /> Ver no GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </dialog>
    </article>
  );
}

function Bloco({ icone, titulo, children }: { icone: React.ReactNode; titulo: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="mb-1.5 flex items-center gap-2 font-display font-semibold">
        {icone}
        {titulo}
      </dt>
      <dd className="text-suave">{children}</dd>
    </div>
  );
}
