(()=>{
const $=s=>document.querySelector(s),rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[rn(0,a.length-1)],M=n=>'R$ '+(+n).toFixed(2).replace('.',','),INF=1e9,P=n=>Math.round(n);
const SE=[1,.8,.8,.9,1,1.3,1.5],S=d=>SE[(d-1)%7]*(d==8?1.8:1),DW=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const BZ=[
{n:'Confeitaria',ic:'🧁',t:'bolos e doces',it:[['Farinha','🌾',9,5,12,.2,0,2,30],['Ovos (cartela)','🥚',14,9,10,.3,8,2,24],['Chocolate','🍫',22,13,6,.5,0,3,20],['Morango','🍓',16,9,8,.8,4,1,16],['Embalagem','📦',3,1.5,14,.2,0,3,60]]},
{n:'Cosméticos',ic:'💄',t:'beleza natural',it:[['Batom','💄',29,14,8,.3,0,3,24],['Perfume','🌸',89,45,3,.6,0,4,10],['Sabonete natural','🧼',12,5,12,.2,9,2,36],['Máscara capilar','💆',34,16,6,.8,6,2,15],['Esmalte','💅',9,4,14,.4,0,2,40]]},
{n:'Mercadinho',ic:'🛒',t:'dia a dia do bairro',it:[['Leite','🥛',6,4,16,.3,5,1,40],['Pão','🍞',1.5,.8,30,.5,3,1,60],['Arroz','🍚',24,16,8,.2,0,3,20],['Iogurte','🥣',5,3,12,.8,7,2,36],['Sabão','🧽',7,4,10,.4,0,3,30]]}];
const V=[{n:'Moto',ic:'🏍️',cap:20,r:1.2,v:45},{n:'Van',ic:'🚐',cap:80,r:2.5,v:35},{n:'Caminhão',ic:'🚚',cap:300,r:5,v:25},{n:'Terceirizado',ic:'📮',cap:INF,r:0,v:0,fix:14}];
const FACE={n:'normal',w:'piscada',h:'feliz',s:'triste',t:'pensando'},K={A:1.2,B:.8,C:.5},KX={X:.6,Y:1,Z:1.5};
let G,snd=1,ac;
const IM={},PT={};[['caixa','png'],['caminhao','png'],['estante','png'],['piso-madeira','jpg'],['piso-ceramica','jpg']].forEach(([n,e])=>{const i=new Image();i.onload=()=>{G&&draw()};i.src='assets/'+n+'.'+e;IM[n]=i});const imOk=i=>i.complete&&i.naturalWidth>0;
const TRK={menu:'menu',plan:'planejamento',rec:'recebimento',ent:'entrega',promo:'promocao',fim:'resultado'};let mA=null,mK='';
const mFd=(a,to,done)=>{clearInterval(a._f);a._f=setInterval(()=>{const n=Math.max(0,Math.min(1,a.volume+(to>a.volume?.04:-.04)));a.volume=n;if(Math.abs(n-to)<.04){a.volume=to;clearInterval(a._f);done&&done()}},70)};
const mGo=()=>{if(!mA||!snd)return;const a=mA;a.play().then(()=>{if(a==mA)mFd(a,.4)}).catch(()=>{})};
const mus=k=>{if(k==mK)return;mK=k;const o=mA;if(o)mFd(o,0,()=>o.pause());mA=new Audio('audio/'+TRK[k]+'.mp3');mA.loop=true;mA.volume=0;mGo()};
const cnt=(b,dl)=>{const t=b.textContent,m=t.match(/-?\d+(,\d+)?/);if(!m)return;const v=parseFloat(m[0].replace(',','.')),dc=m[1]?m[1].length-1:0,f=n=>t.replace(m[0],n.toFixed(dc).replace('.',','));b.textContent=f(0);setTimeout(()=>{const t0=performance.now(),u=n=>{const p=Math.min(1,(n-t0)/900);b.textContent=f(v*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(u)};requestAnimationFrame(u)},dl*1000)};
const reveal=(r,sel,st,off)=>{r.querySelectorAll(sel).forEach(e=>{e.classList.add('rv');e.style.animationDelay=off+'s';const b=e.matches('.row')?e.querySelector('b'):e.matches('.score')?e:null;if(b)cnt(b,off);off+=st});return off};
const conf=()=>{for(let i=0;i<30;i++){const s=document.createElement('span');s.className='cf';s.textContent=pk(['🎉','💖','✨','📦','🌸','⭐']);s.style.cssText='left:'+rn(0,96)+'vw;animation-delay:'+rn(0,20)/10+'s;animation-duration:'+rn(25,45)/10+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),7000)}};
const tn=(f,d=.1,ty='sine',v=.05,at=0)=>{if(!snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=ty;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
const sfx=k=>({buy:()=>{tn(660,.08);tn(990,.12,'sine',.05,.08)},tick:()=>tn(1200,.04,'square',.03),thud:()=>tn(110,.15,'triangle',.12),ok:()=>[523,659,784].forEach((f,i)=>tn(f,.15,'sine',.05,i*.08)),bad:()=>{tn(200,.2,'sawtooth',.05);tn(150,.25,'sawtooth',.05,.15)},eng:()=>{for(let i=0;i<6;i++)tn(80+i*12,.1,'sawtooth',.03,i*.06)},pop:()=>tn(880,.06,'triangle')})[k]();
const KW=[[/falta|ruptura|sem estoque/i,'📉'],[/vence|valid|FEFO|FIFO/i,'⏳'],[/compr|pedido|fornecedor/i,'🛒'],[/atras/i,'⏰'],[/confer|nota/i,'🧾'],[/devol|reintegr/i,'↩️'],[/zona|prateleira/i,'📍'],[/veículo|capacidade|entrega/i,'🚚'],[/previs/i,'🔮'],[/kanban/i,'🟥'],[/consig/i,'📬'],[/cross/i,'🔀'],[/invent|conte|contei/i,'🔢'],[/caixa|dinheiro/i,'💸']];
const say=(t,m='n')=>{$('#mi').src='assets/mascote-'+FACE[m]+'.png';const em=[...new Set([...(t.match(/\p{Extended_Pictographic}/gu)||[]),...KW.filter(([r])=>r.test(t)).map(k=>k[1])])].slice(0,4);$('#bub').innerHTML='<div class=bi>'+(em.join(' ')||'💬')+' <small>👆</small></div><span class=sm>'+t.replace(/\p{Extended_Pictographic}\uFE0F?/gu,'')+'</span>';const w=$('#mw');w.className='';void w.offsetWidth;w.className={h:'happy',s:'sad',t:'think'}[m]||''};
const sto=x=>x.lots.reduce((s,l)=>s+l.q,0),vol=x=>x.lots.reduce((s,l)=>s+(l.cs?0:l.q*x.cm),0),tr=x=>x.tr.reduce((s,t)=>s+t.q,0);
const lg=t=>{G.log.unshift('Dia '+G.d+' · '+t);G.log.length=Math.min(G.log.length,14)};
const calc=x=>{const lt=Math.max(1,x.lt-(G.fr==2?1:0)),ss=Math.ceil(x.fc*Math.sqrt(lt)*K[x.cls]*KX[x.xyz]),pp=P(x.fc*lt+ss);return{pp,ss,mx:pp+x.lot,lt}};
const addLot=(x,q,exp,c,fl={})=>{const seq=G.seq++;x.lots.push({q,exp,c,seq,...fl});if(!fl.cs)x.sh2.push({q,exp,seq})};
const takeL=(L,q,pol)=>{L.sort((a,b)=>pol=='FEFO'?a.exp-b.exp||a.seq-b.seq:a.seq-b.seq);let t=0,cs=0;for(const l of L){if(q<=0)break;const k=Math.min(l.q,q);l.q-=k;q-=k;t+=k;if(l.cs)cs+=k*l.c*1.08}for(let i=L.length;i--;)if(L[i].q<=0)L.splice(i,1);return[t,cs]};

function init(b){
 const it=BZ[b].it.map(([n,ic,p,c,d,cv,sh,lt,lot],i)=>({i,n,ic,p,c,d,cv,sh,lt,lot,lots:[],sys:0,tr:[],cm:c,hist:[d,d,d],z:[1,1,2,2,3][i],kb:0,cs:0,sh2:[],pr:c,fc:d,sold:0,dh:[],fh:[]}));
 const tot=it.reduce((s,x)=>s+x.d*x.p,0);let acc=0;[...it].sort((a,b)=>b.d*b.p-a.d*a.p).forEach(x=>{x.cls=acc<.7*tot?'A':acc<.9*tot?'B':'C';acc+=x.d*x.p;x.xyz=x.cv<.25?'X':x.cv<.5?'Y':'Z'});
 G={b,d:1,cash:1000,items:it,seq:0,pol:'FEFO',veh:1,fr:1,arr:[],ret:[],fN:null,fT:null,log:[],ph:'plan',sel:0,cnt:{},ev:[],cdone:0,shw:0,wst:0,occ:0,last:null,res:null,st:{ord:0,otif:0,late:0,rev:0,exp:0,mp:0,mpn:0,ret:0}};
 it.forEach(x=>{const q=x.d*3;addLot(x,q,x.sh?rn(3,x.sh+1):INF,x.c);x.sys=q});
 G.base=1000+it.reduce((s,x)=>s+vol(x),0);
 $('#menu').hidden=1;$('#game').hidden=0;$('#inv').hidden=1;$('#end').hidden=1;dayStart(1);
}
function dayStart(first){
 const g=G,d=g.d;g.ph='plan';g.arr=[];g.ret=[];g.ev=[];g.cdone=0;g.res=null;g.fT=g.fN;g.fN=null;
 g.items.forEach(x=>{
  x.pr=+(x.c*(.9+Math.random()*.2)).toFixed(2);x.fc=Math.max(1,P(x.hist.reduce((s,v)=>s+v,0)/3*S(d)));
  x.tr.filter(t=>t.eta<=d).forEach(t=>{
   if(t.cd){addLot(x,t.q,x.sh?d+x.sh:INF,t.pr,{cd:1});x.sys+=t.q;g.ev.push(['arr','🔀 Cross-dock de '+x.n+' chegou direto para a expedição ('+t.q+' un)']);return}
   const k=Math.random(),r=k<.7?'ok':k<.82?'avaria':k<.92?'falta':k<.96?'sobra':x.sh?'curta':'ok',q=t.q;
   const real=r=='avaria'?q-Math.ceil(q*.15):r=='falta'?q-Math.ceil(q*.2):r=='sobra'?q+Math.ceil(q*.1):q;
   g.arr.push({i:x.i,q,real,kind:r,exp:r=='curta'?d+Math.max(1,Math.ceil(x.sh*.3)):x.sh?d+x.sh:INF,pr:t.pr,st:0});
   if(d>t.pe)g.ev.push(['dly','⏰ '+x.n+': fornecedor atrasou '+(d-t.pe)+' dia(s) (prometido dia '+t.pe+')'])});
  x.tr=x.tr.filter(t=>t.eta>d);
  if(x.cs){const c=calc(x),have=sto(x);if(c.mx>have)addLot(x,c.mx-have,x.sh?d+x.sh:INF,x.c,{cs:1}),x.sys+=c.mx-have}
 });
 if(d>1){const cand=g.items.filter(x=>x.sold>0);for(let n=rn(0,2);n--&&cand.length;){const x=pk(cand),q=rn(1,Math.max(1,Math.ceil(x.sold*.2))),c=pk(['bom','bom','bom','aberto','aberto','danificado']);g.cash-=x.p*q;g.st.ret++;g.ret.push({i:x.i,q,c});}}
 if(d<10&&Math.random()<.7){const x=pk(g.items);g.fN={i:x.i,q:P(x.d*1.6)}}
 if(d>=5&&d<8)g.ev.push(['dbl','📣 Promoção no dia 8: demanda ×1,8. Prepare o estoque e o veículo!']);
 if(d==8)g.ev.push(['dbl','🔥 Hoje é o dia da promoção: demanda ×1,8!']);
 if(d==1)say('Oi! Eu sou a Rebeca. Compre no ponto de pedido, confira o recebimento, escolha o veículo e feche o dia. Vamos lá? 📦','n');
 else if(g.arr.length)say('Chegou carga! Confira a nota fiscal com o físico antes de dar entrada.','t');
 else say('Novo dia. Veja a previsão e o estoque.','n');
 render();if(g.arr.length)arriveAnim()}

function buy(i,m,cd){
 const g=G,x=g.items[i],q=cd?g.fN.q:x.lot*m,pr=cd?+(x.pr*1.05).toFixed(2):x.pr,cost=q*pr+(g.fr==2&&!cd?55:25),c=calc(x);
 if(cost>g.cash){say('Sem caixa para essa compra! 💸','s');return 0}
 g.cash-=cost;const pe=g.d+(cd?1:c.lt),eta=cd?pe:Math.max(g.d+1,pe+pk([-1,0,0,0,1,1,2,3]));
 x.tr.push({q,pr,eta,pe,cd});lg((cd?'Cross-dock ':'Compra ')+q+' '+x.n+' · '+M(cost));sfx('buy');return 1}

function close(){
 const g=G,d=g.d;if(g.arr.length||g.ret.length){say('Resolva primeiro o recebimento e as devoluções pendentes.','t');return}
 g.items.forEach(x=>{if(x.kb){const c=calc(x);if(x.sys+tr(x)<=c.pp&&buy(x.i,1))lg('🟥 Kanban de '+x.n)}});
 const cu=[];for(let n=rn(3,5);n--;)cu.push({km:rn(4,35),dl:rn(4,9),l:{},u:0,nm:pk(['Ana','Bia','Carla','Dani','Eva','Flávia','Gabi','Lia','Marta','Nina'])});
 let D=0;const dem=g.items.map(x=>{const k=Math.max(0,P(x.d*S(d)*(1+(Math.random()-.5)*2*x.cv)));D+=k;let left=k;while(left>0){const q=Math.min(left,rn(1,Math.max(2,Math.ceil(k/2)))),c=pk(cu);c.l[x.i]=(c.l[x.i]||0)+q;left-=q}return k});
 if(g.fT){cu.push({km:rn(8,30),dl:8,l:{[g.fT.i]:g.fT.q},u:0,nm:'Cliente corporativo',firm:1});}
 cu.forEach(c=>{c.gx=rn(1,9);c.gy=rn(0,3);c.km=(c.gx+3-c.gy)*3});cu.sort((a,b)=>a.km-b.km);let ph=0,rev=0,csC=0,lines=0;
 cu.forEach(c=>{c.ok1=1;c.gl=[];c.rv=0;for(const i in c.l){const x=g.items[i],q=c.l[i],[t,cs]=takeL(x.lots,q,g.pol);x.sys-=t;(c.tk=c.tk||{})[i]=t;c.rv+=t*x.p;csC+=cs;c.u+=t;if(t<q){c.ok1=0;c.gl.push(x.n+' −'+(q-t))}if(t){lines++;ph+=x.lots.some(l=>l.cd)?0:x.z*.05;g.last=x.z}
  const [,]=[0,0];const sq=Math.min(q,x.sh2.reduce((s,l)=>s+l.q,0));const alt=g.pol=='FEFO'?'FIFO':'FEFO';takeL(x.sh2,sq,alt)}});
 const v=V[g.veh];let tU=0,trips=1,load=0,prev=0,drv=0,t=ph,cost=0;
 if(v.fix){cu.forEach(c=>{c.ok2=Math.random()>.3;c.h=c.ok2?c.dl-1:c.dl+2});cost=cu.length*v.fix;g.occ=0}
 else{cu.forEach(c=>{if(load+c.u>v.cap&&load>0){t+=prev/v.v;drv+=prev*2;trips++;load=0;prev=0}load+=c.u;c.tr=trips;t+=(c.km-prev)/v.v;prev=c.km;c.h=t;c.ok2=t<=c.dl;tU+=c.u});drv+=prev*2;cost=drv*v.r;g.occ=tU/(trips*v.cap)}
 let ot=0,lt=0;cu.forEach(c=>{const ok=c.ok1&&c.ok2;if(ok)ot++;if(!c.ok2)lt++;rev+=c.rv*(c.ok2?1:.8);c.res=ok});
 const lab=ph*25,sto$=g.items.reduce((s,x)=>s+vol(x)*.01,0);let exp$=0;
 g.items.forEach(x=>{x.lots.filter(l=>l.exp<=d).forEach(l=>{if(!l.cs)exp$+=l.q*x.cm;x.sys-=l.q});x.lots=x.lots.filter(l=>l.exp>d);x.sh2.forEach(l=>{if(l.exp<=d)g.wst+=l.q*x.cm});x.sh2=x.sh2.filter(l=>l.exp>d);
  const k=dem[x.i];g.st.mp+=Math.abs(k-x.fc)/Math.max(k,1);g.st.mpn++;x.dh[d-1]=k;x.fh[d-1]=x.fc;x.hist.push(k/S(d));x.hist.shift();x.sold=Math.max(0,k)});
 g.cash+=rev-cost-lab-sto$-csC;g.st.rev+=rev;g.st.exp+=exp$;g.st.ord+=cu.length;g.st.otif+=ot;g.st.late+=lt;g.shw+=exp$;
 g.res={cu,rev,cost,lab,sto$,exp$,csC,occ:g.occ,trips,ot,n:cu.length,v};
 lg('Dia fechado: '+ot+'/'+cu.length+' pedidos OTIF');g.ph='res';
 const pc=ot/cu.length;pc>=.9?(sfx('ok'),say('Dia lindo! '+ot+' de '+cu.length+' pedidos perfeitos (OTIF). 🎉','h')):pc<.6?(sfx('bad'),say('Ixi, só '+ot+' de '+cu.length+' pedidos saíram completos e no prazo. Veja o que falhou.','s')):say('Dia ok: '+ot+' de '+cu.length+'. Dá pra melhorar!','w');
 playDay()}

function nextDay(){G.d++;dayStart()}
function showInv(re){
 mus('fim');const g=G;$('#game').hidden=1;$('#inv').hidden=0;let ok=0,loss=0,all=1;
 const rows=g.items.map(x=>{const ph=sto(x),df=ph-x.sys,s=g.cnt[x.i];if(!df)ok++;loss+=Math.abs(df)*x.cm;if(!s)all=0;const bx=(n,c)=>`<div class="ib ${c}">${Array.from({length:Math.min(14,Math.ceil(n/Math.max(1,x.lot/6)))},(_,k)=>`<span style="animation-delay:${k*.06}s">📦</span>`).join('')||'∅'}</div>`;
  return`<div class=it><span class=ic>${x.ic}</span><div class=m><b>${x.n}</b>${s?`<div class=sm>🖥️ sistema ${x.sys}</div>${bx(x.sys,'')}<div class=sm>🧍 contado ${ph}</div>${bx(ph,df?'bad':'')}<div class=chips><span>${df?(df>0?'➕ sobrou ':'➖ faltou ')+Math.abs(df):'✅ bate'}</span></div>`:`<button class="btn sm2" data-a=icnt data-i=${x.i}>🔢 Contar prateleira</button>`}</div></div>`}).join('');
 g.acc=ok/g.items.length;g.dloss=loss;
 $('#inv').innerHTML=`<h2>📋 Inventário</h2>${rows}<button class="btn big" id="fin" ${all?'':'disabled'}>Ver resultado final ▶</button>`;
 if(!re)say('📋 Hora do inventário! Conte cada prateleira.','t');else if(all)say(g.acc==1?'🥳 100% batendo!':'🔍 Tem divergência: conferir o recebimento evita isso.',g.acc==1?'h':'t')}
function finish(){
 const g=G,s=g.st,otif=s.otif/s.ord,sv=g.items.reduce((a,x)=>a+vol(x),0),lucro=g.cash+sv-g.base,mape=s.mp/s.mpn;
 const sc=P(otif*100*.3+Math.max(0,Math.min(100,lucro/(g.base*.5)*100))*.25+Math.max(0,100-(s.exp+g.dloss)/Math.max(1,s.rev)*500)*.15+g.acc*100*.15+Math.max(0,100-mape*100)*.15);
 const gr=sc>=85?'A':sc>=70?'B':sc>=50?'C':'D',cmp=g.pol=='FEFO'?'Com FEFO você perdeu '+M(g.st.exp)+' por validade; com FIFO teria perdido ~'+M(g.wst)+'.':'Com FIFO você perdeu '+M(g.st.exp)+' por validade; com FEFO teria perdido ~'+M(g.wst)+'.';
 $('#inv').hidden=1;$('#end').hidden=0;
 $('#end').innerHTML=`<h2>Resultado final</h2><div class=score>${sc}</div><p class=stamp>Nota ${gr}</p>
 <div class=row><span>Lucro (caixa + estoque − capital)</span><b>${M(lucro)}</b></div><div class=row><span>Pedidos OTIF</span><b>${P(otif*100)}%</b></div><div class=row><span>Entregas atrasadas</span><b>${s.late}</b></div><div class=row><span>Perdas por validade</span><b>${M(s.exp)}</b></div><div class=row><span>Acuracidade do inventário</span><b>${P(g.acc*100)}%</b></div><div class=row><span>Erro médio da previsão (MAPE)</span><b>${P(mape*100)}%</b></div><div class=row><span>Devoluções tratadas</span><b>${s.ret}</b></div>
 <p class=sm>${cmp} (diferença da política escolhida contra a alternativa, mesmas vendas.)</p>
 <h3 style="color:var(--pk2)">Matriz ABC × XYZ</h3><table><tr><th>Item</th><th>Classe</th><th>Como tratar</th></tr>${g.items.map(x=>`<tr><td>${x.ic} ${x.n}</td><td><span class="cl ${x.cls}">${x.cls}${x.xyz}</span></td><td class=sm>${x.cls=='A'&&x.xyz=='X'?'Kanban ou reposição automática':x.cls=='A'?'Reserva maior e acompanhar de perto':x.xyz=='Z'?'Comprar pouco, ou consignar':x.cls=='C'?'Lote grande, pouca atenção':'Ponto de pedido padrão'}</td></tr>`).join('')}</table>
 <button class="btn big" id="again">Jogar de novo ↺</button>`;
 reveal($('#end'),'.score,.row,h3,table tr,p.sm,#again',.12,0);if(gr<='B')conf();
 say(gr<='B'?'Que gestão! Você pensa como uma empresária de verdade. 💖':'Boa tentativa! Tente de novo com outro negócio.',gr<='B'?'h':'w');sfx('ok')}

function itemHtml(x){
 const c=calc(x),T=tr(x),low=x.sys+T<=c.pp,pct=Math.min(100,P(x.sys/c.mx*100)),pp=Math.min(100,P(c.pp/c.mx*100)),can=G.fN&&G.fN.i==x.i;
 return`<div class=it><span class=ic data-a=sel data-i=${x.i}>${x.ic}</span><div class=m><b>${x.n}</b><span class="cl ${x.cls}">${x.cls}${x.xyz}</span>${x.sh?` ⏳${x.sh}d`:''}
 <div class="br ${low?'lo':''}"><i style="width:${pct}%"></i><u style="left:${pp}%"></u></div>
 <div class=chips><span>📦${x.sys}</span><span>🔮${x.fc}/d</span><span>🎯${c.pp}</span><span>🚚${T}</span><span>📍${x.z}</span><span>💲${x.pr.toFixed(2).replace('.',',')}</span>${x.kb?'<span>🟥</span>':''}${x.cs?'<span>📬</span>':''}</div>
 <div>${x.cs?'':`<button class="btn sm2" data-a=buy data-i=${x.i} data-m=1>+${x.lot}</button> <button class="btn sm2" data-a=buy data-i=${x.i} data-m=3>×3</button> `}${can?`<button class="btn sm2" data-a=cd data-i=${x.i}>🔀 ${G.fN.q}</button> `:''}<button class="btn sm2" data-a=zone data-i=${x.i}>📍</button> <button class="btn sm2" data-a=kb data-i=${x.i}>🟥</button> <button class="btn sm2" data-a=cs data-i=${x.i}>📬</button></div></div></div>`}

const HM={AX:'🟥',AY:'🎯',AZ:'🛡️',BX:'🔁',BY:'🎯',BZ:'🛡️',CX:'📦',CY:'📦',CZ:'📬'};
const mxh=g=>{let h='<div class=mx><b></b><b>X</b><b>Y</b><b>Z</b>';['A','B','C'].forEach(a=>{h+=`<b>${a}</b>`;['X','Y','Z'].forEach(z=>{h+=`<div class="mc c${a}">${g.items.filter(x=>x.cls==a&&x.xyz==z).map(x=>`<span data-a=sel data-i=${x.i} class="${g.sel==x.i?'on':''}">${x.ic}</span>`).join('')}<small>${HM[a+z]}</small></div>`})});return h+'</div>'};
const pfh=g=>{const sq=L=>L.slice(0,9).map((l,k)=>`<i class="lb ${l.exp-g.d<=1?'r':l.exp-g.d<=3?'y':'g'}">${k?'':'▶'}${l.exp>=INF?'∞':l.exp-g.d}</i>`).join('');
 return`<div class=chips><span>⚖️ perdas: você ${M(g.st.exp)}</span><span>se fosse ${g.pol=='FEFO'?'FIFO':'FEFO'}: ${M(g.wst)}</span></div>`+g.items.filter(x=>x.sh&&x.lots.length).map(x=>`<div class=sm>${x.ic} FIFO ${sq([...x.lots].sort((a,b)=>a.seq-b.seq))}</div><div class=sm>${x.ic} FEFO ${sq([...x.lots].sort((a,b)=>a.exp-b.exp||a.seq-b.seq))}</div>`).join('')};
function fcDraw(){const g=G,x=g.items[g.sel],c=$('#fcv').getContext('2d');c.clearRect(0,0,720,170);c.textAlign='center';
 const W=72,T=20,H=110,avg=x.hist.reduce((s,v)=>s+v,0)/3,mx=Math.max(8,...x.dh.filter(v=>v!=null),...x.fh,x.fc,Math.round(avg*S(8)))*1.15,y=v=>T+H-v/mx*H;
 for(let d=1;d<=10;d++){const X=(d-1)*W,wk=(d-1)%7>=5;c.fillStyle=wk?'#ffffff14':'#ffffff07';c.fillRect(X+2,T,W-4,H);c.font='bold 11px Nunito';c.fillStyle=d==g.d?'#ffd23f':'#d9a9c4';c.fillText('D'+d+' '+DW[(d-1)%7],X+W/2,13);
  if(x.dh[d-1]!=null){c.fillStyle='#ff7eb3';c.fillRect(X+16,y(x.dh[d-1]),22,T+H-y(x.dh[d-1]));c.fillStyle='#ffd23f';c.fillRect(X+10,y(x.fh[d-1])-1,34,3)}
  else{const f=d==g.d?x.fc:Math.round(avg*S(d));c.strokeStyle='#ffd23f';c.setLineDash([4,3]);c.strokeRect(X+16,y(f),22,T+H-y(f));c.setLineDash([])}
  c.font='14px serif';if(d==8)c.fillText('🔥',X+W/2,T+14);else if(wk)c.fillText('🛍️',X+W/2,T+14)}
 c.fillStyle='#fbe9f3';c.font='bold 12px Nunito';c.textAlign='left';c.fillText(x.ic+' '+x.n+'  ▮ real  ▭ previsão  ▬ previsão que você tinha',6,162)}
function render(){
 const g=G,d=g.d,res=g.ph=='res';mus(res?'ent':d==8?'promo':g.arr.length||g.ret.length?'rec':'plan');
 $('#sd').textContent=d+'/10 '+DW[(d-1)%7]+' ×'+S(d).toFixed(1).replace('.',',');$('#sc').textContent=M(g.cash);$('#sa').textContent=g.st.ord?P(100*g.st.otif/g.st.ord)+'%':'–';$('#sv').textContent=M(g.items.reduce((s,x)=>s+vol(x),0));
 let ev=g.ev.map(e=>`<div class="ev ${e[0]}">${e[1]}</div>`).join('');if(g.fN&&!res)ev+=`<div class="ev dbl">📋 Pedido firme de um cliente amanhã: ${g.fN.q} un de ${g.items[g.fN.i].n}. Dá pra comprar em cross-dock.</div>`;$('#evs').innerHTML=ev;
 $('#items').hidden=res;$('#rota').hidden=res;$('#conf').hidden=res||!(g.arr.length||g.ret.length);$('#ords').hidden=!res;
 $('#cyc').hidden=res||![3,6,9].includes(d)||g.cdone;
 $('#close').textContent=res?(d==10?'Fazer o inventário ▶':'Ir para o dia '+(d+1)+' ▶'):'Fechar o dia ▶';
 $('#items').innerHTML=g.items.map(itemHtml).join('');
 const fcU=g.items.reduce((s,x)=>s+x.fc,0);
 $('#rota').innerHTML=`<h3>🚚 Expedição e compras</h3><div class=sm>📤 Saída:</div><button class="btn ${g.pol=='FEFO'?'':'sm2'}" data-a=pol data-p=FEFO style="${g.pol=='FEFO'?'':'opacity:.5'}">⏳ FEFO</button><button class=btn data-a=pol data-p=FIFO style="${g.pol=='FIFO'?'':'opacity:.5'}">📥 FIFO</button>
 <div class=sm style="margin-top:6px">🚚 Veículo (🔮 ~${fcU} un):</div>${V.map((v,i)=>`<button class=btn data-a=veh data-i=${i} style="${g.veh==i?'':'opacity:.5'}">${v.ic} ${v.n}${v.fix?' · '+M(v.fix)+'/pedido':' · cap '+v.cap+' · '+M(v.r)+'/km · '+v.v+'km/h'}${v.cap<INF?`<span class=mb><i style="width:${Math.min(100,P(fcU/v.cap*100))}%;${fcU>v.cap?'background:var(--bad)':''}"></i></span>`:''}</button>`).join('')}
 <div class=sm style="margin-top:6px">🛒 Frete:</div><button class=btn data-a=fr data-i=1 style="${g.fr==1?'':'opacity:.5'}">Normal R$ 25</button><button class=btn data-a=fr data-i=2 style="${g.fr==2?'':'opacity:.5'}">Expresso R$ 55 (−1 dia)</button>`;
 $('#conf').innerHTML=(g.arr.length?'<h3>📥 Recebimento: nota fiscal × físico</h3>':'')+g.arr.map((a,k)=>{const x=g.items[a.i];return`<div class=it><span class=ic>${x.ic}</span><div class=m><b>${x.n}</b> · NF: ${a.q} un${a.st?`<div class=chips><span>⏳ só ${a.exp-g.d}d de vida</span></div><button class="btn sm2" data-a=ac data-k=${k}>Aceitar com 25% de desconto</button> <button class="btn sm2" data-a=rj data-k=${k}>Recusar lote</button>`:`<div class=chips><span>🧾 NF ${a.q}</span><span>🔍 −R$ 6</span></div><button class="btn sm2" data-a=cf data-k=${k}>🔍 Conferir</button> <button class="btn sm2" data-a=nc data-k=${k}>Dar entrada direto</button>`}</div></div>`}).join('')
 +(g.ret.length?'<h3>↩️ Devoluções de clientes</h3>':'')+g.ret.map((r,k)=>{const x=g.items[r.i];return`<div class=it><span class=ic>${x.ic}</span><div class=m><b>${x.n}</b> · ${r.q} un · estado: <b>${r.c}</b><div class=chips><span>${{bom:'✅ lacrado',aberto:'⚠️ aberto',danificado:'❌ danificado'}[r.c]}</span></div><button class="btn sm2" data-a=rb data-k=${k}>♻️ Reintegrar</button> <button class="btn sm2" data-a=rd data-k=${k}>🗑️ Descartar</button></div></div>`}).join('');
 $('#cyc').innerHTML=`<h3>🔢 Contagem cíclica (dia ${d})</h3>`+g.items.map(x=>`<button class=btn data-a=cnt data-i=${x.i}>${x.ic} ${x.n}</button>`).join('');
 const r=g.res;$('#ords').innerHTML=r?`<h3>📦 Pedidos do dia · ${r.v.ic} ${r.v.n}${r.v.fix?'':' · '+r.trips+' viagem(ns) · ocupação '+P(r.occ*100)+'%'}</h3>`+`<div class=lane><span class=tk style="animation-duration:${r.cu.length*.5+.4}s">${r.v.ic}</span>${r.cu.map((c,k)=>`<b style="animation-delay:${k*.5+.4}s">${c.res?'✅':c.ok2?'❌':'⏰'}</b>`).join('')}</div>`+r.cu.map(c=>`<div class=od>${c.res?'✅':'❌'} <b>${c.nm}</b> · ${c.km} km · prazo ${c.dl}h · chegou em ${c.h.toFixed(1).replace('.',',')}h ${c.ok2?'':'<span class="ch c2">ATRASO −20%</span>'}${c.gl.map(t=>`<span class="ch c2">${t}</span>`).join('')}${c.firm?' · 📋firme':''}</div>`).join('')+`<div class=row><span>Receita</span><b>${M(r.rev)}</b></div><div class=row><span>Frete de entrega</span><b>−${M(r.cost)}</b></div><div class=row><span>Separação (mão de obra)${r.bn?` <i class="ch c1">🖐️ você economizou ${M(r.bn)}</i>`:''}</span><b>−${M(r.lab)}</b></div><div class=row><span>Armazenagem (1%/dia)</span><b>−${M(r.sto$)}</b></div><div class=row><span>Perda por validade</span><b>−${M(r.exp$)}</b></div>${r.csC?`<div class=row><span>Pago ao consignador</span><b>−${M(r.csC)}</b></div>`:''}`:'';
 if(r){const o=reveal($('#ords'),'.od',.5,.4);reveal($('#ords'),'.row',.15,o)}
 $('#kx').innerHTML=g.log.map(l=>`<div class=sm>${(KW.find(([r])=>r.test(l))||[0,'📒'])[1]} ${l}</div>`).join('')||'<div class=sm>Sem movimentos ainda.</div>';
 $('#viz').hidden=res;if(!res){$('#mx').innerHTML=mxh(g);$('#pf').innerHTML=pfh(g);fcDraw()}
 stage(res?5:g.arr.length?1:g.ret.length?6:0);draw()}

const STG=['🛒 Compra','📥 Receb.','🗄️ Armaz.','🚶 Separ.','📦 Carga','🚚 Entrega','↩️ Devol.'],ZX={3:150,2:290,1:430};
let tx=-140,tru=0,unl=0,pz=0,spd=1,man=0,hl=null,mnc=0,np=0,dr=null,Q=[],cur=null,running=0,mas={x:560,y:300},qp={x:560,y:300},carry=0,vc=0,vx=45,vy=494,fx=[],mk={},skip=0,lastT=0,over=0;
const stage=k=>document.querySelectorAll('#stp span').forEach((s,i)=>s.className=i==k?'on':i<k?'ok':'');
const spot=x=>[ZX[x.z]+60,40+G.items.filter(y=>y.z==x.z).indexOf(x)*150+118];
const st=(dur,fn,end)=>Q.push({dur,fn,end});
const walk=(x,y)=>{const d=Math.max(.25,Math.hypot(x-qp.x,y-qp.y)/380);qp={x,y};st(d,p=>{cur.s=cur.s||{...mas};mas.x=cur.s.x+(x-cur.s.x)*p;mas.y=cur.s.y+(y-cur.s.y)*p;mas.mv=1},()=>{mas.mv=0})};
const fxa=(t,x,y)=>{fx.push({t,x,y,a:0});go()};
const go=()=>{if(running)return;running=1;lastT=performance.now();requestAnimationFrame(loop)};
function putaway(x,n){walk(58,230);st(.2,null,()=>carry=1);const[sx,sy]=spot(x);walk(sx,sy);st(.2,null,()=>{carry=0;sfx('thud');fxa('+'+n,sx,sy-70)});walk(560,300);go()}
function loop(now){const dt=skip?9:pz?0:Math.min(.1,(now-lastT)/1000)*spd;lastT=now;fx.forEach(f=>f.a+=dt);fx=fx.filter(f=>f.a<1.2);
 if(!cur&&Q.length){cur=Q.shift();cur.e=0}
 const gt=!!(cur&&cur.gate&&man&&!cur.go&&!skip);hl=gt?cur.x:null;const pl=$('#pl'),tx=gt?cur.tx:'';if(pl&&pl.textContent!=tx)pl.textContent=tx;const tp=$('#tp');if(tp)tp.hidden=!gt;
 if(cur&&!gt){cur.e+=dt;const p=Math.min(1,cur.e/cur.dur);cur.fn&&cur.fn(p);if(p>=1){const c=cur;cur=null;c.end&&c.end()}}
 draw();if(cur||Q.length||fx.length)requestAnimationFrame(loop);else{running=0;skip=0;if(over){over=0;pz=0;$('#pz').textContent='⏸';$('#skip').hidden=1;$('#ctl').hidden=1;$('#close').disabled=0;render()}}}
function arriveAnim(){const n=G.arr.length;tru=1;unl=0;tx=-140;st(.05,null,()=>sfx('eng'));
 st(1.7,p=>{tx=-140+210*(1-Math.pow(1-p,2))});
 for(let k=0;k<n;k++){walk(26+(k%3)*30+22,95+Math.floor(k/3)*42+48);st(.3,null,()=>{unl=k+1;sfx('thud')})}
 st(.3,null);st(1.4,p=>{tx=70+850*p*p},()=>{tru=0;draw()});walk(560,300);go()}
const pickGo=()=>{if(cur&&cur.gate&&!cur.go){cur.go=1;mnc++;sfx('pop')}};
function playDay(){mus('ent');const g=G,r=g.res,v=r.v,capB=v.cap<INF?v.cap:60;
 ['#items','#rota','#conf','#cyc','#ords','#viz'].forEach(s=>$(s).hidden=1);$('#close').disabled=1;$('#skip').hidden=0;$('#ctl').hidden=0;mnc=0;np=0;over=1;vc=0;mk={};carry=0;qp={...mas};
 let cum=0,rem=r.cu.reduce((s,c)=>s+c.u,0);st(.05,null,()=>stage(3));
 r.cu.forEach(c=>{for(const i in c.tk){if(!c.tk[i])continue;const x=g.items[i],[sx,sy]=spot(x);np++;Q.push({dur:.01,gate:1,x,tx:'👆 Toque na prateleira destacada: separe '+c.tk[i]+' '+x.ic+' '+x.n+' · pedido de '+c.nm});walk(sx,sy);st(.25,null,()=>{carry=1;sfx('tick');fxa('+'+c.tk[i]+' '+x.ic,sx,sy-70)})}
  walk(590,300);st(.2,null,()=>{carry=0;stage(4);cum+=c.u;vc=Math.min(24,Math.round(24*cum/capB));over=over&&1;ovl=cum>capB})});
 st(.1,null,()=>{stage(5);sfx('eng');if(mnc&&np){const b=r.lab*.15*mnc/np;g.cash+=b;r.lab-=b;r.bn=b;fxa('🖐️ −'+M(b),58,210)}});
 const left=(k,tr)=>r.cu.filter((z,q)=>q>=k&&z.tr==tr).reduce((s,z)=>s+z.u,0),DX=45,DY=494;
 const mv=(X,Y,end,d=.9)=>st(d,p=>{cur.s=cur.s||{x:vx,y:vy};const q=cur.s;if(p<.5){vx=q.x+(X-q.x)*p*2;vy=q.y}else{vx=X;vy=q.y+(Y-q.y)*(p-.5)*2}},end);
 r.cu.forEach((c,k)=>{const X=45+c.gx*65,Y=392+c.gy*34;
  if(k&&c.tr!=r.cu[k-1].tr)mv(DX,DY,()=>{vc=Math.min(24,Math.round(24*left(k,c.tr)/capB));fxa('🔄 2ª viagem',DX+30,DY-24)});
  mv(X,Y,()=>{mk[k]=!c.ok2?'⏰':c.ok1?'✅':'❌';vc=Math.round(24*left(k+1,c.tr)/capB);sfx(c.res?'ok':'bad');fxa(mk[k],X,Y-26)})});
 mv(DX,DY,null,.7);go()}
let ovl=0;
function draw(){const g=G,c=$('#cv').getContext('2d'),d=g.d,v=V[g.veh];c.clearRect(0,0,720,580);c.textAlign='center';c.fillStyle='#2d2f33';c.fillRect(0,0,720,58);c.fillStyle='#ffd23f';for(let k=0;k<720;k+=36)c.fillRect(k,54,20,3);c.save();c.strokeStyle='#ffffffaa';c.lineWidth=2;c.setLineDash([6,4]);c.strokeRect(8,4,124,48);c.restore();
 if(tru&&imOk(IM.caminhao)){c.save();c.translate(tx,0);c.scale(-1,1);c.shadowColor='#0008';c.shadowBlur=8;c.drawImage(IM.caminhao,-58,8,116,44);c.restore()}
 c.fillStyle='#ffd23f';c.fillRect(8,2,54,14);c.fillStyle='#2d2f33';c.font='bold 10px Nunito';c.textAlign='center';c.fillText('DOCA 1',35,12.5);
 c.save();c.translate(0,60);
 c.fillStyle='#3a1334';c.fillRect(0,0,720,520);c.fillStyle='#2a0c26';c.fillRect(0,352,720,168);
 const fl=(n,x,y,w,h,a)=>{const i=IM[n];if(!imOk(i))return;let p=PT[n];if(!p){p=PT[n]=c.createPattern(i,'repeat');p.setTransform&&p.setTransform(new DOMMatrix([.5,0,0,.5,0,0]))}c.save();c.globalAlpha=a;c.fillStyle=p;c.fillRect(x,y,w,h);c.restore()},bxi=(x,y,w=28)=>{const i=IM.caixa;if(imOk(i))c.drawImage(i,x-w/2,y,w,w);else{c.font=w+'px serif';c.fillText('📦',x,y+w*.87)}};
 fl('piso-madeira',0,24,720,328,.95);fl('piso-madeira',0,352,720,168,.15);
 c.fillStyle='#6e1f4e';fl('piso-ceramica',6,26,104,326,1);c.save();c.strokeStyle='#ffd23f';c.lineWidth=3;c.strokeRect(6,26,104,326);c.fillStyle='#2d2f33';c.fillRect(600,26,114,326);c.strokeStyle='#3d4046';c.lineWidth=2;for(let q=40;q<350;q+=14){c.beginPath();c.moveTo(602,q);c.lineTo(712,q);c.stroke()}c.fillStyle='#ffd23f';c.fillRect(600,26,114,4);c.fillStyle='#8a6a1a';c.font='bold 9px Nunito';c.fillText('RECEBIMENTO',58,40);c.restore();c.fillStyle='#ffd1e6';c.font='bold 13px Nunito';c.fillText('DOCA',58,18);c.fillText('EXPEDIÇÃO',657,18);
 
 g.arr.forEach((a,k)=>{if(dr&&dr.t=='a'&&dr.k==k||tru&&k>=unl)return;const x=g.items[a.i],bx=26+(k%3)*30,by=95+Math.floor(k/3)*42;bxi(bx,by);c.font='15px serif';c.fillText(x.ic,bx,by+20);if(a.st)c.fillText('⏳',bx+12,by+6)});
 g.ret.forEach((r,k)=>{if(dr&&dr.t=='r'&&dr.k==k)return;const bx=26+(k%3)*30;bxi(bx,224);c.font='15px serif';c.fillText(g.items[r.i].ic,bx,242);c.fillText({bom:'✅',aberto:'⚠️',danificado:'❌'}[r.c],bx+12,224)});
 [[g.arr.length,'🔍',8,262],[g.arr.length,'↩️',60,262],[g.ret.length,'♻️',8,306],[g.ret.length,'🗑️',60,306]].forEach(([n,e,zx,zy])=>{if(!n)return;c.fillStyle=dr&&dr.x>zx&&dr.x<zx+50&&dr.y>zy&&dr.y<zy+40?'#ffd23faa':'#00000038';c.fillRect(zx,zy,50,40);c.font='24px serif';c.fillText(e,zx+25,zy+28)});
 if(dr&&dr.t!='r'){c.strokeStyle='#ffd23f';c.lineWidth=2;c.setLineDash([6,4]);c.strokeRect(142,24,446,326);c.setLineDash([])}
 const nt=g.items.reduce((s,x)=>s+x.tr.length,0);if(nt){c.font='bold 12px Nunito';c.fillStyle='#5a3a10';c.fillText('+'+nt+' a caminho',58,345)}
 [[3,150],[2,290],[1,430]].forEach(([z,x0])=>{c.fillStyle='#ffd1e6';c.font='bold 13px Nunito';c.fillText('Zona '+z,x0+60,18);
  g.items.filter(i=>i.z==z).forEach((it,k)=>{const y=34+k*150;if(imOk(IM.estante)){c.save();c.translate(x0,y+128);c.rotate(-Math.PI/2);c.drawImage(IM.estante,0,0,84,120);c.restore()}c.fillStyle='#2d2f33e6';c.fillRect(x0+4,y+2,112,17);c.fillStyle='#fff';c.font='bold 11px Nunito';c.fillText(it.ic+' '+it.n.slice(0,10)+' '+sto(it),x0+60,y+15);
   const ub=Math.max(1,Math.ceil(it.lot/10));let n=0;[...it.lots].sort((a,b)=>a.exp-b.exp).forEach(l=>{for(let q=0;q<Math.ceil(l.q/ub)&&n<40;q++,n++){const bx=x0+8+(n%10)*11,by=y+44+Math.floor(n/10)*14,dl=l.exp-d;c.fillStyle=l.cd?'#9be7ff':dl<=1?'#ff5a5a':dl<=3?'#ffd23f':'#ff7eb3';if(l.cs){c.strokeStyle=c.fillStyle;c.strokeRect(bx,by,9,11)}else c.fillRect(bx,by,9,11)}});
   if(sto(it)<calc(it).pp){c.font='18px serif';c.fillText('🟥',x0+104,y+124)}})});
 const cap=v.cap<INF?v.cap:60;c.font='34px serif';c.fillText(v.ic,657,70);c.fillStyle='#0006';c.fillRect(612,86,90,128);
 for(let k=0;k<24;k++){const bx=614+(k%4)*22,by=88+Math.floor(k/4)*21;c.fillStyle=k<vc?(ovl?'#ff8a8a':'#ff7eb3'):'#ffffff14';c.fillRect(bx,by,20,19)}
 c.font='bold 12px Nunito';c.fillStyle='#fbe9f3';c.fillText(v.fix?'📮 terceirizado':'cap '+v.cap+' un',657,232);if(g.res&&!v.fix)c.fillText('ocupação '+P(g.res.occ*100)+'% · '+g.res.trips+' viag.',657,250);
 const gX=i=>45+i*65,gY=i=>392+i*34;c.strokeStyle='#ffffff1c';c.lineWidth=10;for(let i=0;i<4;i++){c.beginPath();c.moveTo(40,gY(i));c.lineTo(690,gY(i));c.stroke()}for(let i=0;i<10;i++){c.beginPath();c.moveTo(gX(i),gY(0));c.lineTo(gX(i),gY(3));c.stroke()}
 c.fillStyle='#ffd1e6';c.font='bold 13px Nunito';c.fillText('🗺️ Mapa de entregas',100,370);c.font='26px serif';c.fillText('🏭',gX(0),gY(3)+8);
 if(g.res){c.strokeStyle='#ffd23fbb';c.lineWidth=3;c.setLineDash([6,6]);c.beginPath();let px=gX(0),py=gY(3);c.moveTo(px,py);g.res.cu.forEach(u=>{const X=gX(u.gx),Y=gY(u.gy);c.lineTo(X,py);c.lineTo(X,Y);px=X;py=Y});c.stroke();c.setLineDash([]);
  g.res.cu.forEach((u,k)=>{const X=gX(u.gx),Y=gY(u.gy);c.font='24px serif';c.fillText('🏠',X,Y-3);c.font='bold 10px Nunito';c.fillStyle='#fbe9f3';c.fillText((k+1)+'·'+u.km+'km ⏱'+u.dl+'h',X,Y+13);if(mk[k]){c.font='20px serif';c.fillText(mk[k],X+16,Y-17)}})}
 const tw=g.veh==2?54:g.veh==1?42:0;if(tw&&imOk(IM.caminhao))c.drawImage(IM.caminhao,vx-tw/2,vy-tw*.15,tw,tw*.38);else{c.font='28px serif';c.fillText(v.ic,vx,vy+7)}
 if(hl){c.save();const x0=ZX[hl.z],y0=34+G.items.filter(y=>y.z==hl.z).indexOf(hl)*150;c.strokeStyle='#ffd23f';c.lineWidth=4;c.globalAlpha=.5+.5*Math.sin(performance.now()/150);c.strokeRect(x0-3,y0-3,126,142);c.globalAlpha=1;c.font='24px serif';c.textAlign='center';c.fillText('👆',x0+60,y0+130);c.restore()}
 const im=$('#mi');if(im.complete&&im.naturalWidth){const mh=64,mw=mh*im.naturalWidth/im.naturalHeight,t=performance.now()/80,bb=mas.mv?Math.abs(Math.sin(t))*4:0,tl=mas.mv?Math.sin(t)*.08:0;c.save();c.fillStyle='#0006';c.beginPath();c.ellipse(mas.x,mas.y+2,mw*.4,5,0,0,7);c.fill();c.translate(mas.x,mas.y);c.rotate(tl);c.drawImage(im,-mw/2,-mh+2-bb,mw,mh);c.restore()};if(carry)bxi(mas.x+22,mas.y-52,24)
 if(dr){c.font='34px serif';c.fillText(dr.t=='s'?g.items[dr.i].ic:dr.t=='a'?g.items[g.arr[dr.k].i].ic:g.items[g.ret[dr.k].i].ic,dr.x,dr.y)}
 fx.forEach(f=>{c.globalAlpha=Math.max(0,1-f.a/1.2);c.font='bold 20px Nunito';c.fillStyle='#ffd23f';c.fillText(f.t,f.x,f.y-f.a*40);c.globalAlpha=1});c.restore()}

function ev(e){
 const t=e.target.closest('[data-a]');if(!t)return;const g=G,a=t.dataset.a,i=+t.dataset.i,k=+t.dataset.k,x=g&&g.items[i];
 if(a=='biz'){init(+t.dataset.b);return}if(a=='icnt'){g.cnt[i]=1;showInv(1);return}if(a=='sel')g.sel=i;
 if(a=='buy'){buy(i,+t.dataset.m)&&say('Pedido de '+x.n+' feito. Chega em ~'+calc(x).lt+' dia(s), mas o fornecedor pode atrasar.','n')}
 if(a=='cd'){buy(i,1,1)&&(g.fN=null,say('Cross-dock: chega amanhã e vai direto pro cliente, sem ocupar prateleira.','w'))}
 if(a=='zone'){const nz=+t.dataset.z||x.z%3+1,o=g.items.find(y=>y.z==nz&&y.i!=i),cap=[0,2,2,1];if(g.items.filter(y=>y.z==nz).length>=cap[nz]&&o)o.z=x.z;x.z=nz;sfx('pop');g.cash-=4;lg('Moveu '+x.n+' para zona '+nz);say('Itens A e de giro alto rendem mais perto da expedição (zona 1).','t')}
 if(a=='kb'){x.kb=!x.kb;say(x.kb?'Kanban ligado: quando o cartão vermelho aparece, repomos 1 lote sozinhos.':'Kanban desligado.','n')}
 if(a=='cs'){if(!x.cs&&g.items.filter(y=>y.cs).length>=2){say('Máximo de 2 itens consignados.','t')}else{x.cs=!x.cs;if(x.cs){const c=calc(x),h=sto(x);if(c.mx>h)addLot(x,c.mx-h,x.sh?g.d+x.sh:INF,x.c,{cs:1}),x.sys+=c.mx-h}else{x.lots=x.lots.filter(l=>!l.cs);x.sys=sto(x)}say(x.cs?'Consignação: o fornecedor é dono do estoque e você paga só o que vender (+8%).':'Consignação encerrada, o estoque do fornecedor foi devolvido.','t')}}
 if(a=='pol'){g.pol=t.dataset.p;say(g.pol=='FEFO'?'FEFO: sai primeiro o que vence primeiro. Ótimo para perecíveis.':'FIFO: sai o mais antigo na fila. No fim eu mostro quanto isso custou.','t')}
 if(a=='veh'){g.veh=i;say(V[i].n+': veja capacidade, custo por km e velocidade. Atraso custa 20% da venda.','t')}
 if(a=='fr'){g.fr=i}
 if(a=='cnt'){x.sys=sto(x);g.cdone=1;lg('Contagem cíclica de '+x.n+': kardex acertado');say('Contei '+x.n+' e o sistema agora bate com a prateleira. ✅','h')}
 if(['cf','nc','ac','rj'].includes(a)&&g.arr[k]){const r=g.arr[k],y=g.items[r.i];let real=r.real,msg='';
  const add=(q,exp)=>{const have=sto(y);y.cm=(y.cm*have+r.pr*q)/(have+q);addLot(y,q,exp,r.pr);y.sys+=q};
  if(a=='nc'){add(real,r.exp);putaway(y,real);y.sys+=r.q-real;lg('Entrada direta '+y.n+' NF '+r.q);g.arr.splice(k,1);say('Entrada pelo valor da nota. A divergência fica escondida até o inventário…','t')}
  if(a=='cf'){g.cash-=6;if(r.kind=='curta'){r.st=1}else{if(real<r.q)g.cash+=(r.q-real)*r.pr;if(real>r.q)real=r.q;add(real,r.exp);putaway(y,real);sfx(r.kind=='ok'?'ok':'bad');fxa({ok:'✅ ok',avaria:'💥 avaria',falta:'❓ falta',sobra:'➕ sobra'}[r.kind],58,210);msg={ok:'Tudo certo com a nota.',avaria:'Avaria! Crédito do fornecedor.',falta:'Faltou mercadoria! Crédito do fornecedor.',sobra:'Veio a mais: devolvi o excesso.'}[r.kind];lg('Conferido '+y.n+': '+r.kind);g.arr.splice(k,1);say('Conferido: '+msg,r.kind=='ok'?'h':'w')}}
  if(a=='ac'){g.cash+=r.q*r.pr*.25;add(r.q,r.exp);putaway(y,r.q);g.arr.splice(k,1);say('Aceito com desconto. Use FEFO para vender antes de vencer.','t')}
  if(a=='rj'){g.cash+=r.q*r.pr;fxa('↩️ devolvido',58,210);g.arr.splice(k,1);lg('Lote recusado '+y.n);say('Lote recusado e reembolsado. Boa decisão!','h')}}
 if((a=='rb'||a=='rd')&&g.ret[k]){const r=g.ret[k],y=g.items[r.i];if(a=='rb'){if(r.c=='bom'){addLot(y,r.q,y.sh?g.d+Math.ceil(y.sh/2):INF,y.cm);y.sys+=r.q;say('Voltou pro estoque. Logística reversa bem feita! ♻️','h')}else{g.cash-=y.p*r.q*(r.c=='aberto'?.5:1.5);say('Esse item não estava em condição de revenda: reclamação e prejuízo.','s')}}else say(r.c=='bom'?'Descartou um item bom: perdeu valor.':'Descartar o que não presta é o certo.',r.c=='bom'?'s':'h');fxa(a=='rb'?'♻️':'🗑️',a=='rb'?34:84,285);g.ret.splice(k,1)}
 if(a=='close'){}
 render()}

document.addEventListener('click',e=>{
 const t=e.target;if(mA&&mA.paused&&snd&&t.id!='snd')mGo();if(t.id=='snd'){snd=!snd;t.textContent=snd?'🔊':'🔇';snd?mGo():mA&&mA.pause();return}
 if(t.id=='skip'){skip=1;man=0;$('#mn2').classList.remove('on');return}
 if(t.id=='pz'){pz=!pz;t.textContent=pz?'▶':'⏸';return}if(t.id=='sp'){spd=spd==1?2:spd==2?4:1;t.textContent=spd+'×';return}if(t.id=='mn2'){man=!man;t.classList.toggle('on',!!man);return}if(t.id=='tp'){pickGo();return}if(t.id=='close'){G.ph=='plan'?close():G.d==10?showInv():nextDay();return}
 if(t.id=='fin'){finish();return}if(t.id=='again'){mus('menu');$('#end').hidden=1;$('#menu').hidden=0;say('Escolha outro negócio!','w');return}
 if(G||t.closest('[data-a=biz]'))ev(e)});
const cvEl=$('#cv'),cvp=e=>{const r=cvEl.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return[(p.clientX-r.left)*720/r.width,(p.clientY-r.top)*580/r.height-60]};
const hitA=(x,y)=>{if(!G||over||tru)return null;
 for(let k=0;k<G.arr.length;k++){const bx=26+(k%3)*30,by=95+Math.floor(k/3)*42;if(Math.abs(x-bx)<16&&y>by&&y<by+36)return{t:'a',k}}
 for(let k=0;k<G.ret.length;k++){const bx=26+(k%3)*30;if(Math.abs(x-bx)<16&&y>222&&y<258)return{t:'r',k}}
 for(const it of G.items){const[sx,sy]=spot(it);if(x>sx-60&&x<sx+60&&y>sy-124&&y<sy+12)return{t:'s',i:it.i}}return null};
const act=(a,o)=>ev({target:{closest:()=>({dataset:{a,...o}})}});
function dropIt(d,x,y){const zn=(zx,zy)=>x>zx&&x<zx+50&&y>zy&&y<zy+40,k=String(d.k),inW=x>140&&x<590&&y<352;
 if(d.t=='a'){const a=G.arr[d.k];if(zn(8,262)&&!a.st)act('cf',{k});else if(zn(60,262))act('rj',{k});else if(inW)act(a.st?'ac':'nc',{k});else draw()}
 else if(d.t=='r'){if(zn(8,306))act('rb',{k});else if(zn(60,306))act('rd',{k});else draw()}
 else{const nz=x<280?3:x<420?2:1;if(inW&&nz!=G.items[d.i].z)act('zone',{i:String(d.i),z:String(nz)});else draw()}}
cvEl.addEventListener('touchstart',e=>{const[x,y]=cvp(e);if(hitA(x,y))e.preventDefault()},{passive:false});
cvEl.addEventListener('touchmove',e=>{if(dr)e.preventDefault()},{passive:false});
cvEl.addEventListener('pointerdown',e=>{const[x,y]=cvp(e);if(hl){const[sx,sy]=spot(hl);if(x>sx-60&&x<sx+60&&y>sy-124&&y<sy+12)pickGo();return}const h=hitA(x,y);if(h){dr={...h,x,y};try{cvEl.setPointerCapture(e.pointerId)}catch(_){}sfx('pop');draw()}});
cvEl.addEventListener('pointermove',e=>{if(dr){[dr.x,dr.y]=cvp(e);draw()}});
cvEl.addEventListener('pointerup',e=>{if(!dr)return;const d=dr,[x,y]=cvp(e);dr=null;dropIt(d,x,y)});
cvEl.addEventListener('pointercancel',()=>{dr=null;G&&draw()});
$('#bub').addEventListener('click',()=>$('#bub').classList.toggle('open'));
$('#stp').innerHTML=STG.map(s=>'<span>'+s+'</span>').join('');const tabs=$('#tabs');tabs.innerHTML=BZ.map((b,i)=>`<button data-a=biz data-b=${i}>${b.ic} ${b.n}</button>`).join('');
$('#biz').innerHTML='<p class=hint>Toque em um negócio para começar. Cada um tem 5 produtos, validades e demandas diferentes.</p>';
say('Oi! Escolha o seu negócio pra gente começar. ✨','w');mus('menu');$('#cv').height=580;setInterval(()=>{if(G&&!running&&!over&&!tru&&!$('#game').hidden){const[x,y]=pk([[560,300],[470,338],[330,338],[200,338],[90,300]]);walk(x,y);go()}},4500);
$('#skip').insertAdjacentHTML('afterend','<div id=ctl hidden><button class="btn sm2" id=pz title="Pausar">⏸</button> <button class="btn sm2" id=sp title="Velocidade">1×</button> <button class="btn sm2" id=mn2>🖐️ Eu separo</button> <button class="btn sm2" id=tp hidden>👆 Separar</button><div id=pl></div></div>');
})();
