// Faz um bloco aparecer suavemente quando entra na tela.
// Usa CSS (classe .revelar em globals.css): o conteúdo nunca fica escondido se o JavaScript falhar.
// "atraso" (0 a 0.3) faz blocos vizinhos aparecerem um pouco depois do outro.
type Props = { children: React.ReactNode; className?: string; atraso?: number; como?: "div" | "li" };

export function Revelar({ children, className = "", atraso = 0, como = "div" }: Props) {
  const Tag = como;
  return (
    <Tag className={`revelar ${className}`} style={{ "--inicio": `${Math.round(atraso * 100)}%` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
