"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { menu } from "@/config/site";

// Menu para celular: aparece abaixo de 768px e fecha ao escolher um link ou apertar Esc.
export function MenuMobile() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/5"
      >
        {aberto ? <X size={20} /> : <Menu size={20} />}
      </button>
      <AnimatePresence>
        {aberto && (
          <motion.nav
            id="menu-mobile"
            aria-label="Seções"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-[calc(100%+8px)] rounded-3xl border border-white/10 bg-midnight px-5 py-4 shadow-[0_24px_48px_-12px_rgba(0,0,0,.6)]"
          >
            <ul className="flex flex-col">
              {menu.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setAberto(false)} className="block py-3 font-display text-xl">
                    {item.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
