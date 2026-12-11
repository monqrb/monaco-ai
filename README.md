# Monaco AI

Aplicativo PWA com navegação lateral, nova conversa, histórico recente e campo de mensagem fixo no rodapé. Identidade visual própria com monograma M, vinho e bege.

## Publicação gratuita no GitHub Pages

1. Em **Settings → Pages**, escolha **Deploy from a branch**.
2. Selecione a branch **main** e a pasta **/(root)**.
3. Salve e aguarde a publicação.

Endereço esperado: `https://monqrb.github.io/monaco-ai/`.

## IA local

A Monaco Core usa WebLLM e um modelo existente executado no navegador, sem chave de API. O uso depende de WebGPU e da memória disponível no aparelho. A primeira ativação precisa de internet e pode baixar arquivos grandes.

A personalidade e as instruções próprias personalizam um modelo existente; isso não significa que uma IA de base tenha sido treinada do zero.

## Limitações

- O navegador precisa oferecer WebGPU para executar a IA local.
- Imagens anexadas podem ser exibidas, mas o modelo de texto não as interpreta automaticamente.
- A gravação de áudio anexa o arquivo; não há transcrição automática garantida.
- Conversas, tarefas e projetos são mantidos no armazenamento local do navegador.
