// Nebulosa de fundo para dar cor e profundidade às seções. Decorativo.
const cores = { violeta: "bg-violeta/30", azul: "bg-azul/25", rosa: "bg-rosa/20" };

export function BrilhoSecao({ cor = "violeta", lado = "esquerda" }: { cor?: keyof typeof cores; lado?: "esquerda" | "direita" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`absolute top-1/4 size-[560px] rounded-full blur-[140px] ${cores[cor]} ${lado === "esquerda" ? "-left-56" : "-right-56"}`} />
    </div>
  );
}
