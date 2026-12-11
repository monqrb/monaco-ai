# Monaco AI

Aplicativo web instalável (PWA), em português, com identidade visual azul-marinho e dourado.

## Publicação gratuita no GitHub Pages

1. Abra **Settings → Pages** neste repositório.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch **main** e a pasta **/(root)**.
4. Clique em **Save** e aguarde a publicação.
5. O endereço esperado é: https://monqrb.github.io/monaco-ai/

## Instalação no celular

- **Android:** abra o endereço no Chrome e use “Instalar app” ou “Adicionar à tela inicial”.
- **iPhone:** abra no Safari → Compartilhar → Adicionar à Tela de Início.

## Observações

- A interface e os cinco blocos do aplicativo são armazenados pelo service worker para abrir depois de pelo menos um primeiro acesso completo.
- A primeira abertura exige internet para baixar o pacote e carregar bibliotecas externas.
- A IA local via WebGPU exige navegador e aparelho compatíveis e faz download do modelo no primeiro uso. Não usa chave de API, mas consome armazenamento e memória do aparelho.
- Recursos conectados à internet (pesquisa, bibliotecas externas e downloads de modelos) precisam de conexão.
- A rotina e dados de uso são gravados localmente no navegador; não há sincronização entre aparelhos nesta versão.
