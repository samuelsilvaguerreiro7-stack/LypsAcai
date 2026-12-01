// carrinho.js — página do carrinho (EM ANDAMENTO)
// Pronto: listar os itens e mostrar o total. Falta: mudar quantidade e remover.
import { produtos, descreverAdicionais } from "./dados.js";
import { calcularTotal, mostrarValor, precoDoItem, calcularSubtotal, calcularExtras } from "./calculos.js";
import { lerCarrinho } from "./armazenamento.js";
import { iniciarCabecalho } from "./comum.js";

function iniciarCarrinho() {
    const lista = document.querySelector("#lista");
    const mensagem = document.querySelector("#mensagem");
    const total = document.querySelector("#total");

    // TODO (pendência 2): botões Aumentar, Diminuir e Remover
    // - criarBotao(texto, funcao): criar um <button>, colocar o texto e ligar o clique.
    // - mudarQuantidade(indice, acao): ler o carrinho, somar ou tirar 1 (ou remover com splice),
    //   salvar, chamar atualizarContagem() e exibirCarrinho() de novo.

    // Mostra cada item do carrinho como um <li> e escreve o total.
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
                // TODO: colocar aqui os três botões de cada item.
                lista.appendChild(item);
            }
        } catch (erro) {
            mensagem.textContent = erro;
            total.textContent = "Total indisponível.";
        }
    }
    exibirCarrinho();
}

iniciarCabecalho();
iniciarCarrinho();
