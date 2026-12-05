import { produtos } from "./dados.js";
import { adicionarItem, lerCarrinho } from "./armazenamento.js";
import { iniciarCabecalho, atualizarContagem } from "./comum.js";

// Marcador: o botão mostra "Adicionado ✓ (quantidade)" quando o copo já está no carrinho.
function mostrarQuantidades() {
    try {
        const itens = lerCarrinho();
        for (let i = 0; i < 3; i++) {
            let quantidade = 0;
            for (let j = 0; j < itens.length; j++) {
                if (itens[j].produto === i) {
                    quantidade += itens[j].quantidade;
                }
            }
            const botao = document.querySelector("#adicionar-" + i);
            if (quantidade > 0) {
                botao.textContent = "Adicionado ✓ (" + quantidade + ")";
                botao.classList.add("secundario");
            } else {
                botao.textContent = "Adicionar ao carrinho";
                botao.classList.remove("secundario");
            }
        }
    } catch (erro) {
        document.querySelector("#mensagem").textContent = erro;
    }
}

function iniciarCardapio() {
    const mensagem = document.querySelector("#mensagem");
    mostrarQuantidades();
    for (let i = 0; i < 3; i++) {
        document.querySelector("#adicionar-" + i).addEventListener("click", function() {
            try {
                adicionarItem(i, []);
                atualizarContagem();
                mostrarQuantidades();
                mensagem.textContent = produtos[i] + " adicionado ao carrinho!";
            } catch (erro) {
                mensagem.textContent = erro;
            }
        });
    }
}

iniciarCabecalho();
iniciarCardapio();
