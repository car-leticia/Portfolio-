// Dados gerais do site. Edite aqui sem mexer nos componentes.

export const site = {
  // Endereço do site publicado. Defina NEXT_PUBLIC_SITE_URL na Vercel (ex.: https://leticiaalves.dev).
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  nome: "Letícia Alves",
  assinatura: "Creative Developer",
  cidade: "Araçatuba, SP",
  disponibilidade: "Disponível para freelas e trabalho remoto",
  titulo: "Transformando ideias em experiências digitais.",
  apresentacao:
    "Sou Letícia Alves, desenvolvedora web interessada em criar soluções digitais que unem tecnologia, funcionalidade e identidade visual.",

  // Quando tiver sua foto, coloque o arquivo em public/ e informe o caminho, por exemplo: "/foto-leticia.jpg"
  foto: null as string | null,

  contato: {
    email: "leticiaa.ccar@gmail.com",
    whatsapp: "5518996230444", // só números, com 55 e DDD
    whatsappTexto: "(18) 99623-0444",
    whatsappMensagem: "Olá, Letícia! Vi seu portfólio e gostaria de conversar sobre um projeto.",
    linkedin: "https://linkedin.com/in/leticia-alves-dev",
    github: "https://github.com/car-leticia",
  },
};

export const menu = [
  { href: "#sobre", texto: "Sobre" },
  { href: "#projetos", texto: "Projetos" },
  { href: "#habilidades", texto: "Habilidades" },
  { href: "#servicos", texto: "Serviços" },
  { href: "#contato", texto: "Contato" },
];

export const linkWhatsApp = `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(site.contato.whatsappMensagem)}`;
