import Image from "next/image";
import { site } from "@/config/site";
import { Monograma } from "@/components/ui/Monograma";

// Moldura em arco para a futura foto. Sem foto, mostra o logo L.A sobre uma nebulosa.
// Para usar a foto: coloque o arquivo em public/ e preencha "foto" em src/config/site.ts.
export function EspacoFoto({ className = "" }: { className?: string }) {
  return (
    <div className={`gradiente-marca rounded-t-full rounded-b-[40px] p-[2px] shadow-[0_0_60px_-10px_rgba(139,108,255,.7),0_40px_120px_-30px_rgba(240,77,173,.55)] ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-[38px] bg-midnight-2">
        {site.foto ? (
          <Image src={site.foto} alt={`Foto de ${site.nome}`} fill sizes="(min-width: 1024px) 360px, 70vw" className="object-cover" priority />
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(85,65,232,.7),transparent_55%),radial-gradient(circle_at_75%_85%,rgba(240,77,173,.55),transparent_50%),radial-gradient(circle_at_15%_75%,rgba(52,120,255,.45),transparent_45%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,.9)_0_1px,transparent_1.5px)] bg-[size:38px_38px] opacity-30" />
            <div className="absolute inset-0 grid place-items-center px-[12%]">
              <Monograma tamanho={110} className="w-full drop-shadow-[0_0_24px_rgba(139,108,255,.8)]" />
            </div>
          </>
        )}
        <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15" />
      </div>
    </div>
  );
}
