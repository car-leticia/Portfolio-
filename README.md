# Portfólio — Letícia Alves | L.A Creative Developer

Site pessoal feito com Next.js, React, TypeScript, Tailwind CSS e Motion. Tema escuro e claro, responsivo, acessível e com SEO básico.

## Rodar no computador

```bash
npm install
npm run dev -- -p 3456
```

Abra http://localhost:3456. A porta 3456 é usada porque a 3000 pode estar ocupada por outro projeto.

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, frase, cidade, contatos (e-mail, WhatsApp, LinkedIn, GitHub), foto | `src/config/site.ts` |
| Texto "Sobre mim" e trajetória | `src/content/sobre.ts` |
| Tecnologias | `src/content/habilidades.ts` |
| Projetos | `src/content/projetos.ts` |
| Serviços | `src/content/servicos.ts` |
| Cores dos temas, fundo e animações | `src/app/globals.css` |
| Seções e componentes visuais | `src/components/` |
| Envio do formulário de contato | `src/app/api/contato/route.ts` |

**Foto:** coloque o arquivo em `public/` (ex.: `public/leticia.jpg`) e preencha `foto: "/leticia.jpg"` em `src/config/site.ts`.

## Verificar antes de publicar

```bash
npx tsc --noEmit   # tipos
npm run lint       # padrões de código
npm run build      # build de produção
```

## Variáveis de ambiente

Veja `.env.example`. Para testar localmente, copie para `.env.local` (esse arquivo nunca vai para o GitHub).

## Publicar

Passo a passo completo em [GUIA-PUBLICACAO.md](GUIA-PUBLICACAO.md).

## Cópia em HTML único (para mostrar sem servidor)

```bash
npm run build
npx next start -p 3457
python scripts/gerar-html-unico.py http://localhost:3457 "../portfolio-leticia-alves.html"
```
