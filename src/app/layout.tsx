import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Montserrat, Orbitron } from "next/font/google";
import { FundoCosmico } from "@/components/visual/FundoCosmico";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/config/site";
import "./globals.css";

// Fontes da identidade L.A: Orbitron (títulos), Montserrat (textos), JetBrains Mono (detalhes).
const orbitron = Orbitron({ variable: "--font-orbitron", subsets: ["latin"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const titulo = `${site.nome} | ${site.assinatura}`;
const descricao =
  "Portfólio de Letícia Alves, desenvolvedora web em Araçatuba, SP. Sites, sistemas, APIs e aplicativos com React, Next.js, TypeScript, Node.js e .NET.";

// SEO: título, descrição e informações para compartilhamento em redes sociais e WhatsApp.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: titulo, template: `%s | ${site.nome}` },
  description: descricao,
  keywords: ["desenvolvedora web", "desenvolvedora full stack", "portfólio", "Next.js", "React", "TypeScript", ".NET", "Araçatuba", "freelance"],
  authors: [{ name: site.nome, url: site.url }],
  creator: site.nome,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: site.nome, title: titulo, description: descricao },
  twitter: { card: "summary_large_image", title: titulo, description: descricao },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#11101c",
};

// Aplica o tema salvo antes da página aparecer, para não piscar. Padrão: escuro.
const temaScript = `try{if(localStorage.getItem('tema')==='claro')document.documentElement.classList.add('claro')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${orbitron.variable} ${montserrat.variable} ${jetbrains.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaScript }} />
      </head>
      <body className="font-sans text-[16.5px] leading-relaxed">
        {/* Acessibilidade: quem navega pelo teclado pode pular direto para o conteúdo */}
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-violeta focus:px-5 focus:py-3 focus:font-semibold focus:text-puro"
        >
          Pular para o conteúdo
        </a>
        <FundoCosmico />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
