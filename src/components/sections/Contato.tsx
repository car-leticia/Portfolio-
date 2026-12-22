import { Mail } from "lucide-react";
import { linkWhatsApp, site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { IconeGitHub, IconeLinkedIn, IconeWhatsApp } from "@/components/ui/IconesMarca";
import { TituloSecao } from "@/components/ui/TituloSecao";
import { Revelar } from "@/components/motion/Revelar";
import { FormularioContato } from "./FormularioContato";

// Canais aparecem só quando o link está preenchido em src/config/site.ts.
export function Contato() {
  const c = site.contato;
  const canais = [
    { nome: "E-mail", valor: c.email, href: c.email && `mailto:${c.email}`, icone: <Mail size={20} /> },
    { nome: "WhatsApp", valor: c.whatsappTexto, href: c.whatsapp && linkWhatsApp, icone: <IconeWhatsApp /> },
    { nome: "LinkedIn", valor: "leticia-alves-dev", href: c.linkedin, icone: <IconeLinkedIn /> },
    { nome: "GitHub", valor: c.github.replace(/^https?:\/\/(www\.)?github\.com\//, ""), href: c.github, icone: <IconeGitHub /> },
  ].filter((canal) => canal.href);

  return (
    <section id="contato" className="relative isolate overflow-hidden py-20 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violeta/30 blur-[160px]" />
        <div className="absolute top-10 -right-40 size-[420px] rounded-full bg-rosa/15 blur-[140px]" />
      </div>
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Revelar className="flex flex-col gap-8">
          <TituloSecao
            etiqueta="Let's connect"
            titulo="Vamos conversar?"
            descricao="Tem um projeto, uma vaga ou uma ideia? Me mande uma mensagem pelo formulário ou pelo canal que preferir."
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {canais.map((canal) => (
              <li key={canal.nome}>
                <a
                  href={canal.href}
                  target={canal.nome === "E-mail" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.035] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[.06]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[.06] text-branco transition-colors group-hover:text-rosa">{canal.icone}</span>
                  <span className="min-w-0">
                    <span className="block text-sm text-suave">{canal.nome}</span>
                    <span className="block truncate font-medium">{canal.valor}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Revelar>
        <Revelar atraso={0.1}>
          <FormularioContato />
        </Revelar>
      </Container>
    </section>
  );
}
