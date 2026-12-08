import { produtos, adicionais, descreverAdicionais } from "./dados.js";
import { calcularTotalFinal } from "./calculos.js";

const chave = "lyps-carrinho";

const chavePerfis = "lyps-clientes";

const chaveSessao = "lyps-perfil-ativo";

const chavePedidos = "lyps-meus-pedidos";

function lerCarrinho() {
    try {
        const texto = localStorage.getItem(chave);
        if (texto === null) {
            return [];
        }
        let itens = JSON.parse(texto);
        if (itens.length === 3 && itens[0] === itens[0] * 1) {
            const antigos = itens;
            itens = [];
            antigos.forEach(function(quantidade, indice) {
                if (quantidade !== quantidade * 1 || quantidade < 0 || quantidade % 1 !== 0) {
                    throw "Quantidade inválida.";
                }
                if (quantidade > 0) {
                    itens.push({produto: indice, quantidade: quantidade, adicionais: []});
                }
            });
        }
        itens.forEach(function(item) {
            if (item.produto !== item.produto * 1 || item.produto < 0 || item.produto >= produtos.length || item.produto % 1 !== 0) {
                throw "Produto inválido.";
            }
            if (item.quantidade !== item.quantidade * 1 || item.quantidade < 1 || item.quantidade % 1 !== 0) {
                throw "Quantidade inválida.";
            }
            if ((item.produto === 3 && item.adicionais.length !== adicionais.length) || (item.produto !== 3 && item.adicionais.length !== 0)) {
                throw "Adicionais inválidos.";
            }
            item.adicionais.forEach(function(escolha) {
                if (escolha !== 0 && escolha !== 1) {
                    throw "Adicional inválido.";
                }
            });
        });
        return itens;
    } catch (erro) {
        throw "Não foi possível ler o carrinho. Os dados podem estar inválidos ou o armazenamento bloqueado.";
    }
}

function salvarCarrinho(itens) {
    try {
        localStorage.setItem(chave, JSON.stringify(itens));
    } catch (erro) {
        throw "Não foi possível salvar o carrinho. Verifique o armazenamento do navegador.";
    }
}

function limparCarrinho() {
    try {
        localStorage.removeItem(chave);
    } catch (erro) {
        throw "Não foi possível limpar o carrinho. O pedido não foi concluído.";
    }
}

function adicionarItem(produto, escolhas) {
    const itens = lerCarrinho();
    let encontrado = false;
    for (let i = 0; i < itens.length; i++) {
        if (itens[i].produto === produto && JSON.stringify(itens[i].adicionais) === JSON.stringify(escolhas)) {
            itens[i].quantidade++;
            encontrado = true;
        }
    }
    if (encontrado === false) {
        itens.push({produto: produto, quantidade: 1, adicionais: escolhas});
    }
    salvarCarrinho(itens);
}

function lerPerfis() {
    try {
        const texto = localStorage.getItem(chavePerfis);
        let perfis = [];
        if (texto !== null) {
            perfis = JSON.parse(texto);
        }
        perfis.forEach(function(perfil) {
            if (perfil.nome.trim().length < 3 || perfil.email.trim() === "" || perfil.senha.length < 8) {
                throw "Perfil inválido.";
            }
        });
        return perfis;
    } catch (erro) {
        throw "Não foi possível ler os perfis salvos neste navegador.";
    }
}

function procurarPerfil(perfis, email) {
    for (let i = 0; i < perfis.length; i++) {
        if (perfis[i].email === email) {
            return perfis[i];
        }
    }
    return null;
}

function perfilAtivo() {
    try {
        const email = sessionStorage.getItem(chaveSessao);
        if (email === null) {
            return null;
        }
        return procurarPerfil(lerPerfis(), email);
    } catch (erro) {
        throw "Não foi possível verificar o perfil conectado. Tente entrar novamente.";
    }
}

function lerPedidos() {
    try {
        const texto = localStorage.getItem(chavePedidos);
        if (texto === null) {
            return [];
        }
        const pedidos = JSON.parse(texto);
        pedidos.forEach(function(pedido, indice) {
            if (pedido.numero !== indice + 1 || pedido.codigo < 1000 || pedido.codigo > 9999 || pedido.email.trim() === "" || pedido.nome.trim() === "" || pedido.recebimento.trim() === "" || pedido.total !== pedido.total * 1 || pedido.total <= 0) {
                throw "Pedido inválido.";
            }
            if (pedido.forma !== "retirada" && pedido.forma !== "entrega") {
                throw "Forma de recebimento inválida.";
            }
            if (pedido.itens.length === 0) {
                throw "Pedido sem itens.";
            }
            pedido.itens.forEach(function(item) {
                if (item.trim() === "") {
                    throw "Item inválido.";
                }
            });
        });
        return pedidos;
    } catch (erro) {
        throw "Não foi possível ler os pedidos salvos neste navegador.";
    }
}

function registrarPedido(perfil, itens, forma, recebimento) {
    const pedidos = lerPedidos();
    const resumo = [];
    for (let i = 0; i < itens.length; i++) {
        let texto = itens[i].quantidade + " × " + produtos[itens[i].produto];
        if (itens[i].produto === 3) {
            texto += ". " + descreverAdicionais(itens[i].adicionais);
        }
        resumo.push(texto);
    }
    // Código aleatório de 4 números (de 1000 a 9999), sorteado de novo se já existir.
    let codigo = Math.floor(Math.random() * 9000) + 1000;
    for (let i = 0; i < pedidos.length; i++) {
        if (pedidos[i].codigo === codigo) {
            codigo = Math.floor(Math.random() * 9000) + 1000;
            i = -1;
        }
    }
    const pedido = {
        numero: pedidos.length + 1,
        codigo: codigo,
        email: perfil.email,
        nome: perfil.nome,
        forma: forma,
        recebimento: recebimento,
        itens: resumo,
        total: calcularTotalFinal(itens)
    };
    pedidos.push(pedido);
    try {
        localStorage.setItem(chavePedidos, JSON.stringify(pedidos));
    } catch (erro) {
        throw "Não foi possível salvar o pedido. O carrinho foi mantido.";
    }
    return pedido.codigo;
}

export {
    chave,
    chavePerfis,
    chaveSessao,
    chavePedidos,
    lerCarrinho,
    salvarCarrinho,
    limparCarrinho,
    adicionarItem,
    lerPerfis,
    procurarPerfil,
    perfilAtivo,
    lerPedidos,
    registrarPedido
};
