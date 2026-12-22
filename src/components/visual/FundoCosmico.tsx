// Fundo de todo o site: nebulosas coloridas + estrelas. Fica fixo atrás do conteúdo.
// As estrelas são geradas sempre nas mesmas posições (gerador com "semente"), para o servidor e o navegador desenharem igual.

function gerador(semente: number) {
  return () => {
    semente = (semente + 0x6d2b79f5) | 0;
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const cores = ["#f1eff8", "#f1eff8", "#f1eff8", "#8fb4ff", "#3478ff", "#f04dad", "#a99dff", "#f04458", "#7ee8ff"];

const aleatorio = gerador(2026);
const estrelas = Array.from({ length: 150 }, (_, i) => {
  const grande = aleatorio() > 0.9;
  return {
    x: aleatorio() * 100,
    y: aleatorio() * 100,
    tamanho: grande ? 2.5 + aleatorio() * 2 : 1 + aleatorio() * 1.4,
    cor: cores[Math.floor(aleatorio() * cores.length)],
    cintila: i % 4 === 0,
    atraso: (aleatorio() * 6).toFixed(2),
    duracao: (3 + aleatorio() * 4).toFixed(2),
    grande,
  };
});

export function FundoCosmico() {
  return (
    <div aria-hidden="true" className="ruido pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(85,65,232,.38),transparent_45%),radial-gradient(ellipse_at_90%_35%,rgba(240,77,173,.22),transparent_45%),radial-gradient(ellipse_at_40%_95%,rgba(52,120,255,.22),transparent_50%),radial-gradient(ellipse_at_80%_100%,rgba(240,68,88,.14),transparent_40%)] claro:opacity-60" />
      {estrelas.map((e, i) => (
        <span
          key={i}
          className={`absolute rounded-full claro:opacity-50 ${e.cintila ? "estrela-cintila" : ""}`}
          style={{
            left: `${e.x}%`,
            top: `${e.y}%`,
            width: e.tamanho,
            height: e.tamanho,
            background: e.cor,
            opacity: e.grande ? 0.95 : 0.6,
            boxShadow: e.grande ? `0 0 8px ${e.cor}` : undefined,
            animationDelay: `${e.atraso}s`,
            animationDuration: `${e.duracao}s`,
          }}
        />
      ))}
    </div>
  );
}
