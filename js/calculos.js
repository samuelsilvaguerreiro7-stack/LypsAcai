import { precos, precoExtra, limiteGratis, descontoMinimo, descontoPorcentagem } from "./dados.js";

function calcularSubtotal(preco, quantidade) {
    return preco * quantidade;
}

function mostrarValor(valor) {
    return "R$ " + valor + ",00";
}

function contarAdicionais(escolhas) {
    let quantidade = 0;
    for (let i = 0; i < escolhas.length; i++) {
        quantidade += escolhas[i];
    }
    return quantidade;
}

function calcularExtras(escolhas) {
    const quantidade = contarAdicionais(escolhas);
    if (quantidade > limiteGratis) {
        return (quantidade - limiteGratis) * precoExtra;
    }
    return 0;
}

function precoDoItem(item) {
    return precos[item.produto] + calcularExtras(item.adicionais);
}

function calcularTotal(itens) {
    let total = 0;
    for (let i = 0; i < itens.length; i++) {
        total += calcularSubtotal(precoDoItem(itens[i]), itens[i].quantidade);
    }
    return total;
}

function calcularDesconto(total) {
    if (total >= descontoMinimo) {
        return Math.floor(total * descontoPorcentagem / 100);
    }
    return 0;
}

function calcularTotalFinal(itens) {
    const total = calcularTotal(itens);
    return total - calcularDesconto(total);
}

export {
    calcularSubtotal,
    mostrarValor,
    contarAdicionais,
    calcularExtras,
    precoDoItem,
    calcularTotal,
    calcularDesconto,
    calcularTotalFinal
};
