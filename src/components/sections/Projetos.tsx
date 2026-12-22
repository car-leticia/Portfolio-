import { projetos } from "@/content/projetos";
import { Container } from "@/components/ui/Container";
import { TituloSecao } from "@/components/ui/TituloSecao";
import { Revelar } from "@/components/motion/Revelar";
import { BrilhoSecao } from "@/components/visual/BrilhoSecao";
import { CardProjeto } from "./CardProjeto";

// O primeiro projeto da lista aparece em destaque, ocupando a largura toda.
export function Projetos() {
  const [destaque, ...outros] = projetos;
  return (
    <section id="projetos" className="relative isolate py-20 sm:py-24">
      <BrilhoSecao cor="rosa" lado="direita" />
      <Container>
        <Revelar>
          <TituloSecao etiqueta="My work" titulo="Projetos" descricao="Projetos pessoais, com o problema que resolvem, a solução e os desafios de cada um." className="mb-12" />
        </Revelar>
        <div className="grid gap-6 md:grid-cols-2">
          {destaque && (
            <Revelar className="md:col-span-2">
              <CardProjeto projeto={destaque} destaque />
            </Revelar>
          )}
          {outros.map((p, i) => (
            <Revelar key={p.slug} atraso={i * 0.1}>
              <CardProjeto projeto={p} />
            </Revelar>
          ))}
        </div>
      </Container>
    </section>
  );
}
