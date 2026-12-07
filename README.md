# Lyps — Açaí que pinta seus lábios

Projeto acadêmico da disciplina Prática de Programação. Site feito com HTML, CSS e JavaScript puro. Os pedidos, perfis e o carrinho são simulações locais, sem envio à loja.

## Organização

| Página | JavaScript da página | Função |
| --- | --- | --- |
| `index.html` | `js/index.js` | Página inicial e acesso ao cardápio e à montagem |
| `cardapio.html` | `js/cardapio.js` | Produtos e botões de adicionar |
| `montar.html` | `js/montar.js` | Copo de 500 ml e seleção de adicionais |
| `carrinho.html` | `js/carrinho.js` | Quantidades, remoção e total |
| `perfil.html` | `js/perfil.js` | Tela de login: entrar ou criar conta (abas) e sair |
| `checkout.html` | `js/checkout.js` | Retirada na UEG Câmpus Laranjeiras e conclusão do pedido |
| `pedidos.html` | `js/pedidos.js` | Histórico e código de retirada |

O arquivo `css/estilo.css` é compartilhado pelas páginas. A pasta `imagens/` contém a logo, o copo para montagem e os copos Clássico, Beijo Roxo e Choco Lyps. A identidade usa uma boca sorridente com lábios roxos, dentes brancos e interior vermelho. O Choco Lyps contém açaí, creme de avelã, leite em pó e paçoca.

Os arquivos compartilhados são:

- `js/dados.js`: produtos, preços e adicionais.
- `js/calculos.js`: biblioteca própria de cálculos, com `export` e `import`.
- `js/armazenamento.js`: leitura e gravação do carrinho, perfis e pedidos.
- `js/comum.js`: quantidade no carrinho, identificação do perfil e destaque do menu.

Para alterar o conteúdo visual, edite o HTML correspondente. Para alterar uma ação, edite seu JavaScript. Para mudar cores e tamanhos em todas as páginas, edite o CSS compartilhado.

## Executar no computador

1. Extraia o ZIP inteiro e abra a pasta `lyps-acai-projeto` no VS Code.
2. Abra o terminal nessa pasta, onde está o `index.html`.
3. Se o computador tiver Python 3, execute:

```bash
python3 -m http.server 8000
```

4. Abra `http://localhost:8000/index.html` no navegador.
5. Para encerrar o servidor de arquivos, pressione `Ctrl+C` no terminal.

É necessário servir os arquivos por HTTP porque o JavaScript usa módulos. Não abra o HTML apenas com duplo clique. Python serve somente os arquivos estáticos; não há código Python ou backend no projeto. Também é possível usar um servidor local de arquivos já configurado no seu editor.

Não mova o `index.html` sozinho: mantenha as páginas e as pastas `css`, `js` e `imagens` juntas. Não é necessário instalar pacotes JavaScript.

## Como testar

Crie um perfil com nome, e-mail e uma senha de pelo menos 8 caracteres. Para entrar de novo, use o mesmo e-mail e a mesma senha. O perfil fica guardado no navegador (localStorage), sem servidor, então não é uma autenticação segura.

O copo para montagem custa R$ 22,00. Até quatro adicionais são grátis; do quinto em diante, cada adicional custa R$ 2,00. São oito opções, com uma porção de cada. Não há frete nem desconto.

Entre no perfil e, no carrinho, clique em Finalizar pedido para abrir o checkout. Confira o local de retirada (UEG Câmpus Laranjeiras, Rua Prof. Alfredo de Castro, 9175, Parque das Laranjeiras, Goiânia) e conclua. O código aparecerá na confirmação. Use o link Ver meus pedidos ou a aba Pedidos para consultar os detalhes. Na retirada, apresente o código de 4 números, como 4827.

Os códigos são sequenciais apenas neste navegador. O status Recebido — simulação não é atualizado pela loja. Os dados não são compartilhados entre computadores. Ao mudar de endereço, porta ou navegador, os dados antigos podem não aparecer. Limpar os dados do navegador também remove o histórico.

## Trabalho em grupo

Depois que o repositório estiver disponível, cada colega deve baixar ou clonar o projeto completo. Dividam as páginas entre os integrantes e combinem alterações nos arquivos compartilhados. Façam alterações em branches próprias e revisem antes de juntar à branch principal.

Não enviem dados pessoais ou senhas reais ao repositório. O código não contém os dados de teste guardados no navegador.

## Verificação e requisitos

Veja `documentacao/testes.md` para os testes executados e os testes manuais pendentes. Veja `documentacao/conteudos.md` para a relação entre os arquivos e os materiais da disciplina. Esta reorganização mantém o escopo da prévia e não declara que todos os itens da entrega final já estão concluídos.
