# Monaco AI — núcleo autoral local

Aplicativo PWA em português com chat, histórico local, programação, composições SVG, arquivos, rotina e microjogos. A interface usa vinho, bege e um monograma M.

## O que é a Monaco Core

A Monaco Core foi escrita em JavaScript para este projeto. Ela não carrega WebLLM, Qwen, pesos de redes neurais ou outro modelo pré-treinado. Também não usa chave de API paga e não exige WebGPU.

O núcleo combina roteamento por intenção, regras de diálogo, parser matemático seguro, busca local por palavras-chave, memória explícita, geradores estruturados HTML/CSS/JavaScript/Python, análise estática simples de código e composições SVG por formas e padrões.

## Aprendizagem: o que faz e o que não faz

A Monaco guarda informações que a pessoa fornece e pode recuperá-las em conversas futuras no mesmo navegador. Correções são armazenadas como exemplos e preferências. Os dados ficam no armazenamento local do aparelho e podem ser exportados ou apagados.

Isso **não é treinamento de uma rede neural**. O programa não altera pesos, não aprende sozinho pela internet e não adquire conhecimento geral como um grande modelo de linguagem. Ele responde usando suas regras, ferramentas e o conteúdo salvo. Quando não encontra base suficiente, deve admitir a limitação.

## Capacidades e limites

- Texto: respostas guiadas por regras, rascunhos, revisão simples, resumos por relevância de frases e planos estruturados. Não tem compreensão aberta ou fluência geral de um LLM.
- Programação: gera estruturas iniciais reutilizáveis, analisa padrões e permite editar/testar a prévia. Não substitui uma pessoa desenvolvedora nem garante que qualquer pedido arbitrário resulte em software completo.
- Imagens: compõe SVGs vetoriais (cartões, flores, bolos, paisagens, corações e desenhos simples); não gera fotografias realistas.
- Arquivos: a extração de PDF pode carregar uma biblioteca gratuita quando a função é usada. Imagens anexadas são exibidas, mas não interpretadas semanticamente pelo núcleo.
- Pesquisa: usa fontes externas e mecanismos de busca; requer internet.
- Armazenamento: conversas, fatos, documentos, projetos e rotina ficam neste navegador. Não há sincronização automática entre dispositivos.

## Gratuito e privacidade

O núcleo funciona localmente, sem cadastro, API paga, assinatura ou download de pesos de modelos. Bibliotecas auxiliares de PDF e ZIP podem ser baixadas da internet quando usadas. Os dados salvos permanecem no navegador até serem exportados ou apagados.

## Publicação gratuita no GitHub Pages

1. Abra **Settings → Pages**.
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha `main` e a pasta `/(root)`.
4. Salve e aguarde a publicação.

Endereço esperado: https://monqrb.github.io/monaco-ai/.

## Testes realizados

Foram aprovadas 31 verificações automatizadas em Chromium: sintaxe, interface, chat, aritmética, memória, correções, limites de armazenamento, geração de código, prévia executável, SVG, rotina, layout móvel e ausência de requisições a modelos pré-treinados. Consulte `RELATORIO-TESTES.md`.

Os testes não substituem ensaios em celulares físicos nem confirmam a disponibilidade pública do GitHub Pages.
