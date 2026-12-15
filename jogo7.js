/* jogo7.js — mini-jogos do nível MÉDIO (Estagiária). Carregado depois do jogo6.js. */
var MI=['planeje a compra: escolha o fornecedor que entrega a tempo pelo menor preço.','confira a nota fiscal linha por linha: confere, falta, sobra ou avaria.','defina o endereço de cada item pelo peso e pelo giro.','atenda os pedidos com o lote certo, respeitando a validade mínima da cliente.','defina a frequência da contagem cíclica de cada item pela classe ABC.','agrupe os pedidos que passam pelas mesmas prateleiras na mesma onda de separação.','encontre os erros do romaneio antes de liberar o caminhão.','calcule quanto de cada insumo falta para fechar o pedido da cliente.','monte o resultado do mês: margem bruta, lucro e margem líquida.'];
var MM={};
const CLN=['Ana','Lia','Eva'],cimg=n=>'<img alt="" src="assets/cliente_'+(CLN.indexOf(n)+1)+'.webp" style="height:44px;border-radius:10px">',brl=v=>'R$ '+v.toLocaleString('pt-BR');
const rowH=(t,c)=>'<div style="background:#ffffff18;border-radius:10px;padding:6px;text-align:left"><b>'+t+'</b><div class="pg '+c+'" style="margin-top:4px"></div></div>';
function mmx(i,sec,run){const M=$('#mg'),T_=(f,ms)=>tks.push(setTimeout(f,ms));
st.classList.add('mgm');mgOn=1;$('#np').style.display='none';$('#hot').style.display='none';M.style.display='block';M.className='';
let tt=window.pNoT?0:sec,rem=1,over=0;
const R_=n=>Math.floor(Math.random()*n),sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),
scr=(t,h,rule)=>{M.innerHTML='<div class="pw"><div class="pt">'+t+(tt?' · ⏱ <span id="xt">'+tt+'</span>s':'')+'</div>'+(rule?'<div class="ph">📋 '+rule+'</div>':'')+h+'</div>';say(t)},
err=m=>{S.er++;S.mw++;pen();bp(0);say(m);const e=M.querySelector('.pt');if(e){e.textContent='❌ '+m;e.style.background='#ff8a8a'}},
good=p=>{bp(1);S.rs+=p;S.mc++;hud()},
btn=(h,f,c)=>{const x=document.createElement('button');x.className='pk '+(c||'');x.innerHTML=h;x.onclick=()=>{if(over)return;f(x)};return x},
fin=()=>{over=1;clearInterval(window.mgT);M.querySelectorAll('button').forEach(b=>b.disabled=1);T_(()=>endmg(i),900)};
if(tt){clearInterval(window.mgT);window.mgT=setInterval(()=>{if(!mgOn)return clearInterval(window.mgT);if(hold)return;tt--;const e=document.getElementById('xt');if(e)e.textContent=tt;if(tt==10||tt==5)say('Faltam '+tt+' segundos');if(tt<=0){clearInterval(window.mgT);const n=Math.max(1,rem);S.er+=n;S.mw+=n;tout(n);endmg(i)}},1000)}
run({M,T_,R_,sh,scr,err,good,btn,fin,rm:n=>{rem=n}})}

/* Dia 1 · Compras: escolher o fornecedor que chega antes de o estoque acabar, pelo menor preço */
MM[0]=i=>mmx(i,90,({R_,sh,scr,err,good,btn,fin,rm})=>{const bz=BZ[bi()];let k=0;
const nx=()=>{if(k==3)return fin();rm(3-k);
const pr=sh([2,3,5,8,12]).slice(0,3).sort((a,b)=>a-b),u=3+R_(5),b=6+R_(5),hi=R_(2),cv=hi?pr[1]+R_(pr[2]-pr[1]):pr[0]+R_(pr[1]-pr[0]),ans=hi?1:0,pc=[b+4,b+2,b];
scr('Compras '+(k+1)+'/3 · '+bz[1+R_(4)],'<div>Você usa <b>'+u+'</b> por dia e tem <b>'+u*cv+'</b> em estoque.</div><div class="pg fo" style="grid-template-columns:1fr"></div>','Escolha o fornecedor mais barato entre os que entregam antes de o estoque acabar.');
sh([0,1,2]).forEach((j,p)=>M_(j,p));
function M_(j,p){$('#mg .fo').appendChild(btn('<b>Fornecedor '+'ABC'[p]+'</b><br>R$ '+pc[j]+' por un · entrega em '+pr[j]+' dias',()=>{if(j==ans){good(70);k++;return nx()}if(pr[j]>cv)return err('Entrega em '+pr[j]+' dias e o estoque dura só '+cv+': vai faltar produto.');err('Esse chega a tempo, mas existe um fornecedor mais barato que também chega.')}))}};nx()});

/* Dia 2 · Recebimento: conferir a nota fiscal linha por linha */
MM[1]=i=>mmx(i,100,({M,R_,sh,scr,err,good,btn,fin,rm})=>{const bz=BZ[bi()],rows=sh(['Confere','Falta','Sobra','Avaria']).map((t,j)=>{const nf=[20,30,40,50][R_(4)],d=2+R_(4);return{n:bz[1+j],nf,t,ch:t=='Falta'?nf-d:t=='Sobra'?nf+d:nf,av:t=='Avaria'?d:0}});let done=0;rm(4);
scr('Conferência da nota fiscal',rows.map((r,j)=>rowH(r.n+' · NF '+r.nf+' · chegou '+r.ch+(r.av?' · '+r.av+' amassadas ou molhadas':''),'r'+j)).join(''),'Compare a nota com a carga. Se a quantidade bate mas há caixas danificadas, é avaria.');
rows.forEach((r,j)=>{const g=M.querySelector('.r'+j);g.style.gridTemplateColumns='repeat(4,1fr)';['Confere','Falta','Sobra','Avaria'].forEach(t=>g.appendChild(btn(t,x=>{if(t!=r.t)return err(r.n+': não é '+t.toLowerCase()+'. Compare a nota com a carga.');g.querySelectorAll('button').forEach(b=>b.disabled=1);x.classList.add('ok');good(40);rm(4-++done);if(done==4)fin()})))})});

/* Dia 3 · Armazenagem: endereço (rua e nível) pelo peso e pelo giro */
MM[2]=i=>mmx(i,100,({M,R_,sh,scr,err,good,btn,fin,rm})=>{const bz=BZ[bi()],kg=sh([2,4,6,9,12,16,22,28]).slice(0,4),gi=sh(['A','B','C','A']),IT=[1,2,3,4].map((n,j)=>({n:bz[n],kg:kg[j],g:gi[j]})),nvl=k=>k>=20?1:k<=5?3:2;let k=0;
const nx=()=>{if(k==4)return fin();rm(4-k);const it=IT[k];let sn=0,sr=0;
scr('Endereçar '+(k+1)+'/4 · '+it.n,'<div class="pbig">📦 '+it.kg+' kg · giro '+it.g+'</div><div class="pg nv"></div><div class="pg rr"></div>','Nível: 20 kg ou mais = N1 (baixo) · até 5 kg = N3 (alto) · o resto N2. Giro A = R1 (perto da saída), B = R2, C = R3 (fundo).');
const nv=M.querySelector('.nv'),rr=M.querySelector('.rr'),chk=()=>{if(!sn||!sr)return;if(sn==nvl(it.kg)&&sr==1+'ABC'.indexOf(it.g)){good(60);k++;return nx()}err(sn!=nvl(it.kg)?'O nível não combina com o peso.':'A rua não combina com o giro.');sn=sr=0;M.querySelectorAll('.nv .ok,.rr .ok').forEach(b=>b.classList.remove('ok'))},
mk=(g,L,set)=>L.forEach((t,j)=>g.appendChild(btn(t,x=>{g.querySelectorAll('.ok').forEach(b=>b.classList.remove('ok'));x.classList.add('ok');set(j+1);chk()})));
mk(nv,['N1 baixo','N2 meio','N3 alto'],v=>sn=v);mk(rr,['R1 saída','R2','R3 fundo'],v=>sr=v)};nx()});

/* Dia 4 · Câmara: FEFO respeitando a validade mínima que a cliente exige */
MM[3]=i=>mmx(i,90,({M,R_,sh,scr,err,good,btn,fin,rm})=>{const bz=BZ[bi()],CL=sh(CLN);let k=0;
const nx=()=>{if(k==3)return fin();rm(3-k);const L=sh([2,4,9,14,21,28,35,60]).slice(0,4).sort((a,b)=>a-b),j=R_(3),req=L[j]+1+R_(L[j+1]-L[j]),ans=L[j+1],cn=CL[k];
scr('Pedido '+(k+1)+'/3 · '+bz[1+R_(4)],'<div style="display:flex;gap:8px;align-items:center;justify-content:center">'+cimg(cn)+'<span>Pedido da <b>'+cn+'</b>: validade mínima de <b>'+req+' dias</b></span></div><div class="pg lt" style="grid-template-columns:repeat(2,1fr)"></div>','FEFO: sai primeiro o que vence primeiro, mas só entre os lotes que atendem a validade que a cliente pediu.');
sh(L).forEach((d,p)=>M.querySelector('.lt').appendChild(btn('<b>Lote '+'ABCD'[p]+'</b><br><small>vence em '+d+' dias</small>',()=>{if(d==ans){good(70);k++;return nx()}if(d<req)return err('Esse lote vence antes do prazo que a '+cn+' exige.');err('Esse serve, mas o FEFO manda enviar o que vence primeiro entre os que atendem.')})))};nx()});

/* Dia 5 · Inventário: frequência da contagem cíclica pela classe ABC */
MM[4]=i=>mmx(i,100,({M,scr,err,good,btn,fin,rm})=>{const bz=BZ[bi()],V=[[bz[1],5000,0],[bz[2],3000,0],[bz[3],1000,1],[bz[4],600,2],['embalagens',400,2]];let done=0;rm(5);
scr('Contagem cíclica','<div>Vendas do mês: <b>R$ 10.000</b></div>'+V.map((v,j)=>rowH(v[0]+' · '+brl(v[1]),'r'+j)).join(''),'Some do maior para o menor: A = até 80% do total · B = até 95% · C = o resto. A conta toda semana, B todo mês, C todo trimestre.');
V.forEach((v,j)=>{const g=M.querySelector('.r'+j);['Semanal','Mensal','Trimestral'].forEach((t,f)=>g.appendChild(btn(t,x=>{if(f!=v[2])return err(v[0]+': confira a soma acumulada das vendas.');g.querySelectorAll('button').forEach(b=>b.disabled=1);x.classList.add('ok');good(40);rm(5-++done);if(done==5)fin()})))})});

/* Dia 6 · Separação: agrupar pedidos na mesma onda (picking em lote) */
MM[5]=i=>mmx(i,100,({M,sh,scr,err,good,btn,fin,rm})=>{const RD=[[['A',[1,2]],['B',[2,3]],['C',[4,5]]],[['A',[1,4,5]],['B',[2,3]],['C',[4,5]]],[['A',[2,3,5]],['B',[1,5]],['C',[2,3]]]],ov=(a,b)=>a[1].filter(x=>b[1].includes(x)).length;let k=0;
const nx=()=>{if(k==3)return fin();rm(3-k);const O=sh(RD[k]),best=Math.max(ov(O[0],O[1]),ov(O[0],O[2]),ov(O[1],O[2]));let sel=[];
scr('Onda '+(k+1)+'/3 · escolha 2 pedidos','<div class="pg od" style="grid-template-columns:1fr"></div>','Onda = pedidos separados juntos numa só passada. Agrupe os dois que passam por mais prateleiras em comum.');
O.forEach(o=>M.querySelector('.od').appendChild(btn('<b>Pedido '+o[0]+'</b><br>prateleiras '+o[1].map(x=>'R'+x).join(' · '),x=>{if(sel.some(s=>s[0]==o)){sel=sel.filter(s=>s[0]!=o);return x.classList.remove('ok')}sel.push([o,x]);x.classList.add('ok');if(sel.length<2)return;const n=ov(sel[0][0],sel[1][0]);if(n==best){good(80);k++;return nx()}err('Esses dois têm só '+n+' prateleira(s) em comum. Procure a dupla com mais.');sel.forEach(s=>s[1].classList.remove('ok'));sel=[]})))};nx()});

/* Dia 7 · Expedição: achar os erros do romaneio antes de liberar o caminhão */
MM[6]=i=>mmx(i,100,({M,sh,scr,err,good,btn,fin,rm})=>{const BAD=['NF: 40 caixas · carga conferida: 36 caixas','Etiqueta: destino Campinas · entrega prevista em Santos','Peso da carga: 920 kg · capacidade do caminhão: 800 kg','Lacre do baú não consta no romaneio'],GOOD=['Placa do caminhão confere com o romaneio','Última entrega carregada primeiro','Etiquetas conferem com o endereço','Motorista conferiu a nota de saída','Carga amarrada e baú fechado'],B=sh(BAD);let k=0;
const nx=()=>{if(k==2)return fin();rm(2-k);const L=sh(B.slice(k*2,k*2+2).map(t=>[t,1]).concat(sh(GOOD).slice(0,4).map(t=>[t,0]))),fl=new Set();
scr('Romaneio '+(k+1)+'/2 · marque os erros','<div class="pg rm" style="grid-template-columns:1fr"></div>','Toque nas linhas com problema e depois em Liberar. Cada romaneio tem 2 erros.');
const g=M.querySelector('.rm');L.forEach((l,j)=>g.appendChild(btn(l[0],x=>{if(fl.has(j)){fl.delete(j);x.style.background=''}else{fl.add(j);x.style.background='#c0392b'}})));
M.querySelector('.pw').appendChild(btn('Liberar caminhão',()=>{const wrong=[...fl].some(j=>!L[j][1]),all=L.every((l,j)=>!l[1]||fl.has(j));if(wrong)return err('Uma linha marcada está correta. Confira de novo.');if(!all)return err('Ainda há erro no romaneio.');good(100);k++;nx()},'ok'))};nx()});

/* Dia 8 · Produção: quanto falta de insumo para fechar o pedido da cliente */
MM[7]=i=>mmx(i,100,({R_,sh,scr,err,good,btn,fin,rm})=>{const D=PD[bi()],IN=sh(D.kit.map(x=>x[0])).slice(0,3),CL=sh(CLN);let k=0;
const nx=()=>{if(k==3)return fin();rm(3-k);const q=[2,3,4][R_(3)],n=[10,12,15,20][R_(4)],nd=q*n,f=[5,10,15][R_(3)],s=nd-f,cn=CL[k];
scr('Produção '+(k+1)+'/3 · '+IN[k],'<div style="display:flex;gap:8px;align-items:center;justify-content:center">'+cimg(cn)+'<span>Pedido da <b>'+cn+'</b>: <b>'+n+'</b> × '+D.p+'</span></div><div>Cada unidade leva <b>'+q+'</b> de '+IN[k]+'. No estoque há <b>'+s+'</b>. Quanto comprar?</div><div class="pg cp"></div>','Quantidade de insumo = unidades × consumo por unidade. Compre só a diferença para o que já tem.');
sh([f,nd,nd+f]).forEach(v=>$('#mg .cp').appendChild(btn(''+v,()=>{if(v==f){good(80);k++;return nx()}err(v==nd?'Esse é o total do pedido: falta descontar o que já está no estoque.':'Total do pedido menos o estoque é o que falta comprar.')})))};nx()});

/* Dia 9 · Resultado: margem bruta, lucro e margem líquida do mês */
MM[8]=i=>mmx(i,100,({R_,sh,scr,err,good,btn,fin,rm})=>{const r=[10000,12000,15000,20000][R_(4)],c=[55,60,65][R_(3)],d=[10,15][R_(2)],cm=r*c/100,ds=r*d/100,mb=r-cm,lu=mb-ds,ml=100-c-d,
Q=[['Qual é a margem bruta?',[mb,cm,lu],mb,brl],['Qual é o lucro do mês?',[lu,mb,r-ds],lu,brl],['Qual é a margem líquida?',[ml,100-c,c+d],ml,v=>v+'%']];let k=0;
const nx=()=>{if(k==3)return fin();rm(3-k);const q=Q[k];
scr('Resultado '+(k+1)+'/3','<div>Receita <b>'+brl(r)+'</b> · custo dos produtos <b>'+brl(cm)+'</b> · despesas <b>'+brl(ds)+'</b></div><div class="pbig" style="font-size:16px">'+q[0]+'</div><div class="pg rs"></div>','Margem bruta = receita − custo. Lucro = margem bruta − despesas. Margem líquida = lucro ÷ receita.');
sh(q[1]).forEach(v=>$('#mg .rs').appendChild(btn(q[3](v),()=>{if(v==q[2]){good(80);k++;return nx()}err('Refaça a conta: confira o que entra e o que sai.')})))};nx()});
