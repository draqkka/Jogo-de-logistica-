const is=$('#isp'),d=document.createElement('div');is.setAttribute('role','img');is.setAttribute('aria-label','Rebeca, a personagem do jogo');d.style.cssText='margin:auto;background:url(assets/rebeca-posesss.webp) no-repeat';is.appendChild(d);spr(d,'idle',190);
hud();
var hold=0,qT=null,mgOn=0,A=new Audio(),LS=k=>{try{const v=localStorage.getItem(k);return v==null?1:+v}catch(e){return 1}},sfx=LS('ersfx'),msc=LS('ermsc'),sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};A.loop=true;A.volume=.4;
/* ===== Música: playlist do Spotify (player embutido) com os mp3 da pasta audio/ como reserva ===== */
var mN='menu',SP={c:null,st:0,rd:0,pl:0,man:0,cmd:0,seen:0};const SPU='spotify:playlist:42YETexamd3HtyBcIbTG4n',SPH=152;
const ssr=()=>{try{return localStorage.getItem('erssr')=='1'}catch(e){return false}};
const spOk=()=>SP.st!=3&&!ssr()&&navigator.onLine!==false;
function mp3(){if(A.dataset.n!=mN){A.dataset.n=mN;A.src='audio/'+mN+'.mp3'}A.play().catch(()=>{})}
function spBox(){let b=document.getElementById('spw');if(b)return b;b=document.createElement('div');b.id='spw';b.setAttribute('role','region');b.setAttribute('aria-label','Player de música do Spotify');
b.style.cssText='position:fixed;left:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:1500;width:min(260px,calc(100vw - 16px));border-radius:14px;background:#1a1218;box-shadow:0 4px 14px #0009;overflow:hidden;display:none;transition:transform .25s';
b.innerHTML='<div id="spi" style="height:'+SPH+'px"></div><div style="font:600 11px/1.3 system-ui;color:#fff;padding:4px 30px 6px 8px">Sem login no Spotify, tocam só prévias de 30 segundos.</div><button id="spx" aria-label="Esconder o player" style="position:absolute;right:2px;bottom:2px;width:28px;height:28px;border:0;border-radius:8px;background:#ffffff22;color:#fff;font-size:14px">▾</button>';
document.body.appendChild(b);const t=document.createElement('button');t.id='spt';t.setAttribute('aria-label','Mostrar o player do Spotify');t.textContent='🎧';t.style.cssText='position:fixed;left:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:1500;width:34px;height:34px;border:0;border-radius:50%;background:#1a1218cc;color:#fff;font-size:16px;display:none';document.body.appendChild(t);
b.querySelector('#spx').onclick=spHide;t.onclick=()=>spShow(1,1);return b}
function spHide(){const b=spBox();b.style.transform='translateY(calc(100% + 16px))';document.getElementById('spt').style.display='block'}
function spShow(on,keep){const b=spBox(),t=document.getElementById('spt');clearTimeout(SP.hd);if(!on||!spOk()){b.style.display='none';t.style.display='none';return}b.style.display='block';b.style.transform='none';t.style.display='none';if(!SP.seen&&!keep){SP.seen=1;SP.hd=setTimeout(spHide,12000)}}
function spFail(){clearTimeout(SP.tm);SP.st=3;SP.rd=0;SP.pl=0;spShow(0);if(msc)mp3()}
function spInit(){if(SP.st||!spOk())return;SP.st=1;const box=spBox();
window.onSpotifyIframeApiReady=api=>{try{api.createController(box.querySelector('#spi'),{uri:SPU,width:'100%',height:SPH},c=>{SP.c=c;SP.st=2;
c.addListener('ready',()=>{SP.rd=1;clearTimeout(SP.tm);if(msc&&spOk()&&!SP.man)try{c.resume()}catch(e){}});
c.addListener('playback_update',e=>{const p=!(e.data&&e.data.isPaused);if(p){SP.pl=1;SP.man=0;A.pause()}else if(SP.pl){SP.pl=0;clearTimeout(SP.pt);SP.pt=setTimeout(()=>{if(!SP.pl&&Date.now()-SP.cmd>2500)SP.man=1},1500)}})})}catch(e){spFail()}};
const sc=document.createElement('script');sc.src='https://open.spotify.com/embed/iframe-api/v1';sc.async=true;sc.onerror=spFail;document.head.appendChild(sc);
SP.tm=setTimeout(()=>{if(!SP.rd)spFail()},12000)}
function spPause(){SP.cmd=Date.now();if(SP.c&&SP.rd)try{SP.c.pause()}catch(e){}}
function mus(n){mN=n;if(!msc){A.pause();spPause();spShow(0);return}
if(!spOk()){spPause();spShow(0);mp3();return}
spShow(1);spInit();if(SP.pl){A.pause();return}if(SP.man){A.pause();return}
if(SP.rd)try{SP.c.resume()}catch(e){}
mp3()}
window.addEventListener('offline',()=>{if(msc)mus(mN)});window.addEventListener('online',()=>{if(SP.st==3&&!SP.c)SP.st=0;if(msc)mus(mN)});
function snd(){$('#mus').textContent=msc?'🎵':'🔇';$('#mus').setAttribute('aria-label',msc?'Desligar música':'Ligar música');$('#sw1').checked=!!msc;$('#sw2').checked=!!sfx}
function setM(v){msc=+v;sv('ermsc',msc);snd();if(msc){SP.man=0;mus(mN)}else{A.pause();spPause();spShow(0)}}
function setS(v){sfx=+v;sv('ersfx',sfx);snd();if(sfx)bp(1)}
$('#mus').onclick=()=>setM(!msc);$('#sw1').onchange=e=>setM(e.target.checked);$('#sw2').onchange=e=>setS(e.target.checked);
$('#cfg').onclick=()=>{snd();$('#cp').hidden=false};$('#cx').onclick=()=>{$('#cp').hidden=true};$('#cp').onclick=e=>{if(e.target.id=='cp')$('#cp').hidden=true};$('#sa').onclick=()=>{setM(0);sfx=0;sv('ersfx',0);snd()};
$('#mn').onclick=()=>{save();location.reload()};$('#nw').onclick=()=>{S={i:0,d:[],rs:0,st:0,er:0,t:0,mc:0,mw:0,c:[],x:{}};save();location.reload()};
snd();document.addEventListener('pointerdown',()=>{if(msc&&A.paused&&!SP.pl&&!SP.man)mus(mN)});
$('#spb').onclick=()=>{$('#cp').hidden=true;if(!msc)setM(1);if(spOk()){spInit();spShow(1,1)}else say('O Spotify não está disponível agora. Tocando a música do jogo.')};
const BZ=[['Confeitaria da Bia','bolo','brigadeiro','farinha','ovos'],['Lummi Velas','vela lavanda','vela baunilha','pavio','cera'],['Mercadinho da Rosa','arroz','feijão','leite','sabão'],['Salão Bella','shampoo','esmalte','tinta','creme']];
const z2=(a,b)=>[[a,30,80],[b,70,80]],z3=(a,b,c)=>[[a,18,80],[b,50,80],[c,82,80]];
const G=[['Comprar agora ou ainda tem estoque? Arraste cada caixa.',z2('Comprar agora','Ainda tem estoque'),[['$0: sobra 2 dias',0],['$1: sobra 40 dias',1],['$2: acabou!',0],['$3: sobra 30 dias',1]]],
['Confira a carga: boa vai ao estoque, avariada vai para avarias.',z2('Estoque','Avarias'),[['$0 ok',0],['Caixa molhada',1],['$1 ok',0],['Caixa amassada',1]]],
['Leves em cima, pesadas embaixo.',z2('Nível alto','Nível baixo'),[['$3 30 kg',1],['$1 2 kg',0],['$0 25 kg',1],['$2 1 kg',0]]],
['PEPS: o que vence primeiro sai primeiro.',z2('Sai primeiro','Sai depois'),[['$0 vence amanhã',0],['$1 vence em 10 dias',1],['$2 vence em 2 dias',0],['$3 vence em 60 dias',1]]],
['Compare o sistema com a contagem.',z2('Confere','Divergência'),[['Sistema 50 · contado 50',0],['Sistema 50 · contado 47',1],['Sistema 20 · contado 20',0],['Sistema 12 · contado 10',1]]],
['Separe cada item no pedido da cliente certa.',z3('Pedido da Ana','Pedido da Lia','Pedido da Eva'),[['$0 · Ana',0],['$1 · Lia',1],['$2 · Eva',2],['$0 · Lia',1]]],
['Última entrega no fundo, primeira perto da porta.',z2('Fundo do caminhão','Perto da porta'),[['Entrega 4 de 4',0],['Entrega 1 de 4',1],['Entrega 3 de 4',0],['Entrega 2 de 4',1]]],
['Devoluções: qual o destino de cada caixa?',z3('Volta ao estoque','Fornecedor','Descarte'),[['$0 lacrado, sem defeito',0],['$1 defeito de fábrica',1],['$2 vencido',2],['$3 lacrado',0]]],
['Contas: o que vai entrar e o que vai sair do caixa?',z2('A receber','A pagar'),[['Cliente paga R$ 200',0],['Fornecedor R$ 300',1],['Cliente paga R$ 90',0],['Aluguel R$ 500',1]]]];
const QB=[[
["Os ovos estão no fim: sobram 2 dias e o fornecedor leva 3 para entregar. O que fazer?",["Pedir agora, antes de faltar","Esperar acabar","Trocar de receita"],0,"Se o prazo de entrega é maior que a sobra, é hora de pedir."],
["A farinha chegou com o saco rasgado e úmido. O que fazer?",["Usar mesmo assim nos bolos","Registrar a avaria e não usar","Misturar com a farinha boa"],1,"Insumo avariado contamina a produção. Registre e cobre o fornecedor."],
["Onde guardar a farinha e o açúcar da confeitaria?",["Em local seco, em prateleira longe do chão","Perto da pia","No chão, em saco aberto"],0,"Insumo seco precisa de lugar seco e ventilado."],
["Dois lotes de ovos: um vence em 3 dias, outro em 15. Qual vai primeiro para a produção?",["O que vence em 15 dias","O que vence em 3 dias","Tanto faz"],1,"Primeiro que vence, primeiro que sai."],
["No Kardex a farinha tem saldo de 40 kg, mas a contagem deu 36 kg. Isso é...",["Divergência: faltam 4 kg","Sobra de 4 kg","Está tudo certo"],0,"Contado menor que o saldo é falta. Investigue a causa."],
["O pedido tem 2 bolos e 1 caixa de brigadeiros. Qual o primeiro passo antes de embalar?",["Conferir itens e quantidades com o pedido","Embalar sem olhar","Só pesar a caixa"],0,"Conferir antes de embalar evita devolução."],
["Que cuidado o bolo precisa no transporte?",["Caixa firme, na posição reta e longe do calor","Empilhar vários bolos","Deixar solto no baú"],0,"Produto frágil pede embalagem firme e carga bem acomodada."],
["Qual a ordem correta do processo do bolo?",["Pegar insumos → produzir → conferir → embalar → entregar","Entregar → produzir → embalar","Embalar → pegar insumos → produzir"],0,"Os insumos saem do estoque, viram produto acabado e só então são entregues."],
["A Bia vendeu R$ 2.000 e gastou R$ 800 em insumos. Quanto sobra para despesas e lucro?",["R$ 1.200","R$ 2.800","R$ 800"],0,"Receita menos custo dos insumos = margem bruta."]],[
["Você usa 5 kg de cera por semana e o fornecedor leva 2 semanas. Quanto precisa ter ao fazer o pedido?",["Pelo menos 10 kg","1 kg","Nenhum, é só pedir"],0,"Consumo × prazo: 5 × 2 = 10 kg para cobrir a espera."],
["Chegou uma caixa de pavios amassados. O que fazer?",["Guardar junto dos bons","Separar, registrar e avisar o fornecedor","Jogar fora sem avisar"],1,"O registro permite troca ou crédito."],
["Onde guardar cera e essências?",["Longe do calor e do sol","Perto de um forno","Na janela ao sol"],0,"O calor derrete a cera e a essência evapora."],
["Você tem uma essência aberta há meses e outra lacrada. Qual usar primeiro?",["A lacrada","A aberta, antes de perder o aroma","As duas juntas"],1,"O que já foi aberto perde qualidade primeiro."],
["Kardex: 120 potes no saldo, 114 na prateleira. Qual o próximo passo?",["Ajustar o sistema sem investigar","Recontar e achar a causa da falta de 6","Ignorar"],1,"Primeiro reconte e investigue."],
["A cliente pediu 3 velas de lavanda e 2 de baunilha. Quantas velas separar?",["5","6","3"],0,"3 + 2 = 5 velas."],
["Como proteger velas na expedição?",["Divisórias e proteção na caixa","Jogar na caixa solta","Empilhar 10 caixas"],0,"Divisórias evitam quebra e riscos."],
["Qual a ordem para produzir uma vela?",["Derreter a cera → fixar o pavio → despejar → curar","Despejar → derreter → fixar","Embalar → derreter → curar"],0,"A cura vem antes da embalagem."],
["Cada vela custa R$ 12 para produzir e vende por R$ 30. Qual o lucro bruto de uma vela?",["R$ 18","R$ 42","R$ 12"],0,"30 − 12 = 18."]],[
["Se a demanda anual do arroz dobra e os custos de pedir e de manter não mudam, o que acontece com o lote econômico (LEC = √(2·D·S/H))?",["Aumenta cerca de 41%","Dobra","Não muda"],0,"D entra dentro da raiz: dobrar D multiplica o LEC por √2, cerca de 1,41."],
["O contrato do feijão tem tolerância de 2% no peso. A nota diz 2.000 kg e a balança marcou 1.940 kg. O que fazer?",["Receber com ressalva e registrar a divergência, pois ficou fora da tolerância","Dar entrada em 2.000 kg sem registro","Aceitar sem ressalva, pois 3% é pouco"],0,"2% de 2.000 kg = 40 kg, mínimo de 1.960 kg. A falta de 60 kg (3%) passa da tolerância."],
["Por que posicionar o leite UHT, de alto giro, perto da expedição e na altura da cintura (slotting)?",["Reduz a distância e o tempo de movimentação dos itens mais frequentes","Aumenta o espaço total do armazém","Elimina a necessidade de contagem"],0,"Slotting coloca o que gira mais nos endereços mais fáceis, o que reduz deslocamento e custo de separação."],
["Um lote de leite tem vida útil de 120 dias e foi fabricado há 90 dias. O atacadista exige no mínimo 50% de vida útil remanescente. O lote atende?",["Não: restam 30 dias, 25% da vida útil","Sim: restam 90 dias","Sim: restam 50%"],0,"Restam 120 − 90 = 30 dias, ou 25%, abaixo do mínimo de 50%."],
["A acuracidade do inventário caiu para 94% e a meta é 98%. Qual a primeira ação mais adequada?",["Análise de causa raiz e contagem cíclica mais intensa da classe A","Ajustar o sistema para igualar ao físico","Fazer um único inventário geral por ano"],0,"Ajustar sem investigar esconde o problema. Causa raiz e contagem cíclica corrigem o processo."],
["Cada separador faz 20 pedidos por hora. A demanda do turno é de 600 pedidos em 8 horas. Quantos separadores são necessários?",["4","3","5"],0,"Cada um faz 20 × 8 = 160 pedidos no turno. 600 ÷ 160 = 3,75, arredondado para 4."],
["O OTIF do mês foi de 92%. Para saber se a falha é de prazo ou de completude, o melhor é...",["Medir On Time e In Full separadamente","Ignorar, pois 92% é alto","Medir só o preço do frete"],0,"O OTIF mistura dois problemas. Separar prazo e completude mostra onde agir."],
["Um processo tem OEE de 72%, disponibilidade de 90% e qualidade de 100%. Qual o desempenho?",["80%","72%","90%"],0,"OEE = disponibilidade × desempenho × qualidade. 0,72 ÷ (0,90 × 1,00) = 0,80."],
["O ciclo financeiro do Mercadinho é de 45 dias e os custos operacionais são de R$ 10.000 por dia. Qual a necessidade de capital de giro?",["R$ 450.000","R$ 45.000","R$ 10.000"],0,"45 dias × R$ 10.000 = R$ 450.000 para sustentar o ciclo."]],[
["O shampoo dura mais 6 dias e o fornecedor leva 10. O que fazer?",["Pedir agora e buscar uma compra rápida","Esperar mais uma semana","Parar de atender"],0,"Quando o prazo é maior que a sobra, peça já."],
["Chegou tinta de cabelo com a embalagem aberta. O que fazer?",["Usar na cliente","Registrar a avaria e não usar","Misturar com outra tinta"],1,"Produto violado não pode ir para a cliente."],
["Onde guardar tintas e esmaltes?",["Em local fresco, longe do sol","Perto da janela ao sol","Dentro do carro"],0,"Calor e luz estragam cosméticos."],
["Duas tintas: uma vence em 2 meses, outra em 1 ano. Qual usar primeiro?",["A que vence em 2 meses","A que vence em 1 ano","A que estiver atrás"],0,"Sai primeiro o que vence primeiro."],
["Foram usadas 2 tintas e ninguém lançou a saída. O que acontece?",["O saldo do sistema fica maior que o real","O saldo fica menor","Nada"],0,"Todo uso precisa de registro de saída."],
["Como organizar produtos de uso no salão e produtos de revenda?",["Em dois estoques separados","Tudo misturado","Contar só a revenda"],0,"Insumo e mercadoria de revenda têm controle e custo diferentes."],
["Produtos vendidos online saem com...",["Etiqueta de endereço e nota de venda","Só o nome da cliente","Nada"],0,"Etiqueta correta e documento evitam extravio."],
["Qual a ordem para preparar um kit de hidratação?",["Pegar insumos → medir → misturar → envasar → rotular → entregar","Rotular → medir → pegar insumos","Entregar → misturar → envasar"],0,"Medir certo mantém qualidade e custo."],
["Um kit custa R$ 15 para produzir e vende por R$ 40. Em 10 kits, qual o lucro bruto?",["R$ 250","R$ 400","R$ 150"],0,"(40 − 15) × 10 = 250."]]];
const PD=[{p:'Bolo de cenoura',e:'🎂',u:'👩🏽',nm:'Dona Marta',kit:[['farinha','🌾'],['ovos','🥚'],['açúcar','🍬'],['cenoura','🥕']],ex:[['sabão','🧼'],['tinta','🎨']],st:['Pesar','Bater a massa','Assar a 180 °C','Cobrir','Embalar'],ic:['⚖️','🥣','🔥','🧁','📦'],mt:'seq'},
{p:'Vela de lavanda',e:'🕯️',u:'👨🏾',nm:'Seu Paulo',kit:[['cera','🧴'],['pavio','🧵'],['essência','💜'],['pote de vidro','🫙']],ex:[['arroz','🍚'],['leite','🥛']],st:['Derreter a cera a 70 °C','Misturar a essência a 60 °C','Despejar no pote a 55 °C'],ic:['🫕','💜','🫙'],mt:'tmp'},
{p:'Cesta básica',e:'🧺',u:'👵🏽',nm:'Dona Cida',kit:[['arroz','🍚'],['feijão','🫘'],['óleo','🛢️'],['café','☕']],ex:[['esmalte','💅'],['cera','🧴']],st:['Separar os itens','Conferir validade','Montar a cesta','Lacrar e etiquetar'],ic:['🛒','📅','🧺','🏷️'],mt:'seq'},
{p:'Kit de hidratação',e:'💆🏽‍♀️',u:'👩🏻',nm:'Camila',kit:[['creme base','🧴'],['óleo de argan','🫒'],['essência','🌸'],['pote','🫙']],ex:[['tinta','🎨'],['farinha','🌾']],st:['Medir o creme','Misturar o óleo','Envasar no pote'],ic:['🥄','🥣','🫙'],mt:'tmp'}];
function prod(){const M=$('#mg'),D=PD[bi()],lv=lvl();st.classList.add('mgm');mgOn=1;$('#np').style.display='none';$('#hot').style.display='none';M.style.display='block';M.className='';
const T_=(f,ms)=>tks.push(setTimeout(f,ms)),sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),scr=(t,h)=>{M.innerHTML='<div class="pw"><div class="pt">'+t+'</div>'+h+'</div>';say(t)},err=m=>{S.er++;S.mw++;pen();bp(0);pz('tired',700);say(m);const t=M.querySelector('.pt');if(t){t.textContent='❌ '+m;t.style.background='#ff8a8a'}};
const p1=()=>{let n=0;scr('1/3 · Armazém: pegue os insumos do pedido ('+D.p+')','<div class="pg"></div><div class="pr">Na bancada: </div>');sh(D.kit.concat(D.ex)).forEach(it=>{const x=document.createElement('button');x.className='pk';x.innerHTML='<span>'+it[1]+'</span>'+it[0];x.onclick=()=>{if(x.disabled)return;if(!D.kit.includes(it))return err(it[0]+' não faz parte desta receita.');x.disabled=1;x.classList.add('ok');bp(1);M.querySelector('.pr').textContent+=it[1]+' ';if(++n==D.kit.length)T_(p2,600)};M.querySelector('.pg').appendChild(x)})};
const p2=()=>{const n=D.st.length;let k=0;const T2='2/3 · Produção: ';
if(D.mt=='seq'){scr(T2+'siga a ordem do processo','<div class="pbig"></div><div class="pg g2"></div>');const big=M.querySelector('.pbig'),upd=()=>{big.innerHTML='<span style="font-size:40px">'+(k<n?D.ic[k]:D.e)+'</span><br>'+(k<n?'Qual é o próximo passo?':'✔ Pronto! '+D.p+' acabado')};upd();sh(D.st.map((t,j)=>[t,j])).forEach(([t,j])=>{const x=document.createElement('button');x.className='pk';x.textContent=D.ic[j]+' '+t;x.onclick=()=>{if(x.disabled)return;if(j!=k)return err('Esse não é o próximo passo.');x.disabled=1;x.classList.add('ok');bp(1);k++;upd();if(k==n)T_(p3,1300)};M.querySelector('.pg').appendChild(x)})}
else{scr(T2+'toque em PARAR quando o marcador estiver na faixa verde','<div class="pbig"></div><div class="tb"><i class="tz"></i><i class="tm"></i></div><button class="btn pbtn">PARAR</button>');const big=M.querySelector('.pbig'),tm=M.querySelector('.tm'),tz=M.querySelector('.tz'),w=window.pNoT?70:[40,30,24][lv],sp=[1.2,1.8,2.4][lv];let pos=0,dr=1;tz.style.cssText='left:'+(50-w/2)+'%;width:'+w+'%';const upd=()=>{big.innerHTML='<span style="font-size:40px">'+(k<n?D.ic[k]:D.e)+'</span><br>'+(k<n?'Etapa '+(k+1)+' de '+n+': '+D.st[k]:'✔ Pronto! '+D.p+' acabado')};upd();clearInterval(window.mgT);window.mgT=setInterval(()=>{if(!mgOn)return clearInterval(window.mgT);pos+=dr*sp;if(pos>=100||pos<=0)dr=-dr;pos=Math.max(0,Math.min(100,pos));tm.style.left=pos+'%'},40);
M.querySelector('.pbtn').onclick=()=>{if(k>=n)return;if(pos<50-w/2||pos>50+w/2)return err('Fora da faixa. Tente de novo.');bp(1);k++;upd();if(k==n){clearInterval(window.mgT);M.querySelector('.pbtn').disabled=1;T_(p3,1300)}}}};
const p3=()=>{clearInterval(window.mgT);const CL=[['Ana',1],['Lia',2],['Eva',3]][Math.floor(Math.random()*3)];scr('3/3 · Entrega na porta de '+CL[0],'<div class="dl"><span class="hs">🏠</span><img class="cu" alt="" src="assets/cliente_'+CL[1]+'.webp" style="opacity:0"><span class="vn">🚚</span><div class="mq"></div><div class="bb"></div></div>');const vn=M.querySelector('.vn'),mq=M.querySelector('.mq'),cu=M.querySelector('.cu'),bb=M.querySelector('.bb');spr(mq,'walk',60);
T_(()=>vn.style.left='20%',100);T_(()=>{say('A Rebeca desce do caminhão com o pedido.');spr(mq,'box',60);mq.style.opacity=1;mq.style.left='36%'},2300);T_(()=>{mq.style.left='60%'},2500);
T_(()=>{spr(mq,'cele',60);cu.style.opacity=1;bb.style.display='block';bb.textContent=D.e+' '+CL[0]+': Chegou certinho! Obrigada!';say('Pedido entregue na porta de '+CL[0]+'.');bp(1);S.rs+=150;S.mc++;hud()},4700);
T_(()=>{const b=document.createElement('button');b.className='btn';b.textContent='Concluir entrega';b.onclick=()=>endmg(7);M.querySelector('.pw').appendChild(b);b.focus()},5800)};
p1()}
