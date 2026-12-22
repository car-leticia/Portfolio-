import { AppWindow, ArrowRight, Globe, LayoutDashboard, Plug } from "lucide-react";
import { servicos } from "@/content/servicos";
import { Botao } from "@/components/ui/Botao";
import { CartaoVidro } from "@/components/ui/CartaoVidro";
import { Container } from "@/components/ui/Container";
import { TituloSecao } from "@/components/ui/TituloSecao";
import { Revelar } from "@/components/motion/Revelar";
import { BrilhoSecao } from "@/components/visual/BrilhoSecao";

const icones = { site: Globe, sistema: LayoutDashboard, api: Plug, desktop: AppWindow };

export function Servicos() {
  return (
    <section id="servicos" className="relative isolate py-20 sm:py-24">
      <BrilhoSecao cor="azul" lado="direita" />
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Revelar>
            <TituloSecao etiqueta="Services" titulo="Serviços" descricao="Do site simples ao sistema completo, com código organizado e fácil de manter." />
          </Revelar>
          <Revelar>
            <Botao href="#contato" variante="secundario">
              Solicitar orçamento <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Botao>
          </Revelar>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicos.map((s, i) => {
            const Icone = icones[s.icone];
            return (
              <Revelar key={s.nome} como="li" atraso={(i % 4) * 0.06}>
                <CartaoVidro>
                  <span className="gradiente-marca mb-6 grid size-12 place-items-center rounded-2xl text-puro shadow-[0_10px_30px_-10px_rgba(85,65,232,.9)]">
                    <Icone size={22} />
                  </span>
                  <h3 className="mb-2 font-display text-xl font-semibold">{s.nome}</h3>
                  <p className="text-[15px] text-suave">{s.descricao}</p>
                </CartaoVidro>
              </Revelar>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
