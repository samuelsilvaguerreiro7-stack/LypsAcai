import { produtos } from "./dados.js";
import { adicionarItem } from "./armazenamento.js";
import { iniciarCabecalho, atualizarContagem } from "./comum.js";

function iniciarCardapio() {
    const mensagem = document.querySelector("#mensagem");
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

iniciarCabecalho(1);
iniciarCardapio();
