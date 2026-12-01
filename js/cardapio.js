// cardapio.js — botões "Adicionar ao carrinho" dos copos prontos (PRONTO)
import { produtos } from "./dados.js";
import { adicionarItem } from "./armazenamento.js";
import { iniciarCabecalho, atualizarContagem } from "./comum.js";

function iniciarCardapio() {
    const mensagem = document.querySelector("#mensagem");
    // Os botões têm id adicionar-0, adicionar-1 e adicionar-2 (mesma posição da lista produtos).
    for (let i = 0; i < 3; i++) {
        document.querySelector("#adicionar-" + i).addEventListener("click", function() {
            try {
                adicionarItem(i, []);
                atualizarContagem();
                mensagem.textContent = produtos[i] + " adicionado ao carrinho!";
            } catch (erro) {
                mensagem.textContent = erro;
            }
        });
    }
}

iniciarCabecalho();
iniciarCardapio();
