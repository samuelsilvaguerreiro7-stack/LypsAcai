import { lerCarrinho, perfilAtivo } from "./armazenamento.js";

function atualizarMenuPerfil() {
    try {
        if (perfilAtivo() === null) {
            document.querySelector("#menu-3").textContent = "Perfil / Entrar";
        } else {
            document.querySelector("#menu-3").textContent = "Meu perfil";
        }
    } catch (erro) {
        document.querySelector("#menu-3").textContent = "Perfil / Entrar";
    }
}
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

function iniciarCabecalho(pagina) {
    document.querySelector("#menu-" + pagina).style.backgroundColor = "#f1e4ef";
    atualizarContagem();
    atualizarMenuPerfil();
}

export { atualizarContagem, atualizarMenuPerfil, iniciarCabecalho };
