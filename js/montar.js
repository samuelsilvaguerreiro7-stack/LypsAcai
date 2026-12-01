// montar.js — monte seu açaí (EM ANDAMENTO)
// Pronto: escolher e tirar adicionais e ver o preço. Falta: colocar o copo no carrinho.
import { precos, adicionais, descreverAdicionais } from "./dados.js";
import { contarAdicionais, calcularExtras, mostrarValor } from "./calculos.js";
import { iniciarCabecalho } from "./comum.js";

function iniciarMontagem() {
    const mensagemMontagem = document.querySelector("#mensagem-montagem");
    // Uma posição para cada adicional: 1 = escolhido, 0 = não escolhido.
    let escolhas = [0, 0, 0, 0, 0, 0, 0, 0];

    // Reescreve o resumo, a contagem, os valores e o texto dos 8 botões.
    function atualizarMontagem() {
        document.querySelector("#escolhas-resumo").textContent = descreverAdicionais(escolhas);
        const quantidade = contarAdicionais(escolhas);
        const extras = calcularExtras(escolhas);
        document.querySelector("#contagem-adicionais").textContent = quantidade + " de 8 adicionais selecionados. Até 4 grátis por copo.";
        document.querySelector("#valor-extras").textContent = "Adicionais extras: " + mostrarValor(extras);
        document.querySelector("#valor-montagem").textContent = "Seu copo: " + mostrarValor(precos[3] + extras);
        for (let i = 0; i < adicionais.length; i++) {
            const botao = document.querySelector("#extra-" + i);
            if (escolhas[i] === 1) {
                botao.textContent = "✓ " + adicionais[i] + " — Remover";
            } else {
                botao.textContent = adicionais[i] + " — Adicionar";
            }
        }
    }

    for (let i = 0; i < adicionais.length; i++) {
        document.querySelector("#extra-" + i).addEventListener("click", function() {
            if (escolhas[i] === 0) {
                escolhas[i] = 1;
            } else {
                escolhas[i] = 0;
            }
            mensagemMontagem.textContent = "";
            atualizarMontagem();
        });
    }
    // TODO (pendência 1): botão "Adicionar ao carrinho" (#adicionar-montado)
    // Ao clicar: adicionarItem(3, escolhas), atualizarContagem(), mostrar a mensagem
    // "Seu açaí foi adicionado ao carrinho!" em mensagemMontagem e zerar as escolhas.
    atualizarMontagem();
}

iniciarCabecalho();
iniciarMontagem();
