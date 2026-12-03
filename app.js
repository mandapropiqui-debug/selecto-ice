'use strict';
/* ===== DADOS (mapeamentos no topo, testados para todas as combinações) ===== */
const LINKS={
  delivery:'https://wa.me/message/NPABZ2TC5NJJA1',
  ifood:'https://www.ifood.com.br/delivery/fortaleza-ce/selecto-ice-dionisio-torres/4bfc865f-5635-4aeb-b4b0-bed136417703',
  mkt:'https://wa.me/5585981544404',
  fortaleza:'https://wa.me/5585981517071',
  ma:'https://wa.me/5598981747148',
  mossoro:'https://wa.me/5584998378385',
  site:'https://selectoice.com.br/'
};
const TONES={
  choc:{a:'#c9946f',b:'#8a5a40',t:'#fbf3e4',c:'#6b4331'},
  mor:{a:'#ffe0de',b:'#fa9e9f',t:'#2b2220',c:'#fa9e9f'},
  pis:{a:'#e0ecdd',b:'#a3c0a5',t:'#2b2220',c:'#769478'},
  dl:{a:'#ffe7bd',b:'#f7be77',t:'#2b2220',c:'#f7be77'}
};
const QUIZ=[
 {q:['Qual é o seu','momento?'],o:[
  {t:'Tarde de calor',ic:'sun',s:{fr:2,it:1}},
  {t:'Depois do almoço',ic:'fork-knife',s:{it:2,br:1}},
  {t:'Noite no sofá',ic:'moon',s:{po:2,it:1}},
  {t:'Festa ou encontro',ic:'confetti',s:{po:1,br:1,it:1}}]},
 {q:['O que vem','primeiro?'],o:[
  {t:'Chocolate e doce de leite',ic:'heart',s:{it:3,po:1}},
  {t:'Fruta de verdade',ic:'sparkle',s:{fr:3}},
  {t:'Sabor de casa: tapioca, rapadura',ic:'cooking-pot',s:{br:3}},
  {t:'Algo da linha Diet',ic:'snowflake',s:{di:3}}]},
 {q:['Como você','toma?'],o:[
  {t:'De palito, na mão',ic:'ice-cream',s:{it:1,br:1,fr:1,di:1}},
  {t:'De colher, no pote',ic:'cake',s:{po:3}},
  {t:'Dividindo com a turma',ic:'users',s:{po:2,fr:1}},
  {t:'Com um café',ic:'coffee',s:{it:2,br:1}}]},
 {q:['Qual','doçura?'],o:[
  {t:'Bem cremosa',ic:'cake',s:{it:2,po:2}},
  {t:'Refrescante',ic:'snowflake',s:{fr:3}},
  {t:'Com cara de Brasil',ic:'sparkle',s:{br:3}},
  {t:'Prefiro a linha Diet',ic:'lightning',s:{di:3}}]}
];
const TIE=['it','br','fr','po','di'];
const RESULT={
  it:{nome:'Linha Italiana',sab:'Chocolate Belga',img:'i-belga',txt:'Picolés cremosos: Café, Cappuccino, Chocolate Belga, Doce de Leite, Iogurte Mel e Granola, Leite Ninho e Pistache.'},
  br:{nome:'Sabores do Brasil',sab:'Queijo com Goiabada',img:'i-queijo',txt:'Castanha, Queijo com Goiabada, Rapadura com Coco e Tapioca.'},
  fr:{nome:'Frutas',sab:'Maracujá',img:'maracuja',txt:'De Abacate a Uva, picolés de fruta para o calor do Ceará.'},
  po:{nome:'Sorvetes de pote',sab:'Doce de Leite',img:'p-dl',txt:'Potes de 400 g para dividir, em cinco sabores.'},
  di:{nome:'Linha Diet',sab:'Açaí com Banana',img:'s-gem',txt:'Açaí com Banana, Banana, Castanha, Coco e Morango. Veja o rótulo de cada um.'}
};
const LINES=[
 {id:'it',nome:'Linha Italiana',sub:'Picolés cremosos de inspiração italiana.',sab:[
  {n:'Café',k:72,img:'i-cafe'},{n:'Cappuccino',k:79,img:'i-capp'},{n:'Chocolate Belga',k:112,img:'i-belga'},{n:'Doce de Leite',k:100,img:'i-dl'},
  {n:'Iogurte Mel e Granola',k:98,img:'i-iog'},{n:'Leite Ninho',k:124,img:'i-ninho'},{n:'Pistache',k:109,img:'i-pist'}]},
 {id:'br',nome:'Sabores do Brasil',sub:'Sabores de casa em forma de picolé.',sab:[
  {n:'Castanha',k:158,img:'castanha'},{n:'Queijo com Goiabada',k:119,img:'i-queijo'},{n:'Rapadura com Coco',k:114,img:'rapadura'},{n:'Tapioca',k:125,img:'tapioca'}]},
 {id:'di',nome:'Diet',sub:'Cinco sabores na linha Diet. Consulte o rótulo.',sab:[{n:'Açaí com Banana',k:123,img:'s-gem',cover:1}],nomes:[['Banana',52],['Castanha',144],['Coco',94],['Morango',34]]},
 {id:'fr',nome:'Frutas',sub:'Picolés de fruta, do Abacate à Uva.',sab:[
  {n:'Abacate',k:81,img:'abacate'},{n:'Abacaxi',k:53,img:'abacaxi'},{n:'Banana',k:76,img:'banana'},{n:'Coco',k:128,img:'coco'},
  {n:'Manga',k:53,img:'manga'},{n:'Maracujá',k:81,img:'maracuja'},{n:'Morango',k:62,img:'morango'},{n:'Uva',k:46,img:'uva'}],
  nomes:[['Açaí',77],['Acerola',60],['Cajá',56],['Caju',43],['Cupuaçu',69],['Goiaba',64],['Graviola',64],['Kiwi',64],['Limão Siciliano',60]]},
 {id:'po',nome:'Sorvetes de pote',sub:'Potes de 400 g (iFood). Sem kcal listada aqui.',pote:1,sab:[
  {n:'Chocolate Belga',img:'p-belga'},{n:'Doce de Leite',img:'p-dl'},{n:'Iogurte de Morango',img:'p-mor'},{n:'Leite Ninho',img:'p-ninho'},{n:'Pistache',img:'p-pist'}]}
];
const POTS=[
 {id:'belga',n:'Chocolate Belga',img:'p-belga'},{id:'dl',n:'Doce de Leite',img:'p-dl'},{id:'mor',n:'Iogurte de Morango',img:'p-mor'},
 {id:'ninho',n:'Leite Ninho',img:'p-ninho'},{id:'pist',n:'Pistache',img:'p-pist'}];
const POT_MAX=10;
const B2B={
 tipos:[{id:'rest',t:'Restaurante',f:'tenho um restaurante'},{id:'event',t:'Buffet e eventos',f:'tenho um buffet ou evento'},{id:'cafe',t:'Cafeteria ou hotel',f:'tenho uma cafeteria ou hotel'},{id:'rev',t:'Revenda',f:'quero ser revenda'}],
 linhas:['Linha Italiana','Sabores do Brasil','Frutas','Potes de 400 g'],
 cidades:['Fortaleza','Maranhão','Mossoró']
};
const SPEECH={
 's-inicio':['Bora pedir um Selecto?','Gostoso, cremoso, cearense!','Toque no iFood!'],
 's-quiz':['Qual será a sua vontade?','São só quatro perguntas.'],
 's-linhas':['Cada balcão tem seu jeito.','Já viu a Linha Italiana?'],
 's-loja':['Monte sua lista e peça!','A mensagem já vai pronta.'],
 's-b2b':['Tem evento? Fala com a gente.','Restaurante também!'],
 's-onde':['Fortaleza, Maranhão e Mossoró.','Tem Selecto perto de você.'],
 's-faq':['Pergunta aí!','Toque numa pergunta.'],
 's-contato':['Vem falar com a gente!','Obrigado pela visita!']
};
const FAQS=[
 ['Onde fica a Selecto Ice?','A Selecto Ice é de Fortaleza, no Ceará. O endereço no site é Rua Marechal Napion, 381, Barra do Ceará. Para lojas e horários, chame no WhatsApp.'],
 ['Como faço meu pedido?','Pelo iFood, na loja Selecto Ice Dionísio Torres, ou pelo WhatsApp de Entregas e Eventos. Os dois botões estão no topo desta página.'],
 ['Quais linhas a Selecto tem?','Linha Italiana, Sabores do Brasil, Diet, Frutas e sorvetes de pote. Toque em Linhas no menu para ver os sabores.'],
 ['Tem sorvete de pote?','Tem. No site: Chocolate Belga, Doce de Leite, Iogurte de Morango, Leite Ninho e Pistache. No iFood o pote é de 400 g.'],
 ['Atendem restaurantes e eventos?','Sim. Use Entregas e Eventos ou Marketing e parcerias, ou monte o recado na seção Na sua mesa, no seu evento.'],
 ['Tem revenda fora de Fortaleza?','Há contato de revenda no Maranhão e em Mossoró, no Rio Grande do Norte. Os botões estão no topo e na seção Onde.'],
 ['Onde vejo a informação nutricional?','Conforme o rótulo de cada produto. O site também traz os valores por porção. Para alergias e restrições, o rótulo é a referência.']
];
const MAPPOINTS=[
 {id:'ce',nome:'Fortaleza (CE)',sub:'Fábrica e atendimento.',img:'mulher',btn:[['WhatsApp Fortaleza',LINKS.fortaleza,'whatsapp_fortaleza']]},
 {id:'ma',nome:'Maranhão',sub:'Contato de revenda.',img:'ma',btn:[['Quero revender',LINKS.ma,'whatsapp_maranhao']]},
 {id:'rn',nome:'Mossoró (RN)',sub:'Contato de revenda.',img:'rn',btn:[['Quero revender',LINKS.mossoro+'?text='+encodeURIComponent('Olá, acessei seu WhatsLink'),'whatsapp_mossoro']]}
];

/* ===== FUNÇÕES PURAS (testáveis) ===== */
function pickLine(ans){
  const sc={it:0,br:0,fr:0,po:0,di:0};
  ans.forEach((a,qi)=>{const s=QUIZ[qi].o[a].s;for(const k in s)sc[k]+=s[k]});
  let best=TIE[0];
  TIE.forEach(k=>{if(sc[k]>sc[best])best=k});
  return best;
}
function buildPotMsg(counts){
  const parts=POTS.filter(p=>counts[p.id]>0).map(p=>counts[p.id]+' x '+p.n);
  const tot=POTS.reduce((a,p)=>a+(counts[p.id]||0),0);
  if(!tot)return '';
  return 'Olá, Selecto Ice! Quero montar meu pedido de potes de 400 g:\n'+parts.join('\n')+'\nTotal: '+tot+(tot>1?' potes':' pote')+'.\nPedido feito pelo biolink.';
}
function b2bRoute(tipo,cid){
  if(tipo==='rev'){
    if(cid==='Maranhão')return{url:LINKS.ma,txt:true,canal:'whatsapp_maranhao',lab:'WhatsApp do Maranhão'};
    if(cid==='Mossoró')return{url:LINKS.mossoro,txt:true,canal:'whatsapp_mossoro',lab:'WhatsApp de Mossoró'};
    return{url:LINKS.mkt,txt:true,canal:'whatsapp_marketing',lab:'Marketing e parcerias'};
  }
  if(tipo==='event')return{url:LINKS.delivery,txt:false,canal:'whatsapp_delivery',lab:'Entregas e Eventos'};
  return{url:LINKS.mkt,txt:true,canal:'whatsapp_marketing',lab:'Marketing e parcerias'};
}
function b2bMsg(tipo,linhas,cid){
  const t=B2B.tipos.find(x=>x.id===tipo);
  if(!t)return '';
  const l=linhas.length?linhas.join(', '):'conhecer as linhas';
  return 'Olá, Selecto Ice! Eu '+t.f+' em '+(cid||'minha cidade')+' e quero falar sobre: '+l+'.\nPedido feito pelo biolink.';
}
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ico(n){return '<svg class="i"><use href="#i-'+n+'"/></svg>'}
function track(name,p){
  p=p||{};window.__events=window.__events||[];window.__events.push({name,p});
  (window.dataLayer=window.dataLayer||[]).push(Object.assign({event:name},p));
  try{if(window.fbq)fbq('trackCustom',name,p);if(window.gtag)gtag('event',name,p)}catch(e){}
}
function utm(u){try{const x=new URL(u);x.searchParams.set('utm_source','biolink');x.searchParams.set('utm_medium','instagram');x.searchParams.set('utm_campaign','selecto');return x.toString()}catch(e){return u}}
function copy(t){try{if(navigator.clipboard)return navigator.clipboard.writeText(t).catch(()=>{})}catch(e){}}
function img(n,w,h,alt){return '<img src="img/'+n+'.webp" width="'+(w||480)+'" height="'+(h||480)+'" alt="'+(alt||'')+'">'}

/* ===== LINKS: UTMs e rastreio ===== */
$$('a[data-utm]').forEach(a=>a.href=utm(a.href));
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-ev]');
  if(a)track(a.dataset.ev,{praca:a.dataset.praca||''});
  const g=e.target.closest('[data-go]');
  if(g){const t=document.getElementById(g.dataset.go);if(t)t.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'})}
  const b=e.target.closest('.btn');
  if(b&&!REDUCED){const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,i=document.createElement('span');i.className='rip';i.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';b.appendChild(i);setTimeout(()=>i.remove(),700)}
});

/* ===== ABERTURA: A CORTINA DE LISTRAS ===== */
const cort=$('#cortina'),curt=$('#curt'),spat=$('#spat'),creme=$('#creme'),hint=$('#hint'),bar3=$('#bar3');
const COLS=['#c48f70','#f7be77','#817c93','#769478','#fa9e9f'],NC=10;
COLS.concat(COLS).forEach(c=>{const i=document.createElement('i');i.className='col';i.style.setProperty('--cc',c);curt.appendChild(i)});
const cols=[...curt.children];
let stage=1,px=0,sy=window.innerHeight*.5,down=false,moved=0,sx0=0,idle=null,swp=null,opened=false;
function armIdle(ms,fn){clearTimeout(idle);bar3.style.transition='none';bar3.style.transform='scaleX(0)';void bar3.offsetWidth;bar3.style.transition='transform '+ms+'ms linear';bar3.style.transform='scaleX(1)';idle=setTimeout(fn,ms)}
function upd(){
  const W=innerWidth,cw=W/NC;
  cols.forEach((c,i)=>{const f=clamp((px-i*cw)/(cw*1.15),0,1);c.style.transform='scaleX('+(1-f)+') skewY('+(f*(i%2?-4:4))+'deg)'});
  const vx=Math.max(px,W*.1);
  spat.style.transform='translate('+vx+'px,'+sy+'px) rotate(-4deg)';
  creme.style.left=px+'px';creme.classList.toggle('on',px>8&&px<W);
  if(px>=W*.96&&stage===1)finishSweep();
}
function autoSweep(){
  if(stage!==1||swp)return;
  const W=innerWidth,from=px,t0=performance.now(),d=REDUCED?10:1100*(1-from/W)+200;
  hint.style.opacity=0;
  (function f(n){const k=clamp((n-t0)/d,0,1),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;px=from+(W*1.05-from)*e;sy=innerHeight*(.5+Math.sin(k*6)*.12);upd();if(k<1&&stage===1)swp=requestAnimationFrame(f);else{swp=null}})(t0);
}
function finishSweep(){
  if(stage!==1)return;stage=2;cort.classList.add('stage2');hint.style.opacity=0;creme.classList.remove('on');
  spat.style.transition='transform .6s ease-in,opacity .6s';spat.style.opacity=0;
  cols.forEach(c=>c.style.transform='scaleX(0)');curt.classList.add('gone');setTimeout(()=>{spat.style.display='none'},700);
  armIdle(3500,()=>choose('dl'));
}
cort.addEventListener('pointerdown',e=>{
  if(stage!==1||e.target.closest('.skip'))return;
  down=true;moved=0;sx0=e.clientX;cort.setPointerCapture(e.pointerId);armIdle(3500,autoSweep);hint.style.opacity=0;
});
cort.addEventListener('pointermove',e=>{
  if(!down||stage!==1)return;
  moved=Math.max(moved,Math.abs(e.clientX-sx0));px=Math.max(px,e.clientX);sy=clamp(e.clientY,innerHeight*.2,innerHeight*.8);upd();
});
cort.addEventListener('pointerup',()=>{
  if(!down)return;down=false;
  if(stage===1){if(moved<12||px>innerWidth*.55)autoSweep();else armIdle(3500,autoSweep)}
});
upd();armIdle(3500,autoSweep);
$$('.fb').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.t)));
$('#skip').addEventListener('click',()=>openSite('dl',true));
function choose(t){
  if(stage>=3)return;stage=3;clearTimeout(idle);bar3.style.opacity=0;
  const T=TONES[t]||TONES.dl,fall=$('#fall');
  fall.style.setProperty('--fc',T.c);fall.classList.add('on');$('#scoop').style.setProperty('--fc',T.c);
  const d=REDUCED?50:2500;
  setTimeout(()=>{const w=$('#wipe');w.style.setProperty('--wc',T.b);w.classList.add('go')},REDUCED?0:2700);
  setTimeout(()=>openSite(t),REDUCED?60:3350);
}
function setTone(t){
  const T=TONES[t]||TONES.dl,h=$('#s-inicio');
  h.style.setProperty('--ha',T.a);h.style.setProperty('--hb',T.b);h.style.setProperty('--ht',T.t);
  document.body.dataset.tone=t;
  const dark=t==='choc';
  $$('.s-hero .btn.mel,.s-hero .btn.mor').forEach(b=>b.classList.toggle('dk',dark));
}
function openSite(t,fast){
  if(opened)return;opened=true;clearTimeout(idle);
  setTone(t);document.body.classList.remove('lock');scrollTo(0,0);
  cort.classList.add('out');setTimeout(()=>cort.remove(),800);
  $('#menu').classList.add('show');
  initReveal();movePill();setTimeout(()=>{const s=$('#sealdraw');if(s)s.classList.add('draw')},fast?150:350);track('abertura_concluida',{tom:t,direto:!!fast});
}

/* ===== ENTRADAS (5 tipos) e títulos palavra a palavra ===== */
$$('.words').forEach(el=>{
  let n=0;
  $$(':scope > *',el).forEach(c=>{
    const txt=c.textContent.trim().split(/\s+/);c.innerHTML=txt.map(w=>'<span class="w" style="--i:'+(n++)+'">'+w+'</span>').join(' ');
  });
});
function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  $$('[data-a],.words').forEach(el=>io.observe(el));
}

/* ===== MENU: acende por seção + progresso ===== */
const secs=$$('main .sec'),mbtn=$$('#menu button');
function movePill(){const b=mbtn.find(x=>x.dataset.go===cur),p=$('#mpill');if(!b||!p)return;p.style.width=b.offsetWidth+'px';p.style.transform='translateX('+b.offsetLeft+'px)'}
addEventListener('resize',movePill);
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=e.target.id;mbtn.forEach(b=>b.classList.toggle('on',b.dataset.go===cur));movePill()}}),{rootMargin:'-45% 0px -50% 0px'});
let cur='s-inicio';secs.forEach(s=>spy.observe(s));
const mbar=$('#mbar');let tick=false;
function onScroll(){if(tick)return;tick=true;requestAnimationFrame(()=>{
  const m=document.documentElement.scrollHeight-innerHeight;mbar.style.transform='scaleX('+clamp(scrollY/m,0,1)+')';
  const r=$('#route'),s=$('#s-onde');if(r&&s){const b=s.getBoundingClientRect(),p=clamp((innerHeight*.75-b.top)/(innerHeight*.9),0,1),L=r.getTotalLength();r.style.setProperty('--len',L);r.style.strokeDasharray=L;r.style.strokeDashoffset=L*(1-p)}
  $$('.bg .stp').forEach(()=>{});tick=false})}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ===== FAIXA DE FOTOS (duas fileiras) ===== */
(function(){
  const A=['s-cap','s-aqu','s-pei','s-ari','s-tou','s-gem','s-can','s-leo','s-vir','s-lib','s-esc','brownie'],B=['goiabada','tapioca-f','rapadura-f','queijo-f','coco-f','agora','pinta','scoop','prato','maos','taca','mulher'];
  const row=a=>a.concat(a).map(n=>img(n,150,150,'')).join('');
  const ra=$('#rowA'),rb=$('#rowB');if(ra){ra.innerHTML=row(A);rb.innerHTML=row(B)}
})();

/* ===== LOJA: lista por unidade -> WhatsApp ===== */
/* Disponibilidade por unidade: padrão = catálogo inteiro em todas. Ajustar aqui quando o cliente confirmar (lista de ids a ocultar). */
const UNITS=[
 {id:'ce',nome:'Fortaleza',hide:[],canais:[
  {id:'wa',lab:'WhatsApp Fortaleza',url:LINKS.fortaleza,txt:true,ev:'whatsapp_fortaleza'},
  {id:'del',lab:'Entregas e Eventos',url:LINKS.delivery,txt:false,ev:'delivery_click'},
  {id:'ifood',lab:'iFood',url:LINKS.ifood,txt:false,ev:'ifood_click'}]},
 {id:'ma',nome:'Maranhão',hide:[],canais:[{id:'wa',lab:'WhatsApp Maranhão',url:LINKS.ma,txt:true,ev:'whatsapp_maranhao'}]},
 {id:'rn',nome:'Mossoró (RN)',hide:[],canais:[{id:'wa',lab:'WhatsApp Mossoró',url:LINKS.mossoro,txt:true,ev:'whatsapp_mossoro'}]}
];
const CATALOG=[];
LINES.forEach(L=>{
  const all=L.sab.map(s=>({n:s.n,k:s.k,img:s.img})).concat((L.nomes||[]).map(n=>({n:n[0],k:n[1]})));
  all.forEach(s=>CATALOG.push({id:L.id+':'+s.n,line:L.id,ln:L.nome,n:s.n,k:s.k,img:s.img,unit:L.pote?'pote de 400 g':'picolé'}));
});
function buildStoreMsg(unit,cart,ex){ex=ex||{};
  const U=UNITS.find(u=>u.id===unit);
  const items=CATALOG.filter(c=>cart[c.id]>0);
  if(!items.length)return '';
  const out=['Olá, Selecto Ice '+U.nome+'! Quero pedir:'];
  LINES.forEach(L=>{
    const it=items.filter(c=>c.line===L.id);
    if(it.length)out.push(L.nome+': '+it.map(c=>cart[c.id]+' x '+c.n).join(', '));
  });
  const tot=items.reduce((a,c)=>a+cart[c.id],0);
  out.push('Total: '+tot+(tot>1?' itens':' item')+'.');
  if(ex.nome)out.push('Nome: '+ex.nome);
  if(ex.obs)out.push('Obs: '+ex.obs);
  out.push('Pedido feito pelo biolink.');
  return out.join('\n');
}
function storeVisible(unit){const U=UNITS.find(u=>u.id===unit);return CATALOG.filter(c=>!U.hide.includes(c.id))}
(function(){
  const un=$('#l-unit'),tabs=$('#l-tabs'),grid=$('#l-grid'),cartb=$('#cartb'),sheet=$('#sheet'),pu=$('#p-unit'),pc=$('#p-chan'),pcw=$('#p-chwrap'),pit=$('#p-items'),
    send=$('#psend'),sub=$('#psub'),toast=$('#ptoast'),nome=$('#p-nome'),obs=$('#p-obs');
  const cart={};let unit='ce',chan='wa',line='it';
  const U=()=>UNITS.find(u=>u.id===unit),C=()=>U().canais.find(c=>c.id===chan)||U().canais[0];
  const total=()=>Object.values(cart).reduce((a,b)=>a+b,0);
  const byId=id=>CATALOG.find(c=>c.id===id);
  const seg=()=>UNITS.map(u=>'<button type="button" class="'+(u.id===unit?'on':'')+'" data-v="'+u.id+'">'+u.nome+'</button>').join('');
  tabs.innerHTML=LINES.map(l=>'<button class="chip'+(l.id===line?' on':'')+'" role="tab" type="button" data-v="'+l.id+'">'+l.nome+'</button>').join('');
  const thumb=c=>c.img?img(c.img,120,120,c.n):'<span class="init">'+c.n.charAt(0)+'</span>';
  const act=id=>{const q=cart[id]||0;return q?'<div class="st"><button type="button" data-d="-1" aria-label="Menos">'+ico('minus')+'</button><output>'+q+'</output><button type="button" data-d="1" aria-label="Mais">'+ico('plus')+'</button></div>':'<button type="button" class="add">'+ico('plus')+' Pedir</button>'};
  function renderGrid(){
    const vis=storeVisible(unit).filter(c=>c.line===line);
    grid.innerHTML=vis.map((c,k)=>'<article class="pcard'+(cart[c.id]?' in':'')+(c.line==='po'?' pot':'')+'" data-id="'+c.id+'" style="--k:'+k+'"><div class="pimg">'+thumb(c)+'</div><div class="pinfo"><b>'+c.n+'</b><small>'+(c.k!=null?c.k+' kcal · ':'')+c.unit+'</small></div><div class="pact">'+act(c.id)+'</div></article>').join('');
  }
  function cardUpdate(id){const el=$('.pcard[data-id="'+id+'"]',grid);if(!el)return;el.classList.toggle('in',!!cart[id]);$('.pact',el).innerHTML=act(id)}
  function fly(from){
    if(REDUCED||!from)return;const r=from.getBoundingClientRect(),t=cartb.getBoundingClientRect(),d=document.createElement('i');
    d.className='fly';d.style.cssText='left:'+(r.left+r.width/2-14)+'px;top:'+(r.top+r.height/2-14)+'px';document.body.appendChild(d);
    d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+(t.left+34-r.left-r.width/2)+'px,'+(t.top+t.height/2-r.top-r.height/2)+'px) scale(.3)',opacity:.4}],{duration:650,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>d.remove();
  }
  function setQty(id,n,from){
    n=clamp(n,0,20);const was=cart[id]||0;if(n)cart[id]=n;else delete cart[id];
    cardUpdate(id);if(n>was)fly(from);refresh();
  }
  function msgEx(){return{nome:nome.value.trim(),obs:obs.value.trim()}}
  function renderChan(){
    const u=U();if(!u.canais.find(c=>c.id===chan))chan=u.canais[0].id;
    pcw.style.display=u.canais.length>1?'':'none';
    pc.innerHTML=u.canais.map(c=>'<button class="chip'+(c.id===chan?' on':'')+'" type="button" data-v="'+c.id+'">'+c.lab+'</button>').join('');
  }
  function renderItems(){
    const ids=Object.keys(cart);
    pit.innerHTML=ids.length?ids.map(id=>{const c=byId(id);return '<div class="irow" data-id="'+id+'"><div class="ith">'+thumb(c)+'</div><div class="iin"><b>'+c.n+'</b><small>'+c.ln+'</small></div><div class="st"><button type="button" data-d="-1" aria-label="Menos '+c.n+'">'+ico('minus')+'</button><output>'+cart[id]+'</output><button type="button" data-d="1" aria-label="Mais '+c.n+'">'+ico('plus')+'</button></div></div>'}).join(''):'<p class="empty">Seu pedido está vazio. Volte à loja e toque em Pedir.</p>';
  }
  function refresh(){
    const vis=new Set(storeVisible(unit).map(c=>c.id));Object.keys(cart).forEach(k=>{if(!vis.has(k))delete cart[k]});
    const t=total();$('#cn').textContent=t;$('#cs').textContent=t+(t===1?' item':' itens')+' · '+U().nome;
    cartb.classList.toggle('show',t>0);if(t){cartb.classList.remove('bump');void cartb.offsetWidth;cartb.classList.add('bump')}
    renderItems();updSend();
    if(!t&&sheet.classList.contains('open'))closeSheet();
  }
  function updSend(){
    const t=total(),m=buildStoreMsg(unit,cart,msgEx()),c=C();
    send.setAttribute('aria-disabled',t?'false':'true');send.style.pointerEvents=t?'':'none';send.style.opacity=t?'':'.55';
    send.href=t?(c.txt?c.url+(c.url.includes('?')?'&':'?')+'text='+encodeURIComponent(m):(c.id==='ifood'?utm(c.url):c.url)):'#';
    sub.textContent=t?(c.txt?'Abre o WhatsApp com seu pedido pronto':'Abre '+c.lab+' e copia seu pedido'):'Escolha ao menos 1 item';
  }
  function setUnit(u){unit=u;un.innerHTML=seg();pu.innerHTML=seg();renderChan();renderGrid();refresh()}
  function openSheet(){sheet.classList.add('open');sheet.setAttribute('aria-hidden','false');document.body.classList.add('lock');track('carrinho_aberto')}
  function closeSheet(){sheet.classList.remove('open');sheet.setAttribute('aria-hidden','true');document.body.classList.remove('lock')}
  grid.addEventListener('click',e=>{
    const card=e.target.closest('.pcard');if(!card)return;const id=card.dataset.id;
    const add=e.target.closest('.add');if(add){setQty(id,1,card.querySelector('.pimg'));return}
    const b=e.target.closest('button[data-d]');if(b)setQty(id,(cart[id]||0)+ +b.dataset.d,b);
  });
  pit.addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;const id=b.closest('.irow').dataset.id;setQty(id,(cart[id]||0)+ +b.dataset.d)});
  un.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b)setUnit(b.dataset.v)});
  pu.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b)setUnit(b.dataset.v)});
  pc.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b){chan=b.dataset.v;renderChan();updSend()}});
  tabs.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;line=c.dataset.v;$$('.chip',tabs).forEach(x=>x.classList.toggle('on',x===c));renderGrid()});
  nome.addEventListener('input',updSend);obs.addEventListener('input',updSend);
  cartb.addEventListener('click',openSheet);$('#pclose').addEventListener('click',closeSheet);$('#scrim').addEventListener('click',closeSheet);
  addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
  send.addEventListener('click',e=>{
    if(!total()){e.preventDefault();return}
    const c=C();track('pote_montado',{unidade:unit,canal:c.id,total:total()});track(c.ev,{origem:'loja',unidade:unit});
    if(!c.txt){copy(buildStoreMsg(unit,cart,msgEx()));toast.textContent='Pedido copiado. Cole na conversa e envie.'}
  });
  setUnit('ce');
  window.__loja={cart,setQty};
})();

/* ===== RESTAURANTES E EVENTOS ===== */
(function(){
  const st={tipo:'rest',linhas:[],cid:'Fortaleza'};
  const bt=$('#b-tipo'),bl=$('#b-linha'),bc=$('#b-cid'),go=$('#b-go'),msg=$('#b-msg'),lab=$('#b-lab'),sub=$('#b-sub'),toast=$('#btoast');
  bt.innerHTML=B2B.tipos.map(t=>'<button class="chip'+(t.id===st.tipo?' on':'')+'" type="button" data-v="'+t.id+'">'+t.t+'</button>').join('');
  bl.innerHTML=B2B.linhas.map(l=>'<button class="chip" type="button" data-v="'+l+'">'+l+'</button>').join('');
  bc.innerHTML=B2B.cidades.map(c=>'<button class="chip'+(c===st.cid?' on':'')+'" type="button" data-v="'+c+'">'+c+'</button>').join('');
  function render(){
    const r=b2bRoute(st.tipo,st.cid),m=b2bMsg(st.tipo,st.linhas,st.cid);
    msg.textContent=m;lab.textContent='Falar: '+r.lab;sub.textContent=r.txt?'Abre o WhatsApp com a mensagem pronta':'Abre o WhatsApp e copia a mensagem';
    go.href=r.txt?r.url+(r.url.includes('?')?'&':'?')+'text='+encodeURIComponent(m):r.url;go.dataset.canal=r.canal;
  }
  bt.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;st.tipo=c.dataset.v;$$('.chip',bt).forEach(x=>x.classList.toggle('on',x===c));render()});
  bl.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;const v=c.dataset.v,i=st.linhas.indexOf(v);i<0?st.linhas.push(v):st.linhas.splice(i,1);c.classList.toggle('on',i<0);render()});
  bc.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;st.cid=c.dataset.v;$$('.chip',bc).forEach(x=>x.classList.toggle('on',x===c));render()});
  go.addEventListener('click',()=>{const r=b2bRoute(st.tipo,st.cid);if(!r.txt){copy(b2bMsg(st.tipo,st.linhas,st.cid));toast.textContent='Mensagem copiada. Cole na conversa.'}track('b2b_enviado',{tipo:st.tipo,cidade:st.cid,canal:r.canal});if(st.tipo==='rev')track('revenda_click',{praca:st.cid})});
  render();window.__b2b={st,render};
})();

/* ===== ONDE: mapa, pinos em ciclo, cartões ===== */
(function(){
  const box=$('#pcs'),pins=$$('.mapb .pin');let idx=0,fixed=false,tm;
  box.innerHTML=MAPPOINTS.map(p=>'<div class="pc" data-i="'+p.id+'" tabindex="0" role="button">'+img(p.img,96,96,p.nome)+'<div><b>'+p.nome+'</b><small>'+p.sub+'</small>'+p.btn.map(b=>'<a class="mini" href="'+b[1]+'" target="_blank" rel="noopener" data-ev="'+b[2]+'">'+ico('whatsapp-logo')+b[0]+'</a>').join('')+'</div></div>').join('');
  const pcs=$$('.pc',box);
  function hl(id){pcs.forEach(c=>c.classList.toggle('on',c.dataset.i===id));pins.forEach(p=>p.classList.toggle('on',p.dataset.i===id))}
  function cyc(){if(fixed)return;hl(MAPPOINTS[idx++%3].id)}
  cyc();tm=setInterval(cyc,3000);
  function fix(id){if(fixed===id){fixed=false;return}fixed=id;hl(id)}
  box.addEventListener('click',e=>{if(e.target.closest('a'))return;const c=e.target.closest('.pc');if(c)fix(c.dataset.i)});
  pins.forEach(p=>p.addEventListener('click',()=>fix(p.dataset.i)));
})();

/* ===== FAQ em conversa ===== */
(function(){
  const chat=$('#chat'),dom=$('#faqdom');
  chat.innerHTML=FAQS.map((f,i)=>'<div class="qa" data-i="'+i+'"><button class="qb" type="button">'+f[0]+'</button></div>').join('');
  dom.innerHTML=FAQS.map(f=>'<h3>'+f[0]+'</h3><p>'+f[1]+'</p>').join('');
  function open(qa){
    if(qa.querySelector('.ans'))return;const i=+qa.dataset.i,a=FAQS[i][1];
    const el=document.createElement('div');el.className='ans';el.innerHTML='<div class="av"><svg viewBox="0 0 2800 1264"><use href="#seal"/></svg></div><div class="bw"><small>Selecto Ice</small><div class="bub"><span class="dots"><i></i><i></i><i></i></span></div></div>';
    qa.appendChild(el);qa.querySelector('.qb').classList.add('done');track('faq_'+(i+1));
    const b=$('.bub',el);
    setTimeout(()=>{b.innerHTML='<span class="caret"></span>';const s=b.firstChild;let k=0;(function f(){k+=REDUCED?a.length:2;s.textContent=a.slice(0,k);if(k<a.length)setTimeout(f,18);else s.classList.remove('caret')})()},REDUCED?10:900);
  }
  chat.addEventListener('click',e=>{const qa=e.target.closest('.qa');if(qa)open(qa)});
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&opened){io.disconnect();setTimeout(()=>open($('.qa',chat)),500)}},{threshold:.5});io.observe(chat);
})();

/* ===== TESTE / DEBUG ===== */
window.SEL={LINES,UNITS,CATALOG,buildStoreMsg,B2B,LINKS,b2bRoute,b2bMsg,openSite,FAQS,SPEECH};
if(/[?&]skip=1/.test(location.search))openSite('dl',true);

/* ===== MOVIMENTOS LIGADOS À ROLAGEM (palavra gigante, manifesto, leque, faixa) ===== */
(function(){
  const g=$('#giant'),m=$('#manif'),pl=$('#pillar'),band=$('.band');
  if(m){m.innerHTML=m.textContent.trim().split(/\s+/).map(w=>'<span class="mw">'+w+'</span>').join(' ')}
  const mws=m?$$('.mw',m):[];
  if(REDUCED)return;
  let t=false;
  function run(){t=false;const vh=innerHeight;
    if(g){const r=g.parentNode.getBoundingClientRect();if(r.top<vh&&r.bottom>0){const p=(vh-r.top)/(vh+r.height);g.style.transform='translateX('+(-p*g.offsetWidth*.5)+'px)'}}
    if(m){const r=m.getBoundingClientRect();if(r.top<vh&&r.bottom>0){const p=clamp((vh*.88-r.top)/(vh*.42),0,1),n=Math.round(p*mws.length);mws.forEach((w,i)=>w.classList.toggle('lit',i<n))}}
    if(pl){const r=pl.getBoundingClientRect();if(r.top<vh&&r.bottom>0)pl.style.setProperty('--f',clamp((vh*.92-r.top)/(vh*.4),0,1).toFixed(3))}
    if(band){const r=band.getBoundingClientRect();if(r.top<vh&&r.bottom>0)band.style.setProperty('--bx',(-(vh-r.top)*.18).toFixed(1)+'px')}
  }
  addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(run)}},{passive:true});run();
})();
