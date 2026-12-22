# Guia de publicação — GitHub + Vercel

Visão geral: **seu computador → GitHub (guarda o código) → Vercel (coloca o site no ar)**.
Depois de configurado, cada `git push` atualiza o site sozinho em 1–2 minutos.

---

## 0. Antes de começar (checklist)

- [x] Link do GitHub em `src/config/site.ts` (`https://github.com/car-leticia`).
- [ ] Revisar textos e trocar ou remover os 2 "Projeto de exemplo" em `src/content/projetos.ts` (ou deixar, já aparecem marcados como demonstração).
- [ ] Rodar `npm run build` e confirmar que termina sem erro.
- [ ] Ter uma conta **pessoal** no GitHub (não a da empresa).

> **Computador da empresa:** configure a identidade do Git **só neste projeto** (passo 1), sem `--global`, para não mexer nas configurações de trabalho. Se possível, faça a primeira publicação no seu computador pessoal. Ao terminar, você pode remover o login pessoal do GitHub em *Gerenciador de Credenciais do Windows*.

---

## 1. Git: preparar o projeto

No terminal, dentro da pasta `portfolio`:

```bash
git init -b main
git config user.name "Letícia Alves"
git config user.email "SEU-EMAIL-PESSOAL"
git add .
git status          # confira: NÃO pode aparecer .env.local nem node_modules
git commit -m "Primeira versão do portfólio"
```

O `.gitignore` já impede que `node_modules`, `.next` e `.env.local` sejam enviados.

## 2. GitHub: criar o repositório e enviar

1. Entre em https://github.com/new.
2. Nome: `portfolio` (ou `leticia-alves`). Visibilidade: **Public** (recrutadores podem ver o código — conta pontos). Não marque README nem .gitignore.
3. Clique em **Create repository** e rode os comandos que o GitHub mostra:

```bash
git remote add origin https://github.com/car-leticia/portfolio.git
git push -u origin main
```

Na primeira vez abre uma janela para entrar na sua conta GitHub.

## 3. Vercel: colocar no ar

1. Entre em https://vercel.com e clique em **Sign up → Continue with GitHub** (use a conta pessoal). Plano **Hobby** (gratuito; é para uso pessoal, não comercial — um portfólio pessoal se encaixa).
2. **Add New… → Project**, escolha o repositório `portfolio` e clique em **Import**.
3. A Vercel detecta Next.js sozinha. Não precisa mudar nada de build.
4. Abra **Environment Variables** e adicione (veja o passo 4):
   - `NEXT_PUBLIC_SITE_URL` = `https://portfolio-car-leticia.vercel.app` (pode ajustar depois)
5. Clique em **Deploy**. Em 1–2 minutos o site está em um endereço `.vercel.app`.
6. Depois do primeiro deploy, confira o endereço real em **Settings → Domains** e, se for diferente, atualize `NEXT_PUBLIC_SITE_URL` e faça **Redeploy**.

## 4. Variáveis de ambiente

Em **Project → Settings → Environment Variables**:

| Variável | Para quê | Exemplo |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Endereço oficial do site (Google, imagem de compartilhamento, sitemap) | `https://leticiaalves.com.br` |
| `RESEND_API_KEY` | Envio do formulário por e-mail | `re_...` (segredo) |
| `CONTATO_DESTINO` | E-mail que recebe as mensagens | seu e-mail |
| `CONTATO_REMETENTE` | Remetente dos e-mails | `Portfólio L.A <onboarding@resend.dev>` |

Toda vez que mudar uma variável, faça **Deployments → ⋯ → Redeploy** para valer.

### Ativar o formulário (Resend)

Sem `RESEND_API_KEY`, o site funciona normalmente, mas o formulário mostra um aviso de indisponível (o WhatsApp e o e-mail continuam funcionando).

1. Crie conta gratuita em https://resend.com **com o mesmo e-mail** que vai receber as mensagens.
2. **API Keys → Create API Key** → copie a chave (começa com `re_`). Ela é um segredo: só na Vercel, nunca no código.
3. Coloque `RESEND_API_KEY` e `CONTATO_DESTINO` na Vercel e faça Redeploy.
4. Teste enviando uma mensagem pelo site.

Enquanto você não tiver domínio próprio, o remetente `onboarding@resend.dev` só consegue enviar para o e-mail da sua conta Resend — que é exatamente o que precisamos. Com domínio próprio, verifique-o no Resend e troque o remetente para algo como `contato@seudominio.com.br`.

## 5. Atualizar o site depois

```bash
git add .
git commit -m "Descreva o que mudou"
git push
```

A Vercel publica sozinha. Dica: antes do push, rode `npm run build` para pegar erros no seu computador. Se um deploy der errado, em **Deployments** dá para voltar para uma versão anterior (**Promote to Production** / **Instant Rollback**).

## 6. Domínio próprio (opcional, depois)

1. Compre o domínio:
   - `.com.br` → https://registro.br (exige CPF; custo anual baixo — confira o preço atual no site).
   - `.com` / `.dev` → registradores como Cloudflare, Namecheap ou na própria Vercel.
2. Na Vercel: **Settings → Domains → Add** e digite o domínio (ex.: `leticiaalves.com.br`). Adicione também a versão `www`.
3. A Vercel mostra quais registros DNS criar (normalmente um registro **A** para o domínio e um **CNAME** para o `www`). Copie **exatamente os valores que ela mostrar** no painel do registrador (no Registro.br: *Editar zona DNS*).
4. Aguarde a propagação (de minutos a algumas horas). O HTTPS é ativado automaticamente.
5. Atualize `NEXT_PUBLIC_SITE_URL` para o domínio novo e faça Redeploy.

## 7. Depois de publicado

- Teste no celular: menu, tema claro/escuro, botão do WhatsApp, formulário.
- Compartilhe o link no WhatsApp para ver a imagem de prévia.
- Coloque o link no LinkedIn (seção *Destaques* e *Informações de contato*), no GitHub (perfil) e no currículo.
- Opcional: cadastre o site no Google Search Console (https://search.google.com/search-console) e envie o `sitemap.xml`.

## Problemas comuns

| Sintoma | Causa provável |
|---|---|
| Deploy falhou na Vercel | Rode `npm run build` localmente e corrija o erro mostrado |
| Formulário diz "indisponível" | Falta `RESEND_API_KEY` ou faltou o Redeploy |
| Prévia no WhatsApp com endereço errado | `NEXT_PUBLIC_SITE_URL` errado; corrija e faça Redeploy (o WhatsApp guarda cache por um tempo) |
| `git push` pede senha e recusa | Use o login pela janela do navegador, não a senha da conta |
