"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

// Botão que alterna entre o tema escuro (padrão da identidade L.A) e o claro.
// A escolha fica salva no navegador. O script em layout.tsx aplica o tema antes da página aparecer.
function assinar(aviso: () => void) {
  const observador = new MutationObserver(aviso);
  observador.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observador.disconnect();
}
const temaClaro = () => document.documentElement.classList.contains("claro");
const noServidor = () => false;

export function AlternarTema() {
  const claro = useSyncExternalStore(assinar, temaClaro, noServidor);
  const rotulo = claro ? "Usar tema escuro" : "Usar tema claro";

  function alternar() {
    const raiz = document.documentElement;
    raiz.classList.add("trocando-tema");
    raiz.classList.toggle("claro", !claro);
    void raiz.offsetHeight; // força o navegador a aplicar as cores novas antes de religar as transições
    setTimeout(() => raiz.classList.remove("trocando-tema"), 50);
    try {
      localStorage.setItem("tema", claro ? "escuro" : "claro");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={rotulo}
      title={rotulo}
      className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 transition-colors hover:border-white/35"
    >
      {claro ? <Moon size={19} /> : <Sun size={19} />}
    </button>
  );
}
