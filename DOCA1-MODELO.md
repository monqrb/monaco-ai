# DOCA.1 — primeira versão da inteligência autoral

A DOCA.1 é um modelo pequeno e original criado para este projeto. Não encaminha conversas para GPT, Qwen, Claude, Hugging Face ou outro serviço de inferência. Também não baixa modelos de vários gigabytes para o telefone ou computador.

## Rede neural

A primeira versão usa uma rede feed-forward de classificação:
- 128 características de entrada, compostas por palavras, pares de palavras e sequências curtas de caracteres.
- 16 neurônios na camada oculta, com ativação ReLU.
- 11 saídas para classificar a intenção do pedido.
- Pesos numéricos compactados em int8 e incluídos diretamente na função do servidor.
- Inferência executada no servidor Cloudflare Pages Functions.

As regras explícitas identificam pedidos comuns com alta precisão. Quando nenhuma regra se aplica, a rede neural classifica a mensagem. O motor escolhe uma ferramenta de resposta com base nessa classe.

## Ferramentas incluídas

- Matemática: porcentagens e operações aritméticas básicas com analisador de expressões.
- Escrita: mensagens curtas e modelos de convite, agradecimento e aniversário.
- Planejamento: roteiro inicial em etapas.
- Educação: estrutura básica de atividade escolar.
- Programação: exemplos iniciais, não um gerador avançado de software.
- Resumo: seleção extrativa de frases do próprio texto.
- Conhecimento: pequena base de explicações e consulta opcional à Wikipédia em português.

## Limites importantes

A DOCA.1 v1.0 **não é um grande modelo de linguagem generativo**. A rede neural classifica intenções; ela não aprende a produzir linguagem aberta, desenvolver raciocínios longos ou responder qualquer assunto. As respostas são montadas por ferramentas próprias e por uma pequena base de conhecimento. O desempenho é limitado, e a classificação pode errar quando recebe frases fora dos exemplos e regras.

O script `training/train_doca1.py` é a rotina de treinamento para gerar novos pesos candidatos a partir de exemplos em português. O resultado deve ser avaliado em um conjunto de teste separado e incorporado ao código do servidor em uma atualização posterior. A precisão observada em exemplos sintéticos não deve ser tratada como uma avaliação independente do desempenho real.

## Privacidade e execução

O texto da conversa é enviado ao endpoint do servidor DOCA.1 para processamento. O aparelho não baixa pesos neurais. Quando a pesquisa opcional é usada, o servidor consulta a Wikipédia; portanto, termos da busca são enviados a esse serviço externo. Evite enviar informações pessoais ou sigilosas.

## Próximas versões

Uma evolução responsável exige ampliar o conjunto de treinamento, criar um conjunto de testes separado por classe, medir confusões, incluir mais ferramentas e revisar a qualidade das respostas. Para chegar a um modelo generativo amplo seria necessário um projeto de treinamento muito maior, com grandes conjuntos de dados e capacidade computacional adequada.
