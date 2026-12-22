import Link from "next/link";
import { BriefcaseBusiness, Code, Layers, Mail, User } from "lucide-react";
import { menu, site } from "@/config/site";
import { Monograma } from "@/components/ui/Monograma";
import { AlternarTema } from "./AlternarTema";
import { MenuMobile } from "./MenuMobile";

const icones: Record<string, typeof User> = { "#sobre": User, "#projetos": Code, "#habilidades": Layers, "#servicos": BriefcaseBusiness, "#contato": Mail };

// Menu flutuante de vidro, com ícones e botão de contato.
export function Header() {
  return (
    <header className="sticky top-3 z-30 px-3 sm:top-4 sm:px-5">
      <div className="relative mx-auto flex h-16 max-w-[1240px] items-center gap-4 rounded-full border border-white/10 bg-midnight/65 pr-2.5 pl-5 shadow-[0_10px_40px_-15px_rgba(85,65,232,.5)] backdrop-blur-xl">
        <Link href="#inicio" className="mr-auto flex items-center gap-2.5" aria-label={`${site.nome}, início`}>
          <Monograma tamanho={30} />
          <span className="hidden font-titulo text-[13px] font-semibold tracking-[0.12em] uppercase sm:inline">{site.nome}</span>
        </Link>
        <nav aria-label="Seções" className="hidden lg:block">
          <ul className="flex gap-1">
            {menu.map((item) => {
              const Icone = icones[item.href];
              return (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-center gap-2 rounded-full px-3.5 py-2 text-[14.5px] font-medium text-suave transition-colors hover:bg-white/[.07] hover:text-branco">
                    {Icone && <Icone size={15} aria-hidden="true" />}
                    {item.texto}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <AlternarTema />
          <Link
            href="#contato"
            className="gradiente-marca hidden min-h-11 items-center rounded-full px-5 text-sm font-semibold text-puro shadow-[0_8px_24px_-8px_rgba(240,77,173,.7)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Vamos conversar
          </Link>
          <MenuMobile />
        </div>
      </div>
    </header>
  );
}
