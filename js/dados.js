// dados.js — dados fixos da loja (PRONTO)
// As listas são paralelas: a posição 0 de produtos tem o preço da posição 0 de precos.

const produtos = ["Clássico — 300 ml", "Beijo Roxo — 500 ml", "Choco Lyps — 500 ml", "Monte seu açaí — 500 ml"];

const precos = [14, 22, 25, 22];

const adicionais = ["Banana", "Morango", "Granola", "Leite em pó", "Leite condensado", "Paçoca", "Creme de avelã", "Coco ralado"];

// Cada adicional além do limite grátis custa R$ 2.
const precoExtra = 2;

const limiteGratis = 4;

// Recebe a lista de 0 e 1 da montagem e devolve o texto com os adicionais escolhidos.
function descreverAdicionais(escolhas) {
    let texto = "";
    for (let i = 0; i < escolhas.length; i++) {
        if (escolhas[i] === 1) {
            if (texto !== "") {
                texto += ", ";
            }
            texto += adicionais[i];
        }
    }
    if (texto === "") {
        return "Sem adicionais.";
    }
    return "Adicionais: " + texto + ".";
}

export {
    produtos,
    precos,
    adicionais,
    precoExtra,
    limiteGratis,
    descreverAdicionais
};
