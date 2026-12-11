# Arquitetura da Monaco Core 1.2

## Fluxo de conversa

1. sendChat() lê a pergunta e os anexos localmente.
2. MonacoCore.shouldResearch() classifica se a pergunta precisa de fontes externas e aplica bloqueios de privacidade.
3. Se a pesquisa automática estiver habilitada e a pergunta passar pelos bloqueios, collectResearch() consulta provedores públicos aplicáveis ao tema.
4. Os resultados são filtrados para links HTTPS, removidos duplicados e apresentados como trechos com origem e data disponível.
5. Se não houver pesquisa automática, answer() segue as regras, cálculos, memória local e geradores especializados.

## Pesquisa externa

- Wikimedia MediaWiki: busca e extratos enciclopédicos, em português com fallback para inglês.
- GDELT DOC: índice de notícias dos últimos três meses; “Visto no índice” é a data de indexação indicada pelo serviço e não deve ser confundida com a publicação original.
- Crossref: registros bibliográficos e resumos quando disponíveis para temas acadêmicos.
- Stack Exchange: perguntas e respostas técnicas para consultas de programação.
- Open Library: registros de livros para consultas literárias.

As chamadas usam APIs públicas sem chave. O código usa Promise.allSettled, timeout e tratamento de falhas. A resposta é extrativa: trechos são ordenados por sobreposição lexical com a consulta. Não há verificação independente de afirmações, síntese neural, classificação de credibilidade ou garantia de atualidade. O usuário deve abrir as fontes e conferir o material original.

## Privacidade da pesquisa

A busca automática não envia perguntas que contenham marcadores de anexos ou conteúdo extraído, excedam 600 caracteres, incluam e-mail, CPF/CNPJ, credenciais, certos identificadores de contato ou sinais explícitos de informação pessoal de saúde. A pesquisa manual é iniciada pelo usuário, limitada a 320 caracteres e acompanhada de aviso de que a consulta é enviada a fontes públicas. Estes filtros heurísticos reduzem risco, mas não detectam todo dado pessoal; o usuário ainda deve evitar informações confidenciais.

## Índice e aprendizagem local

A recuperação usa frequência e correspondência de palavras, com bônus por título e itens pessoais. Não usa embeddings nem busca semântica neural. Fatos, documentos, correções e preferências ficam no armazenamento do navegador e não são sincronizados. Guardar e recuperar uma correção não altera pesos de rede neural.

## Programação

codeProject() escolhe modelos para calculadora, tarefas, formulário, quiz, temporizador, notas, jogo, portfólio e landing page, além de exemplos e arquivos auxiliares em HTML/CSS/JS/Python. reviewCode() executa verificações estáticas por expressões e padrões conhecidos. testPlan() sugere entradas e cenários; não executa esses testes nem substitui compilador, linters completos ou revisão humana.

## Geração vetorial

createSVG() escolhe motivos gráficos por palavras-chave e combina primitivas vetoriais, paletas, proporções e variações determinísticas. O navegador pode converter o SVG em PNG para exportação. Não há geração por difusão, fotografia ou modelo neural de imagem.

## Limite arquitetural

A Monaco é um conjunto autoral de ferramentas e regras JavaScript. Melhorias no roteamento, templates, índice e verificações aumentam utilidade em tarefas delimitadas, mas não transformam o núcleo em um LLM de linguagem aberta.
