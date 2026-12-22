// Tecnologias por categoria. Para adicionar uma nova, inclua o nome em "itens".
// "icone" usa nomes do Lucide (veja components/sections/Habilidades.tsx).

export type Categoria = {
  nome: string;
  icone: "frontend" | "backend" | "dados" | "ferramentas" | "interativo" | "evolucao";
  cor: "violeta" | "azul" | "rosa" | "vermelho";
  itens: string[];
  emEvolucao?: boolean;
};

export const habilidades: Categoria[] = [
  { nome: "Frontend", icone: "frontend", cor: "violeta", itens: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Chakra UI"] },
  { nome: "Backend e APIs", icone: "backend", cor: "azul", itens: ["Node.js", "Express", "C#", ".NET", "Blazor", "APIs REST", "Prisma"] },
  { nome: "Banco de dados", icone: "dados", cor: "rosa", itens: ["PostgreSQL", "SQLite", "SQL"] },
  { nome: "Ferramentas e infraestrutura", icone: "ferramentas", cor: "azul", itens: ["Git", "GitHub", "Docker", "OpenTelemetry"] },
  { nome: "Desktop e interativos", icone: "interativo", cor: "vermelho", itens: ["Electron", "Tauri", "Unity", "Adobe Animate"] },
  { nome: "Em evolução", icone: "evolucao", cor: "violeta", itens: ["Arquitetura de software", "Cloud", "DevOps"], emEvolucao: true },
];
