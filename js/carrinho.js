import { produtos, descreverAdicionais } from "./dados.js";
import { calcularTotal, mostrarValor, precoDoItem, calcularSubtotal, calcularExtras } from "./calculos.js";
import { lerCarrinho, salvarCarrinho } from "./armazenamento.js";
import { iniciarCabecalho, atualizarContagem } from "./comum.js";

function iniciarCarrinho() {
    const lista = document.querySelector("#lista");
    const mensagem = document.querySelector("#mensagem");
    const total = document.querySelector("#total");

    function criarBotao(texto, funcao) {
        const botao = document.createElement("button");
        botao.textContent = texto;
        botao.addEventListener("click", funcao);
        return botao;
    }

    function mudarQuantidade(indice, acao) {
        try {
            const itens = lerCarrinho();
            if (acao === "aumentar") {
                itens[indice].quantidade++;
            } else if (acao === "diminuir") {
                itens[indice].quantidade--;
            }
            if (acao === "remover" || itens[indice].quantidade === 0) {
                itens.splice(indice, 1);
            }
            salvarCarrinho(itens);
            atualizarContagem();
            exibirCarrinho();
        } catch (erro) {
            mensagem.textContent = erro;
        }
    }

    function exibirCarrinho() {
        lista.innerHTML = "";
        mensagem.textContent = "";
        try {
            const itens = lerCarrinho();
            total.textContent = "Total: " + mostrarValor(calcularTotal(itens));
            if (itens.length === 0) {
                mensagem.textContent = "Seu carrinho está vazio. Escolha um açaí no cardápio.";
            }
            for (let i = 0; i < itens.length; i++) {
                const item = document.createElement("li");
                const texto = document.createElement("p");
                const preco = precoDoItem(itens[i]);
                texto.textContent = produtos[itens[i].produto] + " | Quantidade: " + itens[i].quantidade + " | Subtotal: " + mostrarValor(calcularSubtotal(preco, itens[i].quantidade));
                item.appendChild(texto);
                if (itens[i].produto === 3) {
                    const detalhes = document.createElement("p");
                    detalhes.textContent = descreverAdicionais(itens[i].adicionais) + " Base: R$ 22,00 + extras: " + mostrarValor(calcularExtras(itens[i].adicionais)) + " = " + mostrarValor(preco) + " por copo.";
                    item.appendChild(detalhes);
                }
                item.appendChild(criarBotao("Aumentar", function() { mudarQuantidade(i, "aumentar"); }));
                item.appendChild(criarBotao("Diminuir", function() { mudarQuantidade(i, "diminuir"); }));
                item.appendChild(criarBotao("Remover", function() { mudarQuantidade(i, "remover"); }));
                lista.appendChild(item);
            }
        } catch (erro) {
            mensagem.textContent = erro;
            total.textContent = "Total indisponível.";
        }
    }
    exibirCarrinho();
}

iniciarCabecalho(2);
iniciarCarrinho();
