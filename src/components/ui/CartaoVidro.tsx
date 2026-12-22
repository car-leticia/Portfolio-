// Card de vidro com leve tom colorido, borda luminosa e brilho ao passar o mouse.
export function CartaoVidro({ children, className = "", tracejado = false }: { children: React.ReactNode; className?: string; tracejado?: boolean }) {
  return (
    <div
      className={`group relative h-full overflow-hidden rounded-3xl border bg-[linear-gradient(145deg,rgba(85,65,232,.14),rgba(255,255,255,.03)_45%,rgba(240,77,173,.08))] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-25px_rgba(139,108,255,.8)] sm:p-7 ${
        tracejado ? "border-dashed border-white/25" : "border-white/12 hover:border-white/30"
      } ${className}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-52 rounded-full bg-rosa/10 blur-3xl transition-colors duration-500 group-hover:bg-violeta/35" />
      <div className="relative">{children}</div>
    </div>
  );
}
