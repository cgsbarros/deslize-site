---
title: Política de privacidade
description: "Que dados o Deslize usa, para quê e para onde vão. Resumo: nada é coletado."
atualizado: 17/12/2026
---


O Deslize é um cliente do Deskflow/Barrier para Android: ele recebe o mouse, o teclado e o
clipboard de um computador da sua rede e os aplica no aparelho, seja um tablet ou um celular. Esta política explica que dados o
app usa e para quê.

## Resumo

- O Deslize **não coleta nem vende** dados por conta própria.
- Não há conta, anúncios, análise de uso (analytics) nem relatório de falhas automático.
- Tudo o que o app troca vai só para o computador que **você** configurou (o servidor Deskflow).
- A única coisa que vai para o desenvolvedor é um **relato de bug que você mesmo envia**, pelo botão
  Relatar um bug, depois de ver o que vai junto (veja abaixo).

## Dados que o app usa

| Dado | Para quê | Para onde vai |
|---|---|---|
| Endereço e porta do servidor, nome do aparelho, lista de servidores usados | Conectar ao seu computador | Fica só no aparelho |
| Certificado TLS do aparelho e fingerprints dos servidores aceitos | Conexão criptografada e confiança no servidor | Fica só no aparelho; o fingerprint é mostrado ao servidor, como no Deskflow |
| Movimentos do mouse e teclas digitadas no computador | Aplicar no aparelho | Chegam do seu computador; não são gravados |
| Texto selecionado num campo, só quando você aperta Ctrl+C ou Ctrl+X no computador | Copiar do aparelho para o computador | Só para o seu computador |
| Recorte de uma captura de tela, só quando você aperta Print Screen no computador e escolhe a área | Copiar um print do aparelho | Área de transferência do aparelho e do seu computador |
| Clipboard (texto, HTML e imagens) | Copiar e colar entre o computador e o aparelho | Só entre o aparelho e o seu computador, enquanto conectado |
| Preferências (roda do mouse, teclado da tela) | Lembrar as suas escolhas | Fica só no aparelho |

O app não pede localização, contatos, câmera, microfone nem arquivos.

## Permissões

- **Internet e estado da rede**: conectar ao seu computador (programa Deslize, Deskflow ou Barrier) e reconectar quando a
  rede volta.
- **Notificações e serviço em primeiro plano (dispositivo conectado)**: manter a conexão ativa com
  o app em segundo plano e mostrar que ela está ativa.
- **Sobrepor a outros apps**: desenhar a seta do mouse por cima dos outros apps.
- **Acender a tela**: acender o aparelho quando chega input do computador.

## Serviço de acessibilidade

O Deslize usa o serviço de acessibilidade do Android para que o mouse e o teclado do seu
computador controlem o aparelho: movimentos e cliques viram toques e gestos, e o que você digita
vai para o campo de texto com foco. Quem liga o serviço é você, nas configurações do Android, depois
de ler o aviso dentro do app e tocar em "Concordo".

- O serviço **não lê o conteúdo da tela** e não recebe os eventos dos outros apps.
- Ele só lê o texto que você selecionar num campo e copiar pelo computador
  (Ctrl+C ou Ctrl+X). Esse texto vai só para o seu computador, para você colar lá.
- Quando você aperta Print Screen no computador, o serviço tira uma captura da tela do aparelho.
  Você escolhe a área, e só esse recorte vai para a área de transferência do aparelho e do seu
  computador. A captura inteira não é guardada nem enviada.
- Nada é enviado ao desenvolvedor nem a terceiros, e nada é gravado.
- Você pode desligar o serviço a qualquer momento em Configurações › Acessibilidade.

## Relato de bug

O botão Relatar um bug (o inseto no canto da tela) abre um formulário. Nada é enviado até você
tocar em **Enviar**, e o formulário mostra antes tudo o que vai junto:

| Dado | Obrigatório? |
|---|---|
| O texto que você escreveu em "O que aconteceu?" | Sim |
| Modelo do aparelho, versão da ROM e do Android, versão do app e modo de controle | Sim |
| As últimas linhas do registro do app (conexão, erros; não têm o que você digita nem o que copia) | Não: dá para desmarcar |
| Um print que você escolher da galeria | Não |

O relato vai por conexão criptografada (HTTPS) para um serviço do desenvolvedor na Cloudflare, que o
grava num banco de dados do desenvolvedor no Notion. Ele é usado só para encontrar e corrigir o
problema. Não pedimos nome nem e-mail; se você escrever algum dado pessoal no texto ou no print, ele
vai junto. O endereço IP é usado pela Cloudflare só para limitar envios seguidos e não é gravado no
relato. Para pedir que um relato seja apagado, escreva para o contato abaixo dizendo a data e o que
você escreveu. Os relatos são apagados quando o problema é resolvido ou, no máximo, em 1 ano.

## Retenção e exclusão

Os dados ficam no armazenamento privado do app. Desinstalar o app ou limpar os dados dele nas
Configurações do Android apaga tudo. As imagens recebidas do clipboard ficam no cache do app e
podem ser apagadas a qualquer momento pelo sistema.

## Crianças

O app não é direcionado a crianças e só recebe os relatos de bug que a própria pessoa decide enviar.

## Contato

Dúvidas sobre esta política: escreva para [barroscgs@gmail.com](mailto:barroscgs@gmail.com), o mesmo e-mail de contato da ficha do app na Google Play.
