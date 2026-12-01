// armazenamento.js — guardar e ler dados no navegador (EM ANDAMENTO)
// Pronto: carrinho (ler, salvar, limpar, adicionar item).
// Falta: perfis e pedidos (veja o TODO no fim do arquivo).

import { produtos, adicionais } from "./dados.js";

// Nome usado para guardar o carrinho no localStorage.
const chave = "lyps-previa-revisada";

// Chaves que serão usadas pelos perfis e pedidos (ainda não usadas).
const chavePerfis = "lyps-perfis";

const chaveSessao = "lyps-perfil-ativo-senha-teste";

const senhaDeTeste = "lyps2026";

const chavePedidos = "lyps-pedidos";

// Lê o carrinho e confere se cada item é válido. Se algo estiver errado, lança um erro.
function lerCarrinho() {
    try {
        const texto = localStorage.getItem(chave);
        if (texto === null) {
            return [];
        }
        let itens = JSON.parse(texto);
        // Carrinho no formato antigo da prévia: [quantidade0, quantidade1, quantidade2].
        if (itens.length === 3 && itens[0] === itens[0] * 1) {
            const antigos = itens;
            itens = [];
            antigos.forEach(function(quantidade, indice) {
                if (quantidade !== quantidade * 1 || quantidade < 0 || quantidade % 1 !== 0) {
                    throw "Quantidade inválida.";
                }
                if (quantidade > 0) {
                    itens.push({produto: indice, quantidade: quantidade, adicionais: []});
                }
            });
        }
        itens.forEach(function(item) {
            if (item.produto !== item.produto * 1 || item.produto < 0 || item.produto >= produtos.length || item.produto % 1 !== 0) {
                throw "Produto inválido.";
            }
            if (item.quantidade !== item.quantidade * 1 || item.quantidade < 1 || item.quantidade % 1 !== 0) {
                throw "Quantidade inválida.";
            }
            if ((item.produto === 3 && item.adicionais.length !== adicionais.length) || (item.produto !== 3 && item.adicionais.length !== 0)) {
                throw "Adicionais inválidos.";
            }
            item.adicionais.forEach(function(escolha) {
                if (escolha !== 0 && escolha !== 1) {
                    throw "Adicional inválido.";
                }
            });
        });
        return itens;
    } catch (erro) {
        throw "Não foi possível ler o carrinho. Os dados podem estar inválidos ou o armazenamento bloqueado.";
    }
}

function salvarCarrinho(itens) {
    try {
        localStorage.setItem(chave, JSON.stringify(itens));
    } catch (erro) {
        throw "Não foi possível salvar o carrinho. Verifique o armazenamento do navegador.";
    }
}

function limparCarrinho() {
    try {
        localStorage.removeItem(chave);
    } catch (erro) {
        throw "Não foi possível limpar o carrinho. O pedido não foi concluído.";
    }
}

// Se já existe um item igual (mesmo produto e mesmos adicionais), soma 1; senão, cria o item.
function adicionarItem(produto, escolhas) {
    const itens = lerCarrinho();
    let encontrado = false;
    for (let i = 0; i < itens.length; i++) {
        if (itens[i].produto === produto && JSON.stringify(itens[i].adicionais) === JSON.stringify(escolhas)) {
            itens[i].quantidade++;
            encontrado = true;
        }
    }
    if (encontrado === false) {
        itens.push({produto: produto, quantidade: 1, adicionais: escolhas});
    }
    salvarCarrinho(itens);
}

// TODO (pendência 3): perfis
// - lerPerfis(): ler a lista de perfis de chavePerfis com JSON.parse (lista vazia se não houver nada).
// - procurarPerfil(perfis, email): devolver o perfil com aquele e-mail, ou null.
// - perfilAtivo(): ler o e-mail guardado em sessionStorage (chaveSessao) e devolver o perfil, ou null.

// TODO (pendência 4): pedidos
// - lerPedidos(): ler a lista de pedidos de chavePedidos.
// - registrarPedido(perfil, itens, forma, recebimento): montar o pedido com código "LYPS-" + número,
//   o total (calcularTotal de calculos.js), salvar a lista e devolver o código.

export {
    chaveSessao,
    chavePerfis,
    senhaDeTeste,
    lerCarrinho,
    salvarCarrinho,
    limparCarrinho,
    adicionarItem
};
