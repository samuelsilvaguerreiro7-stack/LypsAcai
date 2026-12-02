// checkout.js — concluir o pedido (A FAZER)
// O HTML da página (checkout.html) já está pronto. Por enquanto só o menu e o total funcionam.
import { lerCarrinho } from "./armazenamento.js";
import { calcularTotal, mostrarValor } from "./calculos.js";
import { iniciarCabecalho } from "./comum.js";

// Mostra o total do carrinho no resumo (PRONTO).
function atualizarTotal() {
    try {
        document.querySelector("#total").textContent = mostrarValor(calcularTotal(lerCarrinho()));
    } catch (erro) {
        document.querySelector("#total").textContent = "Total indisponível.";
    }
}

// TODO (pendência 4):
// 1. exibirPerfil(): mostrar nome e e-mail do perfil conectado em #checkout-nome e #checkout-email.
// 2. escolherForma(forma): guardar "retirada" ou "entrega" e escrever a escolha em #forma-escolhida.
// 3. concluirPedido(): conferir perfil, carrinho e forma (endereço só na entrega),
//    chamar registrarPedido, limparCarrinho e mostrar o código de 4 números.
// 4. Ligar os botões #escolher-retirada, #escolher-entrega e #concluir-pedido.

iniciarCabecalho();
atualizarTotal();
