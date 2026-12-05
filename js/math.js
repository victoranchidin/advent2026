/* ===== Rechnen: Generatoren pro Stufe ===== */
const F=n=>Number(n).toLocaleString('de-CH',{maximumFractionDigits:4});
const r6=x=>Math.round(x*1e6)/1e6;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const N=x=>x<0?`(−${F(-x)})`:F(x);
const S=x=>x<0?`−${F(-x)}`:F(x);
const K=(s,a,keys)=>({prompt:`<div class="eq big2">${s.replace('?',QB)}</div>`,answer:r6(a),keys});
const C=(s,opts,ans)=>{const o=shuffle([...new Set(opts)]);return{prompt:`<div class="eq big2">${s}</div>`,options:o,answer:o.indexOf(ans)}};
const TXT=s=>`<div class="story">${s}</div>`;
const RO=(de,ro)=>store.lang==='ro'?ro:de;
const TP={
 3:[()=>{const a=rnd(40,60),b=rnd(15,a-5);return[RO(`Ein Bus hat ${a} Sitzplätze. ${b} Plätze sind besetzt. Wie viele Plätze sind noch frei?`,`Un autobuz are ${deRo(a)} locuri. ${deRo(b)} locuri sunt ocupate. Câte locuri mai sunt libere?`),a-b]},
  ()=>{const n=rnd(3,9);return[RO(`In einer Schachtel sind 6 Eier. Wie viele Eier sind in ${n} Schachteln?`,`Într-o cutie sunt 6 ouă. Câte ouă sunt în ${n} cutii?`),6*n]},
  ()=>{const n=rnd(3,8),k=rnd(3,9);return[RO(`${n} Kinder teilen ${n*k} Guetzli gerecht auf. Wie viele Guetzli bekommt jedes Kind?`,`${n} copii împart în mod egal ${deRo(n*k)} biscuiți. Câți biscuiți primește fiecare copil?`),k]},
  ()=>{const a=rnd(3,9),w=rnd(4,10);return[RO(`Lena spart jede Woche ${a} Franken. Wie viele Franken hat sie nach ${w} Wochen?`,`Lena pune deoparte în fiecare săptămână ${a} franci. Câți franci are după ${w} săptămâni?`),a*w]},
  ()=>{const a=rnd(120,480),b=rnd(50,300);return[RO(`In der Bibliothek stehen ${a} Bücher. Heute kommen ${b} neue dazu. Wie viele Bücher sind es jetzt?`,`În bibliotecă sunt ${deRo(a)} cărți. Azi mai vin ${deRo(b)} cărți noi. Câte cărți sunt acum?`),a+b]}],
 4:[()=>{const a=rnd(8000,40000),b=rnd(1000,a-1000);return[RO(`In einem Stadion sitzen ${F(a)} Zuschauer. In der Pause gehen ${F(b)} nach Hause. Wie viele bleiben?`,`Pe un stadion sunt ${deRo(a)} spectatori. La pauză, ${deRo(b)} pleacă acasă. Câți rămân?`),a-b]},
  ()=>{const p=rnd(30,90)*10,s=rnd(10,p/10-5)*10;return[RO(`Ein Velo kostet ${p} Franken. Noah hat schon ${s} Franken gespart. Wie viele Franken fehlen noch?`,`O bicicletă costă ${deRo(p)} franci. Noah a strâns deja ${deRo(s)} franci. Câți franci îi mai lipsesc?`),p-s]},
  ()=>{const v=pick([60,75,80,90,120]),h=rnd(2,6);return[RO(`Ein Zug fährt ${v} km pro Stunde. Wie viele Kilometer fährt er in ${h} Stunden?`,`Un tren merge cu ${deRo(v)} kilometri pe oră. Câți kilometri parcurge în ${h} ore?`),v*h]},
  ()=>{let n;do n=rnd(20,50);while(n%6===0);return[RO(`${n} Kinder fahren ins Klassenlager. In jedes Zimmer passen 6 Kinder. Wie viele Zimmer braucht es mindestens?`,`${deRo(n)} copii merg în tabără. Într-o cameră încap 6 copii. De câte camere este nevoie cel puțin?`),Math.ceil(n/6)]},
  ()=>{const n=4*rnd(6,20);return[RO(`Ein Viertel der ${n} Schülerinnen und Schüler kommt mit dem Velo. Wie viele sind das?`,`Un sfert din cei ${deRo(n)} elevi vin cu bicicleta. Câți elevi sunt?`),n/4]}],
 5:[()=>{const n=rnd(2,6);return[RO(`Ein Liter Milch kostet 1.65 Franken. Wie viele Franken kosten ${n} Liter?`,`Un litru de lapte costă 1.65 franci. Câți franci costă ${n} litri?`),1.65*n,['.']]},
  ()=>{const a=rnd(8,25),b=rnd(5,15);return[RO(`Ein Garten ist ${a} m lang und ${b} m breit. Wie viele m² ist er gross?`,`O grădină are ${deRo(a)} m lungime și ${b} m lățime. Câți m² are?`),a*b]},
  ()=>{const d=rnd(12,35)/10;return[RO(`Mia geht ${F(d)} km zur Schule und am Nachmittag wieder zurück. Wie viele Kilometer sind das an 5 Schultagen?`,`Mia merge ${F(d)} km până la școală și după-amiaza înapoi. Câți kilometri face în 5 zile de școală?`),d*10,['.']]},
  ()=>{const t_=rnd(2,8),u=rnd(t_+2,14);return[RO(`Am Morgen ist es −${t_} °C. Bis am Mittag steigt die Temperatur um ${u} °C. Wie viele °C sind es am Mittag?`,`Dimineața sunt −${t_} °C. Până la prânz temperatura crește cu ${u} °C. Câte grade sunt la prânz?`),u-t_]},
  ()=>{const a=rnd(3,8),p=pick([2.5,3.5,4.2,1.8]);return[RO(`Ein Heft kostet ${F(p)} Franken. Wie viele Franken kosten ${a} Hefte?`,`Un caiet costă ${F(p)} franci. Câți franci costă ${a} caiete?`),a*p,['.']]}],
 6:[()=>{const P=pick([40,60,80,120,160,200]),p=pick([10,25,50,20]);return[RO(`Ein Pullover kostet ${P} Franken. Im Ausverkauf gibt es ${p} % Rabatt. Wie viele Franken kostet er jetzt?`,`Un pulover costă ${deRo(P)} franci. La reduceri are ${p} % reducere. Câți franci costă acum?`),P*(100-p)/100,['.']]},
  ()=>{const g=pick([200,300,400]),m=pick([6,8,10,2]);return[RO(`Für 4 Personen braucht es ${g} g Mehl. Wie viele Gramm braucht es für ${m} Personen?`,`Pentru 4 persoane îți trebuie ${deRo(g)} g de făină. Câte grame îți trebuie pentru ${m} persoane?`),g/4*m]},
  ()=>{const l=pick([5,6,8]),k=pick([150,250,300,50]);return[RO(`Ein Auto braucht ${l} Liter Benzin für 100 km. Wie viele Liter braucht es für ${k} km?`,`O mașină consumă ${l} litri de benzină la 100 de km. Câți litri consumă pe ${deRo(k)} km?`),l*k/100,['.']]},
  ()=>{const n=pick([20,25,30,40]),p=pick([20,40,60,80]);return[RO(`Eine Klasse hat ${n} Kinder. ${p} % davon sind Mädchen. Wie viele Mädchen sind es?`,`O clasă are ${deRo(n)} copii. ${p} % dintre ei sunt fete. Câte fete sunt?`),n*p/100]}],
 7:[()=>{const a=pick([200,300,400,500]),p=pick([10,20,25]),nw=a*(100+p)/100;return[RO(`Ein Preis wurde um ${p} % erhöht und beträgt jetzt ${nw} Franken. Wie viele Franken kostete es vorher?`,`Un preț a crescut cu ${p} % și acum este ${deRo(nw)} franci. Câți franci costa înainte?`),a]},
  ()=>{const s=rnd(10,30),d=2*rnd(2,8);return[RO(`Zwei Zahlen ergeben zusammen ${2*s+d}. Die eine ist um ${d} grösser als die andere. Wie heisst die kleinere Zahl?`,`Două numere au suma ${2*s+d}. Unul este cu ${d} mai mare decât celălalt. Care este numărul mai mic?`),s]},
  ()=>{const l=rnd(6,15),b=rnd(2,l-1);return[RO(`Ein Rechteck hat einen Umfang von ${2*(l+b)} cm und ist ${l} cm lang. Wie viele cm ist es breit?`,`Un dreptunghi are perimetrul de ${deRo(2*(l+b))} cm și lungimea de ${l} cm. Câți centimetri are lățimea?`),b]},
  ()=>{const v=pick([12,15,18,20]),km=pick([3,6,9,12]);return[RO(`Ein Velofahrer fährt mit ${v} km/h. Wie viele Minuten braucht er für ${km} km?`,`Un biciclist merge cu ${v} km/h. Câte minute îi trebuie pentru ${km} km?`),km/v*60]}],
 8:[()=>{const k=pick([1000,2000,4000,5000]),z=pick([1.5,2,2.5,3]);return[RO(`Ein Kapital von ${F(k)} Franken wird zu ${F(z)} % verzinst. Wie viele Franken Zins gibt es nach einem Jahr?`,`Un capital de ${deRo(k)} franci are o dobândă de ${F(z)} % pe an. Câți franci este dobânda după un an?`),k*z/100]},
  ()=>{const s=rnd(8,20),d=rnd(2,6);return[RO(`Tom ist ${d} Jahre älter als Sara. Zusammen sind sie ${2*s+d} Jahre alt. Wie alt ist Sara?`,`Tom este cu ${d} ani mai mare decât Sara. Împreună au ${deRo(2*s+d)} ani. Câți ani are Sara?`),s]},
  ()=>{const h=pick([1.5,2.5,0.5,3]),v=pick([60,80,100,120]);return[RO(`Ein Auto fährt ${F(h)} Stunden lang mit durchschnittlich ${v} km/h. Wie viele Kilometer legt es zurück?`,`O mașină merge ${F(h)} ore cu o viteză medie de ${v} km/h. Câți kilometri parcurge?`),h*v]},
  ()=>{const o=pick([200,250,400,500]),p=pick([10,20,40]),nw=o*(100-p)/100;return[RO(`Der Preis eines Tablets sinkt von ${o} auf ${nw} Franken. Um wie viel Prozent ist er gesunken?`,`Prețul unei tablete scade de la ${o} la ${nw} de franci. Cu câte procente a scăzut?`),p]}]
};
const tx=L=>()=>{const[p,a,k]=pick(TP[L])();return{prompt:TXT(p),answer:r6(a),keys:k}};
const WD={de:['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'],en:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']};
const MT={
 add100:[()=>{const a=rnd(10,89),b=rnd(2,99-a);return K(`${a} + ${b} = ?`,a+b)},'Plus bis 100','Adding to 100'],
 sub100:[()=>{const a=rnd(20,99),b=rnd(2,a-1);return K(`${a} − ${b} = ?`,a-b)},'Minus bis 100','Subtracting to 100'],
 mul2:[()=>{const f=pick([2,3,4,5,10]),a=rnd(1,10);return K(`${a} · ${f} = ?`,a*f)},'Einmaleins','Times tables'],
 div2:[()=>{const f=pick([2,5,10]),a=rnd(1,10);return K(`${a*f} : ${f} = ?`,a)},'Teilen','Dividing'],
 add1000:[()=>{const a=rnd(100,800),b=rnd(10,999-a);return K(`${a} + ${b} = ?`,a+b)},'Plus bis 1000','Adding to 1000'],
 sub1000:[()=>{const a=rnd(200,999),b=rnd(10,a-50);return K(`${a} − ${b} = ?`,a-b)},'Minus bis 1000','Subtracting to 1000'],
 mul10:[()=>{const a=rnd(2,10),b=rnd(2,10);return K(`${a} · ${b} = ?`,a*b)},'Das grosse Einmaleins','All times tables'],
 div10:[()=>{const a=rnd(2,10),b=rnd(2,10);return K(`${a*b} : ${b} = ?`,a)},'Teilen','Dividing'],
 rest:[()=>{const d=rnd(3,9),q=rnd(2,9),r=rnd(1,d-1);return K(`${d*q+r} : ${d} = ${q} ${t('rest')} ?`,r)},'Teilen mit Rest','Remainders'],
 units3:[()=>pick([()=>{const a=rnd(2,9);return K(`${a} m = ? cm`,a*100)},()=>{const a=rnd(2,9);return K(`${a} Fr. = ? Rp.`,a*100)},()=>{const a=rnd(2,5);return K(`${a} h = ? min`,a*60)},()=>{const a=rnd(2,9);return K(`${a*100} cm = ? m`,a)},()=>{const a=rnd(2,6);return K(`${a} min = ? s`,a*60)},()=>{const a=rnd(2,3);return K(`${a} ${t('days')} = ? h`,a*24)}])(),'Masseinheiten','Units'],
 round:[()=>{if(Math.random()<.5){const n=rnd(11,989);return K(`${n} ≈ ? <small>(${t('r10')})</small>`,Math.round(n/10)*10)}const n=rnd(101,989);return K(`${n} ≈ ? <small>(${t('r100')})</small>`,Math.round(n/100)*100)},'Runden','Rounding'],
 text3:[tx(3),'Textaufgaben','Word problems'],
 add10k:[()=>{const a=rnd(1000,60000),b=rnd(100,99999-a);return K(`${F(a)} + ${F(b)} = ?`,a+b)},'Plus bis 100 000','Big additions'],
 sub10k:[()=>{const a=rnd(5000,99999),b=rnd(100,a-1);return K(`${F(a)} − ${F(b)} = ?`,a-b)},'Minus bis 100 000','Big subtractions'],
 mul21:[()=>{const a=rnd(12,99),b=rnd(2,9);return K(`${a} · ${b} = ?`,a*b)},'Malrechnen','Multiplying'],
 div31:[()=>{const d=rnd(2,9),q=rnd(12,111);return K(`${d*q} : ${d} = ?`,q)},'Teilen','Dividing'],
 fracof:[()=>{const[a,b]=pick([[1,2],[1,3],[1,4],[1,5],[1,10],[3,4],[2,3],[2,5]]),k=rnd(2,12);return K(`${fr(a,b)} ${t('of')} ${b*k} = ?`,a*k)},'Brüche von Mengen','Fractions of amounts'],
 units4:[()=>pick([()=>{const a=rnd(2,9);return K(`${a} km = ? m`,a*1000)},()=>{const a=rnd(2,9);return K(`${F(a*1000)} g = ? kg`,a)},()=>{const a=rnd(2,9);return K(`${a} l = ? dl`,a*10)},()=>{const a=rnd(1,3),b=rnd(5,55);return K(`${a} h ${b} min = ? min`,a*60+b)},()=>{const a=rnd(2,9);return K(`${a} t = ? kg`,a*1000)},()=>{const a=rnd(2,9);return K(`${a} m = ? mm`,a*1000)}])(),'Masseinheiten','Units'],
 round1000:[()=>{const n=rnd(1001,99999);return K(`${F(n)} ≈ ? <small>(${t('r1000')})</small>`,Math.round(n/1000)*1000)},'Runden','Rounding'],
 perim:[()=>{const a=rnd(4,15),b=rnd(2,a-1);return{prompt:`<div class="rect"><span class="ra">${a} cm</span><span class="rb">${b} cm</span></div><div class="eq big2">${t('perim')} = ${QB} cm</div>`,answer:2*(a+b)}},'Umfang','Perimeter'],
 text4:[tx(4),'Textaufgaben','Word problems'],
 decadd:[()=>{let a=rnd(11,999)/10,b=rnd(11,999)/10;if(Math.random()<.5){if(a<b)[a,b]=[b,a];return K(`${F(a)} − ${F(b)} = ?`,a-b,['.'])}return K(`${F(a)} + ${F(b)} = ?`,a+b,['.'])},'Dezimalzahlen','Decimals'],
 dec10:[()=>{const x=rnd(101,9999)/100,f=pick([10,100,1000]);return Math.random()<.5?K(`${F(x)} · ${F(f)} = ?`,x*f,['.']):K(`${F(x)} : ${F(f)} = ?`,x/f,['.'])},'Mal und durch 10, 100, 1000','×÷ by 10, 100, 1000'],
 mulmul:[()=>{const a=rnd(12,39),b=rnd(11,25);return K(`${a} · ${b} = ?`,a*b)},'Malrechnen','Multiplying'],
 fraccmp:[()=>{const b=rnd(2,9),a=rnd(1,b-1);let c,d;if(Math.random()<.3){const k=rnd(2,3);c=a*k;d=b*k}else{d=rnd(2,10);c=rnd(1,d-1)}const v=a*d-c*b,ans=v<0?'<':v===0?'=':'>';const o=['<','=','>'];return{prompt:`<div class="eq big2">${fr(a,b)} ${QB} ${fr(c,d)}</div>`,options:o,answer:o.indexOf(ans),cls:'nums'}},'Brüche vergleichen','Comparing fractions'],
 fraceq:[()=>{const b=rnd(2,6),a=rnd(1,b-1),k=rnd(2,5);return{prompt:`<div class="eq big2">${fr(a,b)} = ${fr(QB,b*k)}</div>`,answer:a*k}},'Brüche erweitern','Equivalent fractions'],
 area:[()=>{if(Math.random()<.3){const a=rnd(3,15);return{prompt:`<div class="rect sq"><span class="ra">${a} cm</span></div><div class="eq big2">${t('area')} = ${QB} cm²</div>`,answer:a*a}}const a=rnd(4,20),b=rnd(2,a-1);return{prompt:`<div class="rect"><span class="ra">${a} cm</span><span class="rb">${b} cm</span></div><div class="eq big2">${t('area')} = ${QB} cm²</div>`,answer:a*b}},'Fläche','Area'],
 teilbar:[()=>{const d=pick([3,4,6,9]),ok=d*rnd(12,60),w=new Set();while(w.size<2){const x=rnd(30,560);if(x%d)w.add(x)}const o=shuffle([ok,...w]);return{prompt:`<div class="qq">${t('divby',d)}</div>`,options:o.map(F),answer:o.indexOf(ok),cls:'nums'}},'Teilbarkeit','Divisibility'],
 avg:[()=>{const v=[rnd(10,50),rnd(10,50),rnd(10,50)];let x=rnd(10,50);while((v[0]+v[1]+v[2]+x)%4)x++;v.push(x);return{prompt:`<div class="qq">${t('avgof')}</div><div class="eq big2">${v.join(', ')}</div><div class="eq">= ${QB}</div>`,answer:(v[0]+v[1]+v[2]+x)/4}},'Durchschnitt','Average'],
 text5:[tx(5),'Textaufgaben','Word problems'],
 fracadd:[()=>{const b=rnd(3,9);let a,c,d,n,m;if(Math.random()<.4&&b<=6){d=2*b;a=rnd(1,b-1);c=rnd(1,d-1);n=2*a+c;m=d}else{d=b;a=rnd(1,b-1);c=rnd(1,b-1);n=a+c;m=b}const g=gcd(n,m),ok=fr(n/g,m/g),w=[...new Set([fr(a+c,b+d),fr(n+1,m),fr(n,m+1)])].filter(x=>x!==ok),o=shuffle([ok,w[0],w[1]]);return{prompt:`<div class="eq big2">${fr(a,b)} + ${fr(c,d)} = ${QB}</div>`,options:o,answer:o.indexOf(ok)}},'Brüche addieren','Adding fractions'],
 pct:[()=>{const p=pick([10,20,25,50,75,5,1,30]),u=100/gcd(p,100),N0=u*rnd(2,Math.max(2,Math.floor(400/u)));return K(`${p} % ${t('of')} ${F(N0)} = ?`,N0*p/100)},'Prozente','Percentages'],
 neg:[()=>{const a=rnd(-12,12),b=rnd(-12,12);return Math.random()<.5?K(`${S(a)} + ${N(b)} = ?`,a+b,['−']):K(`${S(a)} − ${N(b)} = ?`,a-b,['−'])},'Negative Zahlen','Negative numbers'],
 decmul:[()=>{const a=pick([rnd(2,9)/10,rnd(11,49)/10]),b=rnd(2,9);return K(`${F(a)} · ${b} = ?`,a*b,['.'])},'Dezimalzahlen mal','Multiplying decimals'],
 ratio:[()=>{const per=pick([0.5,0.8,1.2,1.5,2.5,3]),n=rnd(2,5);let m=rnd(2,9);if(m===n)m++;return{prompt:TXT(RO(`${n} Hefte kosten ${F(per*n)} Franken. Wie viele Franken kosten ${m} Hefte?`,`${n} caiete costă ${F(per*n)} franci. Câți franci costă ${m} caiete?`)),answer:r6(per*m),keys:['.']}},'Dreisatz','Rule of three'],
 vol:[()=>{const a=rnd(2,10),b=rnd(2,8),c=rnd(2,6);return K(`${a} cm · ${b} cm · ${c} cm = ? cm³`,a*b*c)},'Volumen','Volume'],
 text6:[tx(6),'Textaufgaben','Word problems'],
 intops:[()=>pick([()=>{const a=rnd(-9,9)||3,b=rnd(-9,9)||-4;return K(`${S(a)} · ${N(b)} = ?`,a*b,['−'])},()=>{const b=pick([-2,-3,-4,-5,-6,2,3,4]),q=rnd(-9,9)||5;return K(`${S(b*q)} : ${N(b)} = ?`,q,['−'])},()=>{const a=rnd(-15,15),b=rnd(1,12);return K(`${S(a)} − (−${b}) = ?`,a+b,['−'])}])(),'Ganze Zahlen','Integers'],
 order:[()=>pick([()=>{const a=rnd(2,9),b=rnd(2,9),c=rnd(2,9);return K(`${a} + ${b} · ${c} = ?`,a+b*c)},()=>{const a=rnd(2,9),b=rnd(2,9),c=rnd(2,6);return K(`(${a} + ${b}) · ${c} = ?`,(a+b)*c)},()=>{const b=rnd(2,6),q=rnd(2,9),c=rnd(1,q);return K(`${b*q} : ${b} − ${c} = ?`,q-c,['−'])},()=>{const a=rnd(2,9),b=rnd(2,9),c=rnd(2,5),d=rnd(2,5);return K(`${a} · ${b} − ${c} · ${d} = ?`,a*b-c*d,['−'])},()=>{const a=rnd(2,9),b=rnd(1,20);return K(`2 · ${a}² − ${b} = ?`,2*a*a-b,['−'])}])(),'Rechenregeln','Order of operations'],
 eq1:[()=>{const x=rnd(-8,20),a=rnd(2,12),f=rnd(0,3);const q=f===0?`x + ${a} = ${S(x+a)}`:f===1?`x − ${a} = ${S(x-a)}`:f===2?`${a}x = ${S(a*x)}`:`x : ${a} = ${S(x)}`;const xx=f===3?x*a:x;return{prompt:`<div class="eq big2">${f===3?`x : ${a} = ${S(x)}`:q}</div><div class="eq">x = ${QB}</div>`,answer:xx,keys:['−']}},'Gleichungen','Equations'],
 pow:[()=>pick([()=>{const n=rnd(2,10);return K(`2<sup>${n}</sup> = ?`,2**n)},()=>{const n=rnd(2,5);return K(`3<sup>${n}</sup> = ?`,3**n)},()=>{const n=rnd(11,20);return K(`${n}² = ?`,n*n)},()=>{const n=rnd(2,20);return K(`√${n*n} = ?`,n)},()=>{const n=rnd(2,6);return K(`10<sup>${n}</sup> = ?`,10**n)}])(),'Potenzen und Wurzeln','Powers and roots'],
 angle:[()=>{const a=rnd(30,90),b=rnd(20,150-a);return{prompt:`<svg class="tri" viewBox="0 0 120 80"><polygon points="10,70 110,70 45,10" fill="#f3e6cb" stroke="#1b2540" stroke-width="2"/><text x="20" y="64">α</text><text x="96" y="64">β</text><text x="42" y="28">γ</text></svg><div class="eq">α = ${a}°, β = ${b}°</div><div class="eq big2">γ = ${QB}°</div>`,answer:180-a-b}},'Winkel im Dreieck','Angles in a triangle'],
 pct2:[()=>{let P,p;do{P=20*rnd(2,45);p=pick([10,15,20,25,30,40,50])}while(P*p%100);return{prompt:TXT(RO(`Ein Velo kostet ${P} Franken. Es gibt ${p} % Rabatt. Wie viele Franken kostet es jetzt?`,`O bicicletă costă ${deRo(P)} franci. Are o reducere de ${p} %. Câți franci costă acum?`)),answer:P*(100-p)/100}},'Prozentrechnen','Percentages'],
 text7:[tx(7),'Textaufgaben','Word problems'],
 eq2:[()=>{const x=rnd(-6,12),a=rnd(2,9),b=rnd(-15,15),f=rnd(0,2),sg=v=>v<0?`− ${-v}`:`+ ${v}`;let q;if(f===0)q=`${a}x ${sg(b)} = ${S(a*x+b)}`;else if(f===1){const c=rnd(1,6);q=`${a}(x + ${c}) = ${S(a*(x+c))}`}else{const c=a+rnd(1,4),d=(c-a)*x+b;q=`${c}x ${sg(b)} = ${a}x ${sg(d)}`}return{prompt:`<div class="eq big2">${q}</div><div class="eq">x = ${QB}</div>`,answer:x,keys:['−']}},'Gleichungen','Equations'],
 pyth:[()=>{const[a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10]]),k=rnd(1,3);return Math.random()<.6?K(`a = ${a*k}, b = ${b*k} → c = ?`,c*k):K(`a = ${a*k}, c = ${c*k} → b = ?`,b*k)},'Pythagoras','Pythagoras'],
 circle:[()=>{const r=pick([1,2,3,4,5,10]);return Math.random()<.5?{prompt:`<div class="qq">${t('circA',r)}</div><div class="eq big2">A = ${QB} cm²</div>`,answer:r6(3.14*r*r),keys:['.']}:{prompt:`<div class="qq">${t('circU',r)}</div><div class="eq big2">U = ${QB} cm</div>`,answer:r6(2*3.14*r),keys:['.']}},'Kreis','Circles'],
 terms:[()=>pick([()=>{const a=rnd(2,9),b=rnd(2,9),c=rnd(1,a+b-1),r=`${a+b-c}a`;return C(`${a}a + ${b}a − ${c}a = ?`,[r,`${a+b+c}a`,`${a+b-c}`],r)},()=>{const a=rnd(2,6),b=rnd(2,9),r=`${a}x + ${a*b}`;return C(`${a}(x + ${b}) = ?`,[r,`${a}x + ${b}`,`x + ${a*b}`],r)},()=>{const a=rnd(2,6),b=rnd(2,6),r=`${a*b}x²`;return C(`${a}x · ${b}x = ?`,[r,`${a*b}x`,`${a+b}x²`],r)},()=>{const a=rnd(2,9),b=rnd(2,9),r=`${a}x + ${b}y`;return C(`${a}x + ${b}y − x + x = ?`,[r,`${a+b}xy`,`${a-1}x + ${b}y`],r)}])(),'Terme vereinfachen','Simplifying'],
 prob:[()=>pick([()=>C(t('pEven'),[fr(1,2),fr(1,3),fr(2,3)],fr(1,2)),()=>C(t('p6'),[fr(1,6),fr(1,2),fr(5,6)],fr(1,6)),()=>C(t('pGt4'),[fr(1,3),fr(1,2),fr(2,3)],fr(1,3)),()=>{const r=rnd(2,6),b=rnd(2,6),g=gcd(r,r+b),ok=fr(r/g,(r+b)/g),w1=fr(r,b),w2=fr(b/gcd(b,r+b),(r+b)/gcd(b,r+b));return C(t('pUrn',r,b),[ok,w1,w2],ok)}])(),'Wahrscheinlichkeit','Probability'],
 sci:[()=>{const m=rnd(11,99)/10,n=rnd(2,5);return Math.random()<.5?K(`${F(m)} · 10<sup>${n}</sup> = ?`,m*10**n):{prompt:`<div class="eq big2">${F(m*10**n)} = ${F(m)} · 10<sup>${QB}</sup></div>`,answer:n}},'Zehnerpotenzen','Powers of ten'],
 pctchange:[()=>{const o=pick([40,80,120,200,250,400]),p=pick([10,20,25,50]),up=Math.random()<.5,n=o*(up?100+p:100-p)/100;return{prompt:TXT(`${t(up?'pUp':'pDown',o,n)}`),answer:p}},'Prozentuale Veränderung','Percentage change'],
 text8:[tx(8),'Textaufgaben','Word problems'],
 mm2:[()=>{const a=rnd(13,99),b=rnd(13,99);return K(`${a} · ${b} = ?`,a*b)},'Kopfrechnen','Mental maths'],
 sq:[()=>{const n=rnd(11,35);return K(`${n}² = ?`,n*n)},'Quadratzahlen','Squares'],
 pct3:[()=>{const[p,base]=pick([[12.5,8],[15,20],[17,100],[35,20],[120,5],[7.5,40],[2.5,40],[150,2]]),n=base*rnd(2,25);return K(`${F(p)} % ${t('of')} ${F(n)} = ?`,n*p/100,['.'])},'Prozente im Kopf','Percentages'],
 bin:[()=>{const n=rnd(5,63);return K(`${n.toString(2)}<sub>2</sub> = ?<sub>10</sub>`,n)},'Binärzahlen','Binary numbers'],
 weekday:[()=>{const D=WD[store.lang],s=rnd(0,6),k=pick([10,30,50,100,365,1000]),a=D[(s+k)%7],o=new Set([a]);while(o.size<3)o.add(pick(D));return{prompt:`<div class="qq">${t('wday',D[s],store.lang==='ro'?deRo(k):k)}</div>`,options:shuffle([...o]),answer:-1,_r:a,cls:'words'}},'Kalenderrätsel','Calendar puzzles']
};
/* runner for keypad (q.answer) or choice (q.options) rounds */
function mrun(A,rounds,make,done){
  let r=0;
  const next=()=>{
    if(r===rounds)return done();
    const q=make(r);r++;keyH=null;
    if(q.options){
      const ans=q._r!=null?q.options.indexOf(q._r):q.answer;
      A.innerHTML=`<div class="prog">${prog(r,rounds)}</div><div class="prompt">${q.prompt}</div><div class="opts ${q.cls||'nums'}">${q.options.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div>`;
      const bs=[...A.querySelectorAll('.opt')];
      bs.forEach(b=>b.onclick=()=>{if(+b.dataset.i===ans){good();b.classList.add('right');bs.forEach(x=>x.disabled=true);later(next,1000)}else{bad();b.classList.add('wrong');b.disabled=true}});
      return;
    }
    const ex=q.keys||[];let v='',miss=0,busy=false;
    A.innerHTML=`<div class="prog">${prog(r,rounds)}</div><div class="prompt">${q.prompt}</div><div class="disp wide" aria-live="polite"></div>${ex.length?`<div class="xkeys">${ex.map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`:''}${KEYS}`;
    const D=A.querySelector('.disp'),show=()=>D.textContent=v||'?';show();
    const press=k=>{
      if(busy)return;
      if(k==='del')v=v.slice(0,-1);
      else if(k==='−')v=v.startsWith('−')?v.slice(1):'−'+v;
      else if(k==='.'){if(!v.includes('.'))v=(v===''||v==='−'?v+'0':v)+'.'}
      else if(k==='ok'){if(!v||v==='−')return;const x=parseFloat(v.replace('−','-'));
        if(Math.abs(x-q.answer)<1e-6){busy=true;good();D.classList.add('right');show();later(next,900);return}
        bad();miss++;D.classList.remove('wrong');void D.offsetWidth;D.classList.add('wrong');
        if(miss>=2){busy=true;v=F(q.answer).replace('-','−');D.classList.add('reveal');show();later(next,2200);return}
        v=''}
      else if(v.replace(/[−.]/g,'').length<9)v+=k;
      tone(500,.04);show();
    };
    A.querySelectorAll('.keys button,.xkeys button').forEach(b=>b.onclick=()=>press(b.dataset.k));
    keyH=e=>{if(/^[0-9]$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('del');else if(e.key==='Enter'){e.preventDefault();press('ok')}else if((e.key==='.'||e.key===',')&&ex.includes('.'))press('.');else if(e.key==='-'&&ex.includes('−'))press('−')};
  };
  next();
}
G.calc=(A,type,done)=>{setI(t('i_solve'));mrun(A,5,()=>MT[type][0](),done)};
const CRT=[
 ['Ein Schläger und ein Ball kosten zusammen 1.10 Franken. Der Schläger kostet 1 Franken mehr als der Ball. Wie viele Rappen kostet der Ball?',5,'O paletă și o minge costă împreună 1.10 franci. Paleta costă cu 1 franc mai mult decât mingea. Câți rappeni (cenți) costă mingea?'],
 ['5 Maschinen brauchen 5 Minuten für 5 Teile. Wie viele Minuten brauchen 100 Maschinen für 100 Teile?',5,'5 mașini fac 5 piese în 5 minute. Câte minute le trebuie la 100 de mașini ca să facă 100 de piese?'],
 ['Seerosen verdoppeln jeden Tag ihre Fläche. Nach 48 Tagen ist der ganze See bedeckt. Nach wie vielen Tagen war die Hälfte bedeckt?',47,'Nuferii își dublează suprafața în fiecare zi. După 48 de zile, tot lacul este acoperit. După câte zile era acoperită jumătate din lac?'],
 ['Wie viele Monate im Jahr haben mindestens 28 Tage?',12,'Câte luni din an au cel puțin 28 de zile?'],
 ['Ein Vater ist viermal so alt wie sein Sohn. In 20 Jahren ist er nur noch doppelt so alt. Wie alt ist der Sohn heute?',10,'Un tată este de patru ori mai în vârstă decât fiul său. Peste 20 de ani va fi doar de două ori mai în vârstă. Câți ani are fiul acum?'],
 ['Du überholst bei einem Rennen die Person auf Platz 2. Auf welchem Platz bist du jetzt?',2,'Într-o cursă o depășești pe persoana de pe locul 2. Pe ce loc ești acum?'],
 ['Eine Schnecke klettert tagsüber 3 m eine 10 m hohe Mauer hoch und rutscht nachts 2 m ab. Am wievielten Tag erreicht sie die Spitze?',8,'Un melc urcă ziua 3 m pe un zid înalt de 10 m și alunecă noaptea 2 m. În a câta zi ajunge sus?'],
 ['Ein Buch kostet 10 Franken plus die Hälfte seines Preises. Wie viele Franken kostet es?',20,'O carte costă 10 franci plus jumătate din prețul ei. Câți franci costă?'],
 ['10 Personen geben sich alle gegenseitig genau einmal die Hand. Wie viele Händedrücke gibt es?',45,'10 persoane își dau toate mâna una cu alta exact o dată. Câte strângeri de mână sunt?'],
 ['Eine Zahl plus ihr Doppeltes plus ihr Dreifaches ergibt 36. Welche Zahl ist es?',6,'Un număr plus dublul lui plus triplul lui fac 36. Care este numărul?'],
 ['3 Katzen fangen in 3 Minuten 3 Mäuse. Wie viele Katzen fangen in 100 Minuten 100 Mäuse?',3,'3 pisici prind 3 șoareci în 3 minute. Câte pisici prind 100 de șoareci în 100 de minute?'],
 ['Ein Zug fährt 120 km in 1 Stunde und 30 Minuten. Wie viele km/h fährt er im Durchschnitt?',80,'Un tren parcurge 120 km într-o oră și 30 de minute. Cu câți km/h merge în medie?']];
G.crt=(A,_,done)=>{setI(t('i_solve'));const L=shuffle(CRT);mrun(A,4,r=>({prompt:TXT(RO(L[r][0],L[r][2])),answer:L[r][1]}),done)};
/* Zahlenfolgen */
const gSeries=lv=>{let s;const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43];
  if(lv===1){const a=rnd(1,20),d=rnd(2,5);s=Math.random()<.7?[0,1,2,3,4,5].map(i=>a+i*d):[0,1,2,3,4,5].map(i=>a+30-i*d)}
  else if(lv===2)s=pick([()=>{const a=rnd(3,30),d=rnd(4,12);return[0,1,2,3,4,5].map(i=>a+i*d)},()=>{const a=rnd(1,5);return[0,1,2,3,4,5].map(i=>a*2**i)},()=>{const a=rnd(5,20),u=rnd(3,6),v=rnd(1,2);const r=[a];for(let i=1;i<6;i++)r.push(r[i-1]+(i%2?u:-v));return r},()=>[1,2,3,4,5,6].map(i=>i*i)])();
  else if(lv===3)s=pick([()=>{const a=rnd(1,10);const r=[a];for(let i=1;i<6;i++)r.push(r[i-1]+i);return r},()=>{const a=rnd(1,3);return[0,1,2,3,4,5].map(i=>a*3**i)},()=>[1,2,3,4,5,6].map(i=>i*i+1),()=>{const a=rnd(1,5),b=rnd(2,6);const r=[a,b];for(let i=2;i<6;i++)r.push(r[i-1]+r[i-2]);return r},()=>{const a=rnd(2,9),b=rnd(20,40);const r=[];for(let i=0;i<6;i++)r.push(i%2?b-2*((i-1)/2):a+3*(i/2));return r}])();
  else s=pick([()=>{const k=rnd(0,7);return P.slice(k,k+6)},()=>[1,2,3,4,5,6].map(i=>i*(i+1)/2),()=>{const k=rnd(1,3);return[0,1,2,3,4,5].map(i=>(i+k)**3)},()=>{const a=rnd(1,4);const r=[a];for(let i=1;i<6;i++)r.push(i%2?r[i-1]*2:r[i-1]+3);return r},()=>{const a=rnd(1,3);const r=[a];for(let i=1;i<6;i++)r.push(2*r[i-1]+1);return r},()=>[2,3,4,5,6,7].map(i=>i*i-1)])();
  return{prompt:`<div class="row nums-row">${s.slice(0,5).map(v=>`<span>${v}</span>`).join('')}<span class="q">?</span></div>`,answer:s[5]}};
G.series=(A,lv,done)=>{setI(t('i_series'));mrun(A,5,()=>gSeries(lv),done)};
/* Uhr Stufe 3: Minuten */
const _uhr=G.uhr;
G.uhr=(A,l,done)=>{if(l<3)return _uhr(A,l,done);setI(t('i_uhr'));const lab=(h,m)=>`<span class="tl"><b>${h}:${String(m).padStart(2,'0')}</b></span>`;
  quiz(A,5,()=>{const h=rnd(1,12),m=5*rnd(1,11);const c=[[h,m]];const alt=[[(m/5)||12,(h*5)%60],[h,(m+30)%60],[h%12+1,m],[h,(60-m)%60]];for(const x of shuffle(alt)){if(c.length<3&&!c.some(y=>y[0]===x[0]&&y[1]===x[1]))c.push(x)}const o=shuffle(c);
    return{prompt:clock(h,m),options:o.map(([x,y])=>lab(x,y)),answer:o.findIndex(([x,y])=>x===h&&y===m),cls:'times'}},done)};
