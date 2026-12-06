/* sound */
let ac;
const tone=(f,d=.15,type='sine',w=0)=>{if(!store.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const n=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.22,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.05)}catch(e){}};
const good=()=>{tone(660,.12);tone(880,.2,'sine',.1)};
const bad=()=>tone(190,.22,'triangle');
const fanfare=()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',i*.13));

/* timers & session */
let timers=[],session=0,keyH=null,curDay=0;
const later=(f,ms)=>{const s=session,id=setTimeout(()=>{if(s===session)f()},ms);timers.push(id);return id};
const preview=()=>location.hash==='#preview';
const today0=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const isOpen=d=>preview()||today0()>=new Date(YEAR,11,d);
const isToday=d=>today0().getTime()===new Date(YEAR,11,d).getTime();

var applyText=function(){document.documentElement.lang=store.lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('#l-en').classList.toggle('on',store.lang==='en');$('#l-de').classList.toggle('on',store.lang==='de');$('#l-ro').classList.toggle('on',store.lang==='ro');$('#snd').textContent=store.sound?'🔊':'🔇';$('#lvl').textContent='🎓 '+(store.level?lvlName(store.level):t('lvl'));document.title=t('title')}
function renderCal(){
  $('#grid').innerHTML=ORDER.map(d=>{const done=full(d),n=(cur()[d]||[]).length;return `<button class="door c${d%5} d${d} ${isOpen(d)?'':'locked'} ${done?'done':''} ${isToday(d)&&!done?'today':''}" data-d="${d}" aria-label="${t('door',d)}"><span class="behind">${STICK[d-1]}</span><span class="leaf"><b>${d}</b></span>${done?'<i class="badge">★</i>':n?`<i class="mini">${'★'.repeat(n)}${'☆'.repeat(5-n)}</i>`:''}</button>`}).join('');
  $('#stars').textContent=t('stars',total());
  document.querySelectorAll('.door').forEach(b=>b.onclick=()=>doorClick(b));
}
let toastT;
function toast(m){const e=$('#toast');e.innerHTML=m;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),3200)}
function doorClick(b){
  const d=+b.dataset.d;
  if(!isOpen(d)){b.classList.remove('wiggle');void b.offsetWidth;b.classList.add('wiggle');bad();const s=Math.round((new Date(YEAR,11,d)-today0())/864e5);toast(t('locked',d)+'<br>'+(s===1?t('sleep1'):t('sleeps',s)));return}
  tone(520,.1);
  if(b.classList.contains('done')){openDay(d);return}
  b.classList.add('opening');setTimeout(()=>openDay(d),450);
}
const setI=s=>{$('#gi').textContent=s;$('#gi').hidden=!s};
let mode='day';
const reset=()=>{session++;timers.forEach(clearTimeout);timers=[];keyH=null;try{speechSynthesis.cancel()}catch(e){}};
const TASK=(d,k)=>plan(store.level||1,d)[k];
const nameOf=([g,p])=>{if(store.lang==='ro'){if(g==='mc')return BANKRO[p][0];if(g==='calc')return MTRO[p];if(g==='verstehen')return VNRO[p]}const li=store.lang==='en'?2:1;return g==='mc'?BANK[p].n[li-1]:g==='calc'?MT[p][li]:g==='verstehen'?VN[p][li-1]:t('n_'+g)};
const lvlName=L=>L===9?t('adults'):t('lvlN',L);
function openDay(d){
  reset();mode='day';curDay=d;
  $('#dn').textContent=d;$('#gt').textContent=t('door',d);setI(full(d)?t('dayall'):t('pick'));
  const ic={spiel:'🎮',karten:'🃏',lesen:'📖',verstehen:'🧠',rechnen:'🧮'};
  const A=$('#area');
  A.innerHTML=`<div class="tiles">${KINDS.map(k=>`<button class="tile ${has(d,k)?'ok':''}" data-k="${k}"><span class="ti">${ic[k]}</span><span class="tk">${t(k)}</span><span class="tn">${nameOf(TASK(d,k))}</span><span class="tc">${has(d,k)?'★':'☆'}</span></button>`).join('')}</div>${full(d)?`<div class="win"><div class="sticker">${STICK[d-1]}</div></div>`:''}`;
  A.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{tone(520,.08);openTask(d,b.dataset.k)});
  $('#ov').hidden=false;
  $('#close').focus({preventScroll:true});
}
function openTask(d,k){
  reset();mode='task';curDay=d;
  const [g,l]=TASK(d,k);
  $('#dn').textContent=d;$('#gt').textContent=nameOf([g,l]);
  const A=$('#area');A.innerHTML='';$('.panel').scrollTop=0;
  $('#ov').hidden=false;
  const s=session;
  G[g](A,l,()=>{if(s===session)win(d,k)});
}
const openGame=d=>openTask(d,'spiel');
function closeGame(){reset();$('#ov').hidden=true;renderCal()}
function win(d,k){
  const fresh=!has(d,k);
  if(fresh){(cur()[d]=cur()[d]||[]).push(k);save()}
  fanfare();confetti();setI('');keyH=null;
  const doneDay=full(d),all=total()===120;
  $('#area').innerHTML=`<div class="win"><div class="sticker">${doneDay?STICK[d-1]:'⭐'}</div><h3>${doneDay?t('doordone'):t('well')}</h3><p>${t('gotstar')} ★</p>${all?`<p class="allmsg">${t('all')}</p>`:''}<div class="btns"><button class="btn ghost" id="again">${t('again')}</button><button class="btn" id="back">${t('weiter')}</button></div></div>`;
  $('#again').onclick=()=>openTask(d,k);$('#back').onclick=()=>openDay(d);
  $('#stars').textContent=t('stars',total());
}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const fx=$('#fx'),C=['#e03a46','#f2b632','#2c9a63','#3d7fd9','#fff'];for(let i=0;i<70;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=pick(C);e.style.animationDelay=Math.random()*.6+'s';e.style.animationDuration=2+Math.random()*1.5+'s';fx.appendChild(e);setTimeout(()=>e.remove(),4200)}}

function openLevels(){
  reset();mode='lvl';
  $('#dn').textContent='🎓';$('#gt').textContent=t('lvl');setI(t('chooseLvl'));
  $('#close').hidden=!store.level;
  $('#area').innerHTML=`<div class="lvls">${[1,2,3,4,5,6,7,8,9].map(L=>`<button class="lv ${store.level===L?'on':''}" data-l="${L}"><b>${L<9?L:'★'}</b><span>${lvlName(L)}</span><small>${LVL[L]} ${t('years')}</small><em>★ ${total(L)}/120</em></button>`).join('')}</div>`;
  $('#area').querySelectorAll('.lv').forEach(b=>b.onclick=()=>{const L=+b.dataset.l;store.level=L;if(store.legacy){if(!store.prog[L]||!Object.keys(store.prog[L]).length)store.prog[L]=store.legacy;delete store.legacy}save();tone(620,.08);$('#close').hidden=false;applyText();closeGame()});
  $('#ov').hidden=false;
}
/* wiring */
$('#close').onclick=()=>mode==='task'?openDay(curDay):closeGame();
$('#lvl').onclick=openLevels;
$('#ov').onclick=e=>{if(e.target.id==='ov'&&!(mode==='lvl'&&!store.level))closeGame()};
document.addEventListener('keydown',e=>{if($('#ov').hidden)return;if(e.key==='Escape'){if(mode==='lvl'&&!store.level)return;mode==='task'?openDay(curDay):closeGame()}else if(keyH)keyH(e)});
$('#speak').onclick=()=>{try{const u=new SpeechSynthesisUtterance([...document.querySelectorAll('#gi,#area .story,#area .qq')].map(e=>e.textContent).filter(Boolean).join('. ')||$('#gt').textContent);u.lang={de:'de-DE',en:'en-GB',ro:'ro-RO'}[store.lang];u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
if(!('speechSynthesis' in window))$('#speak').hidden=true;
$('#l-en').onclick=()=>{store.lang='en';save();applyText();renderCal()};
$('#l-de').onclick=()=>{store.lang='de';save();applyText();renderCal()};
$('#l-ro').onclick=()=>{store.lang='ro';save();applyText();renderCal()};
$('#snd').onclick=()=>{store.sound=!store.sound;save();applyText();tone(660,.1)};
addEventListener('hashchange',renderCal);
if(window.PRESET){const P=window.PRESET;if(P.lang&&T[P.lang])store.lang=P.lang;if(P.level){store.level=P.level;if(store.legacy){if(!store.prog[P.level]||!Object.keys(store.prog[P.level]).length)store.prog[P.level]=store.legacy;delete store.legacy}}save()}
const rootURL=()=>new URL('.',document.baseURI).href;
const shareURL=()=>rootURL()+store.lang+'/'+(store.level?(store.level===9?'adult':store.level)+'/':'');
const _apply=applyText;
applyText=function(){_apply();const s=$('#slink');if(s){s.textContent=shareURL();s.href=shareURL()}};
$('#scopy').onclick=()=>{const b=$('#scopy');try{navigator.clipboard.writeText(shareURL()).then(()=>{b.textContent=t('copied');setTimeout(()=>b.textContent=t('copy'),1500)},()=>{})}catch(e){}};
applyText();renderCal();if(!store.level)openLevels();
window.__adv={setLang:l=>{store.lang=l;save();applyText();renderCal()},G,DAYS,LES,MATH,BANK,MT,plan,openGame,openTask,openDay,openLevels,store,save,setLevel:L=>{store.level=L;save();applyText();renderCal()}};
