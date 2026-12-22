import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variante?: "primario" | "secundario";
  className?: string;
};

// Botão em forma de link. Primário: gradiente da marca. Secundário: vidro com borda clara.
export function Botao({ href, children, variante = "primario", className = "" }: Props) {
  const base =
    "group relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition-all duration-300 hover:-translate-y-0.5";
  const estilos = {
    primario: "gradiente-marca text-puro shadow-[0_10px_30px_-10px_rgba(85,65,232,.8)] hover:shadow-[0_16px_40px_-10px_rgba(240,77,173,.7)]",
    secundario: "border border-white/25 bg-white/[.07] text-branco backdrop-blur-md hover:border-white/50 hover:bg-white/[.12]",
  };
  return (
    <Link href={href} className={`${base} ${estilos[variante]} ${className}`}>
      {children}
    </Link>
  );
}
