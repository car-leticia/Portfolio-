// Conteúdo da seção "Sobre mim". Edite os textos e a trajetória aqui.

export const sobre = {
  etiqueta: "About",
  titulo: "Sobre mim",
  paragrafos: [
    "Sou formada em Sistemas para Internet e estou em constante evolução na área de desenvolvimento de software. Tenho interesse em desenvolvimento web, arquitetura de sistemas, APIs e criação de soluções digitais.",
    "Gosto de entender como as aplicações funcionam, explorar novas tecnologias e transformar ideias em projetos funcionais.",
  ],
  interesses: ["Desenvolvimento web", "Arquitetura de sistemas", "APIs", "Soluções digitais"],
};

export type Marco = {
  periodo: string;
  titulo: string;
  local: string;
  descricao: string;
  tipo: "trabalho" | "formacao";
};

// Do mais recente para o mais antigo.
export const trajetoria: Marco[] = [
  {
    periodo: "2025 — atual",
    titulo: "Programadora Web (Full Stack)",
    local: "Netbil Educacional",
    descricao: "Desenvolvimento de portais, painéis administrativos, APIs e aplicativos desktop.",
    tipo: "trabalho",
  },
  {
    periodo: "Concluído em 2026",
    titulo: "Tecnóloga em Sistemas para Internet",
    local: "UniCesumar · iniciado no IFSP",
    descricao: "Formação em desenvolvimento web, bancos de dados e engenharia de software.",
    tipo: "formacao",
  },
  {
    periodo: "2022 — 2025",
    titulo: "Técnica de Informática",
    local: "Netbil Educacional",
    descricao: "Suporte técnico e criação de jogos educacionais interativos.",
    tipo: "trabalho",
  },
  {
    periodo: "2021 — 2022",
    titulo: "Estagiária em Suporte Web e Desenvolvimento",
    local: "Netbil Educacional",
    descricao: "Atendimento aos usuários das plataformas web e primeiras atividades interativas.",
    tipo: "trabalho",
  },
];
