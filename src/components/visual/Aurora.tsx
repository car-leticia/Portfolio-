// Faixas de luz onduladas (como no board da identidade). Decorativo.
export function Aurora({ lado = "esquerda", className = "" }: { lado?: "esquerda" | "direita"; className?: string }) {
  const espelho = lado === "direita" ? "scale(-1,1)" : undefined;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 300"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute h-[260px] w-[70%] max-w-[900px] ${className}`}
      style={{ transform: espelho }}
    >
      <defs>
        <linearGradient id={`aurora-${lado}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3478ff" stopOpacity="0" />
          <stop offset=".3" stopColor="#5541e8" />
          <stop offset=".65" stopColor="#f04dad" />
          <stop offset="1" stopColor="#f04458" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#aurora-${lado})`} strokeLinecap="round">
        <path d="M0 250C160 170 300 290 470 200S700 120 800 160" strokeWidth="18" opacity=".18" />
        <path d="M0 250C160 170 300 290 470 200S700 120 800 160" strokeWidth="2.5" opacity=".9" />
        <path d="M0 275C180 205 320 300 500 228S720 160 800 190" strokeWidth="1.5" opacity=".6" />
        <path d="M0 225C150 150 290 260 450 178S690 95 800 130" strokeWidth="1" opacity=".5" />
      </g>
    </svg>
  );
}
