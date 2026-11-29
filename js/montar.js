import { precos, adicionais, descreverAdicionais } from "./dados.js";
import { contarAdicionais, calcularExtras, mostrarValor } from "./calculos.js";
import { adicionarItem } from "./armazenamento.js";
import { iniciarCabecalho, atualizarContagem } from "./comum.js";

function iniciarMontagem() {
    const mensagemMontagem = document.querySelector("#mensagem-montagem");
    let escolhas = [0, 0, 0, 0, 0, 0, 0, 0];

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
                botao.textContent = adicionais[i] + " — Remover";
                botao.style.backgroundColor = "#65074f";
            } else {
                botao.textContent = adicionais[i] + " — Adicionar";
                botao.style.backgroundColor = "#695966";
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
    document.querySelector("#adicionar-montado").addEventListener("click", function() {
        try {
            adicionarItem(3, escolhas);
            atualizarContagem();
            mensagemMontagem.textContent = "Seu açaí foi adicionado ao carrinho!";
            escolhas = [0, 0, 0, 0, 0, 0, 0, 0];
            atualizarMontagem();
        } catch (erro) {
            mensagemMontagem.textContent = erro;
        }
    });
    atualizarMontagem();
}

iniciarCabecalho(1);
iniciarMontagem();
