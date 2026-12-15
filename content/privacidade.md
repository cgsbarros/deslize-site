---
title: Política de privacidade
description: "Que dados o Deslize usa, para quê e para onde vão. Resumo: nada é coletado."
atualizado: 15/12/2026
---


O Deslize é um cliente do Deskflow/Barrier para Android: ele recebe o mouse, o teclado e o
clipboard de um computador da sua rede e os aplica no aparelho. Esta política explica que dados o
app usa e para quê.

## Resumo

- O Deslize **não coleta, não vende e não envia** dados para o desenvolvedor nem para terceiros.
- Não há conta, anúncios, análise de uso (analytics) nem relatório de falhas enviado pela rede.
- Tudo o que o app troca vai só para o computador que **você** configurou (o servidor Deskflow).

## Dados que o app usa

| Dado | Para quê | Para onde vai |
|---|---|---|
| Endereço e porta do servidor, nome do aparelho, lista de servidores usados | Conectar ao seu computador | Fica só no aparelho |
| Certificado TLS do aparelho e fingerprints dos servidores aceitos | Conexão criptografada e confiança no servidor | Fica só no aparelho; o fingerprint é mostrado ao servidor, como no Deskflow |
| Movimentos do mouse e teclas digitadas no computador | Aplicar no aparelho | Chegam do seu computador; não são gravados |
| Texto selecionado num campo, só quando você aperta Ctrl+C ou Ctrl+X no computador | Copiar do aparelho para o computador | Só para o seu computador |
| Recorte de uma captura de tela, só quando você aperta Print Screen no computador e escolhe a área | Copiar um print do aparelho | Área de transferência do aparelho e do seu computador |
| Clipboard (texto, HTML e imagens) | Copiar e colar entre o computador e o aparelho | Só entre o aparelho e o seu computador, enquanto conectado |
| Chave de pareamento da depuração sem fio | Iniciar o servidor de input no próprio aparelho | Fica só no aparelho |
| Preferências (roda do mouse, tipo de cursor) | Lembrar as suas escolhas | Fica só no aparelho |

O app não pede localização, contatos, câmera, microfone nem arquivos.

## Permissões

- **Internet e estado da rede**: conectar ao seu computador (programa Deslize, Deskflow ou Barrier) e reconectar quando a
  rede volta.
- **Notificações e serviço em primeiro plano (dispositivo conectado)**: manter a conexão ativa com
  o app em segundo plano e mostrar que ela está ativa.
- **Sobrepor a outros apps**: desenhar a seta do mouse por cima dos outros apps.
- **Acender a tela**: acender o aparelho quando chega input do computador.
- **Multicast de Wi-Fi**: encontrar a depuração sem fio do próprio aparelho na rede local.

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

## Depuração sem fio (Modo avançado, opcional)

Para recursos extras (a seta do mouse do próprio Android e o teclado físico), o Android exige
permissões que só a depuração (ADB) tem. Se você ligar o Modo avançado, o Deslize
pareia com a depuração sem fio **do próprio aparelho** e inicia um pequeno servidor local que só
aceita conexões do app (127.0.0.1, com segredo). Nada disso fica acessível a outros aparelhos.

## Retenção e exclusão

Os dados ficam no armazenamento privado do app. Desinstalar o app ou limpar os dados dele nas
Configurações do Android apaga tudo. As imagens recebidas do clipboard ficam no cache do app e
podem ser apagadas a qualquer momento pelo sistema.

## Crianças

O app não é direcionado a crianças e não coleta dados de ninguém.

## Contato

Dúvidas sobre esta política: escreva para [barroscgs@gmail.com](mailto:barroscgs@gmail.com), o mesmo e-mail de contato da ficha do app na Google Play.
