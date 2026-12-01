import {
    chavePerfis,
    chaveSessao,
    senhaDeTeste,
    lerPerfis,
    procurarPerfil,
    perfilAtivo
} from "./armazenamento.js";
import { iniciarCabecalho, atualizarMenuPerfil } from "./comum.js";

const status = document.querySelector("#status-perfil");
const mensagem = document.querySelector("#mensagem-perfil");
const nome = document.querySelector("#perfil-nome-acesso");
const email = document.querySelector("#perfil-email-acesso");
const senha = document.querySelector("#perfil-senha");

function mostrarErroPerfil(texto) {
    mensagem.textContent = texto;
    alert(texto);
}

function temArroba(texto) {
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "@") {
            return true;
        }
    }
    return false;
}

function validarEmail(texto) {
    if (texto === "") {
        throw "Informe seu e-mail.";
    }
    if (temArroba(texto) === false) {
        throw "E-mail em formato inválido. Use um endereço como nome@exemplo.com.";
    }
}

function validarSenha(texto) {
    if (texto === "") {
        throw "Informe a senha de teste.";
    }
    if (texto.length < 8) {
        throw "A senha precisa ter pelo menos 8 caracteres.";
    }
    if (texto !== senhaDeTeste) {
        throw "Senha incorreta. Para esta demonstração, use lyps2026.";
    }
}

function exibirStatus() {
    try {
        const perfil = perfilAtivo();
        if (perfil === null) {
            status.textContent = "Nenhum perfil conectado. Entre ou crie um perfil para concluir seu pedido.";
        } else {
            status.textContent = "Conectado como " + perfil.nome + " (" + perfil.email + ").";
        }
    } catch (erro) {
        status.textContent = erro;
    }
    senha.value = "";
    atualizarMenuPerfil();
}

function acessar(modo) {
    mensagem.textContent = "";
    try {
        const enderecoEmail = email.value.trim();
        validarEmail(enderecoEmail);
        validarSenha(senha.value);
        const perfis = lerPerfis();
        let perfil = procurarPerfil(perfis, enderecoEmail);
        if (modo === "criar") {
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
        mensagem.textContent = "Perfil conectado! Agora você pode ir para o checkout.";
    } catch (erro) {
        mostrarErroPerfil("Não foi possível acessar o perfil. " + erro);
    } finally {
        exibirStatus();
    }
}

document.querySelector("#entrar").addEventListener("click", function() { acessar("entrar"); });
document.querySelector("#criar-perfil").addEventListener("click", function() { acessar("criar"); });
document.querySelector("#sair-perfil").addEventListener("click", function() {
    try {
        sessionStorage.removeItem(chaveSessao);
        mensagem.textContent = "Você saiu do perfil.";
    } catch (erro) {
        mostrarErroPerfil("Não foi possível sair do perfil.");
    }
    exibirStatus();
});

iniciarCabecalho();
exibirStatus();
