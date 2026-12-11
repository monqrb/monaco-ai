# Monaco AI 1.2 — núcleo autoral local

Aplicativo PWA em português com chat, pesquisa na internet, estúdio vetorial, programação, arquivos, rotina e microjogos. A interface foi refinada para uma aparência mais sóbria, com paleta vinho e bege e monograma M.

## O que há nesta versão

- **Pesquisa automática:** quando a pergunta pede informação externa, a Monaco consulta fontes públicas em paralelo e mostra os trechos, links, provedores e datas disponíveis. O recurso pode ser desligado nas Configurações.
- **Fontes:** Wikimedia para referências enciclopédicas; GDELT para notícias recentes; Crossref para pesquisas acadêmicas; Stack Overflow para dúvidas de programação; Open Library para livros. O tipo de fonte depende do assunto. Google, Bing e DuckDuckGo são pesquisas complementares em páginas externas.
- **Programação:** modelos de calculadora, lista de tarefas, formulário com validação no navegador, quiz, temporizador, notas locais, jogo de adivinhação, portfólio e página inicial; geração de arquivos HTML/CSS/JavaScript e estrutura Python; revisão estática de padrões conhecidos e sugestão de cenários de teste.
- **Estúdio de imagens:** composições vetoriais SVG com temas, paletas, proporções e variações. Exportação SVG e PNG.
- **Organização:** tarefas, notas, projetos, conversas, memória e preferências salvos localmente.

## Como a pesquisa funciona

A Monaco usa interfaces públicas de pesquisa, sem chave de API no aplicativo. As fontes podem ficar indisponíveis, bloquear acessos ou retornar resultados incompletos. A resposta apresenta trechos recuperados e ordenados por correspondência de palavras; não verifica independentemente cada afirmação e não substitui a leitura da fonte original. Confira o contexto, o responsável pela publicação e a data original.

**Privacidade:** quando a pesquisa automática está ativada, o texto de uma pergunta elegível pode ser enviado às fontes públicas consultadas. Para reduzir o risco de exposição, a busca automática é bloqueada para mensagens com anexos ou conteúdo de documentos, textos longos, e-mails, CPF/CNPJ, credenciais e sinais de informações pessoais de saúde. Na página de pesquisa, o envio é iniciado manualmente; não digite dados pessoais ou informações confidenciais. As chamadas dependem de conexão com a internet.

## O que a Monaco Core é — e o que não é

A Monaco Core foi escrita em JavaScript para este projeto. Não carrega WebLLM, Qwen, pesos de redes neurais ou outro modelo pré-treinado. O núcleo combina regras de diálogo, classificação de intenção, analisador matemático seguro, busca lexical, modelos de código, verificações estáticas e composição gráfica por SVG.

A memória guarda fatos, documentos e correções no navegador. Isso **não é treinamento de uma rede neural**: o programa não altera pesos, não aprende sozinho pela internet e não adquire compreensão geral comparável à de um grande modelo de linguagem.

### Limites importantes

- **Texto e raciocínio:** respostas são guiadas por regras, ferramentas locais e trechos da pesquisa. A Monaco não tem compreensão aberta ou fluência geral de um LLM.
- **Pesquisa:** resultados são extratos das fontes e organizados por correspondência de palavras. A Monaco não faz checagem factual independente nem síntese crítica neural.
- **Imagens:** são ilustrações vetoriais procedurais, não fotografias realistas nem imagens geradas por modelo de difusão.
- **Programação:** os projetos começam a partir de modelos reutilizáveis. A revisão é estática e o plano de testes apenas sugere casos; o app não executa compilador nem garante software arbitrário pronto para produção.
- **Arquivos:** PDFs com texto selecionável podem ser extraídos com biblioteca auxiliar. Imagens anexadas são exibidas, mas não interpretadas semanticamente pelo núcleo.
- **Armazenamento:** conversas, memória, projetos e rotina ficam no navegador deste dispositivo; não há sincronização automática.

## Instalação PWA gratuita

1. Publique os arquivos em hospedagem HTTPS, por exemplo GitHub Pages.
2. No navegador do celular, abra o endereço publicado.
3. Use **Adicionar à tela inicial** ou **Instalar aplicativo**.
4. Para atualizar uma instalação antiga, feche e reabra o app conectado à internet; o service worker usa cache versionado.

Para GitHub Pages: em **Settings → Pages**, selecione **Deploy from a branch**, a branch main e a pasta raiz. Endereço esperado: https://monqrb.github.io/monaco-ai/.

## Testes

O relatório RELATORIO-TESTES.md descreve a cobertura e as limitações. Na suíte atual, **44 de 44 verificações automatizadas passaram** em Chromium, incluindo modelos interativos, exportação PNG, respostas simuladas das fontes e bloqueios de privacidade. As respostas das APIs de pesquisa foram simuladas nos testes; isso não confirma a disponibilidade das fontes na rede real ou instalação em aparelhos físicos.
