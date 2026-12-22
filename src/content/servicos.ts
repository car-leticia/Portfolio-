// Serviços oferecidos. "icone" escolhe o desenho (veja components/sections/Servicos.tsx).

export type Servico = { nome: string; descricao: string; icone: "site" | "sistema" | "api" | "desktop" };

export const servicos: Servico[] = [
  { nome: "Sites e landing pages", descricao: "Páginas rápidas, responsivas e preparadas para aparecer no Google.", icone: "site" },
  { nome: "Sistemas e painéis", descricao: "Cadastros, relatórios e áreas administrativas feitas sob medida.", icone: "sistema" },
  { nome: "APIs e integrações", descricao: "Conexão entre sistemas, serviços externos e bancos de dados.", icone: "api" },
  { nome: "Aplicativos desktop", descricao: "Programas para computador com Electron ou Tauri.", icone: "desktop" },
];
