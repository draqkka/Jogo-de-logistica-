/* jogo8.js — mini-jogos do nível DIFÍCIL (Contratada). Carregado depois do jogo7.js (usa mmx, cimg e brl dele). Sem dicas: só os dados do problema. */
var MD_I=['calcule ponto de pedido, lote econômico e estoque de segurança.','avalie o fornecedor: OTIF, fill rate e taxa de avaria.','dimensione paletes, posições e ocupação do porta-paletes.','calcule a vida útil remanescente, o volume enviável e a perda por vencimento.','calcule giro, cobertura e acuracidade do estoque.','classifique cada item na matriz ABC/XYZ.','calcule peso cubado, frete e quantidade de caminhões.','calcule capacidade, OEE e prazo para entregar o pedido.','calcule ciclo financeiro, ponto de equilíbrio e lucro.'];
var MD={};
const f1=n=>n.toLocaleString('pt-BR');
/* teclado numérico: digita o resultado e confirma (aceita tolerância) */
function ask(H,t,h,ans,tol,unit,ok){const{M,scr,err,good,btn}=H;scr(t,h+'<div class="pbig" id="kv" style="font-size:26px;min-height:34px">0</div><div class="pg kp" style="grid-template-columns:repeat(6,1fr)"></div>');
let v='';const kv=M.querySelector('#kv'),sv=()=>{kv.textContent=(v||'0')+(unit?' '+unit:'')};sv();const g=M.querySelector('.kp');
['1','2','3','4','5','6','7','8','9','0',',','⌫'].forEach(c=>{const b=btn(c,()=>{if(c=='⌫')v=v.slice(0,-1);else if(c==','){if(v&&!v.includes(','))v+=','}else if(v.length<8)v+=c;sv()});b.style.minHeight='38px';g.appendChild(b)});
M.querySelector('.pw').appendChild(btn('Confirmar',()=>{const n=parseFloat(v.replace(',','.'));if(!isNaN(n)&&Math.abs(n-ans)<=tol+1e-6){good(100);ok()}else{err('Resposta incorreta.');v='';sv()}},'ok'))}
/* roda uma lista de perguntas numéricas: cada item = [título, enunciado, resposta, tolerância, unidade] */
function mdr(i,sec,build){mmx(i,sec,H=>{const L=build(H);let k=0;const nx=()=>{if(k==L.length)return H.fin();H.rm(L.length-k);const q=L[k];ask(H,q[0]+' '+(k+1)+'/'+L.length,q[1],q[2],q[3],q[4],()=>{k++;nx()})};nx()})}
const pk=(H,a)=>a[H.R_(a.length)];

/* Dia 1 · Compras: ponto de pedido, lote econômico e estoque de segurança */
MD[0]=i=>mdr(i,80,H=>{const d=pk(H,[20,30,40,50,60]),L=pk(H,[3,4,5,6,7]),es=pk(H,[20,30,40,60]);let Q,S,Hh,D;for(let t=0;t<300;t++){Q=pk(H,[100,200,300,400]);Hh=pk(H,[2,4,5]);S=pk(H,[40,50,80,100,200]);D=Q*Q*Hh/(2*S);if(Number.isInteger(D)&&D>=500&&D<=30000)break;Q=200;Hh=4;S=50;D=1600}
const sg=pk(H,[10,20,30,40]),lt=pk(H,[4,9,16]);
return[['Ponto de pedido','Demanda diária de '+d+' un · prazo de entrega de '+L+' dias · estoque de segurança de '+es+' un. Qual o ponto de pedido?',d*L+es,0,'un'],
['Lote econômico','Demanda anual de '+f1(D)+' un · custo de pedir '+brl(S)+' por pedido · custo de manter '+brl(Hh)+' por un/ano. Qual o lote econômico?',Q,0,'un'],
['Estoque de segurança','Nível de serviço de 95% (Z = 1,65) · desvio padrão da demanda diária de '+sg+' un · prazo de '+lt+' dias. Qual o estoque de segurança? (arredonde)',1.65*sg*Math.sqrt(lt),1,'un']]});

/* Dia 2 · Recebimento: desempenho do fornecedor (OTIF, fill rate, avaria) */
MD[1]=i=>mdr(i,80,H=>{const a=[],b=[];for(let j=0;j<10;j++){a.push(H.R_(10)<8);b.push(H.R_(10)<8)}const otif=a.filter((x,j)=>x&&b[j]).length*10,
ord=[100,200,150,50],del=ord.map(o=>Math.round(o*pk(H,[1,0.9,0.8,0.5]))),fr=100*del.reduce((x,y)=>x+y)/ord.reduce((x,y)=>x+y),rec=pk(H,[500,800,1000,1250,2000]),av=pk(H,[10,16,20,25,40]),e=x=>x?'✅':'❌';
return[['OTIF','10 pedidos do fornecedor.<br>No prazo: '+a.map(e).join('')+'<br>Completo: '+b.map(e).join('')+'<br>Qual o OTIF?',otif,0,'%'],
['Fill rate','Pedido → entregue: '+ord.map((o,j)=>o+' → '+del[j]).join(' · ')+'. Qual o fill rate?',fr,1,'%'],
['Taxa de avaria','Recebidas '+f1(rec)+' un, das quais '+av+' chegaram avariadas. Qual a taxa de avaria? (1 casa decimal)',100*av/rec,.15,'%']]});

/* Dia 3 · Armazenagem: paletização, posições e ocupação */
MD[2]=i=>mdr(i,80,H=>{const cx=pk(H,[[40,30,25],[30,25,20],[60,50,30],[40,25,20]]),Ha=pk(H,[125,150,175]),cp=Math.floor(120/cx[0])*Math.floor(100/cx[1])*Math.floor(Ha/cx[2]),T=pk(H,[1000,1500,2000,2400]),r=pk(H,[[4,12,5],[5,12,5],[5,16,5]]),tot=r[0]*r[1]*r[2],oc=Math.round(tot*pk(H,[0.65,0.75,0.8,0.85]));
return[['Caixas por palete','Palete de 120 × 100 cm · caixa de '+cx.join(' × ')+' cm (comprimento × largura × altura) · altura útil de '+Ha+' cm. Quantas caixas cabem por palete, sem girar a caixa?',cp,0,'cx'],
['Posições de palete',f1(T)+' caixas serão estocadas, com o mesmo empilhamento. Quantas posições de palete são necessárias?',Math.ceil(T/cp),0,'pos.'],
['Ocupação','Porta-paletes com '+r[0]+' ruas × '+r[1]+' colunas × '+r[2]+' níveis e '+oc+' posições ocupadas. Qual a taxa de ocupação? (1 casa decimal)',100*oc/tot,.2,'%']]});

/* Dia 4 · Câmara: vida útil remanescente, volume enviável e perda */
MD[3]=i=>mdr(i,80,H=>{const life=pk(H,[120,200,360,100]),pc=pk(H,[25,40,50,60,75]),rem=life*pc/100;let LT,mn,sum;do{LT=H.sh([30,45,55,65,80,90]).slice(0,4).map(p=>[pk(H,[120,200,300,150,80]),p]);mn=pk(H,[50,60,70]);sum=LT.filter(l=>l[1]>=mn).reduce((x,l)=>x+l[0],0)}while(!sum);
const q=pk(H,[200,400,250,500]),c=pk(H,[8,12,20]),r=pk(H,[0.25,0.5]);
return[['Vida útil','Lote com vida útil total de '+life+' dias e '+rem+' dias restantes. Qual a vida útil remanescente?',pc,0,'%'],
['Volume enviável','A cliente exige no mínimo '+mn+'% de vida útil remanescente. Lotes: '+LT.map((l,j)=>'ABCD'[j]+': '+l[0]+' un a '+l[1]+'%').join(' · ')+'. Quantas unidades podem ser enviadas?',sum,0,'un'],
['Perda líquida',q+' un vencem, com custo unitário de '+brl(c)+'. Um outlet recupera '+r*100+'% do custo. Qual a perda líquida?',q*c*(1-r),0,'R$']]});

/* Dia 5 · Inventário: giro, cobertura e acuracidade */
MD[4]=i=>mdr(i,80,H=>{const g=pk(H,[4,5,6,8,10,12]),E=pk(H,[50000,60000,75000]),n=pk(H,[[200,[6,10,16]],[250,[10,25]],[400,[12,20,40]]]),e=pk(H,n[1]);
return[['Giro','CMV anual de '+brl(g*E)+' · estoque médio de '+brl(E)+'. Qual o giro do estoque?',g,0,'x/ano'],
['Cobertura','Com esse giro (ano de 365 dias), quantos dias de cobertura o estoque tem? (arredonde)',365/g,1,'dias'],
['Acuracidade','Contados '+n[0]+' itens, com '+e+' divergentes do sistema. Qual a acuracidade do inventário?',100*(n[0]-e)/n[0],0,'%']]});

/* Dia 6 · Separação: matriz ABC/XYZ, item a item */
MD[5]=i=>mmx(i,80,H=>{const{M,R_,sh,scr,err,good,btn,fin,rm}=H,bz=BZ[bi()],N=[bz[1],bz[2],bz[3],bz[4],'embalagens','etiquetas'],V=[9000,7000,2000,1000,700,300],AB='AABBCC',IM=[{arroz:'i_arroz',leite:'i_leite'}[bz[1]]||'u_caixa',{arroz:'i_arroz',leite:'i_leite'}[bz[2]]||'u_caixa',{arroz:'i_arroz',leite:'i_leite'}[bz[3]]||'u_caixa',{arroz:'i_arroz',leite:'i_leite'}[bz[4]]||'u_caixa','u_caixa','u_etiqueta'],cv=sh([[12,'X'],[18,'X'],[35,'Y'],[45,'Y'],[65,'Z'],[80,'Z']]),mu=V.map(()=>[100,200][R_(2)]);let k=0;
const nx=()=>{if(k==6)return fin();rm(6-k);const c=cv[k],m=mu[k],sd=Math.round(m*c[0]/100);
scr('ABC/XYZ '+(k+1)+'/6 · '+N[k],'<img alt="" src="assets/'+IM[k]+'.webp" style="height:56px;margin:0 auto" onerror="this.remove()"><div style="font-size:11px">Vendas do mês: R$ 20.000 · ranking (R$): '+V.map(f1).join(' · ')+'</div><div class="pbig" style="font-size:15px">Item '+(k+1)+' do ranking · valor R$ '+f1(V[k])+'<br>demanda média '+m+' · desvio padrão '+sd+'</div><div class="pg cz"></div>');
['AX','AY','AZ','BX','BY','BZ','CX','CY','CZ'].forEach(code=>M.querySelector('.cz').appendChild(btn(code,()=>{if(code==AB[k]+c[1]){good(100);k++;nx()}else err('Classificação incorreta.')})))};nx()});

/* Dia 7 · Expedição: peso cubado, frete e frota */
MD[6]=i=>mdr(i,80,H=>{const d=pk(H,[[120,100,80],[100,80,60],[150,100,70],[120,80,50]]),cub=d[0]*d[1]*d[2]/1e6*300,r=pk(H,[100,200,350]),t=pk(H,[2,2.5,3]),P=pk(H,[18000,24000,30000]),V=pk(H,[60,75,90]),W=pk(H,[8000,10000]),VO=pk(H,[30,25]);
return[['Peso cubado','Volume de '+d.join(' × ')+' cm (comprimento × largura × altura) · fator de cubagem de 300 kg/m³. Qual o peso cubado?',cub,1,'kg'],
['Frete','Peso real de '+r+' kg e peso cubado de '+Math.round(cub)+' kg · tarifa de '+brl(t)+' por kg. Qual o valor do frete? (arredonde)',Math.max(r,cub)*t,1,'R$'],
['Frota','Carga de '+f1(P)+' kg e '+V+' m³ · cada caminhão leva '+f1(W)+' kg ou '+VO+' m³. Quantos caminhões?',Math.max(Math.ceil(P/W),Math.ceil(V/VO)),0,'cam.']]});

/* Dia 8 · Produção: capacidade, OEE e prazo do pedido */
MD[7]=i=>mdr(i,80,H=>{let T,p,c;do{T=pk(H,[480,420]);p=pk(H,[60,45,30]);c=pk(H,[3,4,5,6])}while((T-p)%c);const cap=(T-p)/c,di=pk(H,[90,95]),de=pk(H,[90,95,80]),qu=pk(H,[98,95,100]),N=pk(H,[420,600,1000,1500]),cn=pk(H,CLN);
return[['Capacidade','Turno de '+T+' min · paradas programadas de '+p+' min · tempo de ciclo de '+c+' min por peça. Qual a capacidade por turno?',cap,0,'peças'],
['OEE','Disponibilidade de '+di+'% · desempenho de '+de+'% · qualidade de '+qu+'%. Qual o OEE?',di*de*qu/10000,.6,'%'],
['Prazo do pedido',cimg(cn)+' Pedido da '+cn+' de '+f1(N)+' peças, com a capacidade por turno calculada antes (1 turno por dia, sem considerar o OEE). Em quantos dias sai?',Math.ceil(N/cap),0,'dias']]});

/* Dia 9 · Resultado: ciclo financeiro, ponto de equilíbrio e lucro */
MD[8]=i=>mdr(i,80,H=>{const me=pk(H,[30,45,60]),mr=pk(H,[30,45,60]),mp=pk(H,[20,30,40]),mc=pk(H,[10,12,15,20]),cv=pk(H,[15,20,25]),pe=pk(H,[300,500,800]),dl=pk(H,[100,200,300]);
return[['Ciclo financeiro','Prazo médio de estoque de '+me+' dias · de recebimento de '+mr+' dias · de pagamento de '+mp+' dias. Qual o ciclo financeiro?',me+mr-mp,0,'dias'],
['Ponto de equilíbrio','Custos fixos de '+brl(mc*pe)+' · preço de venda de '+brl(cv+mc)+' · custo variável de '+brl(cv)+' por un. Qual o ponto de equilíbrio?',pe,0,'un'],
['Lucro','Com os mesmos custos, a empresa vendeu '+f1(pe+dl)+' un. Qual o lucro?',dl*mc,0,'R$']]});

/* post + itens: logo, fachada, decoração das cenas do Difícil, vídeo opcional */
(function(){
const DEC={compras:[['item_carrinho',10,97,11]],doca:[['item_empilhadeira',10,97,19]],estoque:[['item_carrinho',10,97,11]],inventario:[['item_paleteira',10,97,14]],separacao:[['item_carrinho',30,97,11]],expedicao:[['item_paleteira',70,97,14]],devolucao:[['item_carrinho',10,97,11]]};
function decor(i){const s=document.getElementById('stage');s.querySelectorAll('.dc').forEach(e=>e.remove());document.querySelectorAll('#panel .lg').forEach(e=>e.remove());if(lvl()!=2)return;
(DEC[R[i].k]||[]).forEach(([n,x,y,w])=>{const m=document.createElement('img');m.className='dc';m.alt='';m.setAttribute('aria-hidden','true');m.src='assets/'+n+'.webp';m.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;z-index:'+Math.round(y);m.onerror=()=>m.remove();s.appendChild(m)});
const t=document.querySelector('#panel .tag');if(t)t.insertAdjacentHTML('beforebegin','<img class="lg" src="assets/item_logo_rosa.webp" alt="Mercadinho da Rosa">')}
const r0=room;window.room=function(i){r0(i);try{decor(i)}catch(e){}};
const f0=fim;window.fim=function(){f0();if(lvl()!=2)return;try{document.querySelectorAll('#stage .dc').forEach(e=>e.remove());const b=document.getElementById('bg');b.onerror=()=>{b.onerror=null;b.src='assets/cen_descanso.webp'};b.src='assets/cen_d_descanso.webp';const h=document.getElementById('fh');if(h)h.insertAdjacentHTML('beforebegin','<img class="lg" src="assets/item_logo_rosa.webp" alt="Mercadinho da Rosa">')}catch(e){}};
/* abertura: no Difícil o negócio é o Mercadinho da Rosa (logo e fachada) */
const neg=document.getElementById('neg');if(neg)neg.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button[data-l]');if(!b)return;const d=+b.dataset.l==2,f=document.querySelector('#intro .fac'),l=document.getElementById('lgi');if(f){f.onerror=()=>{f.onerror=null;f.src='assets/fachada.webp'};f.src=d?'assets/item_fachada_rosa.webp':'assets/fachada.webp'}if(l)l.hidden=!d});
/* vídeo de apresentação: só aparece se existir assets/video.mp4 */
const v=document.getElementById('vid');if(v){v.onloadedmetadata=()=>{v.hidden=false};v.src='assets/video.mp4'}
})();
/* mascote na abertura (mesmo sprite do jogo, pose parada) */
(function(){const m=document.getElementById('mci');if(m){try{Object.assign(m.style,bgx(130,9,0))}catch(e){}}})();
