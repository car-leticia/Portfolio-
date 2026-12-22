"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { EspacoFoto } from "./EspacoFoto";
import { Faisca } from "./Faisca";
import { Planeta } from "./Planeta";

// Composição da Home: moldura da foto + planetas, cristal, anel e faíscas.
// Cada camada se move um pouco com o mouse (parallax), conforme sua "profundidade".

function useCamada(mx: MotionValue<number>, my: MotionValue<number>, profundidade: number) {
  const x = useTransform(mx, (v) => v * profundidade);
  const y = useTransform(my, (v) => v * profundidade);
  return { x, y };
}

function Flutuar({ children, duracao, distancia = 14, atraso = 0, className }: { children: React.ReactNode; duracao: number; distancia?: number; atraso?: number; className?: string }) {
  const reduzir = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduzir ? undefined : { y: [0, -distancia, 0] }}
      transition={{ duration: duracao, delay: atraso, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export function ArteHero() {
  const reduzir = useReducedMotion();
  const brutoX = useMotionValue(0);
  const brutoY = useMotionValue(0);
  const mx = useSpring(brutoX, { stiffness: 60, damping: 18 });
  const my = useSpring(brutoY, { stiffness: 60, damping: 18 });

  const fundo = useCamada(mx, my, -12);
  const meio = useCamada(mx, my, 16);
  const frente = useCamada(mx, my, 34);

  function mover(e: React.PointerEvent<HTMLDivElement>) {
    if (reduzir || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    brutoX.set((e.clientX - r.left) / r.width - 0.5);
    brutoY.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div onPointerMove={mover} onPointerLeave={() => (brutoX.set(0), brutoY.set(0))} className="relative mx-auto aspect-square w-full max-w-[580px]" aria-hidden="true">
      {/* Halo de luz atrás de tudo */}
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(139,108,255,.45),rgba(240,77,173,.18)_45%,transparent_70%)] blur-2xl" />

      {/* Planeta grande ao fundo */}
      <motion.div style={fundo} className="absolute top-[2%] left-[2%] w-[30%]">
        <Flutuar duracao={9} distancia={10}>
          <Planeta cor="roxo" />
        </Flutuar>
      </motion.div>

      {/* Órbita e anel */}
      <motion.div style={fundo} className="absolute inset-0">
        <svg viewBox="0 0 560 560" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="anel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3478FF" />
              <stop offset=".55" stopColor="#a855f7" />
              <stop offset="1" stopColor="#F04DAD" />
            </linearGradient>
          </defs>
          <ellipse cx="280" cy="310" rx="268" ry="92" fill="none" stroke="var(--orbita)" strokeDasharray="2 8" transform="rotate(-16 280 310)" />
          <ellipse cx="280" cy="310" rx="236" ry="72" fill="none" stroke="url(#anel)" strokeWidth="16" opacity=".22" transform="rotate(-16 280 310)" />
          <ellipse cx="280" cy="310" rx="236" ry="72" fill="none" stroke="url(#anel)" strokeWidth="3.5" transform="rotate(-16 280 310)" />
        </svg>
      </motion.div>

      {/* Moldura da foto */}
      <motion.div style={meio} className="absolute inset-x-[23%] top-[9%] bottom-[11%]">
        <EspacoFoto className="h-full w-full" />
      </motion.div>

      {/* Planeta listrado na frente */}
      <motion.div style={frente} className="absolute top-[34%] right-[0%] w-[27%]">
        <Flutuar duracao={7} distancia={16}>
          <Planeta cor="rosa" />
        </Flutuar>
      </motion.div>

      {/* Planeta pequeno */}
      <motion.div style={meio} className="absolute right-[24%] bottom-[6%] w-[11%]">
        <Flutuar duracao={6} distancia={10} atraso={1}>
          <Planeta cor="azul" />
        </Flutuar>
      </motion.div>

      {/* Cristal */}
      <motion.div style={frente} className="absolute bottom-[14%] left-[3%] w-[19%]">
        <Flutuar duracao={8} distancia={18} atraso={0.6}>
          <svg viewBox="0 0 100 140" className="w-full drop-shadow-[0_20px_30px_rgba(85,65,232,.55)]">
            <defs>
              <linearGradient id="cristal-a" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8fb4ff" />
                <stop offset="1" stopColor="#5541e8" />
              </linearGradient>
              <linearGradient id="cristal-b" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f04dad" />
                <stop offset="1" stopColor="#5541e8" />
              </linearGradient>
            </defs>
            <path d="M50 4 92 58 50 136 8 58Z" fill="url(#cristal-a)" opacity=".85" />
            <path d="M50 4 92 58 50 136Z" fill="url(#cristal-b)" opacity=".85" />
            <path d="M8 58h84L50 136Z" fill="#11101c" opacity=".25" />
            <path d="M50 4 30 58l20 78 20-78Z" fill="#fff" opacity=".18" />
            <path d="M50 4 92 58 50 136 8 58Z" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.2" />
          </svg>
        </Flutuar>
      </motion.div>

      {/* Faíscas */}
      <div className="absolute top-[4%] right-[22%]">
        <Faisca tamanho={34} cintilar />
      </div>
      <div className="absolute top-[58%] left-[16%]">
        <Faisca tamanho={18} cintilar className="[animation-delay:1.2s]" />
      </div>
      <div className="absolute right-[8%] bottom-[22%]">
        <Faisca tamanho={14} cintilar className="[animation-delay:2s]" />
      </div>
      <motion.div style={meio} className="absolute top-[22%] right-[8%] size-2.5 rounded-full bg-[#7ee8ff] shadow-[0_0_14px_#7ee8ff]" />
    </div>
  );
}
