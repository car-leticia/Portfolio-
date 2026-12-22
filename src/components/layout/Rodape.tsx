import Link from "next/link";
import { Mail } from "lucide-react";
import { linkWhatsApp, site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { IconeGitHub, IconeLinkedIn, IconeWhatsApp } from "@/components/ui/IconesMarca";
import { Monograma } from "@/components/ui/Monograma";
import { Aurora } from "@/components/visual/Aurora";
import { Faisca } from "@/components/visual/Faisca";

// Rodapé em barra de vidro, como no board da identidade.
export function Rodape() {
  const c = site.contato;
  const redes = [
    { nome: "GitHub", href: c.github, icone: <IconeGitHub tamanho={19} /> },
    { nome: "LinkedIn", href: c.linkedin, icone: <IconeLinkedIn tamanho={19} /> },
    { nome: "E-mail", href: c.email && `mailto:${c.email}`, icone: <Mail size={19} /> },
    { nome: "WhatsApp", href: linkWhatsApp, icone: <IconeWhatsApp tamanho={19} /> },
  ].filter((r) => r.href);

  return (
    <footer className="relative isolate overflow-hidden pt-6 pb-24 sm:pb-10">
      <Aurora lado="esquerda" className="-bottom-24 -left-20 -z-10 opacity-80" />
      <Aurora lado="direita" className="-right-20 -bottom-28 -z-10 opacity-60" />
      <Container>
        <div className="flex flex-col gap-6 rounded-3xl border border-white/12 bg-midnight/60 px-6 py-6 backdrop-blur-xl md:flex-row md:items-center md:justify-between md:px-8">
          <Link href="#inicio" className="flex items-center gap-4">
            <Monograma tamanho={34} />
            <span>
              <span className="block font-titulo text-[13px] font-semibold tracking-[0.15em] uppercase">{site.nome}</span>
              <span className="block font-mono text-[11.5px] tracking-[0.3em] text-suave uppercase">{site.assinatura}</span>
            </span>
          </Link>
          <p className="flex items-center gap-3 font-mono text-[12px] tracking-[0.2em] text-suave uppercase">
            <span className="gradiente-marca hidden h-px w-10 lg:block" />
            {site.titulo}
            <Faisca tamanho={14} />
          </p>
          <ul className="flex gap-2">
            {redes.map((r) => (
              <li key={r.nome}>
                <a
                  href={r.href}
                  target={r.nome === "E-mail" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={r.nome}
                  title={r.nome}
                  className="grid size-11 place-items-center rounded-full border border-white/12 bg-white/[.05] text-suave transition-colors hover:border-white/30 hover:text-branco"
                >
                  {r.icone}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-center text-sm text-suave/80">Desenvolvido por {site.nome} com Next.js, TypeScript e Tailwind CSS · {site.cidade}</p>
      </Container>
    </footer>
  );
}
