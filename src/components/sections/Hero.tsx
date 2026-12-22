import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { Botao } from "@/components/ui/Botao";
import { Container } from "@/components/ui/Container";
import { Item, Sequencia } from "@/components/motion/Entrada";
import { ArteHero } from "@/components/visual/ArteHero";
import { Aurora } from "@/components/visual/Aurora";
import { Faisca } from "@/components/visual/Faisca";

const destaques = [
  { texto: "Full stack", cor: "bg-azul" },
  { texto: "Interfaces", cor: "bg-rosa" },
  { texto: "APIs", cor: "bg-violeta" },
];

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <Aurora lado="esquerda" className="-bottom-10 -left-10 -z-10" />
      <Aurora lado="direita" className="-right-10 -bottom-16 -z-10 opacity-70" />
      <Container className="relative grid items-center gap-10 pt-12 pb-16 lg:min-h-[calc(100svh-76px)] lg:grid-cols-[1.1fr_1fr] lg:content-center lg:py-16">
        <Sequencia className="flex flex-col gap-6">
          <Item>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[.05] px-4 py-2 font-mono text-[12.5px] tracking-[0.25em] text-branco/90 uppercase backdrop-blur-md">
              <Faisca tamanho={14} cintilar />
              {site.assinatura}
            </p>
          </Item>
          <Item>
            <h1 className="font-titulo text-[clamp(40px,6.4vw,82px)] leading-[1.02] font-bold tracking-[-0.01em]">
              <span className="texto-neon">{site.nome}</span>
            </h1>
          </Item>
          <Item>
            <p className="max-w-[560px] font-display text-[clamp(22px,2.6vw,32px)] leading-tight font-semibold text-balance">{site.titulo}</p>
          </Item>
          <Item>
            <p className="max-w-[540px] text-lg text-suave">{site.apresentacao}</p>
          </Item>
          <Item>
            <ul className="flex flex-wrap gap-2.5" aria-label="Áreas de atuação">
              {destaques.map((d) => (
                <li key={d.texto} className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[.04] px-3.5 py-1.5 font-mono text-[12.5px] tracking-[0.15em] uppercase">
                  <span className={`size-1.5 rounded-full ${d.cor} shadow-[0_0_8px_currentColor]`} />
                  {d.texto}
                </li>
              ))}
            </ul>
          </Item>
          <Item className="flex flex-wrap gap-3 pt-1">
            <Botao href="#projetos">
              Conheça meus projetos
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Botao>
            <Botao href="#contato" variante="secundario">
              Entre em contato
            </Botao>
          </Item>
          <Item>
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-suave">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-rosa" />
                {site.cidade}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                {site.disponibilidade}
              </span>
            </p>
          </Item>
        </Sequencia>
        <ArteHero />
      </Container>
      <a href="#sobre" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] tracking-[0.3em] text-suave uppercase transition-colors hover:text-branco lg:flex">
        <span className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[.04]">
          <ArrowDown size={16} className="animate-bounce motion-reduce:animate-none" />
        </span>
        Scroll
      </a>
    </section>
  );
}
