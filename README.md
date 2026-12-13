# Doca AI — aplicativo PWA com modelo neural local

Aplicativo em português, instalável como PWA, com conversa, pesquisa na web, memória local, criação vetorial, programação, arquivos, rotina e microjogos.

## Modelo neural integrado

- O chat usa **Qwen 3** por meio do WebLLM e executa a inferência no navegador com WebGPU.
- O carregamento começa automaticamente ao abrir o aplicativo. Não há token de API, cadastro em provedor ou cobrança por mensagem.
- A Doca tenta carregar a versão Qwen3 4B; em dispositivos com pouca memória ou quando o modelo maior não consegue iniciar, tenta versões de 1.7B e 0.6B.
- Na primeira utilização, o navegador baixa os arquivos do modelo e os mantém em cache quando possível. O download pode ser grande e exige conexão com a internet.
- Depois de baixado e carregado, o texto enviado ao modelo é processado localmente no aparelho. A pesquisa automática na web continua consultando fontes públicas pela internet quando necessária.
- O recurso depende de um navegador com WebGPU e memória gráfica suficiente. Se o hardware não for compatível, o aplicativo informa o problema e pode oferecer as respostas limitadas do núcleo local como alternativa.
- Qwen 3 é um modelo pré-treinado aberto integrado à Doca AI; este projeto não treinou do zero uma rede neural de bilhões de parâmetros.
- A ferramenta de programação usa o mesmo modelo neural local para gerar e editar código.

## Outros recursos

- Pesquisa automática em fontes públicas, com resultados e links apresentados na conversa.
- Memória de fatos, documentos e correções guardada no navegador.
- Estúdio vetorial para cartazes, artes e ilustrações com exportação SVG e PNG.
- Editor de projetos HTML, CSS e JavaScript, arquivos múltiplos, pré-visualização e exportação ZIP.
- Análise de arquivos de texto e PDFs com texto selecionável; imagens e áudios ainda não são interpretados pelo modelo multimodal nesta versão.
- Tarefas, notas, metas, rotina e microjogos.

## Privacidade e custos

A Doca não pede chave de API. O modelo neural roda no próprio navegador depois do download. O aplicativo ainda precisa acessar a internet para obter o modelo na primeira utilização e para executar pesquisas públicas. Não envie informações confidenciais em pesquisas web. O primeiro download pode consumir muitos dados móveis; prefira Wi-Fi.

## Instalação

1. Publique os arquivos em hospedagem HTTPS, por exemplo GitHub Pages.
2. Abra o endereço publicado no navegador do celular ou computador.
3. Escolha **Instalar aplicativo** ou **Adicionar à tela inicial**.
4. Mantenha a conexão com a internet durante a primeira carga do modelo.

Endereço esperado do GitHub Pages: https://monqrb.github.io/monaco-ai/.

## Validação e limites

A sintaxe do JavaScript embutido e as referências do aplicativo foram verificadas antes do commit. A execução real de Qwen 3 depende de um navegador e GPU WebGPU compatíveis; não foi possível executar uma inferência real de ponta a ponta neste ambiente de validação. Não se deve interpretar a validação estática como prova de que a carga funcionará em todos os aparelhos.
