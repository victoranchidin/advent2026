/* helpers */
const pile=(e,n)=>`<div class="pile">${Array(n).fill(`<span>${e}</span>`).join('')}</div>`;
const prog=(r,n)=>Array.from({length:n},(_,i)=>`<i class="${i<r-1?'on':i===r-1?'cur':''}">★</i>`).join('');
function numChoices(n,lo=1){const s=new Set([n]);while(s.size<3){const v=n+pick([-3,-2,-1,1,2,3]);if(v>=lo)s.add(v)}const o=shuffle([...s]);return{options:o,answer:o.indexOf(n)}}
function quiz(A,rounds,make,done){
  let r=0;
  const next=()=>{
    if(r===rounds)return done();
    const q=make(r);r++;
    A.innerHTML=`<div class="prog">${prog(r,rounds)}</div>${q.prompt?`<div class="prompt">${q.prompt}</div>`:''}<div class="opts ${q.cls||''}">${q.options.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div>`;
    const bs=[...A.querySelectorAll('.opt')];
    bs.forEach(b=>b.onclick=()=>{
      if(+b.dataset.i===q.answer){good();b.classList.add('right');bs.forEach(x=>x.disabled=true);if(q.onRight)q.onRight(A);if(q.after){const p=A.querySelector('.prompt');if(p)p.insertAdjacentHTML('beforeend',`<div class="after">${q.after}</div>`)}later(next,q.after||q.onRight?1500:900)}
      else{bad();b.classList.add('wrong');b.disabled=true}
    });
  };
  next();
}
function genMaze(n){const c=Array.from({length:n*n},()=>({n:1,e:1,s:1,w:1,v:0}));const st=[0];c[0].v=1;while(st.length){const i=st[st.length-1],x=i%n,y=(i/n)|0,nb=[];if(y>0&&!c[i-n].v)nb.push(['n',i-n,'s']);if(x<n-1&&!c[i+1].v)nb.push(['e',i+1,'w']);if(y<n-1&&!c[i+n].v)nb.push(['s',i+n,'n']);if(x>0&&!c[i-1].v)nb.push(['w',i-1,'e']);if(!nb.length){st.pop();continue}const[d,j,o]=pick(nb);c[i][d]=0;c[j][o]=0;c[j].v=1;st.push(j)}return c}
const starPts=()=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?19:44;return[+(50+r*Math.cos(a)).toFixed(1),+(52+r*Math.sin(a)).toFixed(1)]});
const TREE=[[50,6],[70,30],[60,30],[78,54],[66,54],[86,78],[57,78],[57,94],[43,94],[43,78],[14,78],[34,54],[22,54],[40,30],[30,30]];

/* games */
const G={};
G.count=(A,l,done)=>{const r=[[2,6],[5,10],[8,15]][l-1];setI(t('i_count'));quiz(A,3,()=>{const e=pick(ITEMS),n=rnd(r[0],r[1]);return{prompt:pile(e,n),...numChoices(n),cls:'nums'}},done)};
G.add=(A,l,done)=>{const m=[3,5,7][l-1];setI(t('i_add'));quiz(A,3,()=>{const e=pick(ITEMS),a=rnd(1,m),b=rnd(1,m);return{prompt:`<div class="sum">${pile(e,a)}<b class="op">+</b>${pile(e,b)}</div>${l>1?`<div class="eq">${a} + ${b} = ?</div>`:''}`,...numChoices(a+b,2),cls:'nums'}},done)};
G.odd=(A,l,done)=>{const sets=shuffle(ODD[l-1]),size=[6,9,12][l-1];setI(t('i_odd'));quiz(A,3,r=>{let[x,y]=sets[r];if(Math.random()<.5)[x,y]=[y,x];const k=rnd(0,size-1);return{prompt:'',options:Array.from({length:size},(_,i)=>i===k?y:x),answer:k,cls:'grid g'+size}},done)};
G.pattern=(A,l,done)=>{const units=[['AB'],['ABC','AAB','ABB'],['ABC','AABB','ABBC','ABAC']][l-1];setI(t('i_pattern'));
  quiz(A,3,()=>{const u=pick(units),letters=[...new Set(u)],syms=shuffle(PAT).slice(0,letters.length+2),map={};letters.forEach((c,i)=>map[c]=syms[i]);
    const len=u.length*2+rnd(0,u.length-1),seq=Array.from({length:len+1},(_,i)=>map[u[i%u.length]]),ans=seq[len];
    const others=[...shuffle(letters.map(c=>map[c]).filter(s=>s!==ans)),...syms.slice(letters.length)],o=shuffle([ans,others[0],others[1]]);
    return{prompt:`<div class="row">${seq.slice(0,len).map(s=>`<span>${s}</span>`).join('')}<span class="q">?</span></div>`,options:o,answer:o.indexOf(ans)}},done)};
G.seq=(A,l,done)=>{setI(t('i_seq'));quiz(A,3,()=>{let st,s0;if(l===1){st=1;s0=rnd(1,6)}else if(l===2){st=pick([1,2]);s0=st===1?rnd(6,14):2*rnd(1,4)}else{st=pick([2,5,10]);s0=st*rnd(1,3)}
  const nums=[0,1,2,3,4].map(i=>s0+i*st),k=rnd(1,4),ans=nums[k],s=new Set([ans]);shuffle([ans+st,ans-st,ans+1,ans-1,ans+2]).forEach(v=>{if(s.size<3&&v>0)s.add(v)});const o=shuffle([...s]);
  return{prompt:`<div class="row nums-row">${nums.map((v,i)=>i===k?'<span class="q">?</span>':`<span>${v}</span>`).join('')}</div>`,options:o,answer:o.indexOf(ans),cls:'nums'}},done)};
G.shadow=(A,l,done)=>{setI(t('i_shadow'));const sims=shuffle(SIM);quiz(A,3,r=>{const grp=l===1?shuffle(SHAPES).slice(0,3):sims[r],e=pick(grp),o=shuffle(grp);return{prompt:`<div class="big">${e}</div>`,options:o.map(x=>`<span class="sil">${x}</span>`),answer:o.indexOf(e)}},done)};
G.letter=(A,l,done)=>{const W=shuffle(WORDS[store.lang]);setI(t('i_letter'));quiz(A,4,r=>{const[e,w]=W[r],L=w[0].toUpperCase(),s=new Set([L]);shuffle('ABDEFGHKLMNPRSTW'.split('')).forEach(c=>{if(s.size<3)s.add(c)});const o=shuffle([...s]);return{prompt:`<div class="big">${e}</div>`,options:o,answer:o.indexOf(L),cls:'nums',after:`<b>${L}</b>${w.slice(1)}`}},done)};
G.more=(A,l,done)=>{setI(t('i_more'));quiz(A,3,()=>{const e=pick(ITEMS),d=[rnd(3,4),2,1][l-1],a=rnd(1,[3,6,8][l-1]),b=a+d,sides=shuffle([a,b]);return{prompt:'',options:sides.map(n=>pile(e,n)),answer:sides.indexOf(b),cls:'two'}},done)};
G.memory=(A,l,done)=>{const n=[4,6,8][l-1];setI(t('i_memory'));const cards=shuffle(shuffle(MEM).slice(0,n).flatMap(x=>[x,x]));
  A.innerHTML=`<div class="mem">${cards.map((c,i)=>`<button class="card" data-i="${i}" aria-label="card"><span class="front">${c}</span></button>`).join('')}</div>`;
  let open=[],lock=false,found=0;
  A.querySelectorAll('.card').forEach(b=>b.onclick=()=>{if(lock||b.classList.contains('up'))return;b.classList.add('up');tone(520,.08);open.push(b);
    if(open.length===2){const[x,y]=open;open=[];if(cards[x.dataset.i]===cards[y.dataset.i]){x.classList.add('got');y.classList.add('got');good();if(++found===n)later(done,800)}else{lock=true;later(()=>{x.classList.remove('up');y.classList.remove('up');lock=false},1000)}}})};
G.catch=(A,l,done)=>{const goal=[10,14,18][l-1],dur=[6,5,4][l-1];setI(t('i_catch',goal));A.innerHTML=`<div class="field"><div class="score"><span class="sc">0</span> / ${goal}</div></div>`;const F=A.querySelector('.field');let got=0;
  const spawn=()=>{if(got>=goal)return;const f=document.createElement('button');f.className='flake';f.innerHTML='<span>❄️</span>';f.setAttribute('aria-label','snowflake');f.style.left=rnd(2,84)+'%';f.style.setProperty('--h',F.clientHeight+90+'px');f.style.animationDuration=dur+Math.random()*2+'s';f.onanimationend=ev=>{if(ev.animationName==='fall')f.remove()};
    f.onpointerdown=ev=>{ev.preventDefault();if(f.dataset.hit)return;f.dataset.hit=1;got++;tone(800+got*25,.08);F.querySelector('.sc').textContent=got;f.classList.add('pop');setTimeout(()=>f.remove(),260);if(got===goal)later(done,700)};F.appendChild(f);later(spawn,750)};spawn()};
G.whack=(A,l,done)=>{const goal=[8,10,12][l-1],up=[1400,1150,900][l-1];setI(t('i_whack',goal));A.innerHTML=`<div class="score wscore"><span class="sc">0</span> / ${goal}</div><div class="holes">${Array(9).fill('<button class="hole" aria-label="hole"><span class="elf">🧝</span></button>').join('')}</div>`;
  const H=[...A.querySelectorAll('.hole')];let got=0,last=-1;
  H.forEach(h=>h.onpointerdown=ev=>{ev.preventDefault();if(!h.classList.contains('up'))return;h.classList.remove('up');got++;good();A.querySelector('.sc').textContent=got;if(got===goal)later(done,600)});
  const pop=()=>{if(got>=goal)return;let k;do k=rnd(0,8);while(k===last);last=k;H[k].classList.add('up');later(()=>{H[k].classList.remove('up');later(pop,400)},up)};later(pop,700)};
G.maze=(A,l,done)=>{const n=[5,7,9][l-1],c=genMaze(n),goal=n*n-1,step={n:-n,s:n,e:1,w:-1};let p=0,fin=false;setI(t('i_maze'));
  A.innerHTML=`<div class="maze" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${c.map((k,i)=>`<div class="mc" data-i="${i}" style="border-width:${k.n?2:0}px ${k.e?2:0}px ${k.s?2:0}px ${k.w?2:0}px"></div>`).join('')}</div><div class="pad"><button data-d="n" aria-label="up">▲</button><button data-d="w" aria-label="left">◀</button><button data-d="s" aria-label="down">▼</button><button data-d="e" aria-label="right">▶</button></div>`;
  const M=[...A.querySelectorAll('.mc')];
  const draw=()=>{M.forEach((m,i)=>m.textContent=i===p?'🦌':i===goal?'🎁':'');M[p].classList.add('trail')};
  const move=d=>{if(fin)return;if(c[p][d]){bad();return}p+=step[d];tone(440,.05);draw();if(p===goal){fin=true;good();later(done,700)}};
  draw();
  A.querySelectorAll('.pad button').forEach(b=>b.onclick=()=>move(b.dataset.d));
  M.forEach((m,i)=>m.onclick=()=>{const d=Object.keys(step).find(k=>p+step[k]===i&&(k==='n'||k==='s'||((i/n)|0)===((p/n)|0)));if(d)move(d)});
  keyH=e=>{const d={ArrowUp:'n',ArrowDown:'s',ArrowLeft:'w',ArrowRight:'e'}[e.key];if(d){e.preventDefault();move(d)}}};
G.dots=(A,l,done)=>{const pts=l===1?starPts():TREE,N=pts.length,cx=pts.reduce((s,p)=>s+p[0],0)/N,cy=pts.reduce((s,p)=>s+p[1],0)/N;setI(t('i_dots',N));
  A.innerHTML=`<svg class="dots" viewBox="-8 -8 116 116"><polygon class="fillp" points="${pts.map(p=>p.join(',')).join(' ')}"/><polyline points=""/>${pts.map((p,i)=>{const dx=p[0]-cx,dy=p[1]-cy,d=Math.hypot(dx,dy)||1;return `<g class="pt" data-i="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="5" class="hit"/><circle cx="${p[0]}" cy="${p[1]}" r="2.4" class="dot"/><text x="${(p[0]+dx/d*6.5).toFixed(1)}" y="${(p[1]+dy/d*6.5+1.8).toFixed(1)}">${i+1}</text></g>`}).join('')}</svg>`;
  let k=0;const line=A.querySelector('polyline'),P=[...A.querySelectorAll('.pt')],mark=()=>P.forEach((g,i)=>g.classList.toggle('next',i===k));mark();
  P.forEach(g=>g.onclick=()=>{const i=+g.dataset.i;if(k>=N||i!==k){if(i>k)bad();return}g.classList.add('on');k++;tone(380+k*30,.08);line.setAttribute('points',pts.slice(0,k).map(p=>p.join(',')).join(' ')+(k===N?' '+pts[0].join(','):''));mark();if(k===N){A.querySelector('.fillp').classList.add('show');good();later(done,1500)}})};
G.simon=(A,l,done)=>{const target=[3,5][l-1],NO=[523,659,784,1047];setI(t('i_simon'));
  A.innerHTML=`<div class="status"></div><div class="bells">${NO.map((_,i)=>`<button class="bell b${i}" data-i="${i}" aria-label="bell ${i+1}">🔔</button>`).join('')}</div>`;
  const B=[...A.querySelectorAll('.bell')],st=A.querySelector('.status');let seq=[rnd(0,3),rnd(0,3)],pos=0,lock=true;
  const flash=i=>{B[i].classList.add('lit');tone(NO[i],.35,'triangle');later(()=>B[i].classList.remove('lit'),380)};
  const play=()=>{lock=true;st.textContent=t('watch');seq.forEach((v,i)=>later(()=>flash(v),700+i*750));later(()=>{lock=false;pos=0;st.textContent=t('yourturn')},700+seq.length*750)};
  B.forEach(b=>b.onclick=()=>{if(lock)return;const i=+b.dataset.i;flash(i);if(i!==seq[pos]){bad();st.textContent=t('tryagain');lock=true;later(play,1200);return}pos++;if(pos===seq.length){lock=true;if(seq.length>=target)later(done,700);else{seq.push(rnd(0,3));st.textContent='👍 '+seq.length;later(play,1000)}}});
  play()};
G.diff=(A,l,done)=>{const n=[3,4][l-1],rounds=l===1?2:3;let r=0;setI(t('i_diff'));
  const round=()=>{if(r===rounds)return done();r++;const pool=shuffle(DIFF).slice(0,5),L=Array.from({length:n*n},()=>pick(pool)),k=rnd(0,n*n-1),R=L.slice();R[k]=pick(pool.filter(x=>x!==L[k]));
    const g=arr=>`<div class="dg" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${arr.map((e,i)=>`<button class="dc" data-i="${i}">${e}</button>`).join('')}</div>`;
    A.innerHTML=`<div class="prog">${prog(r,rounds)}</div><div class="pair">${g(L)}${g(R)}</div>`;const all=[...A.querySelectorAll('.dc')];
    all.forEach(b=>b.onclick=()=>{if(+b.dataset.i===k){good();all.forEach(x=>{if(+x.dataset.i===k)x.classList.add('right');x.disabled=true});later(round,1200)}else{bad();b.classList.add('nope');later(()=>b.classList.remove('nope'),400)}})};
  round()};
G.tree=(A,l,done)=>{setI(t('i_tree'));const COL=['#e0313b','#ffc93c','#3d8bff','#d65db1','#e9eef5'];let sel=0,placed=0,star=false;
  A.innerHTML=`<svg class="tree" viewBox="0 0 200 245"><defs>${COL.map((c,i)=>`<radialGradient id="o${i}" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}</defs><rect x="88" y="212" width="24" height="30" rx="3" fill="#7a4a26"/><polygon points="100,110 10,215 190,215" fill="#1e7d45"/><polygon points="100,60 25,160 175,160" fill="#23924f"/><polygon points="100,18 40,100 160,100" fill="#2aa85c"/><g class="orn"></g></svg><div class="palette">${COL.map((c,i)=>`<button class="sw ${i?'':'sel'}" data-i="${i}" style="background:radial-gradient(circle at 35% 35%,#fff,${c} 45%)" aria-label="ornament ${i+1}"></button>`).join('')}<button class="sw" data-i="5" aria-label="star">⭐</button></div><div class="status">${t('placed',0)}</div>`;
  const svg=A.querySelector('svg'),orn=A.querySelector('.orn'),st=A.querySelector('.status'),SW=[...A.querySelectorAll('.sw')];
  const tri=[[100,18,40,100,160,100],[100,60,25,160,175,160],[100,110,10,215,190,215]];
  const inT=(x,y,[ax,ay,bx,by,qx,qy])=>{const s=(px,py,ux,uy,vx,vy)=>(px-vx)*(uy-vy)-(ux-vx)*(py-vy);const d1=s(x,y,ax,ay,bx,by),d2=s(x,y,bx,by,qx,qy),d3=s(x,y,qx,qy,ax,ay);return!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))};
  SW.forEach(b=>b.onclick=()=>{sel=+b.dataset.i;SW.forEach(x=>x.classList.toggle('sel',x===b));tone(600,.06);if(sel===5&&!star){star=true;orn.insertAdjacentHTML('beforeend','<polygon class="o" points="100,2 105,13 117,13 107,20 111,31 100,24 89,31 93,20 83,13 95,13" fill="#ffd23f" stroke="#c98a00" stroke-width="1"/>');good()}});
  svg.onclick=ev=>{if(sel===5)return;const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());if(!tri.some(tr=>inT(q.x,q.y,tr)))return;
    orn.insertAdjacentHTML('beforeend',`<g class="o"><circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="8" fill="url(#o${sel})" stroke="rgba(0,0,0,.2)" stroke-width=".6"/><rect x="${(q.x-2).toFixed(1)}" y="${(q.y-10.5).toFixed(1)}" width="4" height="3" fill="#c9a227"/></g>`);placed++;tone(700+placed*20,.08);
    st.textContent=t('placed',Math.min(placed,8));if(placed===8){st.innerHTML=`<button class="btn">${t('finish')}</button>`;st.querySelector('button').onclick=done}else if(placed>8&&!st.querySelector('button')){}}};

/* ---------- Lesen (German reading, Swiss spelling) ---------- */
const LES=[['wortbild',1],['bildwort',1],['reim',1],['silben',1],['janein',1],['geschichte',0],['artikel',1],['salat',1],['luecke',1],['wortbild',2],['silben',2],['satz',1],['geschichte',1],['janein',2],['reim',2],['artikel',2],['luecke',2],['salat',2],['geschichte',2],['satz',2],['janein',3],['geschichte',3],['luecke',3],['geschichte',4]];
const MATH=[['plus',1],['minus',1],['vergleich',1],['doppel',1],['plus',2],['geld',1],['fehlt',1],['zehner',1],['uhr',1],['mauer',1],['minus',2],['zehnereiner',1],['text',1],['reihe',1],['vergleich',2],['geld',2],['plus',3],['mauer',2],['uhr',2],['text',2],['reihe',2],['fehlt',2],['minus',3],['mix',1]];
const WB1=[['🐭','Maus',['Haus','Laus']],['🏠','Haus',['Maus','Hase']],['🐰','Hase',['Hose','Nase']],['👖','Hose',['Hase','Rose']],['🌹','Rose',['Hose','Dose']],['👃','Nase',['Hase','Vase']],['🌳','Baum',['Raum','Traum']],['⚽','Ball',['Fall','Stall']],['🐟','Fisch',['Tisch','Frisch']],['🌙','Mond',['Mund','Hund']],['🐶','Hund',['Mund','Hand']],['✋','Hand',['Hund','Sand']],['⭐','Stern',['Stein','Stirn']],['🔔','Glocke',['Locke','Socke']],['🧦','Socke',['Glocke','Sonne']],['☀️','Sonne',['Tonne','Sahne']],['🐐','Ziege',['Wiege','Fliege']],['🐱','Katze',['Tatze','Mütze']]];
const WB2=[['⛄','Schneemann',['Schneeball','Weihnachtsmann']],['🎄','Tannenbaum',['Tannenzapfen','Apfelbaum']],['🕯️','Kerze',['Herz','Kirsche']],['🛷','Schlitten',['Schlüssel','Schnitzel']],['🎁','Geschenk',['Gespenst','Gelenk']],['🧤','Handschuh',['Hausschuh','Handtuch']],['🦌','Rentier',['Rentner','Raubtier']],['🍫','Schokolade',['Limonade','Marmelade']],['🦉','Eule',['Beule','Keule']],['🦊','Fuchs',['Fuss','Luchs']],['🍊','Mandarine',['Margarine','Marine']],['👢','Stiefel',['Stiel','Steine']]];
const RE=[['🐭','Maus','Haus',['Ball','Mond']],['🌳','Baum','Traum',['Bett','Kerze']],['🐶','Hund','Mund',['Hase','Stern']],['🧦','Socke','Glocke',['Sonne','Tisch']],['🐟','Fisch','Tisch',['Ball','Rose']],['🐰','Hase','Nase',['Haus','Ziege']],['⚽','Ball','Stall',['Schnee','Keks']],['🌹','Rose','Hose',['Katze','Stern']],
 ['🦉','Eule','Beule',['Socke','Hand']],['❄️','Schnee','Tee',['Baum','Licht']],['🐐','Ziege','Fliege',['Kuchen','Mond']],['🐱','Katze','Tatze',['Hase','Ball']],['🧸','Bär','Meer',['Maus','Tanne']],['🎂','Kuchen','suchen',['Kerze','Schlitten']],['⭐','Stern','gern',['Mond','Fuchs']],['🦊','Fuchs','Luchs',['Hund','Eis']]];
const ART1=[['🌳','der','Baum'],['🕯️','die','Kerze'],['🎁','das','Geschenk'],['🐶','der','Hund'],['🐱','die','Katze'],['🏠','das','Haus'],['⭐','der','Stern'],['☀️','die','Sonne'],['🚗','das','Auto'],['⚽','der','Ball'],['🐭','die','Maus'],['📖','das','Buch'],['🌙','der','Mond'],['🔔','die','Glocke'],['🍦','das','Eis']];
const ART2=[['🛷','der','Schlitten'],['🧢','die','Mütze'],['🦌','das','Rentier'],['⛄','der','Schneemann'],['🧦','die','Socke'],['💡','das','Licht'],['👼','der','Engel'],['🦉','die','Eule'],['🚲','das','Velo'],['👢','der','Stiefel'],['🍌','die','Banane'],['🐴','das','Pferd'],['🍎','der','Apfel'],['🐧','der','Pinguin'],['🍫','die','Schokolade'],['🎄','der','Tannenbaum']];
const JN=[[['Schnee ist weiss.',1],['Ein Fisch kann fliegen.',0],['Im Winter ist es kalt.',1],['Ein Hund hat vier Beine.',1],['Die Sonne ist blau.',0],['Ein Schneemann ist aus Schnee.',1],['Eine Katze sagt «muh».',0],['Ein Velo hat zwei Räder.',1],['Eis ist heiss.',0],['Der Tannenbaum ist grün.',1]],
 [['Am 24. Dezember ist Heiligabend.',1],['Kerzen brennen im Wasser.',0],['Rentiere haben ein Geweih.',1],['Im Sommer fällt bei uns viel Schnee.',0],['Pinguine leben am Südpol.',1],['Eine Woche hat zehn Tage.',0],['Der Samichlaus kommt am 6. Dezember.',1],['Ein Jahr hat zwölf Monate.',1],['Ein Igel hat Stacheln.',1],['Mäuse sind grösser als Elefanten.',0]],
 [['Nach dem Montag kommt der Mittwoch.',0],['Wenn es schneit, ist es meistens kalt.',1],['Ein Tannenbaum verliert im Winter alle Nadeln.',0],['Der Dezember ist der letzte Monat im Jahr.',1],['Wer schläft, ist wach.',0],['Drei Kerzen sind mehr als zwei Kerzen.',1],['Eine Eule schläft am Tag und ist in der Nacht wach.',1],['Ein Schneemann schmilzt in der warmen Sonne.',1],['Vor dem Frühling kommt der Sommer.',0],['Ein Brief braucht eine Briefmarke.',1]]];
const LU=[[['Im Winter fällt viel ___.','Schnee',['Sand','Brot']],['Am Baum hängen bunte ___.','Kugeln',['Schuhe','Fische']],['Die Kerze ___ hell.','brennt',['schwimmt','bellt']],['Der Schneemann hat eine ___ als Nase.','Karotte',['Socke','Gabel']],['Ich ziehe meine warme ___ an.','Jacke',['Suppe','Lampe']],['Die Katze trinkt ___.','Milch',['Steine','Sand']]],
 [['Der Samichlaus bringt Nüsse und ___.','Mandarinen',['Schrauben','Steine']],['Mit dem ___ fahren wir den Hügel hinunter.','Schlitten',['Kühlschrank','Teller']],['In der Küche backen wir feine ___.','Guetzli',['Schuhe','Bücher']],['Am Adventskranz brennen vier ___.','Kerzen',['Bananen','Autos']],['Wir singen zusammen ein schönes ___.','Lied',['Brot','Bett']],['Im Winter finden die Vögel wenig ___.','Futter',['Spielzeug','Musik']]],
 [['Ich ___ einen Brief an das Christkind.','schreibe',['schreibst','schreiben']],['Die Kinder ___ im Schnee.','spielen',['spielt','spiele']],['Lena ___ ein Geschenk ein.','packt',['packen','packe']],['Morgen ___ wir den Baum.','schmücken',['schmückt','schmücke']],['Du ___ sehr schön.','singst',['singen','singt']],['Der Hund ___ schnell.','rennt',['rennen','renne']]]];
const SIL=[[['⛄','Schnee','mann'],['🕯️','Ker','ze'],['🎁','Ge','schenk'],['🛷','Schlit','ten'],['🧦','So','cke'],['🔔','Glo','cke'],['👼','En','gel'],['🧤','Hand','schuh'],['🦌','Ren','tier'],['🍪','Guetz','li']],
 [['🎄','Tan','nen','baum'],['🍫','Scho','ko','la','de'],['🍊','Man','da','ri','ne'],['🐧','Pin','gu','in'],['🎅','Weih','nachts','mann'],['🚂','Ei','sen','bahn'],['🍪','Leb','ku','chen'],['🍌','Ba','na','ne'],['🐘','E','le','fant']]];
const SAL=[[['🍦','EIS'],['🍵','TEE'],['🐭','MAUS'],['🐶','HUND'],['🌳','BAUM'],['🌙','MOND'],['🐰','HASE'],['⭐','STERN']],[['🕯️','KERZE'],['🧦','SOCKE'],['🔔','GLOCKE'],['👼','ENGEL'],['❄️','SCHNEE'],['🦌','RENTIER'],['🎁','GESCHENK'],['🦉','EULE']]];
const SATZ=[[['🐶','Der Hund bellt.'],['❄️','Es schneit heute.'],['🍪','Ich mag Guetzli.'],['🕯️','Die Kerze brennt.'],['🐱','Die Katze schläft.']],[['⛄','Die Kinder bauen einen Schneemann.'],['🎄','Wir schmücken den Baum.'],['🎅','Der Samichlaus hat einen Sack.'],['🍵','Mia trinkt warmen Tee.'],['🛷','Luca fährt mit dem Schlitten.']]];
const ST=[
 {p:'🎅',text:'Heute ist der 6. Dezember. Am Abend klopft es an der Tür. Der Samichlaus ist da! Er hat einen grossen Sack und einen langen weissen Bart. Mia sagt ein Gedicht auf. Dafür bekommt sie Nüsse, Mandarinen und einen Lebkuchen.',
  q:[['Wer klopft an der Tür?','Der Samichlaus',['Der Briefträger','Die Oma']],['Welche Farbe hat der Bart?','weiss',['braun','rot']],['Was sagt Mia auf?','ein Gedicht',['ein Rätsel','das ABC']]]},
 {p:'⛄',text:'Über Nacht hat es geschneit. Noah und sein Bruder Luca gehen nach draussen. Sie bauen zusammen einen grossen Schneemann. Er bekommt eine Karotte als Nase und zwei Steine als Augen. Zum Schluss setzt Luca ihm eine rote Mütze auf.',
  q:[['Was ist über Nacht passiert?','Es hat geschneit.',['Es hat geregnet.','Es war heiss.']],['Was ist die Nase vom Schneemann?','eine Karotte',['ein Stein','ein Apfel']],['Wer setzt die Mütze auf?','Luca',['Noah','Mama']],['Welche Farbe hat die Mütze?','rot',['blau','grün']]]},
 {p:'🍪',text:'Emma backt mit Papa Guetzli. Zuerst machen sie einen Teig aus Mehl, Butter und Zucker. Dann stechen sie Sterne und Herzen aus. Nach zehn Minuten im Ofen riecht die ganze Wohnung fein. Der Kater Felix möchte auch probieren, aber er darf nicht.',
  q:[['Mit wem backt Emma?','mit Papa',['mit Oma','mit Felix']],['Welche Formen stechen sie aus?','Sterne und Herzen',['Autos und Bäume','Fische und Monde']],['Wer ist Felix?','ein Kater',['ein Hund','Emmas Bruder']],['Wie lange sind die Guetzli im Ofen?','zehn Minuten',['eine Stunde','zwei Tage']]]},
 {p:'🐦',text:'Im Garten sitzt ein kleiner Vogel. Es liegt viel Schnee, und er findet kein Futter. Da hängt Elias ein Vogelhäuschen an den Baum. Er legt Körner hinein. Am nächsten Morgen kommen schon fünf Vögel zum Fressen.',
  q:[['Warum findet der Vogel kein Futter?','Es liegt viel Schnee.',['Es ist Sommer.','Er schläft.']],['Was hängt Elias an den Baum?','ein Vogelhäuschen',['eine Kugel','einen Schlitten']],['Was legt Elias hinein?','Körner',['Steine','Guetzli']],['Wie viele Vögel kommen am Morgen?','fünf',['zwei','zehn']]]},
 {p:'🎄',text:'Endlich ist Heiligabend! Der Tannenbaum steht im Wohnzimmer, und die Kerzen leuchten. Die ganze Familie singt zusammen ein Lied. Dann darf Lena die Geschenke auspacken. Im grössten Paket ist ein neuer Schlitten. Lena freut sich schon auf den nächsten Schnee.',
  q:[['Wo steht der Tannenbaum?','im Wohnzimmer',['in der Küche','im Garten']],['Was macht die Familie zusammen?','Sie singt ein Lied.',['Sie geht schwimmen.','Sie putzt.']],['Was ist im grössten Paket?','ein Schlitten',['ein Velo','ein Buch']],['Worauf freut sich Lena?','auf den Schnee',['auf den Sommer','auf die Schule']]]}];

G.wortbild=(A,l,done)=>{setI(t('i_wortbild'));const L=shuffle(l===1?WB1:WB2);quiz(A,4,r=>{const[e,w,ds]=L[r],o=shuffle([w,...ds]);return{prompt:`<div class="big">${e}</div>`,options:o,answer:o.indexOf(w),cls:'words'}},done)};
G.bildwort=(A,l,done)=>{setI(t('i_bildwort'));const L=shuffle(WB1);quiz(A,4,r=>{const[e,w]=L[r],o=shuffle([e,...shuffle(WB1.filter(x=>x[0]!==e)).slice(0,2).map(x=>x[0])]);return{prompt:`<div class="word">${w}</div>`,options:o,answer:o.indexOf(e)}},done)};
G.reim=(A,l,done)=>{setI(t('i_reim'));const L=shuffle(l===1?RE.slice(0,8):RE.slice(8));quiz(A,4,r=>{const[e,w,ok,ds]=L[r],o=shuffle([ok,...ds]);return{prompt:`<div class="big sm">${e}</div><div class="word">${w}</div>`,options:o,answer:o.indexOf(ok),cls:'words'}},done)};
G.artikel=(A,l,done)=>{setI(t('i_artikel'));const L=shuffle(l===1?ART1:ART2),o=['der','die','das'];quiz(A,5,r=>{const[e,a,w]=L[r];return{prompt:`<div class="big sm">${e}</div><div class="word"><span class="gap">${a}</span> ${w}</div>`,options:o,answer:o.indexOf(a),cls:'words',onRight:A=>A.querySelector('.gap').classList.add('filled')}},done)};
G.janein=(A,l,done)=>{setI(t('i_janein'));const L=shuffle(JN[l-1]);quiz(A,5,r=>{const[s,v]=L[r];return{prompt:`<div class="sent">${s}</div>`,options:[t('yes')+' 👍',t('no')+' 👎'],answer:v?0:1,cls:'words yn'}},done)};
G.luecke=(A,l,done)=>{setI(t('i_luecke'));const L=shuffle(LU[l-1]);quiz(A,4,r=>{const[s,a,ds]=L[r],o=shuffle([a,...ds]);return{prompt:`<div class="sent">${s.replace('___',`<span class="gap">${a}</span>`)}</div>`,options:o,answer:o.indexOf(a),cls:'words',onRight:A=>A.querySelector('.gap').classList.add('filled')}},done)};
G.geschichte=(A,l,done)=>{const S=ST[l];setI(t('i_geschichte'));quiz(A,S.q.length,r=>{const[q,a,ds]=S.q[r],o=shuffle([a,...ds]);return{prompt:`<div class="story"><span class="sp">${S.p}</span>${S.text}</div><div class="qq">${q}</div>`,options:o,answer:o.indexOf(a),cls:'words'}},done)};
function builder(A,items,mode,done){
  let r=0;const N=items.length;
  const next=()=>{
    if(r===N)return done();
    const it=items[r];r++;const parts=it.parts;let k=0,order;
    do order=shuffle(parts.map((_,i)=>i));while(parts.length>1&&order.every((v,i)=>parts[v]===parts[i]));
    A.innerHTML=`<div class="prog">${prog(r,N)}</div><div class="prompt">${it.pic?`<div class="big sm">${it.pic}</div>`:''}<div class="slots ${mode}">${parts.map(()=>'<span class="slot"></span>').join('')}</div></div><div class="opts parts ${mode}">${order.map(i=>`<button class="opt pt2" data-i="${i}">${parts[i]}</button>`).join('')}</div>`;
    const S=[...A.querySelectorAll('.slot')];
    A.querySelectorAll('.pt2').forEach(b=>b.onclick=()=>{
      if(k>=parts.length)return;
      if(parts[+b.dataset.i]===parts[k]){S[k].textContent=parts[k];S[k].classList.add('fill');b.classList.add('used');b.disabled=true;k++;tone(480+k*40,.07);
        if(k===parts.length){good();if(it.word)A.querySelector('.prompt').insertAdjacentHTML('beforeend',`<div class="after">${it.word}</div>`);later(next,1500)}}
      else{bad();b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong');later(()=>b.classList.remove('wrong'),400)}
    });
  };
  next();
}
G.silben=(A,l,done)=>{setI(t('i_silben'));builder(A,shuffle(SIL[l-1]).slice(0,4).map(([p,...s])=>({pic:p,parts:s,word:s.join('')})),'syl',done)};
G.salat=(A,l,done)=>{setI(t('i_salat'));builder(A,shuffle(SAL[l-1]).slice(0,4).map(([p,w])=>({pic:p,parts:w.split(''),word:w[0]+w.slice(1).toLowerCase()})),'sal',done)};
G.satz=(A,l,done)=>{setI(t('i_satz'));builder(A,shuffle(SATZ[l-1]).slice(0,3).map(([p,s])=>({pic:p,parts:s.split(' ')})),'satz',done)};

/* ---------- Rechnen ---------- */
const KEYS=`<div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="del" aria-label="delete">⌫</button><button data-k="0">0</button><button data-k="ok" class="okk">OK</button></div>`;
function kquiz(A,rounds,make,done){
  let r=0;
  const next=()=>{
    if(r===rounds)return done();
    const q=make(r);r++;let v='',miss=0,busy=false;
    A.innerHTML=`<div class="prog">${prog(r,rounds)}</div><div class="prompt">${q.prompt}</div><div class="disp" aria-live="polite"></div>${KEYS}`;
    const D=A.querySelector('.disp'),show=()=>D.textContent=v||'?';show();
    const press=k=>{
      if(busy)return;
      if(k==='del')v=v.slice(0,-1);
      else if(k==='ok'){if(!v)return;
        if(+v===q.answer){busy=true;good();D.classList.add('right');show();later(next,900);return}
        bad();miss++;D.classList.remove('wrong');void D.offsetWidth;D.classList.add('wrong');
        if(miss>=2){busy=true;v=String(q.answer);D.classList.add('reveal');show();later(next,2000);return}
        v='';}
      else if(v.length<3)v+=k;
      tone(500,.04);show();
    };
    A.querySelectorAll('.keys button').forEach(b=>b.onclick=()=>press(b.dataset.k));
    keyH=e=>{if(/^[0-9]$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('del');else if(e.key==='Enter'){e.preventDefault();press('ok')}};
  };
  next();
}
const eq=s=>`<div class="eq big2">${s}</div>`;
const QB='<span class="qb">?</span>';
const gPlus=l=>{let a,b;if(l===1){a=rnd(1,8);b=rnd(1,10-a)}else if(l===2){a=rnd(2,15);b=rnd(1,20-a)}else if(Math.random()<.5){a=rnd(11,85);b=rnd(1,9)}else{a=10*rnd(1,6);b=10*rnd(1,9-a/10)}return{prompt:eq(`${a} + ${b} = ${QB}`),answer:a+b}};
const gMinus=l=>{let a,b;if(l===1){a=rnd(3,10);b=rnd(1,a-1)}else if(l===2){a=rnd(11,20);b=rnd(1,a-1)}else if(Math.random()<.5){a=rnd(21,99);b=rnd(1,9)}else{a=10*rnd(3,9);b=10*rnd(1,a/10-1)}return{prompt:eq(`${a} − ${b} = ${QB}`),answer:a-b}};
const gZehner=()=>{if(Math.random()<.6){const a=rnd(6,9),b=rnd(11-a,9);return{prompt:eq(`${a} + ${b} = ${QB}`),answer:a+b}}const c=rnd(11,17),b=rnd(c-9,9);return{prompt:eq(`${c} − ${b} = ${QB}`),answer:c-b}};
const gReihe=l=>{const f=pick(l===1?[2,10]:[2,5,10]),a=rnd(1,10),vis=f<=5&&a*f<=20?`<div class="groups">${Array(a).fill(`<span class="grp">${'●'.repeat(f)}</span>`).join('')}</div>`:'';return{prompt:vis+eq(`${a} · ${f} = ${QB}`),answer:a*f}};
G.plus=(A,l,done)=>{setI(t('i_calc'));kquiz(A,5,()=>gPlus(l),done)};
G.minus=(A,l,done)=>{setI(t('i_calc'));kquiz(A,5,()=>gMinus(l),done)};
G.zehner=(A,l,done)=>{setI(t('i_calc'));kquiz(A,5,gZehner,done)};
G.reihe=(A,l,done)=>{setI(t('i_calc'));kquiz(A,5,()=>gReihe(l),done)};
G.mix=(A,l,done)=>{setI(t('i_calc'));kquiz(A,6,()=>pick([()=>gPlus(3),()=>gMinus(3),gZehner,()=>gReihe(2)])(),done)};
G.fehlt=(A,l,done)=>{setI(t('i_fehlt'));kquiz(A,5,()=>{if(l===1){const c=rnd(4,10),a=rnd(1,c-1);return{prompt:eq(`${a} + ${QB} = ${c}`),answer:c-a}}const k=rnd(0,2),c=rnd(11,20),a=rnd(2,c-2);
  if(k===0)return{prompt:eq(`${a} + ${QB} = ${c}`),answer:c-a};if(k===1)return{prompt:eq(`${QB} + ${a} = ${c}`),answer:c-a};return{prompt:eq(`${c} − ${QB} = ${a}`),answer:c-a}},done)};
G.doppel=(A,l,done)=>{setI(t('i_doppel'));const e=pick(ITEMS);kquiz(A,6,r=>{if(r%2===0){const n=rnd(2,10);return{prompt:`${pile(e,n)}<div class="qq">${t('dbl',n)}</div>`,answer:2*n}}const m=2*rnd(2,10);return{prompt:`${pile(e,m)}<div class="qq">${t('half',m)}</div>`,answer:m/2}},done)};
G.vergleich=(A,l,done)=>{setI(t('i_vergleich'));const o=['<','=','>'];quiz(A,5,()=>{let L,R,a,b;
  if(l===1){a=rnd(1,20);b=Math.random()<.2?a:rnd(1,20);L=a;R=b}
  else{const k=rnd(0,2);if(k===0){const x=rnd(1,8),y=rnd(x+1,9);a=10*x+y;b=10*y+x;if(Math.random()<.5)[a,b]=[b,a];L=a;R=b}else if(k===1){a=rnd(20,99);b=Math.random()<.25?a:a+pick([-10,-1,1,10]);L=a;R=b}else{const x=rnd(3,9),y=rnd(3,9);a=x+y;b=a+pick([-1,0,1]);L=`${x} + ${y}`;R=b}}
  const ans=a<b?0:a===b?1:2;return{prompt:eq(`${L} ${QB} ${R}`),options:o,answer:ans,cls:'nums',onRight:A=>{A.querySelector('.qb').textContent=o[ans]}}},done)};
const coin=v=>`<span class="coin cn${v}">${v}<small>Fr.</small></span>`;
G.geld=(A,l,done)=>{setI(t('i_geld'));kquiz(A,4,()=>{const set=l===1?[1,2]:[1,2,5],cs=Array.from({length:rnd(3,l===1?5:6)},()=>pick(set)).sort((x,y)=>y-x);return{prompt:`<div class="coins">${cs.map(coin).join('')}</div>`,answer:cs.reduce((s,v)=>s+v,0)}},done)};
const clock=(h,m)=>{const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;return `<svg class="clock" viewBox="0 0 100 100" role="img" aria-label="clock"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#1b2540" stroke-width="3"/>${Array.from({length:60},(_,i)=>{const a=i*6*Math.PI/180,r1=i%5?42:39;return `<line x1="${(50+r1*Math.sin(a)).toFixed(1)}" y1="${(50-r1*Math.cos(a)).toFixed(1)}" x2="${(50+44*Math.sin(a)).toFixed(1)}" y2="${(50-44*Math.cos(a)).toFixed(1)}" stroke="#1b2540" stroke-width="${i%5?.6:1.6}"/>`}).join('')}${Array.from({length:12},(_,i)=>{const a=(i+1)*30*Math.PI/180;return `<text x="${(50+31*Math.sin(a)).toFixed(1)}" y="${(50-31*Math.cos(a)+3.6).toFixed(1)}" font-size="10" font-weight="700" text-anchor="middle" fill="#1b2540">${i+1}</text>`}).join('')}<line x1="50" y1="50" x2="${(50+20*Math.sin(ha)).toFixed(1)}" y2="${(50-20*Math.cos(ha)).toFixed(1)}" stroke="#c8202f" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${(50+34*Math.sin(ma)).toFixed(1)}" y2="${(50-34*Math.cos(ma)).toFixed(1)}" stroke="#1b2540" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3.2" fill="#1b2540"/></svg>`};
const tlab=(h,m)=>`<span class="tl"><b>${h}:${m?'30':'00'}</b><small>${m?t('halfpast',store.lang==='de'?h%12+1:h):t('oclock',h)}</small></span>`;
G.uhr=(A,l,done)=>{setI(t('i_uhr'));quiz(A,4,()=>{const h=rnd(1,12),m=l===1?0:(Math.random()<.7?30:0);let c;
  if(l===1){const s=new Set([h]);while(s.size<3)s.add(rnd(1,12));c=[...s].map(x=>[x,0])}else c=[[h,m],[h,30-m],[h%12+1,m]];
  const o=shuffle(c);return{prompt:clock(h,m),options:o.map(([x,y])=>tlab(x,y)),answer:o.findIndex(([x,y])=>x===h&&y===m),cls:'times'}},done)};
G.zehnereiner=(A,l,done)=>{setI(t('i_zehnereiner'));const rod=`<span class="rod">${'<i></i>'.repeat(10)}</span>`;kquiz(A,4,()=>{const n=rnd(11,l===1?59:99),T=Math.floor(n/10),O=n%10;return{prompt:`<div class="te">${rod.repeat(T)}<span class="ones">${'<span class="one"></span>'.repeat(O)}</span></div>`,answer:n}},done)};
const NAMES=[['Lena','f'],['Noah','m'],['Mia','f'],['Luca','m'],['Emma','f'],['Elias','m']];
const TX=[[
 (n,p)=>{const a=rnd(3,9),b=rnd(2,8);return{de:`${n} hat ${a} Guetzli. ${p.de} bekommt noch ${b} dazu. Wie viele Guetzli hat ${n} jetzt?`,en:`${n} has ${a} biscuits and gets ${b} more. How many biscuits does ${n} have now?`,ro:`${n} are ${a} biscuiți și mai primește ${b}. Câți biscuiți are ${n} acum?`,a:a+b}},
 ()=>{const a=rnd(8,15),b=rnd(2,7);return{de:`Am Baum hängen ${a} Kugeln. ${b} Kugeln fallen herunter. Wie viele Kugeln hängen noch am Baum?`,en:`There are ${a} baubles on the tree. ${b} fall off. How many baubles are still on the tree?`,ro:`În brad sunt ${a} globuri. Cad ${b} globuri. Câte globuri au mai rămas în brad?`,a:a-b}},
 ()=>{const a=rnd(4,10),b=rnd(2,8);return{de:`Im Stall stehen ${a} Rentiere. Dann kommen noch ${b} Rentiere dazu. Wie viele Rentiere sind jetzt im Stall?`,en:`There are ${a} reindeer in the stable. Then ${b} more arrive. How many reindeer are in the stable now?`,ro:`În grajd sunt ${a} reni. Mai vin ${b} reni. Câți reni sunt acum în grajd?`,a:a+b}},
 (n,p)=>{const a=rnd(6,10),b=rnd(1,a-1);return{de:`${n} hat ${a} Kerzen. ${p.de} zündet ${b} Kerzen an. Wie viele Kerzen brennen nicht?`,en:`${n} has ${a} candles and lights ${b} of them. How many candles are not lit?`,ro:`${n} are ${a} lumânări și aprinde ${b===1?'una':b} dintre ele. Câte lumânări nu ard?`,a:a-b}}],[
 ()=>{const a=rnd(5,20);return{de:`Der Adventskalender hat 24 Türchen. ${a} Türchen sind schon offen. Wie viele sind noch zu?`,en:`The Advent calendar has 24 doors. ${a} doors are already open. How many are still closed?`,ro:`Calendarul de Advent are 24 de uși. ${deRo(a)} uși sunt deja deschise. Câte sunt încă închise?`,a:24-a}},
 ()=>{const a=rnd(3,9);return{de:`Jedes Kind hat 2 Handschuhe. Wie viele Handschuhe haben ${a} Kinder zusammen?`,en:`Every child has 2 gloves. How many gloves do ${a} children have altogether?`,ro:`Fiecare copil are 2 mănuși. Câte mănuși au ${a} copii împreună?`,a:2*a}},
 (n,p)=>{const a=rnd(5,15);return{de:`${n} hat 20 Franken. ${p.de} kauft ein Geschenk für ${a} Franken. Wie viele Franken bleiben übrig?`,en:`${n} has 20 francs and buys a present for ${a} francs. How many francs are left?`,ro:`${n} are 20 de franci și cumpără un cadou de ${a} franci. Câți franci îi rămân?`,a:20-a}},
 ()=>{const a=rnd(2,6);return{de:`In einer Schachtel sind 5 Lebkuchen. Wie viele Lebkuchen sind in ${a} Schachteln?`,en:`There are 5 gingerbreads in a box. How many gingerbreads are in ${a} boxes?`,ro:`Într-o cutie sunt 5 turte dulci. Câte turte dulci sunt în ${a} cutii?`,a:5*a}},
 (n,p)=>{const a=rnd(3,10);return{de:`${n} bastelt ${a} Sterne. Die Schwester bastelt doppelt so viele. Wie viele Sterne bastelt die Schwester?`,en:`${n} makes ${a} paper stars. Their sister makes twice as many. How many stars does the sister make?`,ro:`${n} face ${a} stele din hârtie. Sora face de două ori mai multe. Câte stele face sora?`,a:2*a}}]];
G.text=(A,l,done)=>{setI(t('i_text'));const F=shuffle(TX[l-1]);kquiz(A,3,r=>{const[n,g]=pick(NAMES),p={de:g==='f'?'Sie':'Er'},x=F[r](n,p);return{prompt:`<div class="story">${x[store.lang]}</div>`,answer:x.a}},done)};
G.mauer=(A,l,done)=>{setI(t('i_mauer'));const rounds=2;let r=0;
  const round=()=>{
    if(r===rounds)return done();r++;
    const mx=[5,10,40][l-1]||10,b=[rnd(1,mx),rnd(1,mx),rnd(1,mx)],m=[b[0]+b[1],b[1]+b[2]],vals=[m[0]+m[1],m[0],m[1],...b];
    const hid=l===1?[0,1,2]:pick([[0,1,2],[0,1,5],[0,2,3]]);let open=hid.slice().sort((x,y)=>y-x),sel=open[0],v='',miss=0;
    A.innerHTML=`<div class="prog">${prog(r,rounds)}</div><div class="wall">${[[0],[1,2],[3,4,5]].map(row=>`<div class="wrow">${row.map(i=>`<button class="brick ${hid.includes(i)?'hole2':''}" data-i="${i}">${hid.includes(i)?'':vals[i]}</button>`).join('')}</div>`).join('')}</div>${KEYS}`;
    const B=i=>A.querySelector(`.brick[data-i="${i}"]`);
    const paint=()=>{A.querySelectorAll('.brick').forEach(x=>x.classList.toggle('sel',+x.dataset.i===sel));if(sel>=0)B(sel).textContent=v};
    paint();
    A.querySelectorAll('.brick').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(!open.includes(i))return;if(sel>=0&&sel!==i)B(sel).textContent='';sel=i;v='';miss=0;paint()});
    const press=k=>{if(sel<0)return;
      if(k==='del')v=v.slice(0,-1);
      else if(k==='ok'){if(!v)return;const c=B(sel);
        if(+v===vals[sel]){good();c.classList.remove('hole2','sel');c.classList.add('right');open=open.filter(x=>x!==sel);sel=open.length?open[0]:-1;v='';miss=0;if(sel<0){later(round,1300);return}}
        else{bad();miss++;c.classList.remove('wrong');void c.offsetWidth;c.classList.add('wrong');v='';if(miss>=3){v=String(vals[sel])}}}
      else if(v.length<3)v+=k;
      tone(500,.04);paint()};
    A.querySelectorAll('.keys button').forEach(x=>x.onclick=()=>press(x.dataset.k));
    keyH=e=>{if(/^[0-9]$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('del');else if(e.key==='Enter'){e.preventDefault();press('ok')}};
  };
  round()};

