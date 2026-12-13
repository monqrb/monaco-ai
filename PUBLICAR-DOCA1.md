# Publicar a DOCA.1 em um endereço gratuito

Este projeto já contém a interface, a API do chat e o endpoint de verificação. O GitHub Pages continua servindo apenas a versão estática; para executar a API é necessário conectar o repositório a uma hospedagem de funções.

## Hospedagem escolhida: Cloudflare Pages

A configuração está preparada em `wrangler.toml`. As funções de servidor estão em:
- `functions/api/chat.js` — endpoint `POST /api/chat`.
- `functions/api/health.js` — endpoint `GET /api/health`.

A Cloudflare Pages pode conectar o GitHub e publicar automaticamente cada atualização da branch `main`. A conexão exige autenticação do titular da conta GitHub e autorização da aplicação Cloudflare; por segurança, essas autorizações só podem ser concedidas por você.

## Passo a passo único

1. Abra o [painel da Cloudflare](https://dash.cloudflare.com/sign-up) e crie ou acesse sua conta gratuita.
2. Entre em **Workers & Pages**.
3. Escolha **Create application** e depois **Pages**.
4. Selecione **Connect to Git** ou **Import an existing Git repository**.
5. Autorize a Cloudflare a acessar o GitHub. Escolha somente o repositório `monqrb/monaco-ai` quando o GitHub oferecer a opção de limitar o acesso.
6. Selecione o repositório `monqrb/monaco-ai` e a branch `main`.
7. Nome do projeto: `doca-ai`, caso esteja disponível.
8. Build command: `exit 0`.
9. Build output directory: `./`.
10. Clique em **Save and Deploy**.

A Cloudflare deve detectar automaticamente a pasta `functions/` e criar a API junto da página. O domínio gratuito será atribuído pela Cloudflare, no formato `https://NOME-ESCOLHIDO.pages.dev`. O endereço exato só existe depois que você concluir a criação do projeto.

## Como conferir se funcionou

Depois de publicado, substitua `NOME-ESCOLHIDO` pelo endereço que a Cloudflare mostrar:

- Abra `https://NOME-ESCOLHIDO.pages.dev/api/health`. A resposta deve ser JSON com `"ok": true`, `"model": "DOCA.1"` e `"version": "1.0.0"`.
- Abra `https://NOME-ESCOLHIDO.pages.dev/`. No topo do chat deve aparecer **DOCA.1 conectado**.
- Teste no chat: `quanto é 17 + 25`. A resposta esperada é `Resultado: 42`.

Se `/api/health` devolver uma página 404, a pasta `functions/` não foi publicada como Pages Functions. Confira se o projeto Cloudflare está conectado ao repositório correto, com diretório raiz na raiz do repositório e diretório de saída `./`, e faça um novo deploy.

## Por que não usar o link github.io para o chat?

GitHub Pages é hospedagem estática. Ele publica HTML, CSS e JavaScript, mas não executa funções do servidor. Por isso, o endereço `monqrb.github.io/monaco-ai` serve a interface e não pode responder em `/api/chat`.

## Segurança e custos

Não compartilhe senha da Cloudflare ou token de API no chat. A conta gratuita permite testar a função pequena da DOCA.1 dentro dos limites gratuitos do serviço; limites e termos podem mudar. A rede DOCA.1 é um classificador de intenção com ferramentas próprias, não um LLM de conhecimento geral.
