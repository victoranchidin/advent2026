/* ===== Stich-Wette: Kartenspiel (Stiche vorhersagen, höchste Karte gewinnt, Chilis für jeden Fehler) ===== */
const KCFG=L=>L<=2?{N:20,hands:[2,3,3],bots:2,smart:.4,miss:0,rule:0}:L<=4?{N:30,hands:[3,4,5],bots:2,smart:.6,miss:L===4,rule:1}:L<=6?{N:40,hands:[3,4,5,6],bots:2,smart:.8,miss:1,rule:1}:{N:55,hands:L===9?[3,5,7,5]:[4,5,6,5],bots:3,smart:L===9?1:.85,miss:1,rule:1};
const BOTS=[['Rudi','🦌'],['Elfi','🧝'],['Bruno','🐻']];
G.karten=(A,_,done)=>{
  const L=store.level||1,C=KCFG(L);setI(t('i_karten'));
  const start=()=>{
    const P=[{n:t('you'),e:'🙂',h:true},...BOTS.slice(0,C.bots).map(([n,e])=>({n,e}))];
    P.forEach(p=>p.chili=0);
    let ri=0,first=rnd(0,P.length-1),st={};
    const str=v=>st.low?-v:v;
    const card=(v,extra='')=>{const hue=Math.round(200-160*(v-1)/(C.N-1));return `<span class="kc ${extra}" style="--h:${hue}"><b>${v}</b><i>${'🌶'.repeat(1+Math.floor(3*(v-1)/C.N))}</i></span>`};
    const board=()=>`<div class="kp">${P.map((p,i)=>`<div class="kpl ${st.turn===i&&st.phase!=='end'?'on':''}"><span class="ke">${p.e}</span><b>${p.n}</b><span>${t('kbid')}: ${p.bid==null?'–':p.bid}</span><span>${t('ktricks')}: ${p.won||0}</span><span class="kch">🌶 ${p.chili}</span></div>`).join('')}</div>${st.mission?`<div class="kmis">${st.mission}</div>`:''}`;
    const deal=()=>{
      const k=C.hands[ri],deck=shuffle([...Array(C.N).keys()].map(x=>x+1));
      st={k,low:false,blind:false,phase:'bid',lead:first,turn:first,trick:[],tno:0,bids:0};
      if(C.miss&&ri>0){const m=pick(['n','low','blind']);if(m==='low'){st.low=true;st.mission='⬇️ '+t('mLow')}else if(m==='blind'){st.blind=true;st.mission='🙈 '+t('mBlind')}}
      P.forEach((p,i)=>{p.hand=deck.slice(i*k,i*k+k).sort((a,b)=>a-b);p.bid=null;p.won=0});
      bidStep();
    };
    const botBid=(i,last,sum)=>{const p=P[i],o=P.length-1;let e=st.blind?st.k/P.length:p.hand.reduce((s,v)=>{const q=st.low?(C.N-v)/(C.N-1):(v-1)/(C.N-1);return s+q**o},0);
      if(Math.random()>C.smart)e+=pick([-1,0,1]);let b=Math.max(0,Math.min(st.k,Math.round(e)));
      if(last&&C.rule&&b===st.k-sum)b=(b+1<=st.k&&e>=b)?b+1:(b>0?b-1:b+1);return b};
    const order=()=>[...Array(P.length).keys()].map(j=>(first+j)%P.length);
    const bidStep=()=>{
      const ord=order(),idx=ord.findIndex(i=>P[i].bid==null);
      if(idx<0){st.phase='play';st.turn=st.lead;return playStep()}
      const i=ord[idx],last=idx===P.length-1,sum=P.reduce((s,p)=>s+(p.bid||0),0);st.turn=i;
      if(P[i].h){
        const ban=last&&C.rule?st.k-sum:-1;
        A.innerHTML=`${board()}<div class="qq">${t('kask',st.k)}</div>${ban>=0&&ban<=st.k?`<div class="khint">${t('knot',ban)}</div>`:''}<div class="opts nums">${[...Array(st.k+1).keys()].map(b=>`<button class="opt" data-b="${b}" ${b===ban?'disabled':''}>${b}</button>`).join('')}</div><div class="khand">${st.blind?P[0].hand.map(()=>'<span class="kc back"></span>').join(''):P[0].hand.map(v=>card(v)).join('')}</div>`;
        A.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{P[0].bid=+b.dataset.b;tone(560,.06);bidStep()});
      }else{
        A.innerHTML=`${board()}<div class="qq">${P[i].e} ${t('kthinks',P[i].n)}</div><div class="khand">${st.blind?P[0].hand.map(()=>'<span class="kc back"></span>').join(''):P[0].hand.map(v=>card(v)).join('')}</div>`;
        later(()=>{P[i].bid=botBid(i,last,sum);tone(420,.05);bidStep()},650);
      }
    };
    const botPlay=i=>{const p=P[i],need=p.bid-p.won,h=p.hand.slice().sort((a,b)=>str(a)-str(b));
      if(Math.random()>C.smart)return pick(h);
      if(!st.trick.length)return need>0?h[h.length-1]:h[0];
      const best=Math.max(...st.trick.map(x=>str(x.v)));
      if(need>0){const w=h.find(v=>str(v)>best);return w!=null?w:h[0]}
      const l=h.filter(v=>str(v)<best);return l.length?l[l.length-1]:h[0]};
    const table=()=>`<div class="ktable">${st.trick.map(x=>`<div class="kslot">${card(x.v,x.win?'kwin':'')}<small>${P[x.p].e} ${P[x.p].n}</small></div>`).join('')||`<div class="kempty">${st.lead===0?t('kyoulead'):t('klead',P[st.lead].n)}</div>`}</div>`;
    const playStep=()=>{
      if(st.trick.length===P.length){
        let wi=st.trick.reduce((b,x)=>str(x.v)>str(b.v)?x:b);wi.win=true;P[wi.p].won++;
        A.innerHTML=`${board()}${table()}<div class="qq">${wi.p===0?t('kyoutake'):t('ktakes',P[wi.p].n)}</div><div class="khand">${P[0].hand.map(v=>card(v,'dim')).join('')}</div>`;
        wi.p===0?good():tone(330,.08);
        later(()=>{st.trick=[];st.lead=wi.p;st.turn=wi.p;st.tno++;if(st.tno===st.k)return endRound();playStep()},1300);return}
      const i=st.turn;
      if(P[i].h){
        A.innerHTML=`${board()}${table()}<div class="qq">${t('kplay')}</div><div class="khand">${P[0].hand.map(v=>`<button class="kbtn" data-v="${v}">${card(v)}</button>`).join('')}</div>`;
        A.querySelectorAll('.kbtn').forEach(b=>b.onclick=()=>{const v=+b.dataset.v;P[0].hand=P[0].hand.filter(x=>x!==v);st.trick.push({p:0,v});tone(500,.05);st.turn=(i+1)%P.length;playStep()});
      }else{
        A.innerHTML=`${board()}${table()}<div class="qq">${P[i].e} …</div><div class="khand">${P[0].hand.map(v=>card(v,'dim')).join('')}</div>`;
        later(()=>{const v=botPlay(i);P[i].hand=P[i].hand.filter(x=>x!==v);st.trick.push({p:i,v});tone(400,.05);st.turn=(i+1)%P.length;playStep()},700);
      }
    };
    const endRound=()=>{
      P.forEach(p=>{p.d=Math.abs(p.bid-p.won);p.chili+=p.d});st.phase='end';
      const lastR=ri===C.hands.length-1;
      A.innerHTML=`${board()}<div class="kres">${P.map(p=>`<div>${p.e} <b>${p.n}</b>: ${t('kbid')} ${p.bid}, ${t('ktricks')} ${p.won} → ${p.d?'+'+p.d+' 🌶':'✓ '+t('kexact')}</div>`).join('')}</div><div class="btns"><button class="btn" id="knext">${lastR?t('kresult'):t('knext')}</button></div>`;
      P[0].d===0?good():bad();
      A.querySelector('#knext').onclick=()=>{if(!lastR){ri++;first=(first+1)%P.length;return deal()}
        const me=P[0].chili,min=Math.min(...P.slice(1).map(p=>p.chili));
        if(me<=min){A.innerHTML=`${board()}<div class="qq">🏆 ${t('kwin',me)}</div>`;good();later(done,1200)}
        else{A.innerHTML=`${board()}<div class="status"></div>`;bad();retry(A,t('klose',me,min),start)}};
    };
    deal();
  };
  start();
};
