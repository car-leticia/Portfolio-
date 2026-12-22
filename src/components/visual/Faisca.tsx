import { useId } from "react";

// Faísca de quatro pontas, o "ícone extra" da identidade L.A.
export function Faisca({ tamanho = 24, className = "", cintilar = false }: { tamanho?: number; className?: string; cintilar?: boolean }) {
  const id = useId();
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" aria-hidden="true" className={`${cintilar ? "faisca-cintila" : ""} ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fb4ff" />
          <stop offset=".5" stopColor="#a99dff" />
          <stop offset="1" stopColor="#f04dad" />
        </linearGradient>
      </defs>
      <path d="M12 0c.9 6.4 5.2 10.9 12 12-6.8 1.1-11.1 5.6-12 12-.9-6.4-5.2-10.9-12-12C6.8 10.9 11.1 6.4 12 0Z" fill={`url(#${id})`} />
    </svg>
  );
}
