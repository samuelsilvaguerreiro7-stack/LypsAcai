// calculos.js — biblioteca de cálculos (PRONTO)
// Só faz contas; não mexe na página nem no armazenamento.

import { precos, precoExtra, limiteGratis } from "./dados.js";

// Preço de um item vezes a quantidade.
function calcularSubtotal(preco, quantidade) {
    return preco * quantidade;
}

// Formata um número como dinheiro: 22 vira "R$ 22,00".
function mostrarValor(valor) {
    return "R$ " + valor + ",00";
}

// Soma os 1 da lista de escolhas = quantos adicionais foram marcados.
function contarAdicionais(escolhas) {
    let quantidade = 0;
    for (let i = 0; i < escolhas.length; i++) {
        quantidade += escolhas[i];
    }
    return quantidade;
}

// Até 4 adicionais são grátis; cada um a mais custa precoExtra.
function calcularExtras(escolhas) {
    const quantidade = contarAdicionais(escolhas);
    if (quantidade > limiteGratis) {
        return (quantidade - limiteGratis) * precoExtra;
    }
    return 0;
}

// Preço de um copo: preço base + extras (copos prontos não têm extras).
function precoDoItem(item) {
    return precos[item.produto] + calcularExtras(item.adicionais);
}

// Soma os subtotais de todos os itens do carrinho.
function calcularTotal(itens) {
    let total = 0;
    for (let i = 0; i < itens.length; i++) {
        total += calcularSubtotal(precoDoItem(itens[i]), itens[i].quantidade);
    }
    return total;
}

export {
    calcularSubtotal,
    mostrarValor,
    contarAdicionais,
    calcularExtras,
    precoDoItem,
    calcularTotal
};
