# Monaco AI

Aplicativo web instalável (PWA), em português, com identidade visual em vinho e bege. Reúne assistente generativo, estúdio vetorial, programação, análise de arquivos, rotina e microjogos.

## Publicação gratuita no GitHub Pages

1. Abra **Settings → Pages**.
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha a branch **main** e a pasta **/(root)**.
4. Salve e aguarde a publicação do GitHub Pages.

Endereço esperado: `https://monqrb.github.io/monaco-ai/`.

## Monaco Core

A interface não oferece seletor de modelos. A Monaco tenta iniciar automaticamente o Qwen 3.5 de 2B parâmetros e, caso o dispositivo não tenha memória suficiente, tenta uma variante de 0,8B. O modelo roda no navegador via WebLLM/WebGPU, sem chave de API. A primeira ativação baixa os arquivos do modelo e pode consumir alguns gigabytes de memória/armazenamento; a disponibilidade depende do navegador e do aparelho.

A personalidade, o formato de resposta e as instruções de qualidade da Monaco são definidos por um prompt de sistema próprio. Isso personaliza um modelo existente; não significa que uma nova IA de base foi treinada do zero.

## Limitações importantes

- A geração local de texto exige WebGPU e navegador compatível.
- A versão atual do modelo local é voltada a texto; imagens anexadas são exibidas, mas não interpretadas pelo modelo, e áudio não é transcrito automaticamente.
- O estúdio cria SVGs e não substitui um gerador de imagens fotorealistas.
- Tarefas, anotações e projetos ficam no armazenamento local do navegador, sem sincronização automática entre aparelhos.
- A interface pode ser instalada como PWA depois de publicada por HTTPS; a primeira ativação da IA precisa de internet.
