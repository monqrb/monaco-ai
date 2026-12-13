# Relatório de validação — Doca AI com modelo neural local

## Alterações verificadas no código

- Integração do WebLLM por importação dinâmica, sem token de API.
- Uso da família Qwen 3 com seleção em cascata: 4B, 1.7B e 0.6B.
- Carregamento automático do modelo ao abrir o chat e botão para tentar carregar novamente.
- Chat principal e ferramenta de programação direcionados ao modelo neural local.
- A pesquisa automática pode alimentar o modelo com os resultados recuperados e suas referências.
- Limpeza das antigas configurações de token do armazenamento local.
- Remoção do botão de geração fotográfica neural que dependia de um token externo; o estúdio mantém as artes vetoriais.
- Atualização da versão do cache PWA para renovar a interface.

## Testes realizados nesta alteração

- O JavaScript embutido em `index.html` foi analisado pelo mecanismo JavaScript do ambiente e passou sem erro de sintaxe.
- Foram conferidas as referências aos três modelos Qwen 3, a chamada WebLLM, o carregamento automático, o uso neural no chat e na ferramenta de programação, e a ausência dos antigos campos de token na interface.
- O service worker foi atualizado para um novo nome de cache.

## O que ainda não foi possível testar aqui

- O carregamento efetivo dos pesos Qwen 3 em uma GPU WebGPU.
- Uma conversa real executada pelo modelo no navegador.
- O comportamento em celulares e computadores com diferentes quantidades de memória.
- A implantação pública e a instalação da PWA.

Esses testes dependem de um navegador físico com WebGPU, acesso aos servidores de distribuição e memória gráfica suficiente. A integração não deve ser considerada comprovada em todos os dispositivos até esses ensaios.
