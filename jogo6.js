function endmg(i){hold=0;OB=[];Q=[];clearInterval(window.mgT);$('#mg').className='';carry=0;reb.classList.remove('hc');T=null;lock=0;st.classList.remove('mgm');mgOn=0;$('#np').style.display='';$('#mg').style.display='none';aviso(i)}
function aviso(i){quiz(i,0)}
S.b=0;save();(()=>{$('#neg').innerHTML='<p style="margin:4px 0;font-weight:800">'+'3 níveis de desafio. Escolha o seu:</p>'+['🎓 Básico: Escola da Rebeca (aprenda do zero com exemplos do dia a dia, dicas e sem tempo)','👷 Médio: Estagiária (assuntos intermediários, com instrutor e tempo. Começa com R$ 300 e cada erro tira R$ 50: se zerar, recomeça do dia 1)','💼 Difícil: Contratada (nível de graduado em logística, só ordens da chefe e sem dicas. Começa com R$ 200 e cada erro tira R$ 50: se zerar, recomeça do dia 1)'].map((n,k)=>`<button class="btn" data-l="${k}"><img class="sl" alt="" src="assets/selo_${k}.webp"><span>${n}</span></button>`).join('');
document.querySelectorAll('#neg button').forEach(b=>b.onclick=()=>{S.lv=+b.dataset.l;if(!S.d.length)S.rs=[0,300,200][S.lv];save();$('#neg').innerHTML='<p><b>Nível '+['Básico','Médio','Difícil'][S.lv]+'</b></p>';$('#play').style.display='block';if(S.d.length){$('#play').textContent='Continuar';$('#ng').style.display='block'}})})();
$('#ng').onclick=()=>{S={i:0,d:[],rs:[0,300,200][S.lv==null?1:S.lv],st:0,er:0,t:0,mc:0,mw:0,c:[],x:{},b:0,lv:S.lv};save();($('#intro').remove(),$('#app').inert=false);room(0)};
const bst=()=>+(localStorage.getItem('erbest')||0);if(bst())$('#bs').textContent='Seu recorde: '+bst()+' / 1000';
document.addEventListener('keydown',e=>{if($('#intro')||e.target.tagName=='BUTTON')return;const m={ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0],ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1]}[e.key];if(m&&!lock&&!mgOn){e.preventDefault();go(P.x+m[0]*9,P.y+m[1]*12)}else if((e.key==' '||e.key=='Enter')&&!mgOn&&!lock&&$('#hot').style.display!='none'){e.preventDefault();$('#hot').onclick()}});
{const pn=$('#panel'),d=document.createElement('div');d.id='pmd';d.style.cssText='position:fixed;inset:0;background:#000b;z-index:2000;display:none';document.body.appendChild(d);new MutationObserver(()=>d.style.display=pn.classList.contains('pm')?'block':'none').observe(pn,{attributes:true,attributeFilter:['class']})}
requestAnimationFrame(loop);
/* acessibilidade: preferências, diálogo de configurações e pular mini-jogo */
(function(){
const LP=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:+v}catch(e){return d}},mq=q=>{try{return matchMedia(q).matches}catch(e){return false}};
let pBig=LP('erbig',0),pHc=LP('erhc',mq('(prefers-contrast: more)')?1:0),pRm=LP('errm',mq('(prefers-reduced-motion: reduce)')?1:0),pSr=LP('erssr',0);nar=LP('ernar',0);pNoT=LP('ernot',0);
function ap(){const c=document.body.classList;c.toggle('big',!!pBig);c.toggle('hc',!!pHc);c.toggle('rm',!!pRm);$('#sw0').checked=!!pSr;$('#sw3').checked=!!pBig;$('#sw4').checked=!!pHc;$('#sw5').checked=!!pRm;$('#sw6').checked=!!nar;$('#sw8').checked=!!pNoT}
$('#sw0').onchange=e=>{pSr=+e.target.checked;sv('erssr',pSr);if(pSr){setM(0);nar=0;sv('ernar',0);pRm=1;sv('errm',1);try{speechSynthesis.cancel()}catch(x){}}ap()};
$('#sw3').onchange=e=>{pBig=+e.target.checked;sv('erbig',pBig);ap()};
$('#sw4').onchange=e=>{pHc=+e.target.checked;sv('erhc',pHc);ap()};
$('#sw5').onchange=e=>{pRm=+e.target.checked;sv('errm',pRm);ap()};
$('#sw6').onchange=e=>{nar=+e.target.checked;sv('ernar',nar);if(nar)narr('Narração ligada.');else{try{speechSynthesis.cancel()}catch(x){}}};
$('#sw8').onchange=e=>{pNoT=+e.target.checked;sv('ernot',pNoT);window.pNoT=pNoT};
const cls=()=>{$('#cp').hidden=true;$('#cfg').focus()};
$('#cfg').onclick=()=>{snd();ap();$('#sk').style.display=mgOn?'block':'none';$('#cp').hidden=false;setTimeout(()=>$('#sw0').focus(),30)};
$('#acc').onclick=()=>$('#cfg').click();
$('#cx').onclick=cls;$('#cp').onclick=e=>{if(e.target.id=='cp')cls()};
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('#cp').hidden)cls()});
$('#sk').onclick=()=>{if(!mgOn)return;$('#cp').hidden=true;tks.forEach(clearTimeout);tks=[];say('Mini-jogo pulado, sem pontos.');endmg(S.i)};
$('#ds').onclick=()=>{cls();const intro=document.getElementById('intro');say(intro?'Liga da Logística: Elas. Um jogo de logística e estoque. Escolha o nível, entre os três níveis de desafio, e toque em Jogar.':'Setor: '+R[S.i].n+'. '+DS[S.i]+' A Rebeca é a personagem que você controla e uma colega do setor dá dicas.')};
$('#reb').setAttribute('role','img');$('#reb').setAttribute('aria-label','Rebeca, a personagem que você controla');
$('#app').inert=!!document.getElementById('intro');
new MutationObserver(()=>{const n=$('#neg');if(!n)return;if(n.querySelector('button')){const q=n.querySelector('p');if(q){q.tabIndex=-1;q.focus({preventScroll:true})}}else if($('#play')&&$('#play').style.display!='none'){say(n.textContent);$('#play').focus()}}).observe($('#neg'),{childList:true});
ap();
})();
new MutationObserver(()=>{reb.classList.toggle('hid',!!st.querySelector('.md2,.kbp'))}).observe(st,{childList:true,subtree:true});
