const produtos = ["Clássico — 300 ml", "Beijo Roxo — 500 ml", "Choco Lyps — 500 ml", "Monte seu açaí — 500 ml"];

const precos = [14, 22, 25, 22];

const adicionais = ["Banana", "Morango", "Granola", "Leite em pó", "Leite condensado", "Paçoca", "Creme de avelã", "Coco ralado"];

const precoExtra = 2;

const limiteGratis = 4;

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

const descontoMinimo = 50;

const descontoPorcentagem = 10;

export {
    produtos,
    precos,
    adicionais,
    precoExtra,
    limiteGratis,
    descreverAdicionais,
    descontoMinimo,
    descontoPorcentagem
};
