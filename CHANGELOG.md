# Changelog

## 0.3.0 (2026-12-15)

- **Quem sou eu** com o texto e a foto do autor (Cauã Barros), LinkedIn e e-mail de contato.
- Política e termos: o contato agora é o e-mail `barroscgs@gmail.com`.

## 0.2.2 (2026-12-14)

- O link **Objetivo** (menu, rodapé e botão do topo) agora para no fim da cena, com o desenho
  completo (um só mouse e o cursor no tablet), inclusive vindo de outra página. Seções com
  `data-rolar-ate="fim"` fazem isso.

## 0.2.1 (2026-12-14)

- Corrige a rolagem dos links para as seções (menu, rodapé e botões do topo): clicar várias vezes
  fazia o roteador e o Lenis rolarem ao mesmo tempo e a página parava no lugar errado; com a
  seção já na URL, o clique não rolava. Agora um só responsável rola até a seção
  (`app/utils/rolarPara.ts` e `app/router.options.ts`).

## 0.2.0 (2026-12-14)

- Seção **Baixar**: instalador do Windows da última release do app, baixado no build
  (`DESLIZE_GITHUB_TOKEN`), com versão, tamanho, data, SHA-256 e o aviso do SmartScreen.
  Atalho fixo `/windows`. Sem o token, mostra "Em breve".
- QR code da Google Play (apagado com "Em breve" até `loja.publicado` virar `true`).
- "Baixar" no menu, no rodapé e como botão principal do topo.
- Rolagem mais leve: sem a camada de grão em tela cheia, sem o blur gigante atrás do tablet,
  cabeçalho com menos desfoque, grade do topo a 12 quadros por segundo e laço do topo parado
  fora da tela.

## 0.1.0 (2026-12-14)

Primeira versão do site.

- Página inicial com Início, Objetivo, Recursos, O app, Como funciona, Quem sou eu e Privacidade.
- Desenhos em linha fina (SVG) animados com GSAP: o cursor atravessando do monitor para o tablet
  no topo, e a história "dois teclados e dois mouses → um mouse só" presa à rolagem no Objetivo.
- Moldura de tablet com as capturas reais do app trocando conforme a rolagem.
- `/privacidade` e `/termos` em Markdown (`@nuxt/content`), com o texto do app.
- Respeita "reduzir movimento": sem rolagem suave e com as cenas paradas.
- Site estático (`nuxt generate`) pronto para a Cloudflare Pages em `deslize-app.pages.dev`.
- "Quem sou eu" com texto provisório.
