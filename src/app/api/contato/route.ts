import { limparContato, validarContato } from "@/lib/validarContato";

// Recebe as mensagens do formulário de contato e envia por e-mail usando a API do Resend.
// Configuração: veja o arquivo .env.example na raiz do projeto.

const escapar = (t: string) => t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let bruto: Record<string, unknown>;
  try {
    bruto = await request.json();
  } catch {
    return Response.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  // Campo invisível para humanos: se vier preenchido, é um robô. Fingimos sucesso e ignoramos.
  if (typeof bruto.site === "string" && bruto.site.trim()) return Response.json({ ok: true });

  const dados = limparContato(bruto);
  const erros = validarContato(dados);
  if (Object.keys(erros).length) return Response.json({ erro: "Revise os campos destacados.", erros }, { status: 400 });

  const chave = process.env.RESEND_API_KEY;
  if (!chave) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contato] RESEND_API_KEY não configurada. Mensagem recebida:", dados);
      return Response.json({ ok: true, aviso: "modo-desenvolvimento" });
    }
    return Response.json({ erro: "O formulário está temporariamente indisponível. Fale comigo pelo WhatsApp ou e-mail." }, { status: 503 });
  }

  const resposta = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTATO_REMETENTE || "Portfólio L.A <onboarding@resend.dev>",
      to: [process.env.CONTATO_DESTINO || "leticiaa.ccar@gmail.com"],
      reply_to: dados.email,
      subject: `[Portfólio] ${dados.assunto}`,
      text: `Nome: ${dados.nome}\nE-mail: ${dados.email}\nAssunto: ${dados.assunto}\n\n${dados.mensagem}`,
      html: `<p><strong>Nome:</strong> ${escapar(dados.nome)}<br><strong>E-mail:</strong> ${escapar(dados.email)}<br><strong>Assunto:</strong> ${escapar(dados.assunto)}</p><p style="white-space:pre-wrap">${escapar(dados.mensagem)}</p>`,
    }),
  });

  if (!resposta.ok) {
    console.error("[contato] Falha no Resend:", resposta.status, await resposta.text());
    return Response.json({ erro: "Não foi possível enviar agora. Tente pelo WhatsApp ou e-mail." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
