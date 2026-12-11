# Monaco AI

Aplicativo PWA com experiência de conversa organizada, menu lateral, histórico local de conversas, identidade em vinho e bege e mascote de macaquinho em estilo emoji.

## Publicação gratuita no GitHub Pages

1. Abra **Settings → Pages**.
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha a branch **main** e a pasta **/(root)**.
4. Salve e aguarde a publicação do GitHub Pages.

Endereço esperado: `https://monqrb.github.io/monaco-ai/`.

## Monaco Core

A interface não mostra seletor de modelos. A Monaco tenta iniciar automaticamente o modelo local disponível e depende de navegador compatível com WebGPU. A primeira ativação baixa os arquivos do modelo e pode consumir bastante memória e armazenamento.

A personalidade e as instruções da Monaco são definidas por um prompt próprio. Isso personaliza um modelo existente; não significa que uma IA de base foi treinada do zero.

## Limitações

- A geração local de texto depende de WebGPU e do aparelho.
- A primeira ativação da IA exige internet.
- Conversas, tarefas, anotações e projetos são guardados no armazenamento local do navegador.
