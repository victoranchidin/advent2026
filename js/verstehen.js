/* ===== Verstehen: kurzer Text + Fragen (Ja/Nein oder Auswahl). Texte werden erzeugt, Antworten berechnet. ===== */
const KIDS=[['Lena','f'],['Noah','m'],['Mia','f'],['Luca','m'],['Emma','f'],['Elias','m'],['Lea','f'],['Tim','m'],['Sara','f'],['Leon','m'],['Nina','f'],['Jonas','m']];
const pickN=(arr,k)=>shuffle(arr).slice(0,k);
const cap=s=>s[0].toUpperCase()+s.slice(1);
const pr=g=>g==='f'?'sie':'er';
const JA='Ja',NEIN='Nein',KW='Das kann man nicht wissen.';
const YN=(q,v)=>[q,v?JA:NEIN,[JA,NEIN]];
const YNK=(q,v)=>[q,v===1?JA:v===0?NEIN:KW,[JA,NEIN,KW]];
const MC=(q,a,ws)=>{const A=String(a),w=[...new Set(ws.map(String))].filter(x=>x!==A).slice(0,3);return[q,A,shuffle([A,...w])]};
const otherNums=(a,lo=0)=>{const s=new Set();for(const d of shuffle([1,-1,2,-2,3]))if(s.size<2&&a+d>=lo&&a+d!==a)s.add(a+d);return[...s]};
const hm=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;

const VG={
 /* Stufe 1–2 */
 besitz:()=>{const OBJ=[['Ball','m'],['Mütze','f'],['Velo','n'],['Schal','m'],['Tasche','f'],['Buch','n'],['Hut','m'],['Puppe','f'],['Auto','n']],COL=['rot','blau','grün','gelb'],ak={m:['einen','en'],f:['eine','e'],n:['ein','es']},de={m:'der',f:'die',n:'das'};
  const[n,g]=pick(KIDS),[o,og]=pick(OBJ),[c,c2,c3]=pickN(COL,3),others=pickN(OBJ.filter(x=>x[0]!==o),2);
  return{t:`${n} hat ${ak[og][0]} ${c}${ak[og][1]} ${o}. ${cap(pr(g))} spielt gern damit.`,q:[YN(`Hat ${n} ${ak[og][0]} ${o}?`,1),YN(`Ist ${de[og]} ${o} ${c2}?`,0),MC(`Welche Farbe hat ${de[og]} ${o}?`,c,[c2,c3]),MC(`Was hat ${n}?`,`${ak[og][0]} ${o}`,others.map(([x,xg])=>`${ak[xg][0]} ${x}`))]}},
 tiere:()=>{const AN=['der Hund','die Katze','das Kaninchen','der Vogel','die Maus'],PL=['im Korb','auf dem Sofa','im Garten','unter dem Tisch','auf dem Bett'],v=pick(['schläft','sitzt','liegt']);
  const[a1,a2,a3]=pickN(AN,3),[p1,p2,p3]=pickN(PL,3);
  return{t:`${cap(a1)} ${v} ${p1}. ${cap(a2)} ${v} ${p2}.`,q:[MC(`Wo ${v} ${a1}?`,p1,[p2,p3]),YN(`${cap(v)} ${a2} ${p1}?`,0),MC(`Wer ${v} ${p2}?`,cap(a2),[cap(a1),cap(a3)])]}},
 zaehlen:L=>{const T=['Hasen','Vögel','Enten','Katzen','Hunde','Schafe'],[X,Y]=pickN(T,2),pl=pick(['Im Garten','Auf der Wiese','Im Stall','Am See']);let a=rnd(2,6),b=rnd(2,6);while(b===a)b=rnd(2,6);
  const q=[YN(`Sind es ${a} ${X}?`,1),MC(`Wie viele ${Y} sind es?`,b,[a,...otherNums(b,1)].filter(x=>x!==b)),YN(`Sind es mehr ${Y} als ${X}?`,b>a)];
  if(L>1)q.push(MC('Wie viele Tiere sind es zusammen?',a+b,otherNums(a+b,2)));
  return{t:`${pl} sind ${a} ${X} und ${b} ${Y}.`,q}},
 mehr:()=>{const o=pick(['Guetzli','Murmeln','Sticker','Nüsse','Mandarinen']),[[n1],[n2]]=pickN(KIDS,2),a=rnd(4,9),d=rnd(2,3),up=Math.random()<.6,b=up?a+d:a-d;
  return{t:`${n1} hat ${a} ${o}. ${n2} hat ${d} ${o} ${up?'mehr':'weniger'} als ${n1}.`,q:[MC(`Wie viele ${o} hat ${n2}?`,b,[a,up?a-d:a+d,b+1].filter(x=>x!==b&&x>0)),MC(`Wer hat mehr ${o}?`,up?n2:n1,[up?n1:n2,'beide gleich viele']),YN(`Hat ${n1} weniger ${o} als ${n2}?`,up),MC(`Wie viele ${o} haben die beiden zusammen?`,a+b,[a+b+d,2*a,a+b-1].filter(x=>x!==a+b))]}},
 reihenfolge:()=>{const ACT=[['putzt','die Zähne','Zähne putzen'],['zieht','sich an','sich anziehen'],['isst','Frühstück','Frühstück essen'],['packt','die Schultasche','die Schultasche packen'],['kämmt','sich die Haare','sich die Haare kämmen']];
  const[n,g]=pick(KIDS),p=pr(g),[x,y,z,w]=pickN(ACT,4);
  return{t:`Am Morgen steht ${n} auf. Zuerst ${x[0]} ${p} ${x[1]}. Dann ${y[0]} ${p} ${y[1]}. Zum Schluss ${z[0]} ${p} ${z[1]}.`,q:[MC(`Was macht ${n} zuerst?`,x[2],[y[2],z[2]]),MC(`Was macht ${n} direkt nach «${x[2]}»?`,y[2],[z[2],w[2]]),MC(`Was macht ${n} zum Schluss?`,z[2],[x[2],y[2]]),YN(`Macht ${n} auch «${w[2]}»?`,0)]}},
 /* Stufe 3–4 */
 vergleich:L=>{const AT=pick([['grösser','kleiner','am grössten','am kleinsten'],['älter','jünger','am ältesten','am jüngsten'],['schneller','langsamer','am schnellsten','am langsamsten']]),k=L>=4?4:3,P=pickN(KIDS,k).map(x=>x[0]);
  const cl=[];for(let i=0;i<k-1;i++)cl.push(Math.random()<(L>=4?.5:.2)?`${P[i+1]} ist ${AT[1]} als ${P[i]}.`:`${P[i]} ist ${AT[0]} als ${P[i+1]}.`);
  const q=[MC(`Wer ist ${AT[2]}?`,P[0],P.slice(1)),MC(`Wer ist ${AT[3]}?`,P[k-1],P.slice(0,k-1)),YN(`Ist ${P[k-1]} ${AT[0]} als ${P[0]}?`,0),YN(`Ist ${P[1]} ${AT[0]} als ${P[k-1]}?`,1)];
  return{t:shuffle(cl).join(' '),q}},
 fahrplan:()=>{const C=['Zürich','Bern','Basel','Luzern','Chur','St. Gallen','Winterthur','Thun'],[fr_,to,x]=pickN(C,3),dep=60*rnd(6,18)+5*rnd(0,11),dur=5*rnd(4,19),arr=dep+dur,hh=Math.floor(arr/60)+(Math.random()<.5?0:1);
  return{t:`Der Zug nach ${to} fährt um ${hm(dep)} Uhr in ${fr_} ab. Die Fahrt dauert ${dur} Minuten.`,q:[MC(`Wohin fährt der Zug?`,to,[fr_,x]),MC(`Um wie viel Uhr kommt der Zug in ${to} an?`,hm(arr),[hm(arr+10),hm(arr-10),hm(dep+60)].filter(v=>v!==hm(arr))),YN(`Kommt der Zug vor ${hh}:00 Uhr an?`,arr<hh*60),YN(`Dauert die Fahrt länger als eine Stunde?`,dur>60)]}},
 reihe:()=>{const P=pickN(KIDS,4).map(x=>x[0]);
  return{t:`Vier Kinder stehen in einer Reihe. ${P[0]} steht ganz links. ${P[3]} steht ganz rechts. ${P[1]} steht direkt rechts neben ${P[0]}. ${P[2]} steht auch in der Reihe.`,q:[MC(`Wer steht zwischen ${P[1]} und ${P[3]}?`,P[2],[P[0],P[1]]),YN(`Steht ${P[1]} neben ${P[3]}?`,0),MC(`Wie viele Kinder stehen links von ${P[3]}?`,3,[2,4,1]),MC(`Wer steht an zweiter Stelle von links?`,P[1],[P[2],P[0]])]}},
 alle:()=>{const S=pick([{all:'Alle Kinder im Chor singen gern.',in:'ist im Chor',qin:x=>`Ist ${x} im Chor?`,yes:'singt gern',no:'singt nicht gern',qyes:x=>`Singt ${x} gern?`},
    {all:'Alle Kinder im Fussballclub haben Fussballschuhe.',in:'ist im Fussballclub',qin:x=>`Ist ${x} im Fussballclub?`,yes:'hat Fussballschuhe',no:'hat keine Fussballschuhe',qyes:x=>`Hat ${x} Fussballschuhe?`},
    {all:'Alle Kinder der Klasse 4a haben ein Velo.',in:'geht in die Klasse 4a',qin:x=>`Geht ${x} in die Klasse 4a?`,yes:'hat ein Velo',no:'hat kein Velo',qyes:x=>`Hat ${x} ein Velo?`}]);
  const[A,B,C]=pickN(KIDS,3).map(x=>x[0]);
  return{t:`${S.all} ${A} ${S.in}. ${B} ${S.yes}. ${C} ${S.no}.`,q:[YNK(S.qyes(A),1),YNK(S.qin(B),-1),YNK(S.qin(C),0),YNK(S.qyes(C),0)]}},
 /* Stufe 5–9 */
 grid:L=>{const k=L>=7?4:3,P=pickN(KIDS,k).map(x=>x[0]),IT=pickN([['den Hund','keinen Hund','Hund'],['die Katze','keine Katze','Katze'],['das Kaninchen','kein Kaninchen','Kaninchen'],['den Papagei','keinen Papagei','Papagei'],['die Schildkröte','keine Schildkröte','Schildkröte']],k);
  const sol=shuffle([...Array(k).keys()]);const perms=[];const pm=(a,l)=>{if(l===k){perms.push(a.slice());return}for(let i=l;i<k;i++){[a[l],a[i]]=[a[i],a[l]];pm(a,l+1);[a[l],a[i]]=[a[i],a[l]]}};pm([...Array(k).keys()],0);
  const pool=[];for(let i=0;i<k;i++)for(let j=0;j<k;j++)pool.push(sol[i]===j?{i,j,pos:1}:{i,j,pos:0});
  const fits=(p,c)=>c.every(x=>x.pos?p[x.i]===x.j:p[x.i]!==x.j);
  let cl=[];for(const c of shuffle(pool.filter(c=>!c.pos)).concat(shuffle(pool.filter(c=>c.pos)))){if(perms.filter(p=>fits(p,cl)).length===1)break;cl.push(c)}
  for(let i=cl.length-1;i>=0;i--){const rest=cl.filter((_,j)=>j!==i);if(perms.filter(p=>fits(p,rest)).length===1)cl=rest}
  cl=shuffle(cl);
  const txt=`${P.join(', ').replace(/, ([^,]*)$/,' und $1')} haben je ein Haustier: ${IT.map(x=>x[0].split(' ')[0]==='den'?'einen '+x[2]:x[0].split(' ')[0]==='die'?'eine '+x[2]:'ein '+x[2]).join(', ').replace(/, ([^,]*)$/,' und $1')}. `+cl.map(c=>`${P[c.i]} hat ${c.pos?IT[c.j][0]:IT[c.j][1]}.`).join(' ');
  const inv=[];sol.forEach((j,i)=>inv[j]=i);const j1=rnd(0,k-1),i2=rnd(0,k-1),i3=(i2+1)%k;
  return{chk:perms.filter(p=>fits(p,cl)).length,t:txt,long:k>3,q:[MC(`Wer hat ${IT[j1][0]}?`,P[inv[j1]],P.filter((_,i)=>i!==inv[j1])),MC(`Welches Tier hat ${P[i2]}?`,IT[sol[i2]][2],IT.filter((_,j)=>j!==sol[i2]).map(x=>x[2])),YN(`Hat ${P[i3]} ${IT[j1][0]}?`,sol[i3]===j1)]}},
 wenn:()=>{const[n,g]=pick(KIDS),p=pr(g),R=shuffle([
   {t:`Wenn es regnet, fährt ${n} mit dem Bus zur Schule. Heute fährt ${p} mit dem Velo.`,q:YNK('Regnet es heute?',0)},
   {t:`Wenn ${n} die Hausaufgaben fertig hat, darf ${p} gamen. Heute darf ${p} gamen.`,q:YNK(`Hat ${n} heute die Hausaufgaben fertig?`,-1)},
   {t:`Wenn der See zugefroren ist, geht ${n} Schlittschuh laufen. Heute ist der See zugefroren.`,q:YNK(`Geht ${n} heute Schlittschuh laufen?`,1)},
   {t:`Wenn es schneit, baut ${n} einen Schneemann. Heute schneit es nicht.`,q:YNK(`Baut ${n} heute einen Schneemann?`,-1)},
   {t:`Wenn ${n} krank ist, bleibt ${p} zu Hause. Heute ist ${p} in der Schule.`,q:YNK(`Ist ${n} heute krank?`,0)}]).slice(0,3);
  return{t:R.map(r=>r.t).join(' '),long:1,q:R.map(r=>r.q)}},
 kalender:()=>{const D=WD.de,[d1,d2]=pickN([0,1,2,3,4],2).sort((a,b)=>a-b),tr=pick(['Das Schwimmtraining','Die Musikstunde','Das Fussballtraining','Der Zeichenkurs']),today=rnd(0,6),dt=rnd(3,20);
  let nx=1;while(![d1,d2].includes((today+nx)%7))nx++;const yes=[d1,d2].includes((today+6)%7),nd=(today+nx)%7;
  return{t:`${tr} findet jeden ${D[d1]} und jeden ${D[d2]} statt. Heute ist ${D[today]}, der ${dt}. Dezember.`,q:[MC('An welchem Wochentag ist das nächste Mal?',D[nd],D.filter(x=>x!==D[nd]).slice(0,2)),MC('Welches Datum ist das nächste Mal?',`${dt+nx}. Dezember`,[`${dt+nx+1}. Dezember`,`${dt+nx-1}. Dezember`]),YN(`Fand es gestern (${D[(today+6)%7]}) statt?`,yes),MC('Wie oft pro Woche findet es statt?',2,[1,3])]}},
 anteil:()=>{const v=pick([[2,3,'ein Sechstel',6],[4,2,'ein Viertel',4],[3,3,'ein Drittel',3]]),n=v[3]*pick([4,5,6])*(v[0]===2?1:1),a=n/v[0],b=n/v[1],c=n-a-b;
  const fa={2:'Die Hälfte',4:'Ein Viertel',3:'Ein Drittel'}[v[0]],fb={3:'ein Drittel',2:'die Hälfte'}[v[1]];
  return{t:`In der Klasse sind ${n} Jugendliche. ${fa} kommt mit dem Velo zur Schule, ${fb} nimmt den Bus, und der Rest geht zu Fuss.`,q:[MC('Wie viele gehen zu Fuss?',c,otherNums(c,1)),YN('Nehmen mehr Jugendliche den Bus als das Velo?',b>a),MC('Welcher Anteil geht zu Fuss?',v[2],['ein Sechstel','ein Viertel','ein Drittel','die Hälfte'].filter(x=>x!==v[2]).slice(0,2)),MC('Wie viele kommen mit dem Velo?',a,otherNums(a,1))]}},
 syllog:()=>{const W=pickN(['Zorbs','Plinks','Mafuls','Trulen','Wopse','Gnuffs'],3),[A,B,C]=W;
  const F=pick([
   {p:`Alle ${A} sind ${B}. Alle ${B} sind ${C}.`,c:[[`Alle ${A} sind ${C}.`,1],[`Alle ${C} sind ${A}.`,0],[`Alle ${B} sind ${A}.`,0]]},
   {p:`Alle ${A} sind ${B}. Einige ${B} sind ${C}.`,c:[[`Einige ${A} sind ${C}.`,0],[`Alle ${B} sind ${C}.`,0],[`Alle ${A} sind ${B}.`,1]]},
   {p:`Keine ${A} sind ${B}. Alle ${C} sind ${A}.`,c:[[`Keine ${C} sind ${B}.`,1],[`Alle ${A} sind ${C}.`,0],[`Keine ${B} sind ${C}.`,1]]},
   {p:`Einige ${A} sind ${B}. Alle ${B} sind ${C}.`,c:[[`Einige ${A} sind ${C}.`,1],[`Alle ${A} sind ${C}.`,0],[`Alle ${C} sind ${B}.`,0]]},
   {p:`Alle ${A} sind ${B}. Keine ${C} sind ${B}.`,c:[[`Keine ${C} sind ${A}.`,1],[`Keine ${A} sind ${C}.`,1],[`Einige ${A} sind ${C}.`,0]]}]);
  return{t:`Stell dir eine Fantasiewelt vor: ${F.p}`,q:shuffle(F.c).map(([s,v])=>YN(`Folgt daraus zwingend: «${s}»?`,v))}},
 nur:()=>{const S=pick([{r:'Nur wer ein Ticket hat, darf in den Konzertsaal.',has:'hat ein Ticket',hasnt:'hat kein Ticket',inn:'ist im Konzertsaal',qh:x=>`Hat ${x} ein Ticket?`,qi:x=>`Darf ${x} sicher in den Saal?`},
   {r:'Nur wer das Schwimmabzeichen hat, darf ins tiefe Becken.',has:'hat das Schwimmabzeichen',hasnt:'hat kein Schwimmabzeichen',inn:'schwimmt im tiefen Becken',qh:x=>`Hat ${x} das Schwimmabzeichen?`,qi:x=>`Darf ${x} sicher ins tiefe Becken?`},
   {r:'Nur wer das Passwort kennt, kommt ins System.',has:'kennt das Passwort',hasnt:'kennt das Passwort nicht',inn:'ist im System angemeldet',qh:x=>`Kennt ${x} das Passwort?`,qi:x=>`Kommt ${x} sicher ins System?`}]);
  const[A,B,C]=pickN(KIDS,3).map(x=>x[0]);
  return{t:`${S.r} ${A} ${S.inn}. ${B} ${S.has}. ${C} ${S.hasnt}.`,long:1,q:[YNK(S.qh(A),1),YNK(S.qi(B),-1),YNK(S.qi(C),0),YNK(S.qh(C),0)]}},
 ritter:L=>{const k=L>=9?3:2,N=['Aron','Bea','Cem'].slice(0,k);
  const ST=(s)=>{const o=[...Array(k).keys()].filter(x=>x!==s),L2=[];
    o.forEach(x=>{L2.push({tx:`${N[x]} ist ein Schurke.`,f:r=>!r[x]},{tx:`${N[x]} ist ein Ritter.`,f:r=>r[x]},{tx:`${N[x]} und ich sind vom gleichen Typ.`,f:r=>r[x]===r[s]},{tx:`${N[x]} und ich sind beide Ritter.`,f:r=>r[x]&&r[s]})});
    L2.push({tx:`Mindestens einer von uns ${k===2?'beiden':'dreien'} ist ein Schurke.`,f:r=>r.some(v=>!v)});
    if(k===3)for(const c of[1,2])L2.push({tx:`Genau ${c===1?'einer':'zwei'} von uns ${c===1?'ist ein Ritter':'sind Ritter'}.`,f:r=>r.filter(Boolean).length===c});
    return L2};
  const all=[];for(let m=0;m<2**k;m++)all.push([...Array(k)].map((_,i)=>!!(m>>i&1)));
  let roles,said;for(let tries=0;tries<20000;tries++){roles=pick(all);said=[...Array(k).keys()].map(s=>{const c=ST(s).filter(x=>x.f(roles)===roles[s]);return Math.random()<.85&&c.length?pick(c):null});
    if(said.every(x=>!x))continue;const ok=all.filter(r=>said.every((x,s)=>!x||x.f(r)===r[s]));if(ok.length===1)break}
  const nm=r=>r?'Ritter':'Schurke',q=N.map((n,i)=>[`Was ist ${n}?`,nm(roles[i]),['Ritter','Schurke']]);
  if(k===3)q.push(MC('Wie viele Ritter gibt es?',roles.filter(Boolean).length,[0,1,2,3].filter(x=>x!==roles.filter(Boolean).length)));
  return{chk:all.filter(r=>said.every((x,s)=>!x||x.f(r)===r[s])).length*(said.some(Boolean)?1:9),t:`Auf einer Insel leben Ritter, die immer die Wahrheit sagen, und Schurken, die immer lügen. Du triffst ${N.join(k===2?' und ':', ').replace(', Cem',' und Cem')}. `+said.map((x,s)=>x?`${N[s]} sagt: «${x.tx}»`:'').filter(Boolean).join(' '),long:1,q}}
};
const VPOOL={1:['besitz','tiere','zaehlen'],2:['tiere','zaehlen','mehr','reihenfolge'],3:['mehr','vergleich','fahrplan','reihe','reihenfolge'],4:['vergleich','fahrplan','reihe','alle','mehr'],5:['grid','wenn','kalender','alle','vergleich'],6:['grid','wenn','kalender','anteil','alle'],7:['grid','syllog','wenn','anteil','kalender'],8:['grid','syllog','ritter','anteil','wenn'],9:['ritter','syllog','nur','grid','ritter','anteil']};
const VN={besitz:['Wer hat was?','Who has what?'],tiere:['Wo ist das Tier?','Where is the animal?'],zaehlen:['Lesen und zählen','Read and count'],mehr:['Mehr oder weniger','More or less'],reihenfolge:['Was kommt zuerst?','What comes first?'],vergleich:['Wer ist am …?','Who is the most …?'],fahrplan:['Fahrplan lesen','Reading a timetable'],reihe:['In der Reihe','Standing in a row'],alle:['Alle oder einige?','All or some?'],grid:['Logikrätsel','Logic puzzle'],wenn:['Wenn … dann','If … then'],kalender:['Kalender-Logik','Calendar logic'],anteil:['Anteile verstehen','Understanding parts'],syllog:['Was folgt daraus?','What follows?'],nur:['Nur wer …','Only if …'],ritter:['Ritter und Schurken','Knights and knaves']};
G.verstehen=(A,key,done)=>{const L=store.level||1,x=(store.lang==='ro'?VGRO:VG)[key](L);setI(t('i_verstehen'));
  quiz(A,x.q.length,r=>{const[q,a,o]=x.q[r];return{prompt:`<div class="story vt">${x.t}</div><div class="qq">${q}</div>`,options:o,answer:o.indexOf(a),cls:'words'+(o.some(s=>s.length>16)||x.long?' long':'')}},done)};
