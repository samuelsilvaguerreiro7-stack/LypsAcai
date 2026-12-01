// comum.js — menu usado em todas as páginas (EM ANDAMENTO)
import { lerCarrinho } from "./armazenamento.js";

// Escreve "Carrinho (n)" no menu, somando as quantidades de todos os itens.
function atualizarContagem() {
    try {
        const itens = lerCarrinho();
        let quantidade = 0;
        for (let i = 0; i < itens.length; i++) { quantidade += itens[i].quantidade; }
        document.querySelector("#menu-2").textContent = "Carrinho (" + quantidade + ")";
    } catch (erro) {
        document.querySelector("#menu-2").textContent = "Carrinho";
    }
}

// TODO (pendência 5): atualizarMenuPerfil()
// Quando existir perfilAtivo() no armazenamento.js, trocar o texto de #menu-3
// para "Meu perfil" se alguém estiver conectado, ou "Perfil / Entrar" se não.

// Chamada no começo de cada página.
function iniciarCabecalho() {
    atualizarContagem();
}

export { atualizarContagem, iniciarCabecalho };
