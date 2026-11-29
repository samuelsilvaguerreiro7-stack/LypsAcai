import { perfilAtivo, lerPedidos } from "./armazenamento.js";
import { mostrarValor } from "./calculos.js";
import { iniciarCabecalho } from "./comum.js";

function iniciarPedidos() {
    const lista = document.querySelector("#lista-pedidos");
    const mensagem = document.querySelector("#mensagem-pedidos");
    lista.innerHTML = "";
    try {
        const perfil = perfilAtivo();
        if (perfil === null) {
            mensagem.textContent = "Entre no seu perfil para consultar seus pedidos.";
            return;
        }
        const pedidos = lerPedidos();
        let encontrados = 0;
        for (let i = pedidos.length - 1; i >= 0; i--) {
            const pedido = pedidos[i];
            if (pedido.email === perfil.email) {
                encontrados++;
                const bloco = document.createElement("article");
                const codigo = document.createElement("h2");
                codigo.textContent = "Pedido LYPS-" + pedido.numero;
                bloco.appendChild(codigo);
                const estado = document.createElement("p");
                estado.textContent = "Recebido — simulação";
                bloco.appendChild(estado);
                const recebimento = document.createElement("p");
                recebimento.textContent = pedido.recebimento;
                bloco.appendChild(recebimento);
                const itens = document.createElement("ul");
                for (let j = 0; j < pedido.itens.length; j++) {
                    const item = document.createElement("li");
                    item.textContent = pedido.itens[j];
                    itens.appendChild(item);
                }
                bloco.appendChild(itens);
                const total = document.createElement("p");
                total.textContent = "Total: " + mostrarValor(pedido.total);
                bloco.appendChild(total);
                const aviso = document.createElement("p");
                if (pedido.forma === "retirada") {
                    aviso.textContent = "Apresente o código LYPS-" + pedido.numero + " na retirada.";
                } else {
                    aviso.textContent = "Código para identificar seu pedido: LYPS-" + pedido.numero + ".";
                }
                bloco.appendChild(aviso);
                lista.appendChild(bloco);
            }
        }
        if (encontrados === 0) {
            mensagem.textContent = "Você ainda não tem pedidos neste navegador.";
        }
    } catch (erro) {
        mensagem.textContent = erro;
    }
}

iniciarCabecalho(4);
iniciarPedidos();
