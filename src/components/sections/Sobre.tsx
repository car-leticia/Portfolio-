import { Briefcase, GraduationCap } from "lucide-react";
import { sobre, trajetoria } from "@/content/sobre";
import { Container } from "@/components/ui/Container";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { TituloSecao } from "@/components/ui/TituloSecao";
import { Revelar } from "@/components/motion/Revelar";
import { BrilhoSecao } from "@/components/visual/BrilhoSecao";

export function Sobre() {
  return (
    <section id="sobre" className="relative isolate py-20 sm:py-24">
      <BrilhoSecao cor="azul" lado="direita" />
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Revelar className="flex flex-col gap-6">
          <TituloSecao etiqueta={sobre.etiqueta} titulo={sobre.titulo} />
          {sobre.paragrafos.map((p) => (
            <p key={p} className="max-w-[560px] text-lg text-suave">
              {p}
            </p>
          ))}
          <div>
            <h3 className="mb-3 font-display text-sm font-medium text-branco">Interesses</h3>
            <ul className="flex flex-wrap gap-2">
              {sobre.interesses.map((i) => (
                <Etiqueta key={i}>{i}</Etiqueta>
              ))}
            </ul>
          </div>
        </Revelar>

        <ol className="relative flex flex-col gap-4 before:absolute before:top-4 before:bottom-4 before:left-[23px] before:w-px before:bg-gradient-to-b before:from-violeta before:via-azul before:to-rosa/30">
          {trajetoria.map((m, i) => {
            const Icone = m.tipo === "formacao" ? GraduationCap : Briefcase;
            return (
              <Revelar key={m.titulo} atraso={i * 0.08} como="li" className="relative flex gap-5">
                  <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border border-white/15 bg-midnight-2 text-branco">
                    <Icone size={20} className={m.tipo === "formacao" ? "text-rosa" : "text-azul"} />
                  </span>
                  <div className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[.035] p-5 backdrop-blur-md transition-colors duration-300 hover:border-white/25">
                    <p className="text-sm text-suave">{m.periodo}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold">{m.titulo}</h3>
                    <p className="text-[15px] text-branco/80">{m.local}</p>
                    <p className="mt-2 text-[15px] text-suave">{m.descricao}</p>
                  </div>
              </Revelar>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
