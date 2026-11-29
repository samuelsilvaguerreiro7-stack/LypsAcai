import {
    chavePerfis,
    chaveSessao,
    senhaDeTeste,
    lerPerfis,
    procurarPerfil,
    perfilAtivo,
    lerCarrinho,
    limparCarrinho,
    registrarPedido
} from "./armazenamento.js";
import { calcularTotal, mostrarValor } from "./calculos.js";
import { iniciarCabecalho, atualizarMenuPerfil, atualizarContagem } from "./comum.js";

function mostrarErroPerfil(texto) {
    document.querySelector("#mensagem-perfil").textContent = texto;
    alert(texto);
}

function iniciarPerfil() {
    const acesso = document.querySelector("#area-acesso");
    const conectado = document.querySelector("#area-conectado");
    acesso.style.display = "block";
    conectado.style.display = "none";
    document.querySelector("#perfil-senha").value = "";
    document.querySelector("#aviso-senha").textContent = "";
    document.querySelector("#acesso-pedidos").style.display = "none";
    try {
        const perfil = perfilAtivo();
        if (perfil !== null) {
            acesso.style.display = "none";
            conectado.style.display = "block";
            document.querySelector("#perfil-nome").textContent = perfil.nome;
            document.querySelector("#perfil-email").textContent = perfil.email;
            document.querySelector("#acesso-pedidos").style.display = "block";
        }
    } catch (erro) {
        document.querySelector("#mensagem-perfil").textContent = erro;
    }
    atualizarMenuPerfil();
}

function iniciarAcesso() {
    const formulario = document.querySelector("#acesso");
    const email = document.querySelector("#perfil-email-acesso");
    const senha = document.querySelector("#perfil-senha");
    let modo = "entrar";
    senha.addEventListener("input", function() {
        if (senha.value.length < 8) {
            document.querySelector("#aviso-senha").textContent = "A senha precisa ter pelo menos 8 caracteres.";
        } else {
            document.querySelector("#aviso-senha").textContent = "A senha tem pelo menos 8 caracteres.";
        }
    });

    function escolherModo(novoModo) {
        modo = novoModo;
        document.querySelector("#mensagem-perfil").textContent = "";
        if (modo === "criar") {
            document.querySelector("#titulo-acesso").textContent = "Crie seu perfil";
            document.querySelector("#area-nome").style.display = "block";
            document.querySelector("#enviar-acesso").textContent = "Criar perfil e entrar";
        } else {
            document.querySelector("#titulo-acesso").textContent = "Entre no seu perfil";
            document.querySelector("#area-nome").style.display = "none";
            document.querySelector("#enviar-acesso").textContent = "Entrar";
        }
    }

    document.querySelector("#modo-entrar").addEventListener("click", function() { escolherModo("entrar"); });
    document.querySelector("#modo-criar").addEventListener("click", function() { escolherModo("criar"); });
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();
        document.querySelector("#mensagem-perfil").textContent = "";
        try {
            if (email.validity.valueMissing) {
                throw "Informe seu e-mail.";
            }
            if (email.validity.typeMismatch) {
                throw "E-mail em formato inválido. Use um endereço como nome@exemplo.com.";
            }
            if (senha.value === "") {
                throw "Informe a senha de teste.";
            }
            if (senha.value.length < 8) {
                throw "A senha precisa ter pelo menos 8 caracteres.";
            }
            if (senha.value !== senhaDeTeste) {
                throw "Senha incorreta. Para esta demonstração, use lyps2026.";
            }
            const enderecoEmail = email.value.trim();
            const perfis = lerPerfis();
            let perfil = procurarPerfil(perfis, enderecoEmail);
            if (modo === "criar") {
                const nome = document.querySelector("#perfil-nome-acesso");
                if (nome.value.trim().length < 3) {
                    throw "Informe seu nome com pelo menos 3 caracteres.";
                }
                if (perfil !== null) {
                    throw "Já existe um perfil com este e-mail neste navegador. Escolha Entrar.";
                }
                perfil = {nome: nome.value.trim(), email: enderecoEmail};
                perfis.push(perfil);
                localStorage.setItem(chavePerfis, JSON.stringify(perfis));
            } else if (perfil === null) {
                throw "Não encontramos este e-mail neste navegador. Escolha Criar perfil.";
            }
            sessionStorage.setItem(chaveSessao, perfil.email);
            iniciarPerfil();
        } catch (erro) {
            mostrarErroPerfil("Não foi possível acessar o perfil. " + erro);
        }
    });
}

function iniciarPedidoPerfil() {
    const formulario = document.querySelector("#pedido-perfil");
    const forma = document.querySelector("#forma");
    const areaEndereco = document.querySelector("#area-endereco");
    const mensagem = document.querySelector("#mensagem-perfil");
    const total = document.querySelector("#total");

    function atualizarEntrega() {
        if (forma.value === "entrega") {
            areaEndereco.style.display = "block";
        } else {
            areaEndereco.style.display = "none";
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

    document.querySelector("#sair-perfil").addEventListener("click", function() {
        try {
            sessionStorage.removeItem(chaveSessao);
            mensagem.textContent = "";
            document.querySelector("#confirmacao").textContent = "";
            iniciarPerfil();
        } catch (erro) {
            mostrarErroPerfil("Não foi possível sair do perfil.");
        }
    });
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();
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
            if (forma.value !== "retirada" && forma.value !== "entrega") {
                throw "Escolha retirada ou entrega.";
            }
            let recebimento = "Retirada em nome de " + perfil.nome + ".";
            if (forma.value === "entrega") {
                const endereco = document.querySelector("#endereco");
                if (endereco.value.trim() === "") {
                    throw "Informe o endereço de entrega.";
                }
                recebimento = "Entrega para " + perfil.nome + ". Endereço: " + endereco.value.trim() + ".";
            }
            const codigo = registrarPedido(perfil, itens, forma.value, recebimento);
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
            mostrarErroPerfil(erro);
        } finally {
            atualizarTotal();
        }
    });
    forma.addEventListener("change", atualizarEntrega);
    atualizarEntrega();
    atualizarTotal();
}

iniciarCabecalho(3);
iniciarAcesso();
iniciarPedidoPerfil();
iniciarPerfil();
