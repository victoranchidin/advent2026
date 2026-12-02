/* ===== Denkspiele ===== */
const retry=(A,msg,fn)=>{A.querySelector('.status').innerHTML=`${msg}<br><button class="btn" style="margin-top:8px">${t('newgame')}</button>`;A.querySelector('.status button').onclick=fn};

/* Sudoku 4×4, 6×6, 9×9 with unique solution */
function sdkBox(n){return n===4?[2,2]:n===6?[2,3]:[3,3]}
function sdkCount(g,n,h,w,lim){
  let best=-1,bc=null;
  for(let i=0;i<n*n;i++){if(g[i])continue;const r=(i/n)|0,c=i%n,u=new Array(n+1).fill(0);
    for(let k=0;k<n;k++){u[g[r*n+k]]=1;u[g[k*n+c]]=1}
    const br=r-r%h,bl=c-c%w;for(let y=0;y<h;y++)for(let x=0;x<w;x++)u[g[(br+y)*n+bl+x]]=1;
    const cand=[];for(let v=1;v<=n;v++)if(!u[v])cand.push(v);
    if(!cand.length)return 0;if(!bc||cand.length<bc.length){bc=cand;best=i;if(cand.length===1)break}}
  if(best<0)return 1;let cnt=0;
  for(const v of bc){g[best]=v;cnt+=sdkCount(g,n,h,w,lim-cnt);if(cnt>=lim)break}
  g[best]=0;return cnt;
}
function sdkGen(n,giv){
  const[h,w]=sdkBox(n),pat=(r,c)=>(w*(r%h)+Math.floor(r/h)+c)%n;
  const rows=[].concat(...shuffle([...Array(n/h).keys()]).map(b=>shuffle([...Array(h).keys()]).map(r=>b*h+r)));
  const cols=[].concat(...shuffle([...Array(n/w).keys()]).map(s=>shuffle([...Array(w).keys()]).map(c=>s*w+c)));
  const nums=shuffle([...Array(n).keys()].map(x=>x+1));
  const sol=[];rows.forEach(r=>cols.forEach(c=>sol.push(nums[pat(r,c)])));
  const puz=sol.slice();let filled=n*n;
  for(const i of shuffle([...Array(n*n).keys()])){if(filled<=giv)break;const v=puz[i];puz[i]=0;if(sdkCount(puz.slice(),n,h,w,2)!==1)puz[i]=v;else filled--}
  return{sol,puz,h,w};
}
G.sudoku=(A,p,done)=>{const[n,giv]=p;setI(t('i_sudoku',n));const{sol,puz,h,w}=sdkGen(n,giv),cur=puz.slice();let sel=puz.findIndex(v=>!v);
  A.innerHTML=`<div class="sdk s${n}" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${cur.map((v,i)=>{const r=(i/n)|0,c=i%n;return `<button class="sc ${puz[i]?'giv':''} ${c%w===w-1&&c<n-1?'br':''} ${r%h===h-1&&r<n-1?'bb':''}" data-i="${i}" aria-label="cell"></button>`}).join('')}</div><div class="snum">${[...Array(n)].map((_,k)=>`<button data-v="${k+1}">${k+1}</button>`).join('')}<button data-v="0" aria-label="erase">⌫</button></div>`;
  const Cs=[...A.querySelectorAll('.sc')];
  const bad_=i=>{const r=(i/n)|0,c=i%n,v=cur[i];for(let k=0;k<n;k++){if(k!==c&&cur[r*n+k]===v)return 1;if(k!==r&&cur[k*n+c]===v)return 1}const br=r-r%h,bl=c-c%w;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=(br+y)*n+bl+x;if(j!==i&&cur[j]===v)return 1}return 0};
  const paint=()=>Cs.forEach((b,i)=>{b.textContent=cur[i]||'';b.classList.toggle('sel',i===sel);b.classList.toggle('bad',!!cur[i]&&!puz[i]&&!!bad_(i));b.classList.toggle('same',!!cur[i]&&sel>=0&&cur[i]===cur[sel]&&i!==sel)});
  Cs.forEach(b=>b.onclick=()=>{sel=+b.dataset.i;paint()});
  let fin=false;
  const put=v=>{if(fin||sel<0||puz[sel])return;cur[sel]=v;tone(400+v*30,.05);paint();if(cur.every((x,i)=>x===sol[i])){fin=true;good();later(done,900)}};
  A.querySelectorAll('.snum button').forEach(b=>b.onclick=()=>put(+b.dataset.v));
  keyH=e=>{if(/^[1-9]$/.test(e.key)&&+e.key<=n)put(+e.key);else if(e.key==='Backspace'||e.key==='0')put(0);else{const m={ArrowUp:-n,ArrowDown:n,ArrowLeft:-1,ArrowRight:1}[e.key];if(m!=null){e.preventDefault();sel=Math.max(0,Math.min(n*n-1,(sel<0?0:sel)+m));paint()}}};
  paint()};

/* Mastermind */
const MMC=['#e0313b','#2c9a63','#3d7fd9','#f2b632','#d65db1','#ffffff','#8a5a34','#1b2540'];
G.mastermind=(A,p,done)=>{const[P,Kc,dup]=p,ROWS=10,cols=MMC.slice(0,Kc);setI(t('i_mm',P,Kc));
  const start=()=>{
    const code=dup?Array.from({length:P},()=>rnd(0,Kc-1)):shuffle([...Array(Kc).keys()]).slice(0,P);
    let rows=[],cur=[],fin=false;
    const fb=g=>{let b=0;const cc={},gc={};g.forEach((v,i)=>{if(v===code[i])b++;else{cc[code[i]]=(cc[code[i]]||0)+1;gc[v]=(gc[v]||0)+1}});let wh=0;for(const k in gc)wh+=Math.min(gc[k],cc[k]||0);return[b,wh]};
    const peg=(c,i)=>`<span class="pg ${c==null?'emp':''}" ${c!=null?`style="background:${cols[c]}"`:''} data-s="${i}"></span>`;
    const row=(g,f,act)=>`<div class="mrow ${act?'act':''}"><div class="mpegs">${Array.from({length:P},(_,i)=>peg(g[i],i)).join('')}</div><div class="pins">${f?'●'.repeat(f[0])+'○'.repeat(f[1])+'·'.repeat(P-f[0]-f[1]):''}</div></div>`;
    const render=()=>{
      A.innerHTML=`<div class="mm">${rows.map(r=>row(r.g,r.f)).join('')}${!fin?row(cur,null,true):''}</div>${fin?'':`<div class="mmpal">${cols.map((c,i)=>`<button class="peg" data-c="${i}" style="background:${c}" aria-label="colour ${i+1}"></button>`).join('')}</div><div class="mmact"><button class="btn ghost" id="mmdel">⌫</button><button class="btn" id="mmok" ${cur.length<P?'disabled':''}>${t('check')}</button></div>`}<div class="status">${t('tries',rows.length,ROWS)}</div>`;
      if(fin)return;
      A.querySelectorAll('.peg').forEach(b=>b.onclick=()=>{if(cur.length<P){cur.push(+b.dataset.c);tone(500+cur.length*40,.05);render()}});
      A.querySelector('.mrow.act').querySelectorAll('.pg').forEach(s=>s.onclick=()=>{const i=+s.dataset.s;if(i<cur.length){cur.splice(i,1);render()}});
      A.querySelector('#mmdel').onclick=()=>{cur.pop();render()};
      A.querySelector('#mmok').onclick=()=>{if(cur.length<P)return;const f=fb(cur);rows.push({g:cur,f});cur=[];
        if(f[0]===P){fin=true;render();good();A.querySelector('.status').textContent=t('cracked',rows.length);later(done,1400);return}
        if(rows.length>=ROWS){fin=true;render();bad();A.querySelector('.mm').insertAdjacentHTML('beforeend',`<div class="mrow"><div class="mpegs">${code.map((c,i)=>peg(c,i)).join('')}</div><div class="pins">${t('code')}</div></div>`);retry(A,t('lost'),start);return}
        tone(300+f[0]*80,.12);render();A.querySelector('.mm').scrollTop=1e5};
    };
    render();
  };
  start()};

/* Turm von Hanoi */
const DC=['#e0313b','#f2b632','#2c9a63','#3d7fd9','#d65db1','#8a5a34','#36a86d','#ff8c42'];
G.hanoi=(A,n,done)=>{setI(t('i_hanoi',n));const pegs=[[...Array(n).keys()].map(i=>n-i),[],[]];let sel=-1,moves=0,fin=false;const best=2**n-1;
  const render=()=>{A.innerHTML=`<div class="hanoi">${pegs.map((pg,i)=>`<button class="peg3 ${sel===i?'sel':''}" data-i="${i}" aria-label="peg ${i+1}"><span class="rodv"></span>${pg.map(s=>`<span class="disk" style="width:${24+s*(72/n)}%;background:${DC[(s-1)%DC.length]}"></span>`).join('')}</button>`).join('')}</div><div class="status">${t('moves',moves,best)}</div>`;
    A.querySelectorAll('.peg3').forEach(b=>b.onclick=()=>{if(fin)return;const i=+b.dataset.i;
      if(sel<0){if(pegs[i].length){sel=i;tone(520,.05)}}
      else if(sel===i)sel=-1;
      else{const d=pegs[sel][pegs[sel].length-1],top=pegs[i][pegs[i].length-1];if(top!==undefined&&top<d){bad();sel=-1}else{pegs[i].push(pegs[sel].pop());moves++;tone(380+d*40,.08);sel=-1;if(pegs[2].length===n){fin=true;render();good();A.querySelector('.status').textContent=moves===best?t('perfect',moves):t('moves',moves,best);later(done,1300);return}}}
      render()})};
  render()};

/* Lichter aus */
G.lights=(A,p,done)=>{const[n,k]=p;setI(t('i_lights'));let g,start,moves=0,fin=false;
  const tog=(a,i)=>{const r=(i/n)|0,c=i%n;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr>=0&&rr<n&&cc>=0&&cc<n)a[rr*n+cc]^=1})};
  do{g=Array(n*n).fill(0);shuffle([...Array(n*n).keys()]).slice(0,k).forEach(i=>tog(g,i))}while(!g.some(Boolean));
  start=g.slice();
  const render=()=>{A.innerHTML=`<div class="lgrid" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${g.map((v,i)=>`<button class="lt ${v?'on':''}" data-i="${i}" aria-label="light"></button>`).join('')}</div><div class="status">${t('nmoves',moves)}</div><div class="btns"><button class="btn ghost" id="lres">${t('reset')}</button></div>`;
    A.querySelectorAll('.lt').forEach(b=>b.onclick=()=>{if(fin)return;tog(g,+b.dataset.i);moves++;tone(g[+b.dataset.i]?700:450,.05);render();if(!g.some(Boolean)){fin=true;good();later(done,900)}});
    A.querySelector('#lres').onclick=()=>{if(fin)return;g=start.slice();moves=0;render()}};
  render()};

/* Nonogramm */
G.nonogram=(A,n,done)=>{setI(t('i_nono'));let sol;
  const runs=a=>{const r=[];let c=0;a.forEach(v=>{if(v)c++;else if(c){r.push(c);c=0}});if(c)r.push(c);return r.length?r:[0]};
  do{sol=Array.from({length:n*n},()=>Math.random()<.6?1:0)}while(sol.filter(Boolean).length<n*n*.45);
  const rowA=i=>[...Array(n).keys()].map(c=>i[c]),R=[...Array(n).keys()].map(r=>runs(sol.slice(r*n,r*n+n))),Cc=[...Array(n).keys()].map(c=>runs([...Array(n).keys()].map(r=>sol[r*n+c])));
  const st=Array(n*n).fill(0);let mode=1,fin=false;
  const ok=()=>{for(let r=0;r<n;r++)if(runs(st.slice(r*n,r*n+n).map(v=>v===1?1:0)).join()!==R[r].join())return false;for(let c=0;c<n;c++)if(runs([...Array(n).keys()].map(r=>st[r*n+c]===1?1:0)).join()!==Cc[c].join())return false;return true};
  const rowOk=r=>runs(st.slice(r*n,r*n+n).map(v=>v===1?1:0)).join()===R[r].join(),colOk=c=>runs([...Array(n).keys()].map(r=>st[r*n+c]===1?1:0)).join()===Cc[c].join();
  const render=()=>{
    A.innerHTML=`<div class="nono n${n}" style="grid-template-columns:auto repeat(${n},minmax(0,1fr))"><span></span>${Cc.map((c,i)=>`<span class="cc ${colOk(i)?'ok':''}">${c.join('<br>')}</span>`).join('')}${R.map((rc,r)=>`<span class="rc ${rowOk(r)?'ok':''}">${rc.join(' ')}</span>${[...Array(n).keys()].map(c=>{const i=r*n+c;return `<button class="nc s${st[i]} ${c%5===4&&c<n-1?'br':''} ${r%5===4&&r<n-1?'bb':''}" data-i="${i}" aria-label="cell"></button>`}).join('')}`).join('')}</div><div class="seg2"><button class="${mode===1?'on':''}" data-m="1">■ ${t('fill')}</button><button class="${mode===2?'on':''}" data-m="2">✕ ${t('mark')}</button></div>`;
    A.querySelectorAll('.nc').forEach(b=>b.onclick=()=>{if(fin)return;const i=+b.dataset.i;st[i]=st[i]===mode?0:mode;tone(st[i]===1?560:400,.04);render();if(ok()){fin=true;good();A.querySelectorAll('.nc.s2').forEach(x=>x.classList.replace('s2','s0'));later(done,1100)}});
    A.querySelectorAll('.seg2 button').forEach(b=>b.onclick=()=>{mode=+b.dataset.m;render()});
  };
  render()};

/* Schiebepuzzle */
G.slide=(A,n,done)=>{const NN=n*n;setI(t('i_slide',NN-1));let b,moves=0,fin=false;
  const solved=()=>b.every((v,i)=>v===(i+1)%NN);
  const nb=i=>{const r=(i/n)|0,c=i%n,o=[];if(r>0)o.push(i-n);if(r<n-1)o.push(i+n);if(c>0)o.push(i-1);if(c<n-1)o.push(i+1);return o};
  do{b=[...Array(NN).keys()].map(i=>(i+1)%NN);let e=NN-1,prev=-1;for(let k=0;k<(n===3?60:160);k++){const opts=nb(e).filter(x=>x!==prev),j=pick(opts);[b[e],b[j]]=[b[j],b[e]];prev=e;e=j}}while(solved());
  const move=i=>{if(fin)return;const e=b.indexOf(0);if(!nb(e).includes(i))return;[b[e],b[i]]=[b[i],b[e]];moves++;tone(500,.04);render();if(solved()){fin=true;good();later(done,900)}};
  const render=()=>{A.innerHTML=`<div class="slide" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${b.map((v,i)=>`<button class="tile2 ${v?'':'blank'} ${v&&v===i+1?'home':''}" data-i="${i}" ${v?'':'aria-hidden="true" tabindex="-1"'}>${v||''}</button>`).join('')}</div><div class="status">${t('nmoves',moves)}</div>`;
    A.querySelectorAll('.tile2').forEach(x=>x.onclick=()=>move(+x.dataset.i))};
  keyH=e=>{const z=b.indexOf(0),m={ArrowUp:z+n,ArrowDown:z-n,ArrowLeft:z+1,ArrowRight:z-1}[e.key];if(m!=null){e.preventDefault();if(m>=0&&m<NN&&nb(z).includes(m))move(m)}};
  render()};

/* Minensuche */
G.mines=(A,p,done)=>{const[W,H,M]=p;setI(t('i_mines'));
  const start=()=>{
    let mine=Array(W*H).fill(0),op=Array(W*H).fill(0),fl=Array(W*H).fill(0),first=true,over=false,flagMode=false;
    const nb=i=>{const r=(i/W)|0,c=i%W,o=[];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const rr=r+dr,cc=c+dc;if(rr>=0&&rr<H&&cc>=0&&cc<W)o.push(rr*W+cc)}return o};
    const cnt=i=>nb(i).filter(j=>mine[j]).length;
    const place=s=>{const ban=new Set([s,...nb(s)]);shuffle([...Array(W*H).keys()].filter(i=>!ban.has(i))).slice(0,M).forEach(i=>mine[i]=1)};
    const open=s=>{const q=[s];while(q.length){const i=q.pop();if(op[i]||fl[i])continue;op[i]=1;if(!cnt(i))nb(i).forEach(j=>{if(!op[j]&&!mine[j])q.push(j)})}};
    const render=()=>{
      const left=M-fl.reduce((a,b)=>a+b,0);
      A.innerHTML=`<div class="mines" style="grid-template-columns:repeat(${W},minmax(0,1fr))">${mine.map((m,i)=>{const o=op[i],c=o&&!m?cnt(i):0;return `<button class="mc2 ${o?'o':''} ${o&&m?'boom':''} n${c}" data-i="${i}" aria-label="field">${o?(m?'💣':(c||'')):(fl[i]?'🚩':'')}</button>`}).join('')}</div><div class="seg2"><button class="${flagMode?'':'on'}" data-f="0">⛏️ ${t('dig')}</button><button class="${flagMode?'on':''}" data-f="1">🚩 ${t('flag')}</button></div><div class="status">${t('minesleft',left)}</div>`;
      A.querySelectorAll('.seg2 button').forEach(b=>b.onclick=()=>{flagMode=b.dataset.f==='1';render()});
      A.querySelectorAll('.mc2').forEach(b=>{const i=+b.dataset.i;
        b.oncontextmenu=e=>{e.preventDefault();act(i,true)};b.onclick=()=>act(i,flagMode)});
      if(over==='lose')retry(A,t('boom'),start);
    };
    const act=(i,flag)=>{if(over)return;
      if(flag){if(!op[i]){fl[i]^=1;tone(600,.04);render()}return}
      if(fl[i]||op[i])return;
      if(first){place(i);first=false}
      if(mine[i]){mine.forEach((m,j)=>{if(m)op[j]=1});over='lose';bad();render();return}
      open(i);tone(480,.05);
      if(op.filter(Boolean).length===W*H-M){over='win';render();A.querySelector('.status').textContent='🎉';good();later(done,1000);return}
      render()};
    render();
  };
  start()};

/* Wörter raten */
const WL={1:'BLUME APFEL KERZE STERN ENGEL SONNE TISCH LAMPE NACHT KATZE PFERD VOGEL BIRNE TANNE KUGEL LICHT SCHAL MÜTZE STUHL FEUER WOLKE BRIEF PAKET HONIG INSEL JACKE PIRAT ZEBRA TIGER BLATT',
 2:'FROST GABEL MAGIE NEBEL OLIVE RADIO SPIEL TRAUM WÜSTE FLÖTE GLÜCK HAFEN KRAFT MOTOR NOTIZ ORGEL PLATZ REGEN SALAT VILLA WAGEN ZWERG KÄFIG BIBER CHAOS DAMPF EIMER FABEL GEIST HÜGEL ANGST BLITZ KLANG ABEND',
 3:'ÄTHER ESSAY FAZIT GENRE HUMOR IDEAL KRISE LOGIK MORAL OPTIK PHASE QUOTE SKALA THESE WILLE ZITAT BONUS DOGMA ELITE FOKUS KODEX LIMIT NOMEN ORBIT RADAR TEMPO VIRUS AROMA KARMA LOTSE KANON POKAL STURM TOAST'};
G.wordle=(A,lv,done)=>{setI(t('i_wordle'));const LIST=WL[lv].split(' ').filter(w=>[...w].length===5);
  const KB=['QWERTZUIOPÜ','ASDFGHJKLÖÄ','⏎YXCVBNM⌫'];
  const start=()=>{
    const ans=[...pick(LIST)];let rows=[],cur=[],over=false;const ks={};
    const score=g=>{const res=Array(5).fill('x'),left={};ans.forEach((ch,i)=>{if(g[i]===ch)res[i]='g';else left[ch]=(left[ch]||0)+1});g.forEach((ch,i)=>{if(res[i]!=='g'&&left[ch]){res[i]='y';left[ch]--}});return res};
    const render=()=>{
      const all=[...rows.map(r=>r),...(rows.length<6&&!over?[{g:cur,r:null}]:[])];while(all.length<6)all.push({g:[],r:null});
      A.innerHTML=`<div class="wd">${all.map(r=>`<div class="wrow2">${[0,1,2,3,4].map(i=>`<span class="wc ${r.r?r.r[i]:''} ${r.g[i]&&!r.r?'typed':''}">${r.g[i]||''}</span>`).join('')}</div>`).join('')}</div>${over?'':`<div class="kb">${KB.map(row=>`<div>${[...row].map(k=>`<button class="k ${ks[k]||''} ${k==='⏎'||k==='⌫'?'wide':''}" data-k="${k}">${k}</button>`).join('')}</div>`).join('')}</div>`}<div class="status"></div>`;
      A.querySelectorAll('.k').forEach(b=>b.onclick=()=>key(b.dataset.k));
      if(over==='lose')retry(A,`${t('word')} <b>${ans.join('')}</b>`,start);
    };
    const key=k=>{if(over)return;
      if(k==='⌫')cur.pop();
      else if(k==='⏎'){if(cur.length<5){bad();return}const r=score(cur);rows.push({g:cur,r});const rk={x:1,y:2,g:3};r.forEach((v,i)=>{const ch=cur[i];if(!ks[ch]||rk[v]>rk[ks[ch]])ks[ch]=v});
        const win=r.every(v=>v==='g');cur=[];if(win){over='win';render();good();A.querySelector('.status').textContent='🎉';later(done,1200);return}
        if(rows.length===6){over='lose';bad();render();return}tone(420,.06)}
      else if(cur.length<5){cur.push(k);tone(560,.03)}
      render()};
    keyH=e=>{const k=e.key.toUpperCase();if(e.key==='Enter'){e.preventDefault();key('⏎')}else if(e.key==='Backspace')key('⌫');else if(/^[A-ZÄÖÜ]$/.test(k))key(k)};
    render();
  };
  start()};

/* Hölzchen-Duell (Nim) */
G.nim=(A,lv,done)=>{const[Nn,Kk]=[[11,2],[15,3],[21,3]][lv-1];setI(t('i_nim',Kk));
  const start=()=>{let left=Nn,busy=false,msg=t('yourturn');
    const render=()=>{A.innerHTML=`<div class="sticks">${'<i></i>'.repeat(left)}${'<i class="gone"></i>'.repeat(Nn-left)}</div><div class="eq">${left}</div><div class="status">${msg}</div><div class="opts nums">${[...Array(Kk)].map((_,i)=>`<button class="opt" data-n="${i+1}" ${busy||i+1>left?'disabled':''}>${i+1}</button>`).join('')}</div>`;
      A.querySelectorAll('.opt').forEach(b=>b.onclick=()=>take(+b.dataset.n))};
    const take=x=>{if(busy)return;left-=x;tone(500,.06);if(left===0){msg='🎉';render();good();later(done,900);return}
      busy=true;msg='…';render();
      later(()=>{let c=left%(Kk+1);if(!c||Math.random()<[0.6,0.3,0][lv-1])c=rnd(1,Math.min(Kk,left));left-=c;msg=t('itake',c);busy=false;
        if(left===0){render();bad();retry(A,t('nimlost'),start);return}msg+=' '+t('yourturn');render()},800)};
    render()};
  start()};
