# DOCA.1 — primeira versão da inteligência autoral

A DOCA.1 é a primeira versão de uma inteligência original escrita para este projeto. Não usa GPT, Qwen, Claude, Hugging Face ou outro modelo de terceiros. O navegador não baixa modelos de gigabytes.

## Como funciona

- Pequena rede neural feed-forward própria para classificar 11 tipos de pedido em português.
- Regras e ferramentas de resposta escritas para este projeto: cálculos, modelos de texto, planejamento, resumo extrativo, educação e programação inicial.
- Pequena base de conhecimento e pesquisa opcional na Wikipédia em português.
- A inferência é executada no servidor; o navegador envia a mensagem e recebe a resposta.

**Limite essencial:** DOCA.1 v1.0 não é um LLM generativo e não possui a capacidade aberta de raciocínio do ChatGPT. A rede identifica intenções e seleciona ferramentas próprias. Suas respostas são delimitadas. Essa arquitetura e seus limites estão descritos em `DOCA1-MODELO.md`.

## Estrutura

- `index.html`: interface web/PWA.
- `functions/api/chat.js`: classificador neural e motor de respostas.
- `functions/api/health.js`: verificação de disponibilidade da API.
- `training/train_doca1.py`: rotina de treinamento do classificador (requer NumPy).
- `wrangler.toml`: configuração inicial para Cloudflare Pages.

## Por que o chat ainda não responde no link GitHub Pages?

GitHub Pages publica somente arquivos estáticos. Ele não executa a pasta `functions/`, portanto a interface pode abrir, mas o endpoint `/api/chat` não existe naquele host. A versão estática mostra um aviso de prévia, em vez de fingir que o servidor respondeu.

## Como publicar o servidor gratuitamente

Siga o guia ilustrado passo a passo em [`PUBLICAR-DOCA1.md`](PUBLICAR-DOCA1.md). A API foi preparada para **Cloudflare Pages Functions**. No plano gratuito do Cloudflare Workers, as Pages Functions têm limite de 100.000 requisições por dia, 10 ms de CPU por requisição e 128 MB de memória. Esses limites podem atender a um classificador muito pequeno, mas não a um LLM grande.

1. Crie uma conta gratuita no Cloudflare.
2. Acesse **Workers & Pages** e escolha **Create application → Pages → Connect to Git**.
3. Conecte sua conta GitHub e selecione o repositório `monqrb/monaco-ai`.
4. Escolha a branch `main` e nomeie o projeto `doca-ai` (se estiver disponível).
5. Use `exit 0` como comando de build e indique `./` como diretório de saída.
6. Conclua a publicação. A Cloudflare Pages detecta as funções em `functions/api/`.
7. Abra `https://SEU-PROJETO.pages.dev/api/health`. A resposta deve trazer `"model":"DOCA.1"`.
8. Abra o endereço raiz `https://SEU-PROJETO.pages.dev/`. O chat deve mostrar **DOCA.1 conectado**.

O endereço `*.pages.dev` é oferecido pela Cloudflare, sem compra de domínio. A disponibilidade do nome escolhido precisa ser confirmada durante a criação do projeto.

## Domínio próprio

O domínio `doca.ai` está registrado por outra pessoa, portanto não pode ser configurado como domínio do projeto sem que você seja titular dele ou receba autorização para usá-lo. O endereço gratuito `.pages.dev` é a alternativa imediata.

## Testes e limitações

O JavaScript da interface e do servidor foi verificado quanto à sintaxe. Também foram testados exemplos de classificação no ambiente de execução. Ainda é necessário publicar no Cloudflare Pages para testar o endpoint público e fazer um teste completo do chat no site publicado. A precisão em frases sintéticas não prova que a rede reconheça corretamente todos os pedidos reais.
