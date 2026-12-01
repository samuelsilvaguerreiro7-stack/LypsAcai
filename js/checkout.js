import { perfilAtivo, lerCarrinho, limparCarrinho, registrarPedido } from "./armazenamento.js";
import { calcularTotal, mostrarValor } from "./calculos.js";
import { iniciarCabecalho, atualizarContagem } from "./comum.js";

const mensagem = document.querySelector("#mensagem-checkout");
const total = document.querySelector("#total");
const formaEscolhida = document.querySelector("#forma-escolhida");
const endereco = document.querySelector("#endereco");
let forma = "";

function exibirPerfil() {
    try {
        const perfil = perfilAtivo();
        if (perfil === null) {
            document.querySelector("#checkout-nome").textContent = "Nenhum perfil conectado";
            document.querySelector("#checkout-email").textContent = "Entre no seu perfil para concluir o pedido.";
        } else {
            document.querySelector("#checkout-nome").textContent = perfil.nome;
            document.querySelector("#checkout-email").textContent = perfil.email;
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

function escolherForma(novaForma) {
    forma = novaForma;
    if (forma === "entrega") {
        formaEscolhida.textContent = "Forma escolhida: Entrega. Informe o endereço abaixo.";
    } else {
        formaEscolhida.textContent = "Forma escolhida: Retirada na loja.";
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
        if (forma !== "retirada" && forma !== "entrega") {
            throw "Escolha retirada ou entrega.";
        }
        let recebimento = "Retirada em nome de " + perfil.nome + ".";
        if (forma === "entrega") {
            if (endereco.value.trim() === "") {
                throw "Informe o endereço de entrega.";
            }
            recebimento = "Entrega para " + perfil.nome + ". Endereço: " + endereco.value.trim() + ".";
        }
        const codigo = registrarPedido(perfil, itens, forma, recebimento);
        let aviso = "Pedido de teste realizado com sucesso! Código: " + codigo + ".";
        try {
            limparCarrinho();
        } catch (erro) {
            aviso += " O pedido foi salvo, mas não foi possível limpar o carrinho. Não envie os mesmos itens novamente.";
        }
        atualizarContagem();
        mensagem.textContent = aviso;
        document.querySelector("#confirmacao").textContent = "Consulte o código e os detalhes na aba Pedidos.";
    } catch (erro) {
        mensagem.textContent = erro;
        alert(erro);
    } finally {
        atualizarTotal();
    }
}

document.querySelector("#escolher-retirada").addEventListener("click", function() { escolherForma("retirada"); });
document.querySelector("#escolher-entrega").addEventListener("click", function() { escolherForma("entrega"); });
document.querySelector("#concluir-pedido").addEventListener("click", concluirPedido);

iniciarCabecalho();
exibirPerfil();
escolherForma("retirada");
atualizarTotal();
