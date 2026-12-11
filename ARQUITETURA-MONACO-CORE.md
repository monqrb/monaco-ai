# Arquitetura da Monaco Core

## Fluxo de conversa
1. `answer()` normaliza e classifica o pedido.
2. Comandos explícitos de memória são tratados primeiro.
3. Perguntas matemáticas usam parser recursivo seguro.
4. Perguntas de conhecimento consultam a base fixa e o índice local de fatos/documentos.
5. Intenções de texto, plano ou programação usam geradores especializados.
6. Se não houver fonte ou ferramenta adequada, a resposta explica a limitação.

## Índice local
A recuperação atual usa frequência de termos e bônus por título/itens pessoais. É uma busca lexical leve, não embeddings, vetores semânticos, atenção ou inferência neural. Materiais são limitados para proteger a quota do localStorage.

## Código
`codeProject()` constrói templates e arquivos complementares; `explainCode()` faz verificações estáticas de padrões conhecidos. “Melhorar” significa formatação e revisões seguras, não refatoração inteligente arbitrária.

## Geração vetorial
`createSVG()` monta ilustrações em SVG com padrões de formas, cores e motivos identificados por palavras-chave. Não há difusão ou modelo neural.

## Evolução futura
Sem modelo externo, é possível ampliar o corpus curado, adicionar parsers específicos, aumentar os geradores e criar testes para cada ferramenta. Linguagem aberta comparável a um LLM exigiria treinar e hospedar um modelo com grandes dados e recursos computacionais; isso não é obtido apenas adicionando regras a este JavaScript.
