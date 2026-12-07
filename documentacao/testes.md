# Verificação da versão separada

## Executado

A sintaxe dos arquivos JavaScript foi conferida. Também foram verificados os caminhos locais das imagens, os links entre as páginas, os imports e a ausência de IDs duplicados em cada HTML.

Os módulos foram executados em testes de lógica com Node e objetos simulando os elementos e o armazenamento. Não foram testes visuais nem testes com o armazenamento real de um navegador.

| Cenário | Resultado |
| --- | --- |
| Adicionar Clássico e Beijo Roxo | R$ 36,00 |
| Aumentar Clássico para duas unidades | R$ 50,00 |
| Remover Beijo Roxo | R$ 28,00 |
| Carregar outro módulo com o mesmo armazenamento simulado | Carrinho mantido |
| Montar copo com cinco adicionais | R$ 24,00 |
| Concluir sem perfil ativo | Bloqueado |
| Enviar senha vazia, curta ou diferente da cadastrada | Função de alerta acionada e acesso bloqueado |
| Criar perfil com a senha de demonstração | Perfil ativo |
| Criar conta sem telefone (menos de 10 caracteres) | Bloqueado |
| Concluir com dados válidos | Código de 4 números e carrinho limpo |
| Abrir Pedidos após concluir | Pedido e código presentes |
| Concluir com carrinho vazio | Bloqueado |
| Sair e consultar Pedidos | Solicitação de entrada no perfil |

## Testar no navegador

1. Execute o projeto conforme o README e percorra as sete páginas.
2. Repita os cenários da tabela e confirme a aparência das mensagens e pop-ups.
3. Atualize a página do carrinho e confira se os itens permanecem.
4. Teste criar perfil sem nome e com e-mail inválido.
5. Entre, saia e entre novamente. Confira o histórico na aba Pedidos.
6. Confira a página inicial, o cardápio e os formulários numa janela estreita de celular.
7. Confirme que todas as imagens carregam.

Essas verificações visuais ficaram pendentes. A abertura da prévia no navegador de testes havia sido bloqueada pela revisão automática; não se afirma que os fluxos foram validados visualmente nesta versão.
