// Planeta listrado com luz e sombra (inspirado nos elementos 3D da identidade).
const listras = {
  rosa: "repeating-linear-gradient(-18deg,#f04dad 0 9%,#c026d3 9% 15%,#ff7ac6 15% 22%,#7c3aed 22% 27%)",
  azul: "repeating-linear-gradient(-24deg,#3478ff 0 10%,#5541e8 10% 17%,#7ee8ff 17% 21%,#2b2fb8 21% 30%)",
  roxo: "repeating-linear-gradient(-12deg,#5541e8 0 11%,#f04dad 11% 14%,#7c3aed 14% 24%,#3478ff 24% 27%)",
};

export function Planeta({ cor = "rosa", className = "" }: { cor?: keyof typeof listras; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`aspect-square rounded-full ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,.55), transparent 35%), radial-gradient(circle at 70% 75%, rgba(17,16,28,.55), transparent 60%), ${listras[cor]}`,
        boxShadow: "inset -14px -18px 36px rgba(17,16,28,.55), 0 0 50px -6px rgba(240,77,173,.45)",
      }}
    />
  );
}
