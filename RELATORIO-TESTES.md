# Relatório de testes — Monaco AI 1.2.0

**Resultado:** 44 de 44 verificações automatizadas passaram em Chromium.

## Cobertura

- Interface 1.2 e visual editorial refinado; preferências e pesquisa automática inicialmente habilitada.
- Roteamento de pesquisa por intenção e respeito ao botão para desligar a pesquisa automática.
- Bloqueio da busca automática para anexos, textos longos, e-mails, CPF, credenciais e sinais de dados pessoais de saúde; pergunta geral sobre CPF continua elegível.
- Consultas de pesquisa simuladas para Wikimedia, GDELT, Crossref, Stack Overflow e Open Library.
- Links HTTPS, domínio/provedor, trechos e data do índice GDELT identificada corretamente.
- Aviso dos limites: os trechos não constituem verificação independente de cada afirmação.
- Fontes ligadas às mensagens e mantidas no histórico.
- Tratamento honesto quando uma fonte falha ou fica indisponível.
- Criação de SVGs para motivos temáticos (capivara, escola, Natal, Bíblia) e variações distintas.
- Exportação de arte vetorial para PNG pelo navegador.
- Revisão estática identifica execução dinâmica e CSS incompleto; plano de testes sugere entradas inválidas.
- Modelos de calculadora, lista de tarefas, formulário, quiz, temporizador, notas, jogo de adivinhação, portfólio e landing page abrem em Chromium e executam suas interações testadas.
- Persistência local de tarefas e notas nos modelos que a oferecem.
- Ausência de chamadas a provedores de modelos pré-treinados ou ao gerador de imagem externo nos fluxos verificados.
- Ausência de erros de JavaScript e console nos cenários da suíte.

## Como foram executados

Playwright automatizou o navegador Chromium com um armazenamento local de teste. As respostas das APIs externas de pesquisa foram **simuladas (mock)** com respostas fixas para testar o processamento, a apresentação dos resultados e o tratamento de falhas. Portanto, os testes não demonstram que as APIs estão acessíveis pela rede real, nem validam a qualidade ou atualidade dos resultados em produção.

## Limites da validação

Os testes não equivalem a uma auditoria de segurança ou qualidade, não provam que todo pedido arbitrário terá resposta correta e não substituem um ensaio em aparelhos físicos. A exportação PNG foi exercitada no Chromium de teste. A publicação pública do GitHub Pages e a instalação PWA no celular devem ser conferidas no endereço publicado. A geração de imagem é procedural/vetorial, e a programação usa templates e análise estática.
