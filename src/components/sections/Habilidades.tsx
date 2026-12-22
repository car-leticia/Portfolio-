import { Database, Gamepad2, Monitor, Server, Sparkles, Wrench } from "lucide-react";
import { habilidades, type Categoria } from "@/content/habilidades";
import { CartaoVidro } from "@/components/ui/CartaoVidro";
import { Container } from "@/components/ui/Container";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { TituloSecao } from "@/components/ui/TituloSecao";
import { Revelar } from "@/components/motion/Revelar";
import { BrilhoSecao } from "@/components/visual/BrilhoSecao";

const icones = { frontend: Monitor, backend: Server, dados: Database, ferramentas: Wrench, interativo: Gamepad2, evolucao: Sparkles };

const corIcone: Record<Categoria["cor"], string> = {
  violeta: "bg-violeta/20 text-[#a99dff] claro:text-violeta",
  azul: "bg-azul/20 text-[#8fb4ff] claro:text-[#1f5fe0]",
  rosa: "bg-rosa/20 text-[#ff9fd3] claro:text-[#c8237f]",
  vermelho: "bg-vermelho/20 text-[#ff9aa6] claro:text-[#d0243a]",
};

export function Habilidades() {
  return (
    <section id="habilidades" className="relative isolate py-20 sm:py-24">
      <BrilhoSecao cor="violeta" lado="esquerda" />
      <Container>
        <Revelar>
          <TituloSecao etiqueta="Skills" titulo="Habilidades" descricao="Tecnologias que uso no dia a dia, organizadas por área." className="mb-12" />
        </Revelar>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {habilidades.map((c, i) => {
            const Icone = icones[c.icone];
            return (
              <Revelar key={c.nome} atraso={(i % 3) * 0.08}>
                <CartaoVidro tracejado={c.emEvolucao}>
                  <div className="mb-5 flex items-center gap-3">
                    <span className={`grid size-11 place-items-center rounded-xl ${corIcone[c.cor]}`}>
                      <Icone size={22} />
                    </span>
                    <h3 className="font-display text-xl font-semibold">{c.nome}</h3>
                  </div>
                  {c.emEvolucao && <p className="mb-4 text-[15px] text-suave">Áreas que quero aprofundar nos próximos passos.</p>}
                  <ul className="flex flex-wrap gap-2">
                    {c.itens.map((t) => (
                      <Etiqueta key={t}>{t}</Etiqueta>
                    ))}
                  </ul>
                </CartaoVidro>
              </Revelar>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
