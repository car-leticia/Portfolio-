import { useId } from "react";

// Logo L.A: letras com gradiente, ponto central e órbita, inspirado no logo principal da identidade.
// "tamanho" é a altura em pixels; a largura acompanha a proporção.
export function Monograma({ tamanho = 28, className = "", orbita = true }: { tamanho?: number; className?: string; orbita?: boolean }) {
  const id = useId();
  return (
    <svg height={tamanho} viewBox="0 0 120 64" className={className} role="img" aria-label="L.A">
      <defs>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3478FF" />
          <stop offset=".45" stopColor="#5541E8" />
          <stop offset=".8" stopColor="#F04DAD" />
          <stop offset="1" stopColor="#F04458" />
        </linearGradient>
        <linearGradient id={`${id}o`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3478FF" />
          <stop offset=".5" stopColor="#a855f7" />
          <stop offset="1" stopColor="#F04458" />
        </linearGradient>
      </defs>
      {orbita && <ellipse cx="60" cy="36" rx="57" ry="15" fill="none" stroke={`url(#${id}o)`} strokeWidth="1.8" transform="rotate(-10 60 36)" opacity=".9" />}
      <path d="M15 7h15c-2.6 1.4-3.6 3.3-3.6 6.4V45h14.8c2.6 0 4.6-1.2 6.4-3.6L45 52H12c3-1.6 4.2-3.6 4.2-7V13.6C16.2 10.6 15.6 8.6 15 7Z" fill={`url(#${id}l)`} />
      <circle cx="54" cy="45" r="4.2" fill={`url(#${id}o)`} />
      <path fillRule="evenodd" d="M80.5 5h5.2L105 52H94l-4.4-11.3H75.3L70.8 52H61.5Zm2 14.8-5.1 14.2h10.4Z" fill={`url(#${id}l)`} />
      <path d="M106 4.5c.4 2.9 2.3 4.9 5.4 5.4-3.1.5-5 2.5-5.4 5.4-.4-2.9-2.3-4.9-5.4-5.4 3.1-.5 5-2.5 5.4-5.4Z" fill="#f1eff8" opacity=".9" />
    </svg>
  );
}
