# Lyps Açaí: o que já foi feito e o que falta

Versão em andamento (branch `versao-inicial`). O visual está pronto e as páginas já existem; parte do JavaScript ainda falta. Cada pendência tem um comentário `TODO` no arquivo indicado.

## Pronto

- **CSS** (`css/estilo.css`): todo o visual, incluindo a adaptação para celular, tablet e computador.
- **HTML**: as 7 páginas (início, cardápio, monte seu açaí, carrinho, perfil, checkout e pedidos). Só a página de pedidos ainda está sem conteúdo.
- **JavaScript**:
  - `dados.js`: produtos, preços e adicionais.
  - `calculos.js`: subtotal, extras, total e formato R$.
  - `armazenamento.js`: ler, salvar e limpar o carrinho e adicionar itens.
  - `comum.js`: número de itens no menu "Carrinho (n)".
  - `index.js` e `cardapio.js`: os três copos prontos já vão para o carrinho.
  - `montar.js`: escolher os adicionais e ver o preço do copo.
  - `carrinho.js`: listar os itens e mostrar o total.

## Falta fazer

| # | O que falta | Arquivo |
|---|---|---|
| 1 | Botão "Adicionar ao carrinho" do copo montado | `js/montar.js` |
| 2 | Botões Aumentar, Diminuir e Remover no carrinho | `js/carrinho.js` |
| 3 | Perfis: criar (com nome, e-mail e senha), entrar e sair, validando e-mail e senha | `js/armazenamento.js`, `js/perfil.js` |
| 4 | Concluir o pedido: retirada ou entrega, gravar o pedido e gerar o código de 4 números (1001, 1002...) | `js/armazenamento.js`, `js/checkout.js` |
| 5 | Menu mostrar "Meu perfil" quando alguém estiver conectado | `js/comum.js` |
| 6 | Página de pedidos: HTML e lista dos pedidos do perfil | `pedidos.html`, `js/pedidos.js` |

## Ordem sugerida

1 e 2 primeiro (carrinho completo), depois 3 e 5 (perfil), 4 (pedido) e por último 6 (histórico), porque cada uma usa a anterior.
