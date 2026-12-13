// DOCA.1 — rede neural de classificação treinada do zero + ferramentas autorais.
// Não carrega pesos de terceiros, modelos externos ou serviços de inferência.
const M={
labels:["greeting","identity","math","writing","planning","coding","explanation","summarize","education","thanks","general"],
input:128,hidden:16,output:11,
w1:"NPMUDi0Dz8QWyxA89Tf0T/wh/jb0/QwDSxD+IvQW7Q3XRN9B/TYfFM8eKA9B/sIlTPv4Qvrx9x7b8gb12i3/wALYKM3+xuXh7yAlFk/aoEccDQjgSPZMFLPzN+XfGL/05SveCQhOMvniR6qcSg77GRH8CiHINjg0HDffDe+rXfTj/+HdFz3wyyhI7RI8JNIZJAQEzQALssIL+xbWFMEUH/QW79tCEwTG1gP9BSUL0i7pKtAWLB4DG8Ah6h0jGCTWrLEMGbn3ZBj+2g/TNiBKrgfzJTD5R0Rg/PAb6wBVsdss1/4i9QcU50rf/T4YIQvr2w7x3NMdQroHMkRGIQAmHyK9Ms+hvv/hMcRpOAQGxu4v/x+4+DL0KwROHL3YyzuxAxe0BiUc3uHeJC0oKAUHJfssHTko5wIK7+z+GQ9CtOjm3CLzBPMgFtnoOB9RI/vQO2n3MQAV3hAbtEW9z/0xFuv9QqQsITonBz78+8hP9xI+CiVIM8wABznEwFrjQ0L2GDwnEBv7BCL2wjmN8RC9GzDMxPXf+M0S7tFAKxfOK6YEBMXQ9gY72QoGVtrrKtYDT/zO0BoX09kPFAf8Ercv9NjuT+PoMz3JBzcW9DHxLxkP7+LuMy5MVMkaGdf4BcIBFRv+AjfzwukPIfMcOvvnIz0i48ZNyeDoBdY4RPTRtHvg8B3v8PJN/AszABAj7hUfIiPbFzT0tBLH+A46Cdg9Whew2OXAIAT0XSQkJA3k0go21+oAIrTZBQGvU0O7C+wp4PtV5fEECvn4AzkI7g/CMyHk0wvqDggHCNdP/PEs2/ww5wz4S571M/cQ2rfMKv8V+BrTRcMdKUsxAC3x1BXwxtIn2iT2J8GulxoqPEIcRDEL3evKGwQZ6OsBRvYTEu8RMRrlBUYJJy/a7xkr6QxK7w7GOBDILwjlxOdS2FZADsYcB+kNEy36JRgv/7s00uwnSOAZ+vXt7S7t6D8Ct+frxi7PHTgc1UoAFOIITRErGsVEIhA3OL7cNOvGC/PBKd8+MwwSKq1o1/gMN/6yS8o9uW320w0KCgnnR/wHuPXxCd3yLs011irnJt4HTy0O8PcaA703CrEBMNs9EhtK0FLtH9Y56Sy6C9kDDhkqSAm/5jfhFFPozPnCCsTFJZss1lHQLR8C6FXNwg0JFNIQGgvMGQHfINDgHSkl4y4i6+8ONbEFFbTyVB0QAQItKB/2zecGENkL/cMm8A5W/y70B809CbW8He7Xvqu6zvdtxCQz57Sg0ibL0TNS3tVkGfLb99eyQgcNBSrSxBH8BxRB7P82BuehS8O6+iegIfYrSg/++UgTKzYg4uvbN8zZTNMg0gYRJsUl+x8VCL7K7RPV/0bFsvMC50jHQe1QLBIFCewn0Ngmz+P26P/tQTom8PId1ub0/MMa2xzYuj3fHh7XPCXJEPzd7uLg5tsO5B4n8QXc/Azw0uu7sQ4B0P8FWe0ezAnE+hVAOgEp19Dc6gsGIzBB6n8kqrtb5MEDAhv/3O/JKBNZ8NsQ2AO9K00g+dmxqMCpAwk58e0j9BHu+AARMiYK6Rnw5v7pAcoODRMa2hO1GwYUExXrOhwS2QAFGDwQHvgL9/Ao3uXsz1uyB2jrCrMuS93j+L8zvCPltUD5LPwtCis7263GQt4ADP7qQ/kfBMeqEikpFTTU9unzuxPdITUdx/cNUvfd6fXqx7pAHGLuRB5CCu7wGAj5SeME7M3V+TjYDtI17Af1Dw7xDjrP+zczxgEV49k21eUB8QwsJegsDwDKDSpJolg6DBklLgMOQvSjHdD6xQAb8z4fMd2lGOvvHM7nRdOx6/6978poKhXO1hA2S/QoBM7Y/em0Q/XS++ZyuzwW6RIxK9XtNufVYTqnGxsaPgHr3s9LCcEx/Prh+VsmPDsGQwHyC8cIA89GGDsKVBm0Bvj35PVXvDXYwLck7EPT0aY7PzUOxV/lyxEQ/7/OBk7ttAY78iQj/jEVFi0vEb5BEME1Qwsx7vzo4C0iEygBFQ3p/dDzHsNAFvEYvd0UCjgULuAG5Qv49rL9PgD6AgELFiX8CBAbGe72FQYHFSYKEEDeMwxY+gH6/Osqrgtmxw0E1SLZ9zHm3y7r4zGQcu/cIi3d+hkuxkX1oxa19gny6vb0GC4y6wkrrB/85vAiWf06Rw/WG9rS5CLoQlUKFePPwP/GAbMdVPsT2+KlPyA4pTbdFtQqIQxH576sA2YDLGj7LNjFyvjOP/cV+e9AKe1XoyYUwg3E2i0AAQES20bB6/sn1u4pLwIfJujPBeQq4C/p0B8J+eXnLwkdxFrSRenhCMkppfQgAAhf9MNu3FkOrCPtNCtLRi7R2QTryfS09kn22ucm5NPHUv8WFs7v2gMS+PfzH9fs8QgzJTm09DL70gHRKgHjFe8+5BAs3o9QJjEyLQj2wgO13eIDM2P49AINPvwyOiXxzTj1xB8u4fzD/NoJtvr87QQkGgMr/sE35vb0NqkQNeHESQDUy9T3LvEaO8EZLz1F7g4T9iPHpfukAdHP+FtF3dJdCgr2U8MVFNYrDAMFW8rzGP3lNaeD9tgYGLcKPRoTGTrXJtYE3d74LCjz7fIwIgf73z+x+/8c2Ov3/hgvHTIr0MEYJNrOHhId3BQR6dujESfZ/fIsLiUXFy8HQhofCwUABfctF+XFD0oS3/zc6O/VChMt9yv3+xHzJSwm+QAhLeJVIgcy6O7yBfnZ794O9hVQ5T/3y/U=",
w1s:0.01759982653308044,
b1:"SmtNTGpLSzRjcnVrUkx4fw==",b1s:0.006196685663358433,
w2:"nPb+CiYbFgncwL5O+xWm3pk158Lb2qsc4p/UqA8IQysPMDNBn9+s7fbD0eH9D7UiBhtIrMq//CPDIRmxtOFGgfEn0gjqIZIigrbPLkPg5lcZqzsFuPfazcwLDCsvxov6u0GZKqPUXNPm3wbwEwjcxAnBKSrm6TPHGjNDq5hA4oML1RPYHeTCGNSO8RBDxBPDMfXk4rcOr4PjPAL+psKDQfJM/ge7MarUyx3AMKISQrU=",
w2s:0.026802695829386495,b2:"1KDmY1oy89NtgcE=",b2s:0.005047530639828659
};
let W;
function decode(s,scale){const b=atob(s),o=new Float32Array(b.length);for(let i=0;i<b.length;i++){const n=b.charCodeAt(i);o[i]=(n>127?n-256:n)*scale}return o}
function init(){if(W)return W;W={a:decode(M.w1,M.w1s),b:decode(M.b1,M.b1s),c:decode(M.w2,M.w2s),d:decode(M.b2,M.b2s)};return W}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h>>>0}
function vector(text){
 const clean=String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),words=clean.match(/[a-z0-9]+/g)||[],x=new Float32Array(M.input);
 for(const v of words)x[hash('w:'+v)%M.input]++;
 for(let i=0;i<words.length-1;i++)x[hash('b:'+words[i]+'_'+words[i+1])%M.input]+=.7;
 const p='^'+words.join(' ')+'$';
 for(let i=0;i<p.length-2;i++){const h=hash('c:'+p.slice(i,i+3));x[h%M.input]+=((h>>>24)&1)?.15:-.15}
 let n=0;for(const v of x)n+=v*v;n=Math.sqrt(n)||1;for(let i=0;i<x.length;i++)x[i]/=n;return x
}
function infer(text){
 const w=init(),x=vector(text),h=new Float32Array(M.hidden),z=new Float32Array(M.output);
 for(let j=0;j<M.hidden;j++){let v=w.b[j];for(let i=0;i<M.input;i++)v+=x[i]*w.a[i*M.hidden+j];h[j]=Math.max(0,v)}
 let max=-Infinity;for(let k=0;k<M.output;k++){let v=w.d[k];for(let j=0;j<M.hidden;j++)v+=h[j]*w.c[j*M.output+k];z[k]=v;if(v>max)max=v}
 let sum=0;for(let k=0;k<z.length;k++){z[k]=Math.exp(z[k]-max);sum+=z[k]}for(let k=0;k<z.length;k++)z[k]/=sum;
 let best=0;for(let k=1;k<z.length;k++)if(z[k]>z[best])best=k;return {intent:M.labels[best],confidence:z[best]}
}
function route(text){
 const t=String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const rules=[
 ['math',/\b(quanto e|calcule|calcula|resultado|resolva|soma|subtracao|multiplique|divida|porcentagem|por cento|dobro|triplo)\b/],
 ['summarize',/\b(resuma|resumo|sintetize|sintese|pontos principais|ideias centrais)\b/],
 ['coding',/\b(codigo|programa|programar|javascript|python|html|css|api|debug|bug|compilador|script)\b/],
 ['education',/\b(atividade|aula|aluno|alunos|turma|bncc|avaliacao|ensino fundamental|terceiro ano|plano de aula)\b/],
 ['writing',/\b(escreva|escrever|redija|mensagem|cartao|convite|email|e-mail|bilhete|legenda|revise|corrija o texto)\b/],
 ['planning',/\b(planeje|planejar|cronograma|organize|organizar|rotina|prioridade|etapas|calendario|agenda)\b/],
 ['greeting',/^(oi|ola|bom dia|boa tarde|boa noite|e ai|tudo bem)[!.? ]*$/],
 ['thanks',/\b(obrigado|obrigada|agradeco|valeu)\b/],
 ['identity',/\b(quem e voce|qual seu nome|o que e a doca|como voce funciona|quem criou voce|sua versao)\b/],
 ['explanation',/\b(explique|explica|o que e|como funciona|por que|qual a diferenca|ensine|significa)\b/]
 ];
 for(const [intent,re] of rules)if(re.test(t))return {intent,confidence:.99,method:'rules'};
 return {...infer(text),method:'neural'};
}
function fmt(n){return new Intl.NumberFormat('pt-BR',{maximumFractionDigits:8}).format(n)}
function calc(text){
 const t=String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),pct=t.match(/(-?\d+(?:[.,]\d+)?)\s*%\s*(?:de|do|da)?\s*(-?\d+(?:[.,]\d+)?)/);
 if(pct)return fmt(Number(pct[1].replace(',','.'))*Number(pct[2].replace(',','.'))/100);
 let e=t.replace(/,/g,'.').replace(/\b(quanto e|calcule|calcula|resolva|resultado de|quanto da|faca esta conta)\b/g,' ').replace(/\bmais\b/g,'+').replace(/\bmenos\b/g,'-').replace(/\bvezes\b/g,'*').replace(/\bdividido por\b/g,'/').replace(/\belevado a\b/g,'^').replace(/[?=]/g,' ').trim();
 const tokens=e.match(/\d+(?:\.\d+)?|[()+\-*/^]/g)||[];if(!tokens.length||tokens.join('')!==e.replace(/\s+/g,''))return 'Não consegui interpretar. Digite a conta como 12 + 8, 15 * 3 ou 100 / 4.';
 let p=0;
 function primary(){const q=tokens[p++];if(q==='('){const v=add();if(tokens[p++]!==')')throw 0;return v}if(q==='-')return -primary();if(q==='+')return primary();return Number(q)}
 function power(){let v=primary();if(tokens[p]==='^'){p++;v=Math.pow(v,power())}return v}
 function mul(){let v=power();while(tokens[p]==='*'||tokens[p]==='/'){const op=tokens[p++],r=power();v=op==='*'?v*r:v/r}return v}
 function add(){let v=mul();while(tokens[p]==='+'||tokens[p]==='-'){const op=tokens[p++],r=mul();v=op==='+'?v+r:v-r}return v}
 try{const n=add();if(p!==tokens.length||!Number.isFinite(n))throw 0;return fmt(n)}catch(e){return 'Não consegui resolver essa expressão. Confira os números e sinais.'}
}
function summarize(text){
 const s=String(text).replace(/^\s*(resuma|resumo|sintetize)[^:\n]*[:\n]*/i,'').trim();if(s.length<80)return 'Cole o texto que deseja resumir depois do pedido.';
 const sentences=s.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[s],freq={};
 for(const w of (s.toLowerCase().match(/[a-záàâãéêíóôõúüç0-9]{3,}/g)||[]))freq[w]=(freq[w]||0)+1;
 const score=x=>{const a=x.toLowerCase().match(/[a-záàâãéêíóôõúüç0-9]{3,}/g)||[];return a.reduce((n,w)=>n+(freq[w]||0),0)/(a.length||1)};
 return sentences.map((x,i)=>({x:x.trim(),i,v:score(x)})).sort((a,b)=>b.v-a.v).slice(0,Math.min(3,sentences.length)).sort((a,b)=>a.i-b.i).map(x=>x.x).join(' ');
}
const KB={
 fotossintese:'A fotossíntese é o processo pelo qual plantas, algas e algumas bactérias usam a energia da luz para transformar água e gás carbônico em açúcares. Em geral, liberam oxigênio; a clorofila ajuda a captar a luz.',
 gravidade:'A gravidade é a interação de atração entre corpos com massa. Na Terra, ela nos mantém sobre a superfície e faz os objetos caírem quando são soltos.',
 democracia:'Democracia é uma forma de organização política em que o poder público deriva da participação do povo, diretamente ou por representantes eleitos. Ela depende de direitos, participação e instituições.',
 fracao:'Uma fração representa partes iguais de um todo. O denominador mostra em quantas partes iguais o todo foi dividido; o numerador mostra quantas partes estão sendo consideradas.',
 inteligenciaartificial:'Inteligência artificial é uma área da computação que cria sistemas capazes de reconhecer padrões, classificar informações, planejar ou produzir linguagem.',
 celula:'A célula é a unidade estrutural e funcional básica dos seres vivos. Alguns organismos têm uma única célula; outros são formados por muitas células.'
};
function localAnswer(message,intent){
 const t=String(message),n=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(intent==='greeting')return 'Olá! Eu sou a DOCA.1, a primeira versão da inteligência original deste projeto. Posso ajudar com cálculos, textos, planejamento, atividades escolares, explicações e programação. O que vamos fazer?';
 if(intent==='identity')return 'Sou a DOCA.1. Fui criada para este projeto com código próprio: uma pequena rede neural treinada do zero para reconhecer tipos de pedido, ligada a ferramentas originais de cálculo, resumo, escrita, planejamento e programação. Não uso Qwen, GPT ou outro modelo externo. Ainda sou uma primeira versão, com conhecimento e geração limitados.';
 if(intent==='math')return 'Resultado: '+calc(t);
 if(intent==='summarize')return summarize(t);
 if(intent==='thanks')return 'Por nada! Fico feliz em ajudar. Pode me chamar quando precisar.';
 if(intent==='writing'){
  if(/anivers/.test(n))return 'Feliz aniversário! Que seu novo ciclo seja repleto de saúde, alegria, amor e realizações. Que não faltem motivos para sorrir e pessoas especiais ao seu lado. Receba meu carinho e os melhores votos de um dia muito feliz!';
  if(/convite/.test(n))return 'Você está convidado(a)! Será uma alegria contar com sua presença neste momento especial. Em breve, compartilharemos os detalhes de data, horário e local. Esperamos por você!';
  if(/agradec|gratid/.test(n))return 'Quero expressar minha sincera gratidão por todo carinho, dedicação e apoio. Sua contribuição fez diferença e é muito importante. Muito obrigada!';
  return 'Posso redigir ou revisar o texto. Diga para quem é, qual é o objetivo e se prefere tom formal, carinhoso ou descontraído. Também pode colar o texto que deseja revisar.';
 }
 if(intent==='planning')return 'Plano inicial:\n\n1. Defina o resultado esperado e o prazo.\n2. Liste todas as tarefas necessárias.\n3. Divida o trabalho em etapas pequenas.\n4. Ordene por prioridade e reserve horários realistas.\n5. Revise o andamento e ajuste o plano.\n\nPara personalizar, diga qual é o objetivo e o prazo.';
 if(intent==='coding'){
  if(/python/.test(n))return 'Exemplo em Python:\n\n'+String.fromCharCode(96).repeat(3)+'python\n\ndef somar(a, b):\n    return a + b\n\nprint(somar(12, 8))\n'+String.fromCharCode(96).repeat(3)+'\n\nPosso desenvolver o projeto quando você explicar o que o programa deve fazer.';
  return 'Posso criar a estrutura de um projeto e explicar o código. Diga a linguagem, o que o programa deve fazer e onde será executado. Nesta versão, a geração é baseada em ferramentas próprias e ainda não substitui um grande modelo de programação.';
 }
 if(intent==='education')return 'ATIVIDADE PARA O ENSINO FUNDAMENTAL\n\nObjetivo: desenvolver a compreensão do conteúdo e a participação dos estudantes.\n\n1. Apresente uma pergunta disparadora.\n2. Proponha uma situação-problema ou leitura curta.\n3. Peça que cada estudante registre como pensou.\n4. Socialize as estratégias e retome os pontos essenciais.\n\nAvaliação: observe participação, estratégias e autonomia. Informe ano escolar e conteúdo para eu montar uma atividade completa.';
 if(intent==='explanation'){for(const [k,v] of Object.entries(KB))if(n.includes(k))return v;if(n.includes('fotossintese'))return KB.fotossintese;return null}
 return null;
}
async function wikipedia(text){
 const q=String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^\s*(quem foi|quem e|o que e|qual a capital de|me fale sobre|me conte sobre|explique|quando ocorreu)\s*/i,'').replace(/[?!.]+$/,'').trim();
 if(q.length<3)return null;
 try{
  const r=await fetch('https://pt.wikipedia.org/w/api.php?action=query&list=search&srsearch='+encodeURIComponent(q)+'&format=json&utf8=1&srlimit=1',{headers:{'Accept':'application/json'},cf:{cacheTtl:300}});
  if(!r.ok)return null;const d=await r.json(),title=d.query&&d.query.search&&d.query.search[0]&&d.query.search[0].title;if(!title)return null;
  const s=await fetch('https://pt.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/ /g,'_')),{headers:{'Accept':'application/json'},cf:{cacheTtl:300}});
  if(!s.ok)return null;const v=await s.json();if(!v.extract)return null;
  return {answer:v.extract,source:{title:v.title||title,url:v.content_urls&&v.content_urls.desktop&&v.content_urls.desktop.page||'https://pt.wikipedia.org/wiki/'+encodeURIComponent(title.replace(/ /g,'_'))}};
 }catch(e){return null}
}
function response(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}})}
export async function onRequest({request}){
 const url=new URL(request.url);
 if(request.method==='OPTIONS')return response({ok:true},204);
 if(request.method==='GET'&&url.pathname.endsWith('/api/health'))return response({ok:true,model:'DOCA.1',version:'1.0.0',engine:'original neural intent network + tools'});
 if(request.method!=='POST')return response({ok:false,error:'Use POST /api/chat.'},405);
 let body;try{body=await request.json()}catch(e){return response({ok:false,error:'JSON inválido.'},400)}
 const message=String(body.message||'').trim();
 if(!message)return response({ok:false,error:'A mensagem está vazia.'},400);
 if(message.length>12000)return response({ok:false,error:'A mensagem excedeu 12.000 caracteres.'},413);
 const detected=route(message);let answer=localAnswer(message,detected.intent),sources=[];
 if(answer===null){const found=await wikipedia(message);if(found){answer=found.answer;sources=[found.source]}else answer='Ainda não tenho conhecimento suficiente para responder com confiança. A DOCA.1 está na primeira versão e não utiliza um grande modelo de linguagem externo. Reformule a pergunta ou forneça um texto para eu analisar.'}
 return response({ok:true,model:'DOCA.1',version:'1.0.0',intent:detected.intent,confidence:Number(detected.confidence.toFixed(4)),method:detected.method||'rules',answer,sources});
}
