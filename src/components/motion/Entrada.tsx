import { Children } from "react";

// Sequencia + Item: na Home, os filhos aparecem um depois do outro ao carregar a página.
// Usa CSS (classe .entrada em globals.css), então o texto aparece mesmo sem JavaScript.
export function Sequencia({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      {Children.map(children, (filho, i) => (
        <div className="contents" style={{ "--atraso": `${0.15 + i * 0.1}s` } as React.CSSProperties}>
          {filho}
        </div>
      ))}
    </div>
  );
}

export function Item({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`entrada ${className}`}>{children}</div>;
}
