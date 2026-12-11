const MonacoCore = (() => {
  const VERSION = 'monaco-core-1.1.0';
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
    if(mode==='improve'){
      if(ext==='html'&&!/<!doctype html>/i.test(existing))return {content:`<!doctype html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Minha página</title>\n</head>\n<body>\n${existing}\n</body>\n</html>`,answer:'Organizei o conteúdo em uma estrutura HTML válida com metadados essenciais. Confira o resultado na prévia.'};
      const updated=existing.replace(/\t/g,'  ').replace(/[ \t]+$/gm,'').trim();
      const findings=[];if(ext==='html'&&!/<meta\s+name=["']viewport/i.test(updated))findings.push('Adicione a meta viewport para telas móveis.');if(ext==='js'&&!/"use strict"|'use strict'/.test(updated))findings.push('Considere ativar o modo estrito.');if(/\beval\s*\(/.test(updated))findings.push('Remova eval e prefira um parser seguro.');if(/TODO|FIXME/.test(updated))findings.push('Há comentários TODO/FIXME que ainda precisam ser resolvidos.');
      return {content:updated,answer:'Fiz uma revisão estrutural e normalizei a indentação. '+(findings.length?'Pontos para revisar:\n'+findings.map(x=>'• '+x).join('\n'):'Não encontrei correções automáticas seguras a aplicar. Não alterei lógica cuja intenção não posso confirmar.')};
    }
    const asksCalc=/calculadora|somar|soma|operacoes matematicas/.test(p);
    const asksTodo=/lista de tarefas|to do|tarefas|afazeres/.test(p);
    const asksPortfolio=/portfolio|portfólio|curriculo|currículo/.test(p);
    const asksLanding=/landing page|pagina de vendas|página de vendas|site|pagina inicial|página inicial|pagina institucional|página institucional/.test(p);
    const asksGame=/jogo|game/.test(p);
    if(ext==='html'||asksCalc||asksTodo||asksPortfolio||asksLanding||asksGame){
      const title=asksCalc?'Calculadora':asksTodo?'Lista de tarefas':asksPortfolio?'Meu portfólio':asksGame?'Meu jogo':asksLanding?'Meu site':'Projeto Monaco';
      const body=asksCalc?`<section class="app-card"><p class="eyebrow">FERRAMENTA</p><h1>Calculadora</h1><output id="display" aria-live="polite">0</output><div class="keys">${['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+','C'].map(k=>`<button data-key="${k}">${k}</button>`).join('')}</div></section>`:
        asksTodo?`<section class="app-card"><p class="eyebrow">ORGANIZAÇÃO</p><h1>Minhas tarefas</h1><form id="taskForm"><input id="taskInput" aria-label="Nova tarefa" placeholder="O que precisa ser feito?" required><button>Adicionar</button></form><ul id="taskList"></ul></section>`:
        asksPortfolio?`<header class="hero"><p class="eyebrow">PORTFÓLIO PROFISSIONAL</p><h1>Olá, eu sou <span>Seu Nome</span>.</h1><p>Apresento aqui meus projetos, habilidades e experiências.</p><a href="#projetos">Conheça meu trabalho</a></header><section id="projetos"><h2>Projetos em destaque</h2><div class="cards"><article><h3>Projeto um</h3><p>Descreva um resultado importante.</p></article><article><h3>Projeto dois</h3><p>Conte brevemente sobre este trabalho.</p></article><article><h3>Projeto três</h3><p>Mostre o que você desenvolveu.</p></article></div></section><section><h2>Sobre mim</h2><p>Escreva uma apresentação curta e autêntica.</p></section><footer>Contato • seuemail@exemplo.com</footer>`:
        asksGame?`<section class="app-card"><p class="eyebrow">JOGO RÁPIDO</p><h1>Adivinhe o número</h1><p>Escolhi um número de 1 a 20. Você consegue descobrir?</p><input id="guess" type="number" min="1" max="20" placeholder="Seu palpite"><button id="try">Conferir</button><p id="result" aria-live="polite"></p></section>`:
        `<header class="hero"><p class="eyebrow">BEM-VINDO</p><h1>${escapeHTML(title)}</h1><p>Uma experiência simples, clara e feita para funcionar bem em qualquer tela.</p><a href="#sobre">Saiba mais</a></header><section id="sobre"><h2>Feito para sua ideia</h2><p>Apresente aqui seu serviço, produto ou projeto de forma direta.</p><div class="cards"><article><h3>Clareza</h3><p>Conte o principal benefício.</p></article><article><h3>Confiança</h3><p>Mostre por que as pessoas podem confiar.</p></article><article><h3>Contato</h3><p>Inclua uma forma fácil de conversar.</p></article></div></section><footer>© ${new Date().getFullYear()} • Seu projeto</footer>`;
      const css=`:root{font-family:Inter,system-ui,sans-serif;color:#39252d;background:#f6eee5}*{box-sizing:border-box}body{margin:0;padding:28px 18px 50px;max-width:1000px;margin-inline:auto;line-height:1.6}h1{font-size:clamp(2rem,6vw,3.6rem);line-height:1.1;margin:.5rem 0}h2{font-size:1.7rem}p{color:#786a6d}.eyebrow{font-size:.75rem;font-weight:800;letter-spacing:.18em;color:#92586a;text-transform:uppercase}.hero,.app-card{background:linear-gradient(130deg,#561c34,#873e58);color:#fff7ec;border-radius:26px;padding:clamp(24px,5vw,52px);margin:0 auto 30px;box-shadow:0 20px 45px #5d24331c}.hero p{color:#f0ddcf;max-width:650px}.hero a,.app-card button{display:inline-block;background:#efddc8;color:#562138;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:750;border:0;cursor:pointer}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}.cards article{background:#fffaf4;border:1px solid #e6d5c4;border-radius:17px;padding:20px}.cards h3{margin-top:0}footer{padding:30px 0;color:#88777b;border-top:1px solid #e7d9ce;margin-top:36px}.app-card{max-width:460px}#display{display:block;background:#fffaf4;color:#442337;padding:18px;border-radius:12px;text-align:right;font-size:2.2rem;min-height:74px;margin:16px 0}.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.keys button{font-size:1.1rem;min-height:48px}#taskForm{display:flex;gap:8px}input{padding:12px;border:1px solid #e0cbbb;border-radius:10px;min-width:0}#taskInput{flex:1}li{padding:10px;border-bottom:1px solid #e9d9ca}li button{float:right}@media(max-width:480px){body{padding:16px 12px 30px}.hero{border-radius:19px}#taskForm{flex-direction:column}}`;
      const js=asksCalc?`'use strict';const display=document.querySelector('#display');let expression='';document.querySelector('.keys').addEventListener('click',e=>{const key=e.target.closest('[data-key]')?.dataset.key;if(!key)return;if(key==='C'){expression='';display.value='0';display.textContent='0';return}if(key==='='){try{if(!/^[0-9+*/.() -]+$/.test(expression))throw Error();const parts=expression.match(/\\d+(?:\\.\\d+)?|[()+*/ -]/g)||[];let i=0;function E(){let v=T();while(parts[i]==='+'||parts[i]==='-'){const o=parts[i++],r=T();v=o==='+'?v+r:v-r}return v}function T(){let v=A();while(parts[i]==='*'||parts[i]==='/'){const o=parts[i++],r=A();if(o==='/'&&r===0)throw Error();v=o==='*'?v*r:v/r}return v}function A(){if(parts[i]==='-'){i++;return -A()}if(parts[i]==='('){i++;const v=E();if(parts[i++]!==')')throw Error();return v}return Number(parts[i++])}const n=E();if(i!==parts.length||!Number.isFinite(n))throw Error();expression=String(Number(n.toFixed(8)));}catch{expression='';display.textContent='Expressão inválida';return}}else expression+=key;display.textContent=expression||'0'});`:
        asksTodo?`'use strict';const form=document.querySelector('#taskForm'),input=document.querySelector('#taskInput'),list=document.querySelector('#taskList');form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text)return;const li=document.createElement('li'),label=document.createElement('span'),done=document.createElement('input'),remove=document.createElement('button');label.textContent=text;done.type='checkbox';done.setAttribute('aria-label','Marcar tarefa');done.addEventListener('change',()=>{label.style.textDecoration=done.checked?'line-through':'none'});remove.type='button';remove.textContent='Excluir';remove.addEventListener('click',()=>li.remove());li.append(done,label,remove);list.append(li);input.value='';input.focus()});`:
        asksGame?`'use strict';const answer=Math.floor(Math.random()*20)+1;document.querySelector('#try').addEventListener('click',()=>{const guess=Number(document.querySelector('#guess').value),result=document.querySelector('#result');if(!Number.isInteger(guess)||guess<1||guess>20){result.textContent='Digite um número de 1 a 20.';return}result.textContent=guess===answer?'Acertou! Parabéns!':guess<answer?'É um número maior.':'É um número menor.'});`:
        `/* Adicione aqui as interações específicas do seu projeto. */`;
      const full=`<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<meta name="description" content="${title} — página criada com Monaco Core">\n<title>${title}</title>\n<link rel="stylesheet" href="style.css">\n</head>\n<body>\n${body}\n<script src="app.js"><\/script>\n</body>\n</html>`;
      if(ext==='css')return {content:css,answer:'Criei uma folha de estilos responsiva com a identidade vinho e bege.'};
      if(ext==='js')return {content:js,answer:'Criei a lógica JavaScript para a funcionalidade solicitada.'};
      if(ext==='py')return {content:pythonTemplate(prompt),answer:'Criei um ponto de partida em Python. Execute com Python 3 e teste com entradas variadas.'};
      return {content:full,extraFiles:{'style.css':css,'app.js':js},answer:`Criei uma página inicial funcional para **${title}** e atualizei também style.css e app.js no projeto. A prévia pode ser aberta no botão “Visualizar”. Revise e teste antes de publicar.`};
    }
    if(ext==='css')return {content:`:root {\n  --vinho: #64233d;\n  --bege: #f3e5d4;\n  --texto: #3b2931;\n}\n\n* { box-sizing: border-box; }\n\nbody {\n  margin: 0;\n  padding: 24px;\n  color: var(--texto);\n  background: var(--bege);\n  font-family: system-ui, sans-serif;\n}\n\n.container {\n  width: min(100% - 32px, 1080px);\n  margin-inline: auto;\n}\n`,answer:'Criei uma base CSS responsiva com variáveis de tema e layout centralizado.'};
    if(ext==='js')return {content:`'use strict';\n\n// Selecione elementos da página\nconst app = document.querySelector('#app');\n\nfunction iniciarAplicacao() {\n  if (!app) {\n    console.error('Elemento #app não encontrado.');\n    return;\n  }\n\n  app.textContent = 'Olá! Seu projeto está funcionando.';\n}\n\niniciarAplicacao();\n`,answer:'Criei uma estrutura JavaScript inicial com verificação do elemento principal.'};
    if(ext==='py')return {content:pythonTemplate(prompt),answer:'Criei uma estrutura inicial em Python com validação básica e ponto de entrada.'};
    return {content:`# ${fileName}\n\n${prompt||'Descreva aqui o objetivo deste arquivo.'}\n`,answer:'Criei um ponto de partida para este arquivo.'};
  }
  function pythonTemplate(prompt) {
    const p=normalise(prompt);
    if(/calculadora|somar|conta/.test(p))return `def calcular():\n    """Calculadora simples com validação de entrada."""\n    try:\n        a = float(input("Primeiro número: "))\n        operador = input("Operação (+, -, *, /): ").strip()\n        b = float(input("Segundo número: "))\n    except ValueError:\n        print("Digite números válidos.")\n        return\n\n    operacoes = {\n        "+": lambda: a + b,\n        "-": lambda: a - b,\n        "*": lambda: a * b,\n        "/": lambda: a / b if b != 0 else None,\n    }\n    if operador not in operacoes:\n        print("Operação não reconhecida.")\n        return\n    resultado = operacoes[operador]()\n    print("Não é possível dividir por zero." if resultado is None else f"Resultado: {resultado}")\n\nif __name__ == "__main__":\n    calcular()\n`;
    return `def main():\n    """Ponto de entrada do programa."""\n    print("Olá! Este projeto foi iniciado com a Monaco Core.")\n    # Continue a implementação a partir daqui.\n\n\nif __name__ == "__main__":\n    main()\n`;
  }
  function createSVG(prompt,style,ratio,palette,text) {
    const dims=ratio==='square'?[900,900]:ratio==='landscape'?[1200,675]:ratio==='story'?[675,1200]:[900,1125];const [w,h]=dims;
    const palettes={monaco:['#61233d','#8d5266','#c7a27f','#f0dfc9','#fffaf3'],christmas:['#6c293e','#a75d58','#d5b98c','#dce1d1','#fff8ee'],pastel:['#a78d9d','#d9c8bc','#bdd1c6','#f0d7cf','#fffaf6'],vibrant:['#51223a','#c34f69','#dda45f','#3b7770','#fff4dc'],earth:['#52614b','#a98e69','#d5c3a1','#8e5f43','#f5efe4']};
    const c=palettes[palette]||palettes.monaco;const esc=escapeHTML;const title=String(text||prompt.split(/[.!?]/)[0]||'Uma ideia especial').trim().slice(0,70);const cx=w/2,cy=h*.46;const seed=Array.from(prompt).reduce((n,ch)=>n+ch.charCodeAt(0),0);let decor='';
    for(let i=0;i<24;i++){const x=(seed*31+i*137)%w,y=(seed*19+i*89)%h,r=i%4===0?5:2.5;decor+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c[i%c.length]}" opacity=".55"/>`;}
    const promptKey=normalise(prompt);
    let motif='';
    if(/flor|rosa|jardim|buque|bouquet|primavera/.test(promptKey)){
      const petals=Array.from({length:10},(_,i)=>`<ellipse cx="0" cy="-67" rx="29" ry="61" transform="rotate(${i*36})" fill="${c[(i%2)+1]}" stroke="${c[3]}" stroke-width="2"/>`).join('');
      motif=`<g transform="translate(${cx} ${cy-22})"><path d="M0 80 C-10 150 15 190 0 245" fill="none" stroke="${c[3]}" stroke-width="12" stroke-linecap="round"/><path d="M0 150 Q-105 90 -110 160 Q-58 205 0 150 M0 188 Q80 115 112 160 Q72 215 0 188" fill="${c[2]}" stroke="${c[3]}" stroke-width="3"/><g transform="translate(0 -5)">${petals}<circle r="31" fill="${c[0]}"/><circle r="13" fill="${c[4]}"/></g><g transform="translate(-125 95) scale(.48)">${petals}<circle r="27" fill="${c[0]}"/></g><g transform="translate(125 110) scale(.42)">${petals}<circle r="27" fill="${c[0]}"/></g></g>`;
    } else if(/bolo|aniversario|birthday|cake/.test(promptKey)){
      motif=`<g transform="translate(${cx} ${cy})"><path d="M-130 72H130L108 158H-108Z" fill="${c[2]}" stroke="${c[3]}" stroke-width="5"/><path d="M-130 72Q-100 50 -72 72T-14 72T44 72T102 72T130 72V-25H-130Z" fill="${c[4]}" stroke="${c[3]}" stroke-width="5"/><path d="M-130 -25Q-96 -50 -65 -25T0 -25T65 -25T130 -25" fill="none" stroke="${c[1]}" stroke-width="15"/><path d="M-65 -33V-113 M0 -33V-139 M65 -33V-113" stroke="${c[3]}" stroke-width="10" stroke-linecap="round"/><path d="M-65 -127q-18 17 0 31q18-14 0-31 M0 -153q-18 17 0 31q18-14 0-31 M65 -127q-18 17 0 31q18-14 0-31" fill="${c[2]}"/></g>`;
    } else if(/paisagem|montanha|natureza|por do sol|sunset|mar|praia/.test(promptKey)){
      motif=`<g transform="translate(${cx} ${cy})"><circle cx="85" cy="-55" r="58" fill="${c[2]}"/><path d="M-190 100L-65 -65L20 36L88 -45L200 100Z" fill="${c[3]}"/><path d="M-190 100L-65 -65L-18 -1L-65 -22L-112 41L-145 100Z" fill="${c[1]}"/><path d="M-190 100Q-95 35 0 100T190 100V170H-190Z" fill="${c[2]}"/><path d="M-150 140Q-65 108 20 140T170 140" fill="none" stroke="${c[4]}" stroke-width="8" opacity=".75"/></g>`;
    } else if(/coracao|amor|carinho|amizade/.test(promptKey)){
      motif=`<g transform="translate(${cx} ${cy-12})"><path d="M0 145C-36 100 -170 10 -145 -80C-120 -160 -20 -150 0 -72C20 -150 120 -160 145 -80C170 10 36 100 0 145Z" fill="${c[1]}" stroke="${c[3]}" stroke-width="6"/><path d="M-70 -35Q-30 -85 0 -42" fill="none" stroke="${c[4]}" stroke-width="13" stroke-linecap="round" opacity=".85"/></g>`;
    } else if(style==='Infantil e divertido'){
      motif=`<g transform="translate(${cx} ${cy})"><circle r="140" fill="${c[2]}"/><path d="M-92 -42Q-38 -104 0 -53Q38 -104 92 -42" stroke="${c[0]}" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="-45" cy="5" r="13" fill="${c[0]}"/><circle cx="45" cy="5" r="13" fill="${c[0]}"/><path d="M-48 64Q0 105 48 64" stroke="${c[0]}" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
    } else {
      motif=`<g transform="translate(${cx} ${cy})"><circle r="165" fill="none" stroke="${c[2]}" stroke-width="3"/><circle r="125" fill="${c[1]}" opacity=".66"/><path d="M0 -110L29 -29L110 0L29 29L0 110L-29 29L-110 0L-29 -29Z" fill="${c[2]}"/><circle r="39" fill="${c[4]}"/><circle r="12" fill="${c[0]}"/></g>`;
    }
    const subtitle=style==='Aquarela delicada'?'feito com carinho e inspiração':style==='Convite ou cartão'?'você é muito especial':'uma criação feita para inspirar';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${c[3]}" opacity=".3"/></pattern></defs><rect width="100%" height="100%" fill="url(#bg)"/><rect width="100%" height="100%" fill="url(#dots)"/>${decor}<rect x="${w*.06}" y="${h*.05}" width="${w*.88}" height="${h*.9}" rx="30" fill="none" stroke="${c[3]}" stroke-width="2" opacity=".75"/>${motif}<text x="${cx}" y="${h*.73}" text-anchor="middle" font-family="Georgia,serif" font-size="${Math.min(64,w*.07)}" font-weight="bold" fill="${c[4]}">${esc(title)}</text><text x="${cx}" y="${h*.785}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${Math.min(24,w*.024)}" letter-spacing="3" fill="${c[3]}">${esc(subtitle.toUpperCase())}</text><text x="${cx}" y="${h*.91}" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" letter-spacing="4" fill="${c[3]}" opacity=".9">MONACO AI</text></svg>`;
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
    if(/quem e voce|o que voce consegue fazer|como voce funciona/.test(p))return `Sou a **Monaco**, com um núcleo próprio escrito em JavaScript. Não carrego modelos de linguagem pré-treinados nem chaves de API.\n\nConsigo executar cálculos seguros, criar estruturas iniciais de programas, revisar padrões simples de código, organizar textos e planos, e buscar informações nos materiais que você guardar.\n\nMinha aprendizagem é feita por **memória local, documentos e correções**. Não treino uma rede neural nem ganho conhecimento geral automaticamente; minhas respostas ficam limitadas às ferramentas e ao conteúdo disponível.`;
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
  return {VERSION,answer,learn,remember,forget,removeItem,retrieve,saveFeedback,stats,codeProject,createSVG,summaryText,improveText,explainCode,calculate,ensureLearningState,writeDraft};
})();