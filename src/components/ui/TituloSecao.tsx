import { Faisca } from "@/components/visual/Faisca";

// Cabeçalho padrão das seções: etiqueta em fonte mono (em inglês, como no briefing) + título em Orbitron.
export function TituloSecao({ etiqueta, titulo, descricao, className = "" }: { etiqueta: string; titulo: string; descricao?: string; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[12.5px] tracking-[0.3em] text-suave uppercase">
        <Faisca tamanho={14} />
        {etiqueta}
        <span className="gradiente-marca h-px w-12 opacity-80" />
      </p>
      <h2 className="font-titulo text-[clamp(30px,4vw,50px)] leading-[1.08] font-bold tracking-[-0.01em]">{titulo}</h2>
      {descricao && <p className="mt-4 text-lg text-suave">{descricao}</p>}
    </div>
  );
}
