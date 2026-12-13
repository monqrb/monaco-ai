#!/usr/bin/env python3
"""Treina do zero o classificador neural compacto da DOCA.1.
Instale NumPy com: python -m pip install numpy
Gera um JSON com pesos quantizados para uma próxima versão do servidor.
"""
import base64, json, math, re, unicodedata
import numpy as np

CLASSES = {
"greeting":["oi","ola tudo bem","bom dia","boa tarde","boa noite","e ai","tudo certo","como vai","oi doca","saudacoes"],
"identity":["quem e voce","o que e a doca","qual seu nome","como voce funciona","quem criou voce","o que voce consegue fazer","voce e uma inteligencia artificial","me fale sobre voce","qual e sua versao"],
"math":["quanto e dois mais dois","calcule 15 vezes 8","resolva 100 dividido por 4","quanto da 25 menos 9","qual e o resultado de 12 mais 17","faca esta conta","calcule a porcentagem de 20 por cento de 150","resolva essa equacao","quanto e 3 elevado a 4","converta 5 quilometros em metros"],
"writing":["escreva uma mensagem de aniversario","faca um texto de agradecimento","redija um convite para uma festa","melhore este texto","corrija a gramatica desta mensagem","escreva um email formal","crie uma legenda para foto","faca uma mensagem carinhosa","escreva um bilhete para os pais"],
"planning":["me ajude a organizar minha semana","crie um cronograma de estudos","planeje meu dia","organize estas tarefas por prioridade","monte um plano de trabalho","faca uma rotina de limpeza da casa","me ajude a preparar um evento","divida este projeto em etapas","crie um calendario mensal"],
"coding":["crie um codigo em javascript","programe uma calculadora em python","corrija este erro no html","explique esta funcao javascript","faca uma pagina web com css","crie uma api em python","desenvolva um formulario html","escreva uma funcao para ordenar uma lista","como faco um aplicativo"],
"explanation":["explique o que e fotossintese","o que significa democracia","como funciona a gravidade","explique este conceito de forma simples","por que o ceu e azul","me ensine sobre fracoes","qual a diferenca entre clima e tempo","o que e inteligencia artificial","explique a multiplicacao"],
"summarize":["resuma este texto","faca um resumo do documento","quais sao os pontos principais","sintetize este conteudo","resuma em poucas palavras","extraia as ideias centrais","faca um resumo curto","reduza este paragrafo mantendo o sentido"],
"education":["crie uma atividade para o terceiro ano","prepare uma aula de matematica","faca exercicios de leitura","elabore questoes de interpretacao de texto","monte uma avaliacao escolar","crie uma atividade de alfabetizacao","sugira uma dinamica para a turma","prepare um plano de aula","ensine as criancas sobre meio ambiente"],
"thanks":["obrigado","obrigada","muito obrigada pela ajuda","valeu","agradeco","agradeco pela resposta","muito bom obrigada","era isso obrigada"],
"general":["quais sao as capitais do brasil","me conte uma curiosidade sobre animais","quem foi machado de assis","qual e a capital da franca","quando comecou a segunda guerra mundial","me fale sobre o sistema solar","quais sao os planetas","o que aconteceu na historia do brasil","me explique uma curiosidade cientifica"]
}
EXTRA = {
"greeting":["ola doca como esta","tudo bem com voce","oi tudo bem por ai","boa noite tudo bem"],
"identity":["qual e o nome dessa inteligencia","voce foi feita como","me conte sobre sua criacao","o que voce sabe fazer"],
"math":["resolva a conta","me ajude com uma conta matematica","quanto e 30 por cento de 200","faca o calculo de 17 vezes 23","qual o valor dessa expressao"],
"writing":["me ajuda a escrever uma mensagem","pode melhorar essa frase","preciso de um texto bonito","revise a escrita deste bilhete"],
"planning":["me ajude a planejar um evento","preciso dividir meu tempo","organize minhas atividades","monte um planejamento semanal"],
"coding":["me ajude a escrever um programa","preciso desenvolver um site","crie uma rotina de codigo","como implementar uma funcao"],
"explanation":["quero entender melhor esse tema","pode explicar esse assunto","me ensine esse conteudo","me explique de outro jeito"],
"summarize":["resuma o conteudo abaixo","quero os principais pontos desse texto","faca uma sintese do material","me de um resumo desse assunto"],
"education":["prepare uma proposta para os alunos","preciso de uma atividade pedagogica","crie questoes para meus estudantes","monte uma sequencia didatica"],
"thanks":["muito obrigado por tudo","obrigada pela explicacao","agradeco muito sua ajuda","valeu pela forca"],
"general":["me conte mais sobre esse tema","quero saber uma informacao","tenho uma duvida sobre o assunto","me fale a respeito disso"]
}
PREFIXES=["","por favor ","voce pode ","me ajude a ","gostaria de saber ","poderia ","preciso que ","quero que voce ","me diga ","pode me ajudar a ","explique para mim ","preciso de ajuda para ","me ajuda com ","faca para mim "]
SUFFIXES=[""," por favor"," com exemplos"," de maneira simples"," passo a passo"," de forma objetiva"," para iniciantes"," com detalhes"," em portugues"," para hoje"," para minha turma"]
DIM,HIDDEN=128,16
LABELS=list(CLASSES)

def normalize(text):
    return "".join(c for c in unicodedata.normalize("NFD",text.lower()) if unicodedata.category(c)!="Mn")

def fnv1a(text):
    h=2166136261
    for byte in text.encode("utf-8"):
        h ^= byte
        h = (h * 16777619) & 0xffffffff
    return h

def vectorize(text):
    words=re.findall(r"[a-z0-9]+",normalize(text))
    x=np.zeros(DIM,dtype=np.float32)
    for word in words:
        x[fnv1a("w:"+word)%DIM]+=1
        x[fnv1a("p:"+word[:4])%DIM]+=.25
    for left,right in zip(words,words[1:]):
        x[fnv1a("b:"+left+"_"+right)%DIM]+=.8
    padded="^"+" ".join(words)+"$"
    for i in range(max(0,len(padded)-2)):
        h=fnv1a("c:"+padded[i:i+3])
        x[h%DIM]+=.15 if (h>>24)&1 else -.15
    norm=float(np.linalg.norm(x))
    if norm:x/=norm
    return x

def quantize(array):
    maximum=float(np.max(np.abs(array)))
    scale=maximum/127 if maximum else 1.0
    values=np.clip(np.round(array/scale),-127,127).astype(np.int8)
    return base64.b64encode(values.tobytes()).decode("ascii"),scale

def main():
    train_examples=[]
    test_examples=[]
    for label,phrases in CLASSES.items():
        train_seeds=phrases[:-2]+EXTRA.get(label,[])
        test_examples.extend((phrase,label) for phrase in phrases[-2:])
        test_examples.extend((phrase,label) for phrase in EXTRA.get(label,[])[:1])
        for phrase in train_seeds:
            for prefix in PREFIXES:
                for suffix in SUFFIXES:
                    text=prefix+phrase+suffix
                    if fnv1a(text)%4==0 or (prefix=="" and suffix==""):
                        train_examples.append((text,label))
    X=np.asarray([vectorize(text) for text,_ in train_examples],dtype=np.float32)
    y=np.asarray([LABELS.index(label) for _,label in train_examples],dtype=np.int64)
    np.random.seed(11)
    w1=np.random.randn(DIM,HIDDEN).astype(np.float32)*math.sqrt(2/DIM)
    b1=np.zeros(HIDDEN,dtype=np.float32)
    w2=np.random.randn(HIDDEN,len(LABELS)).astype(np.float32)*math.sqrt(2/HIDDEN)
    b2=np.zeros(len(LABELS),dtype=np.float32)
    params=[w1,b1,w2,b2]
    first=[np.zeros_like(p) for p in params]
    second=[np.zeros_like(p) for p in params]
    step=0
    for epoch in range(250):
        order=np.random.permutation(len(y))
        for start in range(0,len(y),64):
            ids=order[start:start+64]
            xb,yb=X[ids],y[ids]
            z1=xb@w1+b1
            a1=np.maximum(0,z1)
            z2=a1@w2+b2
            z2-=z2.max(axis=1,keepdims=True)
            probs=np.exp(z2)
            probs/=probs.sum(axis=1,keepdims=True)
            dz2=probs.copy()
            dz2[np.arange(len(ids)),yb]-=1
            dz2/=len(ids)
            gw2=a1.T@dz2
            gb2=dz2.sum(axis=0)
            dz1=(dz2@w2.T)*(z1>0)
            gw1=xb.T@dz1
            gb1=dz1.sum(axis=0)
            step+=1
            for index,(param,grad) in enumerate(zip(params,[gw1,gb1,gw2,gb2])):
                first[index]=.9*first[index]+.1*grad
                second[index]=.999*second[index]+.001*(grad*grad)
                mhat=first[index]/(1-.9**step)
                vhat=second[index]/(1-.999**step)
                param-=.018*mhat/(np.sqrt(vhat)+1e-8)
    test_x=np.asarray([vectorize(text) for text,_ in test_examples],dtype=np.float32)
    test_y=np.asarray([LABELS.index(label) for _,label in test_examples])
    pred=(np.maximum(0,test_x@w1+b1)@w2+b2).argmax(axis=1)
    q=[quantize(p) for p in params]
    output={
        "labels":LABELS,"input":DIM,"hidden":HIDDEN,"output":len(LABELS),
        "w1":q[0][0],"w1_scale":q[0][1],
        "b1":q[1][0],"b1_scale":q[1][1],
        "w2":q[2][0],"w2_scale":q[2][1],
        "b2":q[3][0],"b2_scale":q[3][1],
        "training_examples":len(train_examples),
        "held_out_accuracy":float((pred==test_y).mean())
    }
    print(json.dumps(output,separators=(",",":")))

if __name__=="__main__":
    main()
