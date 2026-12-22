// Regras do formulário de contato. Usadas no navegador (para mostrar erros na hora)
// e no servidor (porque o servidor nunca deve confiar no que chega do navegador).

export type DadosContato = { nome: string; email: string; assunto: string; mensagem: string };
export type ErrosContato = Partial<Record<keyof DadosContato, string>>;

export const limites = { nome: 100, email: 150, assunto: 120, mensagemMin: 10, mensagemMax: 2000 };

const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function limparContato(bruto: Record<string, unknown>): DadosContato {
  const texto = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return { nome: texto(bruto.nome), email: texto(bruto.email), assunto: texto(bruto.assunto), mensagem: texto(bruto.mensagem) };
}

export function validarContato(d: DadosContato): ErrosContato {
  const erros: ErrosContato = {};
  if (!d.nome) erros.nome = "Informe seu nome.";
  else if (d.nome.length > limites.nome) erros.nome = `Use até ${limites.nome} caracteres.`;
  if (!emailValido.test(d.email)) erros.email = "Informe um e-mail válido.";
  else if (d.email.length > limites.email) erros.email = `Use até ${limites.email} caracteres.`;
  if (!d.assunto) erros.assunto = "Informe o assunto.";
  else if (d.assunto.length > limites.assunto) erros.assunto = `Use até ${limites.assunto} caracteres.`;
  if (d.mensagem.length < limites.mensagemMin) erros.mensagem = `Escreva pelo menos ${limites.mensagemMin} caracteres.`;
  else if (d.mensagem.length > limites.mensagemMax) erros.mensagem = `Use até ${limites.mensagemMax} caracteres.`;
  return erros;
}
