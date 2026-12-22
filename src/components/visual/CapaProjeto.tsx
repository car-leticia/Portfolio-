import Image from "next/image";
import type { Projeto } from "@/content/projetos";
import { Monograma } from "@/components/ui/Monograma";

// Capa do card. Com imagem, mostra a captura de tela; sem imagem, gera uma arte abstrata nas cores do projeto.
const fundos = {
  violeta: "bg-[radial-gradient(circle_at_20%_20%,rgba(85,65,232,.85),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(240,77,173,.55),transparent_50%)]",
  azul: "bg-[radial-gradient(circle_at_75%_25%,rgba(52,120,255,.8),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(85,65,232,.6),transparent_50%)]",
  rosa: "bg-[radial-gradient(circle_at_30%_75%,rgba(240,77,173,.75),transparent_55%),radial-gradient(circle_at_85%_20%,rgba(240,68,88,.5),transparent_50%)]",
};

export function CapaProjeto({ projeto, grande = false }: { projeto: Projeto; grande?: boolean }) {
  return (
    <div className="relative h-full min-h-56 overflow-hidden bg-midnight-2">
      {projeto.imagem ? (
        <Image
          src={projeto.imagem}
          alt={`Captura de tela do projeto ${projeto.nome}`}
          fill
          sizes={grande ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 1024px) 600px, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div aria-hidden="true" className={`absolute inset-0 transition-transform duration-700 group-hover:scale-110 ${fundos[projeto.cor]}`}>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(241,239,248,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(241,239,248,.06)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute top-1/2 left-1/2 aspect-square w-[38%] max-w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80">
            {projeto.demonstrativo ? <span className="font-display text-6xl font-semibold text-puro/75">?</span> : <Monograma tamanho={grande ? 72 : 56} />}
          </div>
        </div>
      )}
    </div>
  );
}
