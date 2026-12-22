import { Header } from "@/components/layout/Header";
import { Rodape } from "@/components/layout/Rodape";
import { Hero } from "@/components/sections/Hero";
import { Sobre } from "@/components/sections/Sobre";
import { Projetos } from "@/components/sections/Projetos";
import { Habilidades } from "@/components/sections/Habilidades";
import { Servicos } from "@/components/sections/Servicos";
import { Contato } from "@/components/sections/Contato";
import { BotaoWhatsApp } from "@/components/ui/BotaoWhatsApp";
import { site } from "@/config/site";

// Dados estruturados (schema.org): ajudam o Google a entender quem é a pessoa do site.
const pessoa = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.nome,
  jobTitle: "Desenvolvedora web",
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Araçatuba", addressRegion: "SP", addressCountry: "BR" },
  sameAs: [site.contato.linkedin, site.contato.github].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pessoa).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Sobre />
        <Projetos />
        <Habilidades />
        <Servicos />
        <Contato />
      </main>
      <Rodape />
      <BotaoWhatsApp />
    </>
  );
}
