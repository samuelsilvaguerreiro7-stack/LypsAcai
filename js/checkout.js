import { perfilAtivo, lerCarrinho, limparCarrinho, registrarPedido } from "./armazenamento.js";
import { calcularTotal, mostrarValor } from "./calculos.js";
import { iniciarCabecalho, atualizarContagem } from "./comum.js";

const mensagem = document.querySelector("#mensagem-checkout");
const total = document.querySelector("#total");
const localRetirada = "UEG Câmpus Laranjeiras (Rua Prof. Alfredo de Castro, 9175 — Parque das Laranjeiras, Goiânia – GO)";

function exibirPerfil() {
    try {
        const perfil = perfilAtivo();
        if (perfil === null) {
            document.querySelector("#checkout-nome").textContent = "Nenhum perfil conectado";
            document.querySelector("#checkout-email").textContent = "Entre no seu perfil para concluir o pedido.";
        } else {
            document.querySelector("#checkout-nome").textContent = perfil.nome;
            document.querySelector("#checkout-email").textContent = perfil.email;
            if (perfil.telefone !== undefined) {
                document.querySelector("#checkout-telefone").textContent = "Telefone: " + perfil.telefone;
            }
        }
    } catch (erro) {
        mensagem.textContent = erro;
    }
}

function atualizarTotal() {
    try {
        total.textContent = mostrarValor(calcularTotal(lerCarrinho()));
    } catch (erro) {
        mensagem.textContent = erro;
        total.textContent = "Total indisponível.";
    }
}

function concluirPedido() {
    mensagem.textContent = "";
    document.querySelector("#confirmacao").textContent = "";
    try {
        const perfil = perfilAtivo();
        if (perfil === null) {
            throw "Entre no seu perfil para concluir o pedido.";
        }
        const itens = lerCarrinho();
        if (itens.length === 0) {
            throw "Seu carrinho está vazio. Adicione um produto antes de concluir.";
        }
        let recebimento = "Retirada em nome de " + perfil.nome;
        if (perfil.telefone !== undefined) {
            recebimento += ", telefone " + perfil.telefone + ",";
        }
        recebimento += " na " + localRetirada + ".";
        const codigo = registrarPedido(perfil, itens, "retirada", recebimento);
        let aviso = "Pedido realizado com sucesso! Código: " + codigo + ".";
        try {
            limparCarrinho();
        } catch (erro) {
            aviso += " O pedido foi salvo, mas não foi possível limpar o carrinho. Não envie os mesmos itens novamente.";
        }
        atualizarContagem();
        alert(aviso);
        window.location.href = "pedidos.html";
    } catch (erro) {
        mensagem.textContent = erro;
        alert(erro);
    } finally {
        atualizarTotal();
    }
}

document.querySelector("#concluir-pedido").addEventListener("click", concluirPedido);

iniciarCabecalho();
exibirPerfil();
atualizarTotal();
