// DOCA.1 — rede neural de classificação treinada do zero + ferramentas autorais.
// Não carrega pesos de terceiros, modelos externos ou serviços de inferência.
const M={
labels:["greeting","identity","math","writing","planning","coding","explanation","summarize","education","thanks","general"],
input:128,hidden:16,output:11,
w1:"JNr06Dk5SRgvMrjQPwnXrkMbC+cj9+P+ICDYCwIiQQhBO9rkFv7gHBPU+v1H8/QnAxn97isVBAj9DB/S2xUD6+O870DaSCge4B0RJ2De/B4NL9dEIgEjy+0SLdTRAdD2JDcq6AT7AMCu8vAoMLnj9+wnWBe9gefiGBAvKN0TGiQ3LxwC5SohE+YXDykvq9PSsuM5Geb/QC7uDPIXY//F0DoP5vAKJxv27fnvDUvT1tIvPTLpEfTY9A/mH/ws+M7iOfno/uX0qfsc1yb2qRoMJTscqQUtPcu3Deoz8s7xMTgEEfv5B9r9OBPg+QwIKQfzRz0d7uESBy73MADOEvQTHBvfwjIDPhdHwT/u+/s+VereAxEy6wce8On+TyXjxe4bJw006jb8/BwgDOn6MQbC0j7LrepEHvQPOsH42PwdA/sPDcw4+izqHTTrKvblFu4lwB3vzT0LA+3x1gWk1T0gITFF0jTTRiOtHwQRCLHDFAA56ecFM87xPk/c1OLWMCqk5vTZGRgZEbb07RngQ+gPB7biKSDk3xMzrS8qFOE42w0vMfviJFUdybQp7c0m8fj1x/9LIPn8VQvkJAL+Nunx1SQ3BynQ7hoYEQMbJjTlACHh+xQbJAHCuOwPTAAI+yYbIeANCQcJDBsxBu8mSwwjzPa000A13jIOKSnI3ElQG+0S+f4fsrrSKQUZNFvgBTE58/odDi/cLhwWF/zwQg2+8jvKGP0TCwwu1T/LNCciGwDj4MsaVCv19tYg95u2WgAUDw+fHvZOEAUf6xUf8+gTE/se6wstZDj/wCMUuezt6vna8M8mEP0RvSQaEAbJ9hwIMBflwC8tzdrbAx7i1j5CLzpQOcwW+wQ+MbD/xkDezBgEFxIy+hE4FwwoCvsZ8eIFCB5cFSrLDtwrDy2s5y3xygIgDNEBczxhi9Yb3Cb7yRUU5x0WGSMT9N8dBj9V8+v0xPAENBZAIxHX/B744RMGJSb4uSokK706KgUR7Lo8KNrH17oHKS8lvS/y2ObuAQz5wRVA1tUDFBys2F02NQvaFesFKvj2Hyfc1STxIR3h/uErMzPFPEHJP+nnBuZDNP8HRUPX/vNP8wgeG84Q1eEsGzsBHcslE8ZP7gTuNDZASzmgEwgev7b0OxSjXEvxLRo6BcL8PA/bRQBYJ+oOFfHg3A5CKCbeBfvJzjNe3tPZBjkgDicCMRXs9NQy9OlE/+Hu8DgR5v75/hTgDPoh/CQUFgAer+HlS/IWwvMTrcIG6UI8QP0ayyemFdkfShcKuL8T9cnjUS7qJDczGwvqxjYb/S0v3RnOJCw15TbzLOgFGjjN8OcNCS4WHuLETvEUCwkeAAHIDvA5Iy393SDV4AW61vkPFtQjKuX+z+wJBhHjFhLmyhMqByrL+qZCGVFJ7zUS7trSQe9uA/cR8DkmL/TQ7gbmEzXxHf4Fqy8wHD8TGxrlHxkNy+QtV5I7I/gR+8z6/B4zwO78QCkgnhzqFR7AErHUS04suT/gJDfwDTz8tq/BoiEOHiIG794i/CccJTn/BzANF/ELHh4W1DjtCuPKCMfSEBUHC///xQsiNCoT7QsfHgIZEvE0GA0B8fAZDujqyAbvMgL04fXb/Fbi4yQtPTHpOTvRxS70Qj0QzSfKutnz8edHFCQG8uUqEv8K/vPwCNLHIUPk9lo7wxPaFFDy1OkE+RPT9Ao/Maw/Igk/4zisBhskLfg40vQTPAcQEef47QX7OPrsD/QYDlP72P8FEvgnESE4+jb3Hvj21TAV+NdLTwC+/0ngAenJH9HJ7PAnzPIAK9kxEtbyFw07LqMe/wAd2/ruQh1dqAMD7iMaCibf5M0IMEoc+hb91KEQ/vbeXjXdFucp9+M+/fYnWq/kzOj0uxYNKvvqBMH9CgoYRSb0C/Ix29ZD9Cu4HPQYyMn9uekw8hodJvPILfe6CT8P6wb3OEiz0E3DzkBZKQO7v8MuI+EI3eLF+y4H7zf56jY6MD/yCeUP7+0AFhUctwE4KAKzzQlBUgw16yDy+v08SRA55dgu+y8r9j7fBBP7AwP+FvAIDgn0+vgj/h0rFAMPAuX+0OozMOO+Cuo4Hff3LDvGMj8V575ORt8RGefLStvk597g+zlCANnxKeKOzTxC6uoH6RX5GPC67vhL9v/XEAjKwyP9OiBDuPKp46UUA8fPIOK7GfA6EfL5Stk3HtoS8ODyDOcxDfbb2ibv9EghQivazrMgDDVBPCnfACM/DxwLyRjyMv5IVQIO0DPh5QzU5dTAOCsl8BYPATwg+ttFMQS+Azwo0NxGPLTYPhMVNs3owAgV5fbDCiP13CUPFmH4HBDTGhEi7tbz0jMbMSsANAUPGbT8/0Ll//a7EszPDP8mWf7R6/ku7Q8THe3NDvu7/Rkb+dgMRxUQzRkF2BoH8vML/v0hBsEv9lu6AOXlDNrkGCX55yM02tYK8zuosi79Kgf17EAb++8u+FFCxscL7AfItQ42Jfb53g01HLbtUlcPFvzW9iw53ffhAh0Q2hIhL8YaES309xMTpx9Pvr8tCyfmy8odMizg3vbuUgKwFPMKF+MH1/VNyhm68UEb0CUQRxbO7PsN4M0Q9OcUQyFPW0NP7iMk5/jd0tYVPzwr1uXo1BdEFMnnRv4A7knnPMKx5AMjCvAj7R0HI+YZ8Q4P4dm00hDd4AINLNrQJwwOG/YeNAs47//S8QMT9RUZDA328vYP+gsQNQIryw4pEjwG/SE=",
w1s:0.019354310865360793,
b1:"f1BxPHQtRkZ5MilhZ0BSRw==",b1s:0.007035149833348792,
w2:"IR3r+vCl5cjKHjAN6PnAvOXhHLkfRSvMzxHuFeZAv9+6l/PFIPUoIOIW9v0WIDfWHhIWxMW07MHZOtwg0Re/Bu05zOm6+h4EPTDt5w0tNcTHLMWwN0XZCwQswtPY1iXG0RHmw7vQMi8mmM7GD96z4B0Qqy78EyC8NQbo6T3RnuEIHSKjP4HWGQ/IGgcExtn2MBSvEifPAg/Fr/ANKO8LALifBzKi99c1yMD+mPM6OAQ=",
w2s:0.0295127235914736,b2:"ACcazsHNexaBqBo=",b2s:0.0036335493635943554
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
 ['math',/\b(quanto e|calcule|calcula|resultado|resolva|soma|subtracao|multiplique|divida|porcentagem|por cento|dobro|triplo)\b|\d+(?:[.,]\d+)?\s*%/],
 ['summarize',/\b(resuma|resumo|sintetize|sintese|pontos principais|ideias centrais|ideias principais|mais importantes)\b/],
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
function response(data,status=200){return new Response(status===204?null:JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}})}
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
 if(answer===null){if(body.allowResearch!==false){const found=await wikipedia(message);if(found){answer=found.answer;sources=[found.source]}else answer='Ainda não tenho conhecimento suficiente para responder com confiança. A DOCA.1 está na primeira versão e não utiliza um grande modelo de linguagem externo. Reformule a pergunta ou forneça um texto para eu analisar.'}else answer='Ainda não tenho conhecimento suficiente sobre esse assunto na versão 1.0. Ative a pesquisa na web ou forneça mais contexto.'}
 return response({ok:true,model:'DOCA.1',version:'1.0.0',intent:detected.intent,confidence:Number(detected.confidence.toFixed(4)),method:detected.method||'rules',answer,sources});
}
