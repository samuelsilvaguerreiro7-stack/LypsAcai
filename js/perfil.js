import {
    chavePerfis,
    chaveSessao,
    lerPerfis,
    procurarPerfil,
    perfilAtivo
} from "./armazenamento.js";
import { iniciarCabecalho, atualizarMenuPerfil } from "./comum.js";

const status = document.querySelector("#status-perfil");
const mensagem = document.querySelector("#mensagem-perfil");
const nome = document.querySelector("#perfil-nome-acesso");
const email = document.querySelector("#perfil-email-acesso");
const telefone = document.querySelector("#perfil-telefone");
const senha = document.querySelector("#perfil-senha");
const titulo = document.querySelector("#titulo-login");
const abaEntrar = document.querySelector("#aba-entrar");
const abaCriar = document.querySelector("#aba-criar");
const campoNome = document.querySelector("#campo-nome");
const campoTelefone = document.querySelector("#campo-telefone");
const botaoEntrar = document.querySelector("#entrar");
const botaoCriar = document.querySelector("#criar-perfil");
const areaFormulario = document.querySelector("#area-formulario");
const areaConectado = document.querySelector("#area-conectado");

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
        throw "Informe sua senha.";
    }
    if (texto.length < 8) {
        throw "A senha precisa ter pelo menos 8 caracteres.";
    }
}

function exibirStatus() {
    try {
        const perfil = perfilAtivo();
        if (perfil === null) {
            status.textContent = "Entre ou crie sua conta para concluir seu pedido.";
            areaFormulario.hidden = false;
            areaConectado.hidden = true;
        } else {
            titulo.textContent = "Olá, " + perfil.nome + "!";
            status.textContent = "Você está conectado como " + perfil.email + ".";
            areaFormulario.hidden = true;
            areaConectado.hidden = false;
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
            if (telefone.value.trim().length < 10) {
                throw "Informe seu telefone com DDD, como (62) 99999-9999.";
            }
            if (perfil !== null) {
                throw "Já existe uma conta com este e-mail. Use a aba Entrar.";
            }
            perfil = {nome: nome.value.trim(), email: enderecoEmail, telefone: telefone.value.trim(), senha: senha.value};
            perfis.push(perfil);
            localStorage.setItem(chavePerfis, JSON.stringify(perfis));
        } else if (perfil === null) {
            throw "Não encontramos este e-mail. Use a aba Criar conta.";
        } else if (perfil.senha !== senha.value) {
            throw "Senha incorreta.";
        }
        sessionStorage.setItem(chaveSessao, perfil.email);
        mensagem.textContent = "Tudo certo! Levando você ao cardápio...";
        window.location.href = "cardapio.html";
    } catch (erro) {
        mostrarErroPerfil("Não foi possível acessar o perfil. " + erro);
    } finally {
        exibirStatus();
    }
}

// Troca entre as abas "Entrar" e "Criar conta"
function mostrarAba(modo) {
    mensagem.textContent = "";
    if (modo === "criar") {
        titulo.textContent = "Crie sua conta";
        campoNome.hidden = false;
        campoTelefone.hidden = false;
        botaoCriar.hidden = false;
        botaoEntrar.hidden = true;
        abaCriar.classList.add("aba-ativa");
        abaEntrar.classList.remove("aba-ativa");
    } else {
        titulo.textContent = "Bem-vindo de volta";
        campoNome.hidden = true;
        campoTelefone.hidden = true;
        botaoCriar.hidden = true;
        botaoEntrar.hidden = false;
        abaEntrar.classList.add("aba-ativa");
        abaCriar.classList.remove("aba-ativa");
    }
}

abaEntrar.addEventListener("click", function() { mostrarAba("entrar"); });
abaCriar.addEventListener("click", function() { mostrarAba("criar"); });
botaoEntrar.addEventListener("click", function() { acessar("entrar"); });
botaoCriar.addEventListener("click", function() { acessar("criar"); });
document.querySelector("#sair-perfil").addEventListener("click", function() {
    try {
        sessionStorage.removeItem(chaveSessao);
        mostrarAba("entrar");
        mensagem.textContent = "Você saiu da conta.";
    } catch (erro) {
        mostrarErroPerfil("Não foi possível sair do perfil.");
    }
    exibirStatus();
});

iniciarCabecalho();
exibirStatus();
