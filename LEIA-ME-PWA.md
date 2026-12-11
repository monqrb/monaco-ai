# Monaco AI 1.2 — leitura rápida e instalação

A Monaco AI é um aplicativo web instalável (PWA). Para instalar, hospede esta pasta em HTTPS, abra o endereço no navegador e escolha **Adicionar à tela inicial** ou **Instalar aplicativo**.

## Principais recursos

- Chat com núcleo JavaScript escrito para o projeto, memória local e ferramentas próprias.
- Pesquisa automática opcional em fontes públicas, com links e trechos para conferência.
- Estúdio de ilustração vetorial com variações e exportação SVG/PNG.
- Programação com modelos de projetos, revisão estática e sugestões de testes.
- Rotina, tarefas, arquivos e microjogos.

## Pesquisa e privacidade

A pesquisa pode consultar Wikimedia, GDELT, Crossref, Stack Overflow e Open Library conforme o assunto. Ela exige internet e os serviços podem falhar ou retornar dados incompletos. Confira os resultados na fonte original.

O texto de perguntas elegíveis é enviado às fontes públicas. Para reduzir exposição, a pesquisa automática não é acionada quando há anexos, texto longo ou possíveis dados pessoais, identificadores e credenciais. Na pesquisa manual, não digite dados pessoais ou confidenciais. A pesquisa automática pode ser desligada em Configurações.

## Limitações

A Monaco não é um grande modelo de linguagem nem treina uma rede neural. Suas respostas usam regras e ferramentas locais. As ilustrações são vetoriais e não fotográficas. Os modelos de programação são pontos de partida, e a revisão de código é estática. A memória fica apenas neste navegador.

## Arquivos principais

- index.html: aplicativo completo.
- Monaco-AI-unico.html: versão em arquivo único.
- monaco-core.js: código do núcleo local.
- manifest.webmanifest e sw.js: configuração PWA e cache.
- RELATORIO-TESTES.md: resumo dos testes automatizados.

Para mais detalhes, consulte README.md.
