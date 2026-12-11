// MONACO CORE — núcleo autoral da Monaco AI 1.2.0.
/*
 * Núcleo local com ferramentas determinísticas, recuperação lexical e memória explícita.
 * Não é um modelo de linguagem neural e não atualiza pesos.
 */
const MonacoCore = (() => {
  const VERSION = 'monaco-core-1.2.0';
  // Limites conservadores para proteger o espaço local do navegador.
  const MAX_DOCS = 20;
  const MAX_DOC_CHARS = 35000;
  const MAX_TOTAL_CHARS = 450000;
  const MAX_FACTS = 100;
  const stopWords = new Set(('a ao aos as o os um uma uns umas de da das do dos em no na nos nas por para com sem sob sobre entre e ou mas que se sua suas seu seus meu minha meus minhas você voces nós eles elas eu tu ele ela isso isto aquilo este esta esse essa como qual quais quando onde porque porquê portanto também muito muita muitos muitas pouco pouca mais menos já não sim ser estar ter fazer pode podem quero quer gostaria ajuda ajude favor por favor').split(' '));
  const commonFacts = [
    {title:'Fotossíntese', tags:'fotossíntese plantas clorofila luz', text:'A fotossíntese é o processo pelo qual plantas, algas e algumas bactérias usam a energia da luz para transformar água e gás carbônico em açúcares. Nesse processo, geralmente liberam oxigênio. A clorofila ajuda a captar a luz.'},
    {title:'Frações', tags:'fração matemática numerador denominador', text:'Uma fração representa partes de um todo dividido em partes iguais. O numerador, na parte de cima, indica quantas partes foram consideradas. O denominador, na parte de baixo, indica em quantas partes iguais o todo foi dividido. Exemplo: 3/4 significa três de quatro partes iguais.'},
    {title:'Substantivo', tags:'substantivo português língua nome', text:'Substantivo é a palavra que nomeia pessoas, animais, lugares, objetos, sentimentos e ideias. Exemplos: menina, cachorro, escola, lápis, alegria e amizade.'},
    {title:'Adjetivo', tags:'adjetivo português qualidade característica', text:'Adjetivo é a palavra que caracteriza um substantivo, indicando qualidade, estado ou aparência. Exemplos: casa bonita, menino curioso, dia ensolarado.'},
    {title:'Verbo', tags:'verbo português ação estado fenômeno', text:'Verbo é a palavra que expressa ação, estado ou fenômeno da natureza. Exemplos: correr, estudar, estar, parecer, chover.'},
    {title:'Sistema solar', tags:'sistema solar planetas sol astronomia', text:'O Sistema Solar é formado pelo Sol e pelos corpos celestes que estão sob sua influência gravitacional. Os oito planetas, em ordem a partir do Sol, são Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno.'},
    {title:'Ciclo da água', tags:'ciclo água evaporação condensação precipitação', text:'O ciclo da água é o movimento contínuo da água na natureza. O calor provoca evaporação; o vapor esfria e se condensa formando nuvens; depois a água retorna à superfície por precipitação, como chuva.'},
    {title:'Multiplicação', tags:'multiplicação matemática vezes grupos iguais', text:'Multiplicar é somar grupos de mesma quantidade. Exemplo: 4 × 3 representa quatro grupos com três elementos cada, totalizando 12.'},
    {title:'Divisão', tags:'divisão matemática repartir distribuir', text:'Dividir é repartir uma quantidade em partes iguais ou descobrir quantas vezes uma quantidade cabe em outra. Exemplo: 12 ÷ 3 = 4.'},
    {title:'Pontuação', tags:'pontuação português ponto vírgula interrogação exclamação', text:'O ponto final encerra uma frase declarativa. A vírgula marca pequenas pausas e separa elementos. O ponto de interrogação indica pergunta. O ponto de exclamação expressa emoção, surpresa ou ordem.'},
    {title:'Meio ambiente', tags:'meio ambiente sustentabilidade reciclagem natureza', text:'Meio ambiente é o conjunto de elementos naturais e das relações que sustentam a vida. Cuidar dele envolve reduzir desperdício, reutilizar materiais, reciclar, economizar água e energia e proteger os seres vivos.'},
    {title:'Estados físicos da água',tags:'agua sólido liquido gasoso estados físicos matéria',text:'A água pode ser encontrada nos estados sólido (gelo), líquido (água) e gasoso (vapor). A fusão transforma o gelo em líquido; a evaporação transforma líquido em vapor; a condensação transforma vapor em líquido; e a solidificação transforma água em gelo.'},
    {title:'Sistema monetário brasileiro',tags:'real moeda cédulas dinheiro centavos matemática',text:'A moeda oficial do Brasil é o real, representado pelo símbolo R$. Um real corresponde a cem centavos. Para trabalhar com dinheiro, é importante comparar valores, compor quantias e calcular troco.'},
    {title:'Seres vivos',tags:'seres vivos animais plantas características vida',text:'Os seres vivos nascem, crescem, podem se reproduzir e morrem. Animais, plantas, fungos e microrganismos são exemplos de seres vivos. Eles precisam de condições adequadas para viver, como água, energia e nutrientes.'},
    {title:'HTML', tags:'html programação web estrutura página', text:'HTML é uma linguagem de marcação usada para organizar o conteúdo de páginas web. Elementos como h1, p, a, img, main e section descrevem títulos, parágrafos, links, imagens e regiões do documento.'},
    {title:'CSS', tags:'css programação estilo web design', text:'CSS é a linguagem usada para definir a apresentação visual de páginas web, como cores, fontes, espaçamento, alinhamento, grades e adaptação a telas diferentes.'},
    {title:'JavaScript', tags:'javascript programação lógica navegador interação', text:'JavaScript é uma linguagem de programação usada para criar interatividade e lógica em páginas web. Pode responder a cliques, validar formulários, manipular dados e atualizar a interface.'},
    {title:'Python', tags:'python programação linguagem sintaxe', text:'Python é uma linguagem de programação conhecida por uma sintaxe legível. É usada em automação, análise de dados, educação, ciência e desenvolvimento de software.'}
  ];

  function normalise(value='') {
    return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9_+#./\s-]/g,' ').replace(/\s+/g,' ').trim();
  }
  function words(value='') { return normalise(value).split(/\s+/).filter(w=>w.length>1&&!stopWords.has(w)); }
  function escapeHTML(value='') { return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function ensureLearningState() {
    if (!state.learning || typeof state.learning!=='object') state.learning={facts:[],documents:[],corrections:[],preferences:{tone:'claro e natural',detail:'equilibrado'},updatedAt:Date.now()};
    const l=state.learning;
    if(!Array.isArray(l.facts))l.facts=[];
    if(!Array.isArray(l.documents))l.documents=[];
    if(!Array.isArray(l.corrections))l.corrections=[];
    if(!l.preferences)l.preferences={tone:'claro e natural',detail:'equilibrado'};
    return l;
  }
  function persist() { if (typeof saveState==='function') saveState(); }
  function learn(text, title='Material aprendido', source='manual') {
    const clean=String(text||'').replace(/\u0000/g,'').trim();
    if(clean.length<12) return {ok:false,message:'Inclua um texto um pouco maior para aprender.'};
    const l=ensureLearningState();
    const existing=l.documents.find(d=>normalise(d.title)===normalise(title));
    if(!existing && l.documents.length>=MAX_DOCS){
      l.documents=l.documents.slice(0,MAX_DOCS-1);
    }
    const used=l.documents.reduce((total,d)=>total+String(d.content||'').length,0)-(existing?String(existing.content||'').length:0);
    const available=Math.max(0,MAX_TOTAL_CHARS-used);
    if(available<100)return {ok:false,message:'A memória local está cheia. Remova materiais antigos em Aprender antes de adicionar outro.'};
    const content=clean.slice(0,Math.min(MAX_DOC_CHARS,available));
    const doc={id:existing?.id||(typeof id==='function'?id():'doc-'+Date.now()),title:String(title).slice(0,100),source,content,createdAt:existing?.createdAt||Date.now(),updatedAt:Date.now()};
    if(existing){Object.assign(existing,doc);}
    else{l.documents.unshift(doc);l.documents=l.documents.slice(0,MAX_DOCS);}
    l.updatedAt=Date.now();persist();
    const clipped=content.length<clean.length;
    return {ok:true,message:`Aprendi o material “${doc.title}”. Ele ficará disponível neste aparelho.${clipped?' O texto foi limitado para proteger o espaço de armazenamento.':''}`,id:doc.id};
  }
  function remember(text) {
    const l=ensureLearningState();
    const clean=String(text||'').trim().replace(/[.!?]+$/,'');
    if(clean.length<4) return {ok:false,message:'Escreva o que devo guardar na memória.'};
    const duplicate=l.facts.some(f=>normalise(f.text)===normalise(clean));
    if(duplicate)return {ok:true,message:'Isso já está guardado na minha memória.'};
    l.facts.unshift({id:typeof id==='function'?id():'fact-'+Date.now(),text:clean.slice(0,700),createdAt:Date.now()});
    l.facts=l.facts.slice(0,MAX_FACTS);l.updatedAt=Date.now();persist();
    return {ok:true,message:'Guardei essa informação na memória local da Monaco. Vou considerá-la nas próximas conversas neste aparelho.'};
  }
  function forget(query) {
    const l=ensureLearningState();const q=normalise(query||'');
    if(!q){l.facts=[];l.documents=[];l.corrections=[];persist();return 'Apaguei a memória e os materiais aprendidos localmente.';}
    const before=l.facts.length+l.documents.length;
    l.facts=l.facts.filter(f=>!normalise(f.text).includes(q)&&!q.includes(normalise(f.text).slice(0,35)));
    l.documents=l.documents.filter(d=>!normalise(d.title).includes(q)&&!normalise(d.content).includes(q));
    l.updatedAt=Date.now();persist();
    return before===l.facts.length+l.documents.length?'Não encontrei esse item na memória.':'Removi da memória local os itens correspondentes.';
  }
  function corpus() {
    const l=ensureLearningState();
    return [...commonFacts.map(x=>({...x,kind:'base'})),...l.facts.map(x=>({title:'Memória pessoal',text:x.text,tags:'memoria pessoal',kind:'fact',id:x.id})),...l.documents.map(x=>({title:x.title,text:x.content,tags:x.title,kind:'document',id:x.id}))];
  }
  function retrieve(query, limit=4) {
    const q=words(query);if(!q.length)return [];
    const docs=corpus().map((doc,index)=>{
      const all=words(`${doc.title} ${doc.tags||''} ${doc.text}`);const counts=new Map();all.forEach(w=>counts.set(w,(counts.get(w)||0)+1));
      let score=0;for(const term of new Set(q)){const tf=counts.get(term)||0;if(tf)score+=1.2+Math.log1p(tf);}
      const phrase=normalise(doc.title);if(phrase&&normalise(query).includes(phrase))score+=5;
      if(doc.kind==='fact')score+=1.05;
      return {...doc,score,index};
    }).filter(d=>d.score>=2.25).sort((a,b)=>b.score-a.score);
    const chosen=[];const seen=new Set();
    for(const d of docs){const key=d.id||d.title;if(seen.has(key))continue;seen.add(key);chosen.push(d);if(chosen.length>=limit)break;}
    return chosen;
  }
  function saveFeedback(prompt,answer,correction='') {
    const l=ensureLearningState();l.corrections.unshift({id:typeof id==='function'?id():'fb-'+Date.now(),prompt:String(prompt||'').slice(0,1200),answer:String(answer||'').slice(0,1800),correction:String(correction||'').slice(0,1800),createdAt:Date.now()});l.corrections=l.corrections.slice(0,40);
    if(correction) remember(`Preferência/correção aprendida: ${correction}`);
    if(l.corrections.length>=3)l.preferences.detail='orientado pelas correções';
    persist();
  }

  // Avaliador aritmético seguro: parser recursivo, sem eval() nem Function().
  function calculate(text) {
    let source=String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/,/g,'.');
    source=source.replace(/[×✕]/g,'*').replace(/[÷]/g,'/');
    const match=source.match(/(?:quanto\s+(?:e|da|fica)|calcule|calcular|resolva|resultado de|soma de|subtracao de|multiplicacao de|divisao de)\s+(.+?)(?:\?|$)/);
    if(match)source=match[1];
    source=source.replace(/\bmultiplicado\s+por\b|\bvezes\b/g,'*').replace(/\bdividido\s+por\b|\bdividido\b/g,'/').replace(/\bmais\b/g,'+').replace(/\bmenos\b/g,'-');
    source=source.replace(/(\d+(?:\.\d+)?)\s*%/g,'($1/100)');
    source=source.replace(/[^0-9()+*/.%^\-\s]/g,' ').trim();
    if(!source||!/[+*/^()-]/.test(source))return null;
    const tokens=(source.match(/\d+(?:\.\d+)?|[()+*/%^\-]/g)||[]);
    if(!tokens.length)return null;
    let i=0;
    function expr(){let v=term();while(tokens[i]==='+'||tokens[i]==='-'){const op=tokens[i++],r=term();v=op==='+'?v+r:v-r;}return v;}
    function term(){let v=power();while(['*','/','%'].includes(tokens[i])){const op=tokens[i++],r=power();if((op==='/'||op==='%')&&r===0)throw Error('divisão por zero');v=op==='*'?v*r:op==='/'?v/r:v%r;}return v;}
    function power(){let v=unary();if(tokens[i]==='^'){i++;v=Math.pow(v,power());}return v;}
    function unary(){if(tokens[i]==='+'){i++;return unary();}if(tokens[i]==='-'){i++;return -unary();}return atom();}
    function atom(){const t=tokens[i++];if(t==='('){const v=expr();if(tokens[i++]!==')')throw Error('parênteses incompletos');return v;}if(t===undefined||!/^\d/.test(t))throw Error('expressão incompleta');return Number(t);}
    try{const result=expr();if(i!==tokens.length||!Number.isFinite(result)||Math.abs(result)>1e15)return null;return Number.isInteger(result)?String(result):String(Number(result.toFixed(8)));}
    catch(e){return e.message==='divisão por zero'?'Não é possível dividir por zero.':null;}
  }
  function summaryText(text, maxSentences=5) {
    const clean=String(text||'').replace(/\s+/g,' ').trim();if(!clean)return 'Não recebi texto para resumir.';
    const sentences=clean.match(/[^.!?]+[.!?]?/g)||[clean];if(sentences.length<=maxSentences)return clean;
    const freq=new Map();words(clean).forEach(w=>freq.set(w,(freq.get(w)||0)+1));
    const ranked=sentences.map((s,index)=>({s:s.trim(),index,score:words(s).reduce((n,w)=>n+(freq.get(w)||0),0)/(words(s).length||1)})).sort((a,b)=>b.score-a.score).slice(0,maxSentences).sort((a,b)=>a.index-b.index);
    return ranked.map(x=>x.s).join(' ');
  }
  function improveText(text) {
    let out=String(text||'').trim().replace(/[ \t]+/g,' ').replace(/\s+([,.;!?])/g,'$1').replace(/([,.;!?])(?=[A-Za-zÀ-ÿ])/g,'$1 ');
    if(!out)return 'Cole o texto que deseja revisar depois de dois-pontos ou entre aspas.';
    out=out.charAt(0).toLocaleUpperCase('pt-BR')+out.slice(1);
    if(!/[.!?…]$/.test(out))out+='.';
    return out;
  }
  function makePlan(prompt) {
    const topic=prompt.replace(/^(monaco[,: ]*)?(me ajude a|ajude-me a|crie|monte|organize|planeje|faça|faca)\s+/i,'').replace(/[.!?]+$/,'').trim()||'seu objetivo';
    return `Vamos organizar **${topic}** em etapas simples:\n\n1. **Defina o resultado:** descreva como saberemos que ficou pronto.\n2. **Liste o necessário:** materiais, informações, pessoas e tempo disponível.\n3. **Divida em pequenas tarefas:** comece pelo que desbloqueia as próximas etapas.\n4. **Estabeleça prioridades:** faça primeiro o que é importante e tem prazo.\n5. **Execute uma etapa por vez:** marque o que foi concluído e registre pendências.\n6. **Revise:** confira o resultado e ajuste o que faltar.\n\n**Próxima ação:** escolha a primeira tarefa que pode ser feita agora e registre-a em Minha rotina.`;
  }
  function explainCode(code, filename='arquivo') {
    const lines=String(code||'').split('\n');const nonEmpty=lines.filter(x=>x.trim());const ext=(filename.split('.').pop()||'').toLowerCase();
    const counts={functions:(code.match(/\bfunction\b|=>/g)||[]).length,conditions:(code.match(/\bif\b|\bswitch\b|\?[^:]+:/g)||[]).length,loops:(code.match(/\bfor\b|\bwhile\b|\.forEach\(/g)||[]).length,comments:(code.match(/\/\/|\/\*|#/g)||[]).length};
    const points=[];if(ext==='html'||/<html|<main|<body/i.test(code))points.push('A estrutura HTML organiza os elementos que serão exibidos no navegador.');if(ext==='css'||/\{[^}]*:[^}]*\}/.test(code))points.push('As regras CSS definem a aparência dos elementos por meio de seletores e propriedades.');if(ext==='js'||/\bconst\b|\blet\b|\bfunction\b|=>/.test(code))points.push('O JavaScript contém a lógica e as interações do programa.');
    if(counts.functions)points.push(`Há aproximadamente ${counts.functions} funções ou expressões de função.`);if(counts.conditions)points.push(`Foram encontrados ${counts.conditions} blocos/expressões condicionais.`);if(counts.loops)points.push(`Foram encontrados ${counts.loops} estruturas de repetição ou iteração.`);
    const risks=[];if(/innerHTML\s*=.*\+|innerHTML\s*=\s*`/s.test(code))risks.push('Revise o uso de innerHTML: conteúdo externo deve ser escapado para evitar injeção de HTML.');if(/eval\s*\(|new Function\s*\(/.test(code))risks.push('O código utiliza execução dinâmica. Evite eval ou Function com conteúdo não confiável.');if(/password|token|api[_-]?key/i.test(code))risks.push('Verifique se não há credenciais ou segredos escritos diretamente no arquivo.');
    return `**Leitura de ${filename}**\n\n- Linhas não vazias: ${nonEmpty.length}.\n- Funções/expressões de função identificadas: ${counts.functions}.\n- Condicionais identificadas: ${counts.conditions}.\n- Estruturas de repetição identificadas: ${counts.loops}.\n\n${points.join('\n')}\n\n${risks.length?'**Pontos para revisar**\n'+risks.map(x=>' - '+x).join('\n'):'Não encontrei, nas verificações simples, os padrões de risco mais comuns. Isso não substitui uma revisão completa nem a execução de testes.'}`;
  }
  function codeProject(prompt, fileName='index.html', existing='', mode='generate') {
    const p=normalise(prompt);const ext=(fileName.split('.').pop()||'').toLowerCase();
    if(mode==='explain')return {content:existing,answer:explainCode(existing,fileName)};
    if(mode==='review')return {content:existing,answer:reviewCode(existing,fileName)};
    if(mode==='tests')return {content:existing,answer:testPlan(prompt,existing,fileName)};
    if(mode==='improve'){
      const updated=String(existing||'').replace(/\t/g,'  ').replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n').trim();
      const review=reviewCode(updated,fileName);
      if(ext==='html'&&!/<!doctype html>/i.test(updated))return {content:`<!doctype html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Minha página</title>\n</head>\n<body>\n${updated}\n</body>\n</html>`,answer:'Organizei o conteúdo em uma estrutura HTML válida. Confira também o relatório de qualidade antes de publicar.'};
      return {content:updated,answer:'Revisei a organização e a indentação sem alterar a lógica que não consigo confirmar.\n\n'+review};
    }

    const asksCalc=/calculadora|somar|soma|operacoes matematicas/.test(p);
    const asksTodo=/lista de tarefas|to do|tarefas|afazeres/.test(p);
    const asksPortfolio=/portfolio|curriculo/.test(p);
    const asksForm=/formulario|formulário|contato|cadastro|inscricao|inscrição|login|fazer login/.test(p);
    const asksQuiz=/quiz|questionario|questionário|perguntas e respostas|trivia/.test(p);
    const asksTimer=/cronometro|cronômetro|temporizador|timer|contagem regressiva/.test(p);
    const asksNotes=/bloco de notas|anotacoes|anotações|notas pessoais/.test(p);
    const asksGame=/jogo|game/.test(p);
    const asksLanding=/landing page|pagina de vendas|site|pagina inicial|pagina institucional/.test(p);
    const kind=asksCalc?'calculator':asksTodo?'todo':asksForm?'form':asksQuiz?'quiz':asksTimer?'timer':asksNotes?'notes':asksGame?'game':asksPortfolio?'portfolio':asksLanding?'landing':'landing';
    const titleMap={calculator:'Calculadora',todo:'Lista de tarefas',form:'Formulário de contato',quiz:'Quiz interativo',timer:'Temporizador',notes:'Minhas anotações',game:'Jogo de adivinhação',portfolio:'Meu portfólio',landing:'Meu site'};
    const title=titleMap[kind]||'Meu projeto';
    if(ext==='py')return {content:pythonTemplate(prompt),answer:'Criei uma base Python com validação de entrada e ponto de partida claro. Execute com Python 3 e teste diferentes entradas.'};

    const htmlByKind={
      calculator:`<section class="app-card"><p class="eyebrow">FERRAMENTA</p><h1>Calculadora</h1><output id="display" aria-live="polite">0</output><div class="keys">${['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+','C'].map(k=>`<button type="button" data-key="${k}">${k}</button>`).join('')}</div></section>`,
      todo:`<section class="app-card"><p class="eyebrow">ORGANIZAÇÃO</p><h1>Minhas tarefas</h1><form id="taskForm"><label class="sr-only" for="taskInput">Nova tarefa</label><input id="taskInput" aria-label="Nova tarefa" placeholder="O que precisa ser feito?" maxlength="160" required><button type="submit">Adicionar</button></form><ul id="taskList" aria-live="polite"></ul><p id="taskCount" class="muted">0 tarefas</p></section>`,
      form:`<section class="app-card"><p class="eyebrow">FALE COM A GENTE</p><h1>Envie uma mensagem</h1><form id="contactForm" novalidate><label for="name">Nome</label><input id="name" name="name" autocomplete="name" required minlength="2"><label for="email">E-mail</label><input id="email" name="email" type="email" autocomplete="email" required><label for="message">Mensagem</label><textarea id="message" name="message" rows="4" required minlength="8"></textarea><button type="submit">Validar mensagem</button><p id="formStatus" role="status" aria-live="polite"></p></form><small>Este exemplo valida os dados no navegador. Para enviar mensagens, conecte um serviço de backend.</small></section>`,
      quiz:`<section class="app-card"><p class="eyebrow">DESAFIO</p><h1>Quiz rápido</h1><div id="quizQuestion" aria-live="polite"></div><div id="quizAnswers" class="quiz-answers"></div><p id="quizStatus" role="status" aria-live="polite"></p><button type="button" id="quizNext" disabled>Próxima pergunta</button></section>`,
      timer:`<section class="app-card"><p class="eyebrow">FOCO E TEMPO</p><h1>Temporizador</h1><div id="timerDisplay" class="timer-display">05:00</div><label for="timerMinutes">Minutos</label><input id="timerMinutes" type="number" min="1" max="180" value="5"><div class="actions"><button type="button" id="timerStart">Iniciar</button><button type="button" id="timerPause">Pausar</button><button type="button" id="timerReset">Reiniciar</button></div><p id="timerStatus" role="status" aria-live="polite">Pronto para começar.</p></section>`,
      notes:`<section class="app-card"><p class="eyebrow">ESPAÇO PESSOAL</p><h1>Minhas anotações</h1><label for="noteTitle">Título</label><input id="noteTitle" maxlength="80" placeholder="Título da anotação"><label for="noteBody">Anotação</label><textarea id="noteBody" rows="7" placeholder="Escreva sua ideia…"></textarea><div class="actions"><button id="noteSave" type="button">Salvar anotação</button><button id="noteClear" type="button">Limpar</button></div><p id="noteStatus" role="status" aria-live="polite"></p></section>`,
      game:`<section class="app-card"><p class="eyebrow">JOGO RÁPIDO</p><h1>Adivinhe o número</h1><p>Escolhi um número de 1 a 50. Você consegue descobrir?</p><form id="guessForm"><label for="guess">Seu palpite</label><input id="guess" type="number" min="1" max="50" required><button type="submit">Conferir</button></form><p id="result" aria-live="polite"></p><button id="restartGame" type="button">Novo jogo</button></section>`,
      portfolio:`<header class="hero"><p class="eyebrow">PORTFÓLIO PROFISSIONAL</p><h1>Olá, eu sou <span>Seu Nome</span>.</h1><p>Apresento aqui meus projetos, habilidades e experiências.</p><a href="#projetos">Conheça meu trabalho</a></header><section id="projetos"><h2>Projetos em destaque</h2><div class="cards"><article><h3>Projeto um</h3><p>Descreva um resultado importante.</p></article><article><h3>Projeto dois</h3><p>Conte brevemente sobre este trabalho.</p></article><article><h3>Projeto três</h3><p>Mostre o que você desenvolveu.</p></article></div></section><section><h2>Sobre mim</h2><p>Escreva uma apresentação curta e autêntica.</p></section><footer>Contato • seuemail@exemplo.com</footer>`,
      landing:`<header class="hero"><p class="eyebrow">UMA IDEIA QUE MERECE SER VISTA</p><h1>${escapeHTML(String(prompt||'Seu projeto').slice(0,70))}</h1><p>Apresente sua proposta com clareza, destaque o que torna sua solução útil e convide as pessoas a conhecer mais.</p><a href="#beneficios">Saiba mais</a></header><section id="beneficios"><h2>O que você oferece</h2><div class="cards"><article><h3>Benefício principal</h3><p>Explique o resultado que sua solução entrega.</p></article><article><h3>Como funciona</h3><p>Mostre as etapas de forma simples.</p></article><article><h3>Próximo passo</h3><p>Convide a pessoa a entrar em contato.</p></article></div></section><footer>Inclua aqui seus dados de contato.</footer>`
    };
    const css=`:root{font-family:Inter,system-ui,sans-serif;color:#382832;background:#f5eee6;font-synthesis:none}*{box-sizing:border-box}body{margin:0;padding:clamp(16px,4vw,42px);max-width:1040px;margin-inline:auto;line-height:1.6}h1{font-size:clamp(2rem,6vw,3.6rem);line-height:1.08;margin:.45rem 0 1rem;letter-spacing:-.04em}h2{font-size:1.7rem}p{color:#796c70}.eyebrow{font-size:.72rem;font-weight:750;letter-spacing:.16em;color:#8e5968;text-transform:uppercase}.hero,.app-card{background:linear-gradient(135deg,#552238,#7e4055);color:#fff8ef;border-radius:22px;padding:clamp(22px,5vw,48px);margin:0 auto 28px;box-shadow:0 14px 36px #55223818}.hero p,.app-card p{color:#f0dfe0;max-width:650px}.hero a,.app-card button{display:inline-block;background:#f0dfcc;color:#552238;padding:11px 16px;border-radius:10px;text-decoration:none;font-weight:700;border:0;cursor:pointer}.app-card{max-width:560px}.app-card label{display:block;font-size:.88rem;margin:12px 0 5px;color:#fff5ed}.app-card input,.app-card textarea{width:100%;padding:12px;border:1px solid #ffffff45;border-radius:9px;background:#fffaf5;color:#3b2a31;font:inherit}.app-card button{margin:10px 7px 0 0}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:13px}.cards article{background:#fffaf4;border:1px solid #e8d9cd;border-radius:14px;padding:19px}.cards h3{margin-top:0}footer{padding:25px 0;color:#88787b;border-top:1px solid #e7d9cf;margin-top:32px}#display{display:block;background:#fffaf4;color:#442337;padding:18px;border-radius:11px;text-align:right;font-size:2.2rem;min-height:74px;margin:16px 0}.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.keys button{font-size:1.1rem;min-height:48px}#taskForm,#guessForm{display:flex;gap:8px;align-items:end;flex-wrap:wrap}#taskInput,#guess{flex:1;min-width:120px}li{padding:9px 4px;border-bottom:1px solid #ffffff30;display:flex;align-items:center;gap:8px}li button{margin-left:auto!important}.quiz-answers{display:grid;gap:8px}.quiz-answers button{width:100%;text-align:left}.timer-display{font-size:clamp(3rem,12vw,5rem);font-variant-numeric:tabular-nums;text-align:center;padding:14px}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media(max-width:480px){body{padding:16px 12px 30px}.hero{border-radius:17px}#taskForm,#guessForm{flex-direction:column;align-items:stretch}}`;
    const jsByKind={
      calculator:`'use strict';\nconst display=document.querySelector('#display');let expression='';\nfunction calculateSafe(source){const tokens=source.match(/\\d+(?:\\.\\d+)?|[()+*/ -]/g)||[];let i=0;function atom(){if(tokens[i]==='-'){i++;return -atom()}if(tokens[i]==='('){i++;const n=sum();if(tokens[i++]!==')')throw Error('Parênteses inválidos');return n}const n=Number(tokens[i++]);if(!Number.isFinite(n))throw Error('Número inválido');return n}function product(){let n=atom();while(tokens[i]==='*'||tokens[i]==='/'){const op=tokens[i++],r=atom();if(op==='/'&&r===0)throw Error('Divisão por zero');n=op==='*'?n*r:n/r}return n}function sum(){let n=product();while(tokens[i]==='+'||tokens[i]==='-'){const op=tokens[i++],r=product();n=op==='+'?n+r:n-r}return n}if(!tokens.length)throw Error('Digite uma expressão');const result=sum();if(i!==tokens.length||!Number.isFinite(result))throw Error('Expressão inválida');return result}\ndocument.querySelector('.keys').addEventListener('click',event=>{const key=event.target.closest('[data-key]')?.dataset.key;if(!key)return;if(key==='C'){expression='';display.value='0';display.textContent='0';return}if(key==='='){try{expression=String(Number(calculateSafe(expression).toFixed(8)))}catch(error){display.textContent=error.message;expression='';return}}else expression+=key;display.textContent=expression||'0'});`,
      todo:`'use strict';\nconst form=document.querySelector('#taskForm'),input=document.querySelector('#taskInput'),list=document.querySelector('#taskList'),count=document.querySelector('#taskCount'),KEY='monaco-tasks-v1';let tasks=[];try{tasks=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(tasks))tasks=[]}catch(error){tasks=[]}function persist(){try{localStorage.setItem(KEY,JSON.stringify(tasks))}catch(error){count.textContent='Não foi possível salvar neste navegador.'}}function render(){list.replaceChildren();tasks.forEach(task=>{const li=document.createElement('li'),checkbox=document.createElement('input'),label=document.createElement('span'),remove=document.createElement('button');checkbox.type='checkbox';checkbox.checked=!!task.done;checkbox.setAttribute('aria-label','Concluir tarefa');label.textContent=task.text;label.style.textDecoration=task.done?'line-through':'none';label.style.opacity=task.done?'.6':'1';checkbox.addEventListener('change',()=>{task.done=checkbox.checked;persist();render()});remove.type='button';remove.textContent='Excluir';remove.addEventListener('click',()=>{tasks=tasks.filter(item=>item.id!==task.id);persist();render()});li.append(checkbox,label,remove);list.append(li)});count.textContent=tasks.length+' tarefa(s)'}form.addEventListener('submit',event=>{event.preventDefault();const text=input.value.trim();if(!text)return;tasks.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2),text,done:false});persist();input.value='';input.focus();render()});render();`,
      form:`'use strict';\nconst form=document.querySelector('#contactForm'),status=document.querySelector('#formStatus');\nform.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity()){status.textContent='Confira os campos destacados.';return}const email=document.querySelector('#email').value.trim();if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){status.textContent='Digite um e-mail válido.';return}status.textContent='Dados validados no navegador. Para enviar de verdade, conecte um backend.';});`,
      quiz:`'use strict';\nconst questions=[{q:'Quanto é 7 × 6?',a:['36','42','48'],c:1},{q:'Qual planeta é conhecido como planeta vermelho?',a:['Marte','Vênus','Saturno'],c:0},{q:'Quantos lados tem um hexágono?',a:['5','6','8'],c:1}];let index=0,score=0,answered=false;const question=document.querySelector('#quizQuestion'),answers=document.querySelector('#quizAnswers'),status=document.querySelector('#quizStatus'),next=document.querySelector('#quizNext');\nfunction render(){answered=false;next.disabled=true;if(index>=questions.length){question.textContent='Você concluiu o quiz!';answers.replaceChildren();status.textContent='Pontuação: '+score+' de '+questions.length;next.textContent='Recomeçar';next.disabled=false;return}const item=questions[index];question.textContent=(index+1)+'. '+item.q;answers.replaceChildren();item.a.forEach((option,i)=>{const b=document.createElement('button');b.type='button';b.textContent=option;b.addEventListener('click',()=>{if(answered)return;answered=true;const ok=i===item.c;if(ok)score++;status.textContent=ok?'Resposta correta!':'Resposta incorreta. A resposta era: '+item.a[item.c];next.disabled=false});answers.append(b)});status.textContent='Questão '+(index+1)+' de '+questions.length;next.textContent='Próxima pergunta'}\nnext.addEventListener('click',()=>{if(index>=questions.length){index=0;score=0}else index++;render()});render();`,
      timer:`'use strict';\nconst display=document.querySelector('#timerDisplay'),minutes=document.querySelector('#timerMinutes'),status=document.querySelector('#timerStatus');let remaining=300,interval=null;function paint(){const m=Math.floor(remaining/60),s=remaining%60;display.textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}function stop(){if(interval!==null)clearInterval(interval);interval=null}document.querySelector('#timerStart').addEventListener('click',()=>{if(interval!==null)return;if(remaining<=0)remaining=Math.max(1,Math.min(180,Number(minutes.value)||5))*60;status.textContent='Contagem em andamento.';interval=setInterval(()=>{remaining--;paint();if(remaining<=0){stop();status.textContent='Tempo concluído!'}},1000)});document.querySelector('#timerPause').addEventListener('click',()=>{stop();status.textContent='Temporizador pausado.'});document.querySelector('#timerReset').addEventListener('click',()=>{stop();remaining=Math.max(1,Math.min(180,Number(minutes.value)||5))*60;paint();status.textContent='Temporizador reiniciado.'});minutes.addEventListener('change',()=>{stop();remaining=Math.max(1,Math.min(180,Number(minutes.value)||5))*60;paint()});paint();`,
      notes:`'use strict';\nconst title=document.querySelector('#noteTitle'),body=document.querySelector('#noteBody'),status=document.querySelector('#noteStatus'),KEY='monaco-notes-v1';function save(){const note={title:title.value.trim(),body:body.value.trim(),updatedAt:new Date().toISOString()};if(!note.title&&!note.body){status.textContent='Escreva algo antes de salvar.';return}localStorage.setItem(KEY,JSON.stringify(note));status.textContent='Anotação salva neste navegador.'}document.querySelector('#noteSave').addEventListener('click',save);document.querySelector('#noteClear').addEventListener('click',()=>{title.value='';body.value='';status.textContent='Campos limpos.'});try{const note=JSON.parse(localStorage.getItem(KEY)||'null');if(note){title.value=note.title||'';body.value=note.body||''}}catch(error){status.textContent='Não foi possível recuperar a anotação.'}`, 
      game:`'use strict';\nlet answer=Math.floor(Math.random()*50)+1;const form=document.querySelector('#guessForm'),input=document.querySelector('#guess'),result=document.querySelector('#result');form.addEventListener('submit',event=>{event.preventDefault();const guess=Number(input.value);if(!Number.isInteger(guess)||guess<1||guess>50){result.textContent='Digite um número inteiro de 1 a 50.';return}result.textContent=guess===answer?'Acertou! Parabéns!':guess<answer?'Tente um número maior.':'Tente um número menor.';if(guess===answer)input.disabled=true});document.querySelector('#restartGame').addEventListener('click',()=>{answer=Math.floor(Math.random()*50)+1;input.disabled=false;input.value='';result.textContent='Novo jogo iniciado.';input.focus()});`,
      portfolio:`'use strict';\n// Personalize o conteúdo, os projetos e os contatos do portfólio.`,
      landing:`'use strict';\n// Adicione aqui interações específicas, como formulário, menu e métricas.`
    };
    const full=`<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<meta name="description" content="${escapeHTML(title)} — projeto criado com Monaco Core">\n<title>${escapeHTML(title)}</title>\n<link rel="stylesheet" href="style.css">\n</head>\n<body>\n${htmlByKind[kind]}\n<script src="app.js"><\/script>\n</body>\n</html>`;
    if(ext==='css')return {content:css,answer:'Criei uma folha de estilos responsiva, com variáveis, componentes e estados de foco.'};
    if(ext==='js')return {content:jsByKind[kind],answer:`Criei a lógica JavaScript para ${title.toLowerCase()}, com tratamento das interações principais.`};
    if(ext==='html'||kind!=='landing'||asksLanding||asksPortfolio)return {content:full,extraFiles:{'style.css':css,'app.js':jsByKind[kind]},answer:`Criei um projeto funcional de ${title.toLowerCase()} com HTML, CSS responsivo e JavaScript separado. A prévia pode ser aberta em “Visualizar”.`};
    return {content:pythonTemplate(prompt),answer:'Criei um ponto de partida. Revise e execute testes com dados variados.'};
  }

  function reviewCode(code, filename='arquivo') {
    const source=String(code||'');const ext=(filename.split('.').pop()||'').toLowerCase();const checks=[];
    const add=(level,message)=>checks.push({level,message});
    if(!source.trim())add('erro','O arquivo está vazio.');
    if(ext==='html'||/<html|<!doctype/i.test(source)){
      if(!/<!doctype html>/i.test(source))add('aviso','Inclua <!doctype html> no início do documento.');
      if(!/<html[^>]+lang=/i.test(source))add('aviso','Defina o idioma no elemento html, por exemplo lang="pt-BR".');
      if(!/<meta[^>]+name=["']viewport/i.test(source))add('aviso','Inclua a meta viewport para melhorar a exibição em celulares.');
      if(/<img\b(?![^>]*\balt=)[^>]*>/i.test(source))add('aviso','Há imagens sem texto alternativo (alt).');
      if(/<input\b(?![^>]*\b(?:aria-label|id=)[^>]*>)/i.test(source))add('aviso','Confira se os campos de formulário têm rótulos acessíveis.');
      const ids=[...source.matchAll(/\bid=["']([^"']+)["']/gi)].map(x=>x[1]);if(new Set(ids).size!==ids.length)add('erro','Foram encontrados valores id repetidos.');
      if(/target=["']_blank["'](?![^>]*rel=["'][^"']*noopener)/i.test(source))add('aviso','Links que abrem nova aba devem usar rel="noopener noreferrer".');
    }
    if(ext==='js'||/\b(?:const|let|var|function)\b|=>/.test(source)){
      if(/\beval\s*\(|new\s+Function\s*\(/.test(source))add('erro','Execução dinâmica (eval/Function) encontrada; evite esse padrão com conteúdo não confiável.');
      if(/\bvar\s+/.test(source))add('aviso','Prefira const ou let em vez de var.');
      if(/innerHTML\s*=\s*[^'"`]/.test(source))add('aviso','Revise conteúdo inserido com innerHTML; prefira textContent ou sanitize os dados.');
      if(/fetch\s*\(/.test(source)&&!/\.catch\s*\(|try\s*\{[\s\S]{0,500}fetch\s*\(/.test(source))add('aviso','Confira o tratamento de erros das chamadas fetch.');
      if(/api[_-]?key|secret|password\s*[:=]\s*["'][^"']+/i.test(source))add('erro','Possível segredo ou credencial escrito diretamente no código.');
      if(/TODO|FIXME/.test(source))add('info','Existem marcações TODO/FIXME que indicam trabalho pendente.');
    }
    if(ext==='css'){
      const opens=(source.match(/\{/g)||[]).length,closes=(source.match(/\}/g)||[]).length;if(opens!==closes)add('erro',`Chaves CSS desbalanceadas: ${opens} abertura(s) e ${closes} fechamento(s).`);
      if(!/@media|@container/i.test(source))add('info','Não encontrei regras responsivas (@media/@container). Avalie telas pequenas.');
      if((source.match(/!important/g)||[]).length>4)add('aviso','Há vários !important; isso pode dificultar a manutenção do CSS.');
    }
    if(ext==='py'){
      if(/\beval\s*\(|\bexec\s*\(/.test(source))add('erro','eval/exec encontrado; use alternativas explícitas e seguras.');
      if(/except\s*:\s*(?:\n|$)/m.test(source))add('aviso','Evite except genérico sem especificar a exceção.');
      if(/def\s+\w+\s*\([^)]*=\s*(?:\[\]|\{\})/.test(source))add('erro','Possível argumento padrão mutável em função.');
      if(/input\s*\(/.test(source)&&!/try\s*:/.test(source))add('info','Valide entradas do usuário e trate ValueError.');
    }
    const errors=checks.filter(x=>x.level==='erro').length,warnings=checks.filter(x=>x.level==='aviso').length;
    const score=Math.max(0,100-errors*25-warnings*10-checks.filter(x=>x.level==='info').length*2);
    return `**Análise estática de ${filename}**\n\n**Indicador heurístico:** ${score}/100\n**Problemas:** ${errors} erro(s), ${warnings} aviso(s).\n\n${checks.length?checks.map(x=>`${x.level==='erro'?'🔴':x.level==='aviso'?'🟠':'🔹'} ${x.message}`).join('\n'):'✅ Não encontrei os padrões avaliados.'}\n\n*Esta é uma verificação estática simples, não um compilador nem uma auditoria de segurança. Execute testes reais antes de publicar.*`;
  }

  function testPlan(prompt, code, filename='arquivo') {
    const p=normalise(prompt+' '+filename+' '+String(code||'').slice(0,5000));const cases=[];
    if(/form|cadastro|login|email|senha/.test(p)){cases.push('Enviar o formulário com todos os campos válidos.','Deixar um campo obrigatório vazio.','Informar um e-mail em formato inválido.','Inserir espaços antes e depois dos dados.','Enviar duas vezes rapidamente e conferir se não duplica a ação.');}
    else if(/calculadora|soma|divisao|divisao|math/.test(p)){cases.push('Somar dois números positivos e conferir o resultado.','Testar números negativos e decimais.','Tentar dividir por zero.','Usar parênteses e conferir a precedência.','Enviar uma expressão incompleta ou inválida.');}
    else if(/lista|tarefa|todo/.test(p)){cases.push('Adicionar uma tarefa com texto.','Tentar adicionar uma tarefa vazia.','Marcar uma tarefa como concluída.','Excluir uma tarefa e conferir a contagem.','Adicionar várias tarefas e testar em tela pequena.');}
    else if(/quiz|pergunta|resposta/.test(p)){cases.push('Selecionar uma resposta correta.','Selecionar uma resposta incorreta.','Avançar até a última pergunta.','Reiniciar e conferir a pontuação.','Tentar clicar várias vezes na mesma resposta.');}
    else if(/timer|temporizador|cronometro/.test(p)){cases.push('Iniciar o temporizador.','Pausar e retomar.','Reiniciar com outro valor de minutos.','Testar o limite mínimo e máximo.','Aguardar até zero e verificar o encerramento.');}
    else {cases.push('Testar o fluxo principal com dados válidos.','Testar campos vazios, limites e tipos incorretos.','Testar entradas muito longas e caracteres especiais.','Verificar navegação por teclado e leitores de tela.','Testar em celular e desktop, com e sem conexão.');}
    return `**Plano de testes para ${filename}**\n\n${cases.map((x,i)=>`${i+1}. ${x}`).join('\n')}\n\n**Antes de publicar:** verifique o console do navegador, erros de rede, acessibilidade e comportamento em telas pequenas.\n\n*São casos sugeridos; a Monaco não executou esses testes automaticamente.*`;
  }
  function pythonTemplate(prompt) {
    const p=normalise(prompt);
    if(/calculadora|somar|conta/.test(p))return `def calcular():\n    """Calculadora simples com validação de entrada."""\n    try:\n        a = float(input("Primeiro número: "))\n        operador = input("Operação (+, -, *, /): ").strip()\n        b = float(input("Segundo número: "))\n    except ValueError:\n        print("Digite números válidos.")\n        return\n\n    operacoes = {\n        "+": lambda: a + b,\n        "-": lambda: a - b,\n        "*": lambda: a * b,\n        "/": lambda: a / b if b != 0 else None,\n    }\n    if operador not in operacoes:\n        print("Operação não reconhecida.")\n        return\n    resultado = operacoes[operador]()\n    print("Não é possível dividir por zero." if resultado is None else f"Resultado: {resultado}")\n\nif __name__ == "__main__":\n    calcular()\n`;
    return `def main():\n    """Ponto de entrada do programa."""\n    print("Olá! Este projeto foi iniciado com a Monaco Core.")\n    # Continue a implementação a partir daqui.\n\n\nif __name__ == "__main__":\n    main()\n`;
  }
  function createSVG(prompt,style,ratio,palette,text,variant=0) {
    const dims=ratio==='square'?[1000,1000]:ratio==='landscape'?[1280,720]:ratio==='story'?[720,1280]:[1000,1250];
    const [w,h]=dims,cx=w/2,cy=h*.43;const seed=Array.from(String(prompt||'')).reduce((n,ch)=>(n*33+ch.charCodeAt(0))>>>0,2166136261)+(Number(variant)||0)*7919;
    const palettes={monaco:['#542238','#815064','#b88e72','#e5d1bb','#fffaf3'],christmas:['#315442','#8e4d55','#c7aa7f','#e4e0ca','#fffaf0'],pastel:['#8c748c','#c8aeb1','#9ab7ad','#e3cdbb','#fffaf7'],vibrant:['#253d5b','#d16468','#e7ad48','#4b9186','#fff5df'],earth:['#52624e','#a18869','#d5c3a2','#90644f','#f6efe5']};
    const c=palettes[palette]||palettes.monaco,key=normalise(prompt),mode=String(style||'').toLowerCase();
    const esc=escapeHTML;let motif='',secondary='';
    const flower=(x,y,s=1,color=c[1])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 35C-6 88 9 110 0 150" fill="none" stroke="${c[2]}" stroke-width="10" stroke-linecap="round"/><path d="M0 85Q-72 42 -78 92Q-42 130 0 85M0 112Q64 61 78 94Q42 138 0 112" fill="${c[2]}" opacity=".9"/><g>${Array.from({length:8},(_,i)=>`<ellipse cx="0" cy="-39" rx="19" ry="39" transform="rotate(${i*45})" fill="${i%2?color:c[2]}" stroke="${c[4]}" stroke-width="2"/>`).join('')}<circle r="19" fill="${c[0]}"/><circle r="7" fill="${c[4]}"/></g></g>`;
    if(/flor|rosa|jardim|buque|bouquet|primavera|girassol/.test(key)){
      motif=`${flower(cx,cy,1)}${flower(cx-150,cy+75,.62,c[2])}${flower(cx+150,cy+95,.56,c[3])}<path d="M${cx-235} ${cy+195}Q${cx} ${cy+115} ${cx+235} ${cy+195}" fill="none" stroke="${c[3]}" stroke-width="2" opacity=".6"/>`;
    } else if(/bolo|aniversario|birthday|cake|festa/.test(key)){
      motif=`<g transform="translate(${cx} ${cy+12})"><ellipse cx="0" cy="146" rx="198" ry="28" fill="${c[0]}" opacity=".12"/><path d="M-154 52H154L132 160H-132Z" fill="${c[2]}" stroke="${c[4]}" stroke-width="5"/><path d="M-154 52Q-121 22 -88 52T-22 52T44 52T110 52T154 52V-42H-154Z" fill="${c[4]}" stroke="${c[3]}" stroke-width="5"/><path d="M-154 -42Q-122 -64 -90 -42T-26 -42T38 -42T102 -42T154 -42" fill="none" stroke="${c[1]}" stroke-width="17"/><path d="M-77 -48V-126M0 -48V-147M77 -48V-126" stroke="${c[3]}" stroke-width="11" stroke-linecap="round"/><path d="M-77 -143q-22 17 0 34q22-17 0-34M0 -164q-22 17 0 34q22-17 0-34M77 -143q-22 17 0 34q22-17 0-34" fill="${c[2]}"/></g>`;
    } else if(/paisagem|montanha|natureza|por do sol|sunset|mar|praia|lago/.test(key)){
      motif=`<g transform="translate(${cx} ${cy})"><circle cx="112" cy="-102" r="62" fill="${c[2]}"/><path d="M-260 105L-92 -120L38 42L142 -82L278 105Z" fill="${c[3]}"/><path d="M-92 -120L-44 -56L-102 -74L-146 -10L-205 105H-260Z" fill="${c[1]}"/><path d="M-260 106Q-112 12 10 110T278 106V193H-260Z" fill="${c[2]}" opacity=".92"/><path d="M-220 154Q-100 115 18 154T240 148" fill="none" stroke="${c[4]}" stroke-width="8" opacity=".8"/><path d="M-210 18Q-170 -22 -130 18M155 20Q195 -20 235 20" fill="none" stroke="${c[0]}" stroke-width="7" stroke-linecap="round" opacity=".45"/></g>`;
    } else if(/coracao|amor|carinho|amizade/.test(key)){
      motif=`<g transform="translate(${cx} ${cy-10})"><circle r="203" fill="${c[2]}" opacity=".14"/><path d="M0 163C-42 112 -197 8 -163 -91C-135 -181 -26 -170 0 -82C26 -170 135 -181 163 -91C197 8 42 112 0 163Z" fill="${c[1]}" stroke="${c[4]}" stroke-width="7"/><path d="M-82 -35Q-35 -99 9 -47" fill="none" stroke="${c[4]}" stroke-width="13" stroke-linecap="round" opacity=".85"/></g>`;
    } else if(/biblia|livro|leitura|historia|historia infantil|historias/.test(key)){
      motif=`<g transform="translate(${cx} ${cy+10})"><path d="M-8 -128Q-107 -171 -206 -122V135Q-108 97 -8 142Q92 97 206 135V-122Q107 -171 -8 -128Z" fill="${c[4]}" stroke="${c[1]}" stroke-width="8"/><path d="M-8 -128V142M-166 -78Q-91 -103 -36 -77M-166 -28Q-91 -53 -36 -27M36 -77Q91 -103 166 -78M36 -27Q91 -53 166 -28" fill="none" stroke="${c[2]}" stroke-width="8" stroke-linecap="round"/><path d="M0 -52V32M-33 -10H33" stroke="${c[1]}" stroke-width="12" stroke-linecap="round"/></g>`;
    } else if(/capivara|capybara/.test(key)){
      motif=`<g transform="translate(${cx} ${cy+10})"><ellipse cx="0" cy="65" rx="185" ry="126" fill="${c[2]}"/><ellipse cx="-100" cy="-35" rx="46" ry="39" fill="${c[1]}"/><ellipse cx="100" cy="-35" rx="46" ry="39" fill="${c[1]}"/><ellipse cx="0" cy="-3" rx="145" ry="127" fill="${c[2]}" stroke="${c[4]}" stroke-width="7"/><ellipse cx="0" cy="58" rx="85" ry="61" fill="${c[3]}"/><circle cx="-53" cy="-17" r="12" fill="${c[0]}"/><circle cx="53" cy="-17" r="12" fill="${c[0]}"/><ellipse cx="0" cy="31" rx="21" ry="13" fill="${c[0]}"/><path d="M-23 85Q0 103 23 85" fill="none" stroke="${c[0]}" stroke-width="7" stroke-linecap="round"/><path d="M-120 55Q-205 60 -220 108M120 55Q205 60 220 108" stroke="${c[4]}" stroke-width="5" fill="none" opacity=".7"/></g>`;
    } else if(/natal|arvore de natal|árvore de natal|christmas|papai noel/.test(key)){
      motif=`<g transform="translate(${cx} ${cy+10})"><path d="M0 -223L-28 -174L-8 -174L-74 -84L-45 -84L-116 18H-54L-93 80H93L54 18H116L45 -84H74L8 -174H28Z" fill="${c[1]}" stroke="${c[4]}" stroke-width="5" stroke-linejoin="round"/><rect x="-27" y="80" width="54" height="73" rx="8" fill="${c[2]}"/><path d="M0 -252L13 -225L43 -221L21 -200L27 -170L0 -185L-27 -170L-21 -200L-43 -221L-13 -225Z" fill="${c[2]}"/><g fill="${c[3]}" stroke="${c[4]}" stroke-width="3"><circle cx="-55" cy="-73" r="14"/><circle cx="48" cy="-115" r="13"/><circle cx="-25" cy="18" r="14"/><circle cx="66" cy="38" r="13"/><circle cx="10" cy="-48" r="12"/></g><path d="M-160 152L-95 152L-95 214L-160 214Z M95 152L160 152L160 214L95 214Z" fill="${c[3]}" stroke="${c[0]}" stroke-width="4"/><path d="M-128 152V214M127 152V214M-160 173H-95M95 173H160" stroke="${c[0]}" stroke-width="5"/></g>`;
    } else if(/escola|sala de aula|professor|professora|aluno|alunos|criança|crianca|criancas|crianças/.test(key)){
      motif=`<g transform="translate(${cx} ${cy+12})"><path d="M-205 -28L0 -163L205 -28Z" fill="${c[1]}" stroke="${c[4]}" stroke-width="8" stroke-linejoin="round"/><rect x="-178" y="-28" width="356" height="220" rx="12" fill="${c[4]}" stroke="${c[1]}" stroke-width="8"/><rect x="-39" y="80" width="78" height="112" rx="36" fill="${c[2]}"/><g fill="${c[3]}" stroke="${c[1]}" stroke-width="6"><rect x="-142" y="8" width="74" height="74" rx="7"/><rect x="68" y="8" width="74" height="74" rx="7"/></g><path d="M-105 8V82M-142 45H-68M105 8V82M68 45H142" stroke="${c[1]}" stroke-width="5"/><circle cx="0" cy="-100" r="15" fill="${c[3]}"/></g>`;
    } else if(/igreja|cruz|culto|biblico|bíblico/.test(key)){
      motif=`<g transform="translate(${cx} ${cy+8})"><path d="M-182 -15L0 -156L182 -15V166H-182Z" fill="${c[4]}" stroke="${c[1]}" stroke-width="8"/><path d="M-49 -115V-225H49V-115" fill="${c[1]}"/><path d="M0 -255V-138M-49 -199H49" stroke="${c[4]}" stroke-width="13" stroke-linecap="round"/><path d="M-43 166V48Q0 -8 43 48V166" fill="${c[2]}" stroke="${c[1]}" stroke-width="7"/><circle cx="0" cy="-44" r="20" fill="${c[2]}"/></g>`;
    } else if(/computador|computacao|programacao|codigo|code|tecnologia|aplicativo|app/.test(key)){
      motif=`<g transform="translate(${cx} ${cy})"><rect x="-215" y="-145" width="430" height="275" rx="22" fill="${c[0]}" stroke="${c[4]}" stroke-width="9"/><rect x="-184" y="-114" width="368" height="213" rx="9" fill="${c[4]}"/><path d="M-74 -5L-123 30L-74 65M74 -5L123 30L74 65M32 -25L-32 87" fill="none" stroke="${c[1]}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M-78 132H78L112 182H-112Z" fill="${c[2]}"/></g>`;
    } else {
      motif=`<g transform="translate(${cx} ${cy})"><circle r="190" fill="${c[2]}" opacity=".16"/><circle r="150" fill="none" stroke="${c[2]}" stroke-width="4"/><circle r="112" fill="${c[1]}" opacity=".66"/><path d="M0 -105L28 -28L105 0L28 28L0 105L-28 28L-105 0L-28 -28Z" fill="${c[2]}"/><circle r="42" fill="${c[4]}"/><circle r="13" fill="${c[0]}"/><path d="M-225 0H-180M180 0H225M0 -225V-180M0 180V225" stroke="${c[3]}" stroke-width="5" stroke-linecap="round"/></g>`;
    }
    const headline=String(text||'').trim()||String(prompt||'Uma ideia especial').replace(/^(crie|criar|gere|gerar|desenhe|desenhar|faca|faça|uma imagem de|um desenho de|ilustracao de|ilustração de)\s+/i,'').split(/[.!?]/)[0].trim().slice(0,64);
    const words=headline.split(/\s+/);const lines=[];let line='';for(const word of words){const next=(line+' '+word).trim();if(next.length>27&&line){lines.push(line);line=word}else line=next}if(line)lines.push(line);const safeLines=lines.slice(0,2);const fontSize=safeLines.join(' ').length>34?Math.min(49,w*.05):Math.min(58,w*.06);
    const titleY=h*.73;const titleMarkup=safeLines.map((line,i)=>`<tspan x="${cx}" dy="${i===0?0:fontSize*1.08}">${esc(line)}</tspan>`).join('');
    let decor='';for(let i=0;i<32;i++){const n=(seed+i*2654435761)>>>0,x=(n%10000)/10000*w,y=((n>>>8)%10000)/10000*h,r=1.7+((n>>>16)%5);decor+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${c[i%4]}" opacity="${.12+(i%4)*.06}"/>`}
    const wash=mode.includes('aquarela')||mode.includes('pastel');const radius=mode.includes('infantil')||mode.includes('cartoon')?26:12;
    const subtitle=text?'':'MONACO STUDIO';const subtitleMarkup=subtitle?`<text x="${cx}" y="${h*.91}" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" letter-spacing="3.2" fill="${c[3]}" opacity=".8">${subtitle}</text>`:'';
    const background=wash?`<rect width="100%" height="100%" fill="url(#paper)"/>`:`<rect width="100%" height="100%" fill="url(#bg)"/>`;
    const corners=`<path d="M${w*.09} ${h*.11}h55M${w*.09} ${h*.11}v55M${w*.91} ${h*.11}h-55M${w*.91} ${h*.11}v55M${w*.09} ${h*.89}h55M${w*.09} ${h*.89}v-55M${w*.91} ${h*.89}h-55M${w*.91} ${h*.89}v-55" fill="none" stroke="${c[3]}" stroke-width="2.2" opacity=".72"/>`;
    const pattern=wash?`<g opacity=".16">${Array.from({length:7},(_,i)=>`<circle cx="${(i*173+101)%w}" cy="${(i*211+73)%h}" r="${60+(i%3)*18}" fill="${c[(i+1)%4]}"/>`).join('')}</g>`:`<path d="M0 ${h*.17}H${w}M0 ${h*.84}H${w}" stroke="${c[3]}" stroke-width="1" opacity=".15"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Ilustração vetorial: ${esc(headline)}"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c[4]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient><pattern id="grain" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="${c[0]}" opacity=".16"/></pattern></defs>${background}<rect width="100%" height="100%" fill="url(#grain)"/>${pattern}${decor}<rect x="${w*.055}" y="${h*.045}" width="${w*.89}" height="${h*.91}" rx="${radius}" fill="none" stroke="${c[3]}" stroke-width="2" opacity=".72"/>${corners}${motif}<rect x="${w*.11}" y="${h*.685}" width="${w*.78}" height="${h*.155}" rx="16" fill="${c[0]}" opacity="${wash?.09:.13}"/><text x="${cx}" y="${titleY}" text-anchor="middle" font-family="Georgia,serif" font-size="${fontSize}" font-weight="600" fill="${wash?c[0]:c[4]}">${titleMarkup}</text>${subtitleMarkup}</svg>`;
  }
  function writeDraft(prompt) {
    const p=normalise(prompt);
    const topic=(prompt.match(/(?:sobre|para|a respeito de|tema)\s+(.+)/i)||[])[1]?.replace(/[.!?]+$/,'').trim()||'o assunto solicitado';
    if(/plano de aula|aula sobre|sequencia didatica|sequência didática/.test(p))return `**Plano de aula: ${topic}**\n\n**Objetivos:** compreender o tema, participar das atividades e comunicar o que foi aprendido.\n\n**Materiais:** quadro, folhas, lápis, materiais de apoio e exemplos relacionados ao tema.\n\n**Desenvolvimento:**\n1. Inicie com uma conversa breve para identificar o que a turma já sabe.\n2. Apresente o conteúdo com explicação curta e exemplos concretos.\n3. Proponha uma atividade prática individual ou em duplas.\n4. Socialize as respostas e retome os pontos principais.\n\n**Avaliação:** observe a participação, as estratégias utilizadas e os registros produzidos.\n\n**Adaptação:** ofereça instruções em etapas, apoio visual e diferentes formas de participação conforme a necessidade dos estudantes.\n\n*Este é um modelo inicial; ajuste a duração, a turma e as habilidades curriculares antes de aplicar.*`;
    if(/bilhete|recado|lembrete/.test(p))return `**Bilhete**\n\nOlá!\n\nPassando para lembrar sobre **${topic}**. Contamos com a atenção e a colaboração de todos para que tudo aconteça da melhor maneira.\n\nAgradecemos a parceria!\n\nCom carinho,\nEquipe responsável`;
    if(/convite|convidar/.test(p))return `**Convite**\n\nVocê é nosso convidado especial!\n\nSerá uma alegria contar com sua presença em **${topic}**. Preparamos tudo com carinho e esperamos compartilhar esse momento com você.\n\nAnote a data e venha participar!\n\nEsperamos por você.`;
    if(/agradecimento|gratid|obrigad/.test(p))return `**Mensagem de agradecimento**\n\nAgradecemos a cada pessoa que faz parte deste trabalho. Sua dedicação, presença e colaboração fazem diferença e ajudam essa missão a seguir acontecendo com carinho e propósito.\n\nRecebam nosso reconhecimento e nossa gratidão!`;
    if(/ideias|sugestoes|sugestões|brainstorm/.test(p))return `**Ideias para ${topic}**\n\n1. Comece com uma proposta simples e fácil de colocar em prática.\n2. Crie uma atividade participativa para envolver as pessoas.\n3. Prepare um material visual para comunicar a ideia.\n4. Divida as responsabilidades e defina um pequeno cronograma.\n5. Termine com uma forma de avaliar o resultado e recolher sugestões.\n\nEscolha a proposta que melhor combina com seus recursos e objetivo.`;
    if(/relatorio|relatório|parecer|registro/.test(p))return `**Modelo de registro — ${topic}**\n\nO(a) estudante apresenta características e necessidades de aprendizagem que devem ser consideradas no planejamento das intervenções pedagógicas. Durante o período, foram propostas atividades e estratégias de acompanhamento, com observação da participação, autonomia e desenvolvimento das habilidades trabalhadas.\n\n**Avanços observados:** [descreva evidências concretas].\n\n**Aspectos que ainda precisam de apoio:** [registre as dificuldades observadas].\n\n**Intervenções e encaminhamentos:** [informe as estratégias realizadas e os próximos passos].\n\n*Preencha os campos com observações reais; não use este texto como diagnóstico ou afirmação sobre fatos que não foram informados.*`;
    return `**Rascunho sobre ${topic}**\n\nVamos organizar a mensagem com uma abertura clara, apresentar o motivo principal, incluir as informações necessárias e finalizar com uma orientação ou convite à ação.\n\n**Sugestão de estrutura:**\n- Abertura acolhedora.\n- Informação principal, em uma frase direta.\n- Data, local ou detalhes, quando aplicável.\n- Encerramento cordial.\n\nA Monaco pode ajustar este rascunho quando você adicionar o público, o objetivo e os detalhes específicos.`;
  }
  function shouldResearch(prompt) {
    const raw=String(prompt||'').trim(),p=normalise(raw);if(!p)return false;
    // Proteção de privacidade: consultas automáticas nunca incluem anexos, documentos,
    // textos longos, dados de contato, identificadores ou credenciais.
    if(raw.length>600||/\[(?:anexos|conteudo de|conteúdo de)\s*:/i.test(raw))return false;
    if(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/.test(raw)
      ||/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/.test(raw)
      ||/\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/.test(raw)
      ||/(?:meu|minha)\s+(?:cpf|cnpj|rg|telefone|celular|endereco|endereço|senha)\b/i.test(raw)
      ||/(?:cpf|cnpj|rg|telefone|celular|e-?mail|endereco|endereço|senha)\s*[:=]\s*\S+/i.test(raw)
      ||/(?:senha|password|token|api[_-]?key)\s*[:=]\s*\S+/i.test(raw)
      ||/(?:meu|minha|estou|tenho|sinto|tomei|uso)\b.{0,50}\b(?:sintoma|diagnostico|diagnóstico|remedio|remédio|medicamento|tratamento|exame|doenca|doença|saude|saúde)\b/i.test(raw))return false;
    if(/^(oi|ola|bom dia|boa tarde|boa noite|e ai|tudo bem|obrigad[oa]|valeu|muito obrigada|muito obrigado)[!. ]*$/.test(p))return false;
    if(/^(?:monaco[, ]*)?(?:lembre|guarde|memorize|aprenda)\s+/.test(p)||/^(?:monaco\s+)?(?:esqueca|apague da memoria|remova da memoria)/.test(p))return false;
    if(calculate(raw)!==null)return false;
    const explicit=/(?:pesquise|pesquisa na internet|pesquisar na web|busque na internet|fontes confiaveis|fontes confiáveis|referencias atuais|referências atuais|ultimas noticias|últimas notícias|noticias de hoje|notícias de hoje|dados atuais)/.test(p);
    const localTask=/(?:crie|gere|escreva|reescreva|revise|corrija|elabore|monte|desenhe|organize|planeje|prepare|redija|resuma|traduza)\b/.test(p)&&/(?:mensagem|bilhete|texto|legenda|convite|codigo|código|site|pagina|página|aplicativo|app|imagem|ilustracao|ilustração|cartaz|plano de aula|rotina|cronograma|lista|checklist|poema|historia|história|resumo|relatorio|relatório|parecer|atividade|cartao|cartão)/.test(p);
    if(localTask&&!explicit)return false;
    if(/(?:analise|analisar)\b/.test(p)&&raw.length>350)return false;
    const current=/(?:hoje|agora|atual|atualmente|mais recente|ultima versao|última versão|preco|preço|cotacao|cotação|lei vigente|legislacao|legislação|regulamento|resultado|agenda|calendario oficial|calendário oficial|noticia|notícia|2026|2027)/.test(p);
    const question=raw.includes('?')||/^(quem|que|qual|quais|quando|onde|porque|por que|como funciona|como esta|como está|o que e|o que é|quanto custa|quanto|explique|me explique|compare|diferença entre|diferenca entre)\b/.test(p);
    const domainSpecific=/(?:medicamento|remedio|remédio|sintoma|doenca|doença|tratamento|saude|saúde|seguranca|segurança|programacao|programação|javascript|python|html|css|biblioteca|framework|software|produto|marca|empresa|politica|política|eleicao|eleição|presidente|governador|prefeito|concurso|curriculo escolar|currículo escolar|bncc|curriculo paulista|currículo paulista|saresp|educacao|educação)/.test(p);
    const creative=/(?:conte uma piada|invente uma historia|invente uma história|crie um poema|escreva uma historia|escreva uma história|sugira ideias criativas|brainstorm)/.test(p);
    if(creative)return false;
    if(explicit||current||domainSpecific||question)return true;
    const knownLocal=/(?:plano de aula|bilhete|recado|convite|agradecimento|revisar texto|corrigir texto|faca um resumo|faça um resumo|organize minha rotina|me ajude a planejar|minha rotina|meu cronograma|minha lista)/.test(p);
    const informational=/\b(?:informacoes|informações|explicacao|explicação|conteudo|conteúdo|dados|vantagens|desvantagens|recomendacoes|recomendações|comparacao|comparação|contexto|origem|historia|história|definicao|definição|conceito|funcionamento)\b/.test(p);
    return raw.length>35&&informational&&!knownLocal;
  }

  function answer(prompt, history=[]) {
    const raw=String(prompt||'').trim();if(!raw)return 'Escreva uma pergunta ou descreva o que deseja criar.';
    const p=normalise(raw);const l=ensureLearningState();
    const rememberMatch=raw.match(/^(?:monaco[, ]*)?(?:lembre|guarde|memorize|aprenda)\s+(?:que\s+)?[:, ]?(.+)$/i);
    if(rememberMatch)return remember(rememberMatch[1]).message;
    const forgetMatch=p.match(/^(?:monaco\s+)?(?:esqueca|apague da memoria|remova da memoria)(?:\s+(?:que|sobre))?\s*(.*)$/i);
    if(forgetMatch)return forget(forgetMatch[1]);
    const memoryQuestion=p.match(/(?:o que voce lembra|o que voce aprendeu|o que voce sabe|o que guardou|mostre sua memoria|minha memoria)(.*)$/i);
    if(memoryQuestion){
      const topic=memoryQuestion[1].replace(/^(?:sobre|do|da|de|a respeito de)\s*/i,'').replace(/[?!.]+$/,'').trim();
      const found=topic?retrieve(topic,6):[];
      const entries=found.filter(x=>x.kind==='fact'||x.kind==='document');
      if(entries.length)return `**O que encontrei na memória local**\n\n${entries.map(x=>`**${x.title}**\n${x.text.slice(0,1800)}`).join('\n\n')}\n\nVocê pode gerenciar esses itens no botão **Aprender**.`;
      const all=[...l.facts.map(x=>x.text),...l.documents.map(x=>x.title)];
      return all.length?`Tenho ${l.facts.length} informação(ões) e ${l.documents.length} material(is) guardado(s), mas não encontrei correspondência clara com esse assunto. Abra **Aprender** para consultar ou revisar o conteúdo.`:'Ainda não há informações pessoais salvas. Use “lembre que…” ou a área Aprender para adicionar conteúdo.';
    }
    if(/^(oi|ola|bom dia|boa tarde|boa noite|e ai|tudo bem|ola monaco)[!. ]*$/.test(p))return 'Olá! Estou pronta para ajudar. Posso organizar ideias, revisar textos, fazer cálculos, criar estruturas de código e consultar os materiais que você salvar na minha memória local. O que vamos fazer?';
    if(/^(obrigad[oa]|valeu|muito obrigada|muito obrigado)[!. ]*$/.test(p))return 'Por nada! Fico contente em ajudar. Quando quiser, podemos continuar de onde paramos.';
    if(/quem e voce|o que voce consegue fazer|como voce funciona/.test(p))return `Sou a **Monaco**, com um núcleo próprio escrito em JavaScript. Não carrego modelos de linguagem pré-treinados nem chaves de API.\n\nConsigo executar cálculos seguros, criar estruturas iniciais de programas, revisar padrões simples de código, organizar textos e planos, e consultar a memória local. Quando a pesquisa automática está ativada, o aplicativo também consulta fontes públicas da internet.\n\nMinha aprendizagem é feita por **memória local, documentos e correções**. Não treino uma rede neural nem ganho conhecimento geral automaticamente; minhas respostas ficam limitadas às ferramentas e ao conteúdo disponível.`;
    const math=calculate(raw);if(math!==null){if(String(math).startsWith('Não é possível dividir'))return 'Não é possível dividir por zero. Essa operação não tem resultado definido.';return `O resultado é **${math}**.\n\nCalculei a expressão localmente, sem enviar os números para nenhum serviço.`;}
    if(/analise|analisar|analisa/.test(p)){
      const docs=retrieve(raw,3);const text=(raw.split(/\[conteudo de [^\]]+\]/i).slice(1).join('\n')||raw).trim();
      if(docs.length)return `**Análise do material encontrado**\n\n${docs.map(d=>`**${d.title}:** ${summaryText(d.text,3)}`).join('\n\n')}\n\nA análise se baseia no conteúdo local recuperado.`;
      if(text.length>80){const summary=summaryText(text,5);const wordsCount=words(text).length;const warnings=[];if(/senha|token|api[_-]?key/i.test(text))warnings.push('O texto parece mencionar senha, token ou chave; evite compartilhar segredos.');if(/eval\s*\(|new Function\s*\(/.test(text))warnings.push('Encontrei execução dinâmica de código; revise esse ponto com cuidado.');return `**Análise local**\n\n- Tamanho aproximado: ${text.length} caracteres.\n- Palavras relevantes: ${wordsCount}.\n- Resumo: ${summary}\n\n${warnings.length?'**Atenção:**\n'+warnings.join('\n'):'Não encontrei os padrões simples de risco que verifico automaticamente. Isso não equivale a uma revisão especializada.'}`;}
    }
    if(/resuma|resumir|faca um resumo|faca resumo/.test(p)){const text=raw.split(/:\s*/).slice(1).join(':')||raw.replace(/.*?(resuma|resumir|faca um resumo|faca resumo)/i,'').trim();return summaryText(text||raw,5);}
    if(/revise|revisar|corrija|corrigir|melhore o texto|reescreva|deixe mais claro/.test(p)){const text=raw.split(/:\s*/).slice(1).join(':')||raw.replace(/.*?(revise|revisar|corrija|corrigir|melhore o texto|reescreva|deixe mais claro)/i,'').trim();return improveText(text);}
    if(/explique|explicar|o que e|o que significa|me ensine|ensine/.test(p)){
      const found=retrieve(raw,3);if(found.length)return `**${found[0].title}**\n\n${found[0].text}\n\n${found.length>1?'Também encontrei: '+found.slice(1).map(x=>x.title).join(', ')+'.':''}${found[0].kind==='document'?'\n\n*Resposta baseada no material que você salvou.*':''}`;
      const topic=raw.replace(/.*?(explique|explicar|o que e|o que significa|me ensine|ensine)\s*/i,'').replace(/[?!.]+$/,'').trim();return `Posso explicar **${topic||'esse assunto'}**, mas ainda não encontrei uma fonte suficiente na minha base local.\n\nAdicione um texto sobre o assunto na área **Aprender** e eu poderei consultar, organizar e resumir o conteúdo. Não vou inventar uma explicação como se tivesse conhecimento que não está disponível.`;
    }
    if(/crie|gere|escreva|elabore|monte/.test(p)&&/(codigo|site|pagina|página|html|css|javascript|python|programa|app|aplicativo|calculadora|jogo)/.test(p))return 'Posso montar o código inicial no **Estúdio de programação**. Abra o projeto, escolha o nome do arquivo (por exemplo, `index.html`) e use “Gerar com Monaco”. O núcleo cria uma estrutura local e segura; revise e teste antes de publicar.';
    if(/escreva|escrever|redija|redigir|crie uma mensagem|crie um texto|crie uma legenda|faça um texto|faca um texto|mensagem|legenda|bilhete|recado|lembrete|convite|agradecimento|relatorio|relatório|parecer|plano de aula|ideias|sugestoes|sugestões/.test(p))return writeDraft(raw);
    if(/plano|planeje|organize|cronograma|etapas|prioridades/.test(p))return makePlan(raw);
    const found=retrieve(raw,3);
    if(found.length){const main=found[0];return `Encontrei material relacionado a **${main.title}** na base local:\n\n${main.text.slice(0,2600)}\n\n${main.kind==='document'?'**Fonte:** material que você adicionou em Aprender.':'**Fonte:** base de referência local da Monaco.'}${found.length>1?'\n\nMateriais relacionados: '+found.slice(1).map(x=>x.title).join(', ')+'.':''}`;}
    if(/tempo|data de hoje|que dia e hoje/.test(p)){const d=new Date();return `A data deste aparelho é **${d.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}**. Para previsão do tempo atual, preciso de acesso a uma fonte meteorológica externa.`;}
    const prefs=l.preferences||{};
    return `Entendi seu pedido. Minha capacidade de resposta vem de ferramentas locais, regras próprias e dos conhecimentos que você adiciona — não de um grande modelo de linguagem.\n\nPara ajudar com precisão, posso: \n• organizar o pedido em etapas;\n• fazer cálculos e operações;\n• criar um ponto de partida em HTML, CSS, JavaScript ou Python;\n• consultar e resumir documentos adicionados em **Aprender**.\n\nAinda não encontrei na minha base local uma informação suficiente para responder ao conteúdo específico da sua pergunta. Você pode adicionar uma fonte na área **Aprender**. Prefiro admitir esse limite a inventar uma resposta.`;
  }
  function removeItem(itemId) { const l=ensureLearningState(); const before=l.facts.length+l.documents.length; l.facts=l.facts.filter(x=>x.id!==itemId); l.documents=l.documents.filter(x=>x.id!==itemId); persist(); return before!==l.facts.length+l.documents.length; }
  function stats() {
    const l=ensureLearningState();return {version:VERSION,facts:l.facts.length,documents:l.documents.length,corrections:l.corrections.length,bytes:JSON.stringify(l).length};
  }
  return {VERSION,answer,learn,remember,forget,removeItem,retrieve,saveFeedback,stats,codeProject,createSVG,summaryText,improveText,explainCode,reviewCode,testPlan,shouldResearch,calculate,ensureLearningState,writeDraft};
})();


