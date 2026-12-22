"""
Gera um arquivo HTML único (sem dependências) com a cópia da página, para mostrar a outras pessoas.

Como usar:
  1. npm run build
  2. npx next start -p 3457      (em outro terminal)
  3. python scripts/gerar-html-unico.py http://localhost:3457 ../portfolio-leticia-alves.html

O que o script faz:
  - baixa o HTML já renderizado da página;
  - coloca o CSS e as fontes dentro do arquivo;
  - remove o JavaScript do Next.js (que não funciona fora do servidor);
  - adiciona um JavaScript pequeno para o menu do celular, as janelas de projeto e o formulário.
"""

import base64
import re
import sys
import urllib.request
from urllib.parse import urljoin

base = sys.argv[1].rstrip("/")
saida = sys.argv[2]


def baixar(url: str) -> bytes:
    with urllib.request.urlopen(url) as r:
        return r.read()


html = baixar(base + "/").decode("utf-8")

# 1. CSS: troca cada <link rel="stylesheet"> pelo conteúdo, com as fontes embutidas.
def css_embutido(m: re.Match) -> str:
    href = m.group(1)
    css = baixar(base + href).decode("utf-8")

    endereco_css = urljoin(base + "/", href)

    def fonte(f: re.Match) -> str:
        caminho = f.group(1).strip("'\"")
        if caminho.startswith(("data:", "#")):
            return f.group(0)
        tipo = "font/woff2" if caminho.endswith(".woff2") else "font/woff"
        # Os caminhos no CSS são relativos ao próprio arquivo CSS (ex.: ../media/fonte.woff2).
        dados = base64.b64encode(baixar(urljoin(endereco_css, caminho))).decode()
        return f"url(data:{tipo};base64,{dados})"

    css = re.sub(r"url\(([^)]+\.woff2?)\)", fonte, css)
    return f"<style>{css}</style>"


html = re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*/?>', css_embutido, html)

# 2. Remove os scripts e pré-carregamentos do Next.js.
html = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.S)
html = re.sub(r'<link rel="(preload|modulepreload)"[^>]*/?>', "", html)

# 3. Elementos que o Motion começa invisíveis (esperando o JavaScript): deixa visíveis.
html = re.sub(r'style="opacity:0;?([^"]*)"', lambda m: f'style="{m.group(1)}"' if m.group(1) else "", html)

# 4. Ícone da aba embutido.
icone = baixar(base + "/icon.svg")
html = re.sub(r'<link rel="icon"[^>]*/?>', "", html)
html = html.replace("</head>", f'<link rel="icon" href="data:image/svg+xml;base64,{base64.b64encode(icone).decode()}"></head>')

# Descrição da página (usada por buscadores e por alguns visualizadores).
html = html.replace("</title>", '</title><meta name="claude:search" content="Portfólio de uma desenvolvedora web com visual escuro e futurista, em roxo, azul e rosa. Apresenta quem ela é, trajetória, projetos, tecnologias, serviços e formulário de contato. Página pessoal de apresentação profissional, no estilo de um site de portfólio de creative developer.">', 1)

# 5. JavaScript simples para as partes interativas.
script = """
<script>
(function () {
  // Janelas de detalhes dos projetos
  document.querySelectorAll('article').forEach(function (card) {
    var janela = card.querySelector('dialog');
    if (!janela) return;
    card.querySelectorAll('button').forEach(function (b) {
      if (b.textContent.indexOf('Ver detalhes') > -1) b.addEventListener('click', function () { janela.showModal(); });
    });
    var fechar = janela.querySelector('[aria-label="Fechar detalhes"]');
    if (fechar) fechar.addEventListener('click', function () { janela.close(); });
    janela.addEventListener('click', function (e) { if (e.target === janela) janela.close(); });
  });

  // Botão de tema claro/escuro (a escolha fica salva neste navegador)
  var tema = document.querySelector('[aria-label="Usar tema claro"], [aria-label="Usar tema escuro"]');
  if (tema) {
    var sol = tema.innerHTML;
    var lua = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>';
    function aplicar(claro) {
      var raiz = document.documentElement;
      raiz.classList.add('trocando-tema');
      raiz.classList.toggle('claro', claro);
      void raiz.offsetHeight;
      setTimeout(function () { raiz.classList.remove('trocando-tema'); }, 50);
      var rotulo = claro ? 'Usar tema escuro' : 'Usar tema claro';
      tema.setAttribute('aria-label', rotulo);
      tema.setAttribute('title', rotulo);
      tema.innerHTML = claro ? lua : sol;
    }
    try { if (localStorage.getItem('tema') === 'claro') aplicar(true); } catch (e) {}
    tema.addEventListener('click', function () {
      var claro = !document.documentElement.classList.contains('claro');
      aplicar(claro);
      try { localStorage.setItem('tema', claro ? 'claro' : 'escuro'); } catch (e) {}
    });
  }

  // Menu do celular
  var botao = document.querySelector('[aria-controls="menu-mobile"]');
  var desktop = document.querySelector('header nav ul');
  if (botao && desktop) {
    var painel = document.createElement('nav');
    painel.id = 'menu-mobile';
    painel.setAttribute('aria-label', 'Seções');
    painel.hidden = true;
    painel.className = 'absolute inset-x-0 top-[calc(100%+8px)] rounded-3xl border border-white/10 bg-midnight px-5 py-4 shadow-[0_24px_48px_-12px_rgba(0,0,0,.6)]';
    var lista = desktop.cloneNode(true);
    lista.className = 'flex flex-col';
    lista.querySelectorAll('a').forEach(function (a) {
      a.className = 'flex items-center gap-3 py-3 font-display text-xl';
      a.addEventListener('click', function () { alternar(false); });
    });
    painel.appendChild(lista);
    botao.parentElement.appendChild(painel);
    var icone = botao.innerHTML;
    var x = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
    function alternar(abrir) {
      painel.hidden = !abrir;
      botao.setAttribute('aria-expanded', abrir);
      botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
      botao.innerHTML = abrir ? x : icone;
    }
    botao.addEventListener('click', function () { alternar(painel.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') alternar(false); });
  }

  // Formulário: nesta cópia não há servidor para enviar a mensagem.
  var form = document.querySelector('#contato form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('[role="status"]');
      if (status) status.innerHTML = '<span style="color:#ffd27a">Esta é uma cópia de demonstração: o formulário não envia mensagens. Fale comigo pelo WhatsApp ou e-mail.</span>';
    });
  }
})();
</script>
"""
html = html.replace("</body>", script + "</body>")

with open(saida, "w", encoding="utf-8") as f:
    f.write(html)

print(f"Arquivo gerado: {saida} ({len(html) // 1024} KB)")
