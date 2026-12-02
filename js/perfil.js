// perfil.js — entrar, criar perfil e sair (A FAZER)
// O HTML da página (perfil.html) já está pronto. Por enquanto só o menu funciona.
import { iniciarCabecalho } from "./comum.js";

// TODO (pendência 3):
// 1. validarEmail(texto): o e-mail não pode ficar vazio e precisa ter "@" (usar trim() e um for).
// 2. validarSenha(texto): a senha não pode ficar vazia e precisa ter pelo menos 8 caracteres.
// 3. acessar(modo): "entrar" procura o perfil; "criar" pede o nome e salva o perfil novo (nome, e-mail e senha) em lyps-clientes.
//    No "entrar", conferir se a senha é igual à do perfil.
//    Depois guarda o e-mail no sessionStorage. Usar try/catch para mostrar os erros.
// 4. exibirStatus(): escrever em #status-perfil quem está conectado.
// 5. Ligar os botões #entrar, #criar-perfil e #sair-perfil com addEventListener("click", ...).

iniciarCabecalho();
