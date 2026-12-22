// Projetos exibidos na seção "Projetos".
// Para adicionar um projeto real: copie um bloco, preencha os campos e apague os de demonstração.
// imagem: coloque a captura em public/projetos/ e informe o caminho, por exemplo "/projetos/agenda.png".

export type Projeto = {
  slug: string;
  nome: string;
  resumo: string;
  problema: string;
  solucao: string;
  desafios: string[];
  tecnologias: string[];
  imagem?: string;
  demo?: string;
  github?: string;
  cor: "violeta" | "azul" | "rosa";
  demonstrativo?: boolean; // true = conteúdo de exemplo, aparece com a etiqueta "Demonstração"
};

export const projetos: Projeto[] = [
  {
    slug: "portfolio-la",
    nome: "Portfólio L.A",
    resumo: "Este site: minha apresentação como desenvolvedora, com identidade visual própria, do zero.",
    problema: "Eu precisava de uma vitrine profissional que mostrasse quem sou, o que sei fazer e como falar comigo, sem parecer um currículo comum.",
    solucao: "Um site em Next.js com identidade visual própria, conteúdo separado do layout para facilitar atualizações e formulário de contato.",
    desafios: [
      "Criar uma estética futurista sem prejudicar a leitura.",
      "Fazer animações leves que respeitam quem prefere reduzir movimento.",
      "Funcionar bem do celular ao desktop.",
    ],
    tecnologias: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    github: "", // preencha quando publicar o repositório
    demo: "", // preencha quando o site estiver no ar
    cor: "violeta",
  },
  {
    slug: "demonstracao-1",
    nome: "Projeto de exemplo",
    resumo: "Espaço reservado para um próximo projeto. Substitua este card pelos dados reais.",
    problema: "Descreva aqui o problema que o projeto resolve e para quem.",
    solucao: "Explique a solução que você desenvolveu e como ela funciona.",
    desafios: ["Liste os principais desafios técnicos.", "E como você os resolveu."],
    tecnologias: ["Tecnologia 1", "Tecnologia 2"],
    cor: "azul",
    demonstrativo: true,
  },
  {
    slug: "demonstracao-2",
    nome: "Projeto de exemplo",
    resumo: "Espaço reservado para um próximo projeto. Substitua este card pelos dados reais.",
    problema: "Descreva aqui o problema que o projeto resolve e para quem.",
    solucao: "Explique a solução que você desenvolveu e como ela funciona.",
    desafios: ["Liste os principais desafios técnicos.", "E como você os resolveu."],
    tecnologias: ["Tecnologia 1", "Tecnologia 2"],
    cor: "rosa",
    demonstrativo: true,
  },
];
