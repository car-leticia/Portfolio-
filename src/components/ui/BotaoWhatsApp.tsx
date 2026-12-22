import { linkWhatsApp } from "@/config/site";
import { IconeWhatsApp } from "./IconesMarca";

// Botão fixo no canto da tela. Mantém o verde do WhatsApp para ser reconhecido na hora.
export function BotaoWhatsApp() {
  return (
    <a
      href={linkWhatsApp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      title="Conversar no WhatsApp"
      className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#1fa855] text-puro shadow-[0_10px_30px_-8px_rgba(31,168,85,.7)] ring-1 ring-white/20 transition-transform duration-300 hover:scale-110 sm:right-7 sm:bottom-7"
    >
      <IconeWhatsApp tamanho={28} />
    </a>
  );
}
