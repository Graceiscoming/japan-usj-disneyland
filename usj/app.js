{
const $ = id => document.getElementById(id);
const D = window.PARK; // metres, x = east, y = south
// ---------- data ----------
const Z = {hol:['Hollywood','#e8505b'],won:['Universal Wonderland','#f58fb8'],har:['Harry Potter','#7a6a9c'],nin:['Super Nintendo World','#2fa84f'],wat:['WaterWorld','#b8703a'],ami:['Amity Village','#2f8fc4'],jur:['Jurassic Park','#4f8a3c'],min:['Minion Park','#f2c21a']};
// id, zone, name, x, north, average wait, min height with companion, note
const R = [
['hd','hol','Hollywood Dream – The Ride',131,61,66,132],
['geo','hol','Playing with Curious George',179,-32,15,0],
['mon','hol','Universal Monsters Live',55,19,20,0,'show'],
['space','hol','Space Fantasy – The Ride',283,-82,43,102,'closed'],
['c4d','hol','Shrek / Sesame Street 4-D',242,15,26,0,'closed'],
['ace','won',"Snoopy's Flying Ace Adventure",-7,106,42,92],
['fs','won','The Flying Snoopy',7,84,40,92],
['cup','won',"Hello Kitty's Cupcake Dream",16,141,10,0],
['kit','won',"Hello Kitty's Ribbon Collection",55,134,35,0],
['fj','har','Harry Potter and the Forbidden Journey',-68,243,61,122],
['hip','har','Flight of the Hippogriff',-37,276,75,92],
['oll','har','Ollivanders',-85,233,21,0],
['mk','nin',"Mario Kart: Koopa's Challenge",-236,227,98,107],
['yos','nin',"Yoshi's Adventure",-201,225,64,92],
['mine','nin','Mine-Cart Madness (Donkey Kong)',-181,330,143,107],
['ww','wat','WaterWorld',-250,71,30,0,'show'],
['jaw','ami','JAWS',-74,24,54,0],
['jp','jur','Jurassic Park – The Ride',-171,-178,38,107],
['fd','jur','The Flying Dinosaur',-179,-283,59,132],
['mm','min','Despicable Me: Minion Mayhem',-12,-326,51,102],
['vil','min','Villain-Con Minion Blast',-21,-240,31,0],
['fr','min','Freeze Ray Sliders',14,-295,31,92]
].map(([id,z,n,x,north,w,cm,k])=>({id,z,n,x,y:-north,w,d:RideTime.min[id],cm,k})); // d = minutes on the ride
R.forEach(r=>{const y=RideStats.byId[r.id]?.years[2026];if(y&&r.k!=='closed')r.w=y[0]});
const TALL = {fd:198,hip:195}; // upper height limits
const GATE = {id:'gate',n:'ประตูทางเข้า',x:245,y:-146};
const by = {gate:GATE}; R.forEach(r=>by[r.id]=r);
const FOOD = [["Mel's Drive-In",85,-24],['Studio Stars Restaurant',181,-109],["Finnegan's Bar & Grill",125,-181],["Louie's N.Y. Pizza Parlor",44,-205],['Park Side Grille',24,-17],['Amity Landing Restaurant',-106,-31],['Discovery Restaurant',-151,-102],['Lost World Restaurant',-229,-71],["Lombard's Landing",-99,-194],['Happiness Cafe',-37,-211],["Snoopy's Backlot Café",32,66],['Three Broomsticks',-121,199]].map(([n,x,k])=>({n,x,y:-k}));

// ---------- walking graph ----------
const adj = D.n.map(()=>[]);
for(const [a,b] of D.e){const l=Math.hypot(D.n[a][0]-D.n[b][0],D.n[a][1]-D.n[b][1]);adj[a].push([b,l]);adj[b].push([a,l]);}
const reach = new Set();
const near = (p,set) => {let best=-1,m=1e9;D.n.forEach((q,i)=>{if(set&&!set.has(i))return;const d=Math.hypot(q[0]-p.x,q[1]-p.y);if(d<m){m=d;best=i}});return [best,m]};
{const st=[near(GATE)[0]];while(st.length){const i=st.pop();if(reach.has(i))continue;reach.add(i);adj[i].forEach(e=>st.push(e[0]))}}
const snap = {}; for(const id in by) snap[id]=near(by[id],reach);
const SP = {};
for(const id in by){const s=snap[id][0],dist=D.n.map(()=>Infinity),prev=[],open=new Set([s]);dist[s]=0;
  while(open.size){let u=-1;for(const i of open)if(u<0||dist[i]<dist[u])u=i;open.delete(u);
    for(const [v,l] of adj[u])if(dist[u]+l<dist[v]){dist[v]=dist[u]+l;prev[v]=u;open.add(v)}}
  SP[id]={dist,prev};}
const metres = (a,b) => a===b?0:SP[a].dist[snap[b][0]]+snap[a][1]+snap[b][1];
const path = (a,b) => {if(a===b)return [];const out=[];let i=snap[b][0];while(i!==undefined){out.push(D.n[i]);i=SP[a].prev[i]}
  return [[by[a].x,by[a].y],...out.reverse(),[by[b].x,by[b].y]]};

// ---------- state ----------
const XP=window.USJPass;let cov=new Set(); // rides the chosen Express Pass covers
const DEF = {sel:['hd','jaw','fd','fj','mk','mm'],done:[],from:'gate',start:510,end:1200,crowd:1,cm:165,nin:780,mode:'fast',lunch:750,pass:''};
let S = {...DEF}, hist=[], plan=null;
const KEY='usj-walk-plan-1';
const clean = o => {const s={...DEF,...o};s.sel=[...new Set(s.sel)].filter(i=>by[i]&&by[i].k!=='closed'&&i!=='gate');s.done=s.done.filter(i=>by[i]);if(!by[s.from])s.from='gate';if(!XP.get(s.pass))s.pass='';return s};
const hm = m => {m=Math.round(m);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const mins = t => {const a=t.split(':');return a[0]*60+ +a[1]};
const dur = m => {m=Math.round(m);const h=Math.floor(m/60);return h?`${h} ชม. ${m%60?m%60+' น.':''}`:m+' นาที'};
const CURVE=[[480,.55],[600,1],[720,1.15],[870,1.15],[990,1],[1110,.75],[1230,.5]];
const curve = t => {if(t<=480)return .55;for(let i=1;i<CURVE.length;i++)if(t<=CURVE[i][0]){const a=CURVE[i-1],b=CURVE[i];return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0])}return .5};
const queue = (r,t) => r.k==='show'?r.w:Math.max(3,r.w*S.crowd*curve(t));
const fast = id => cov.has(id)&&by[id].k!=='show';
const queueX = (r,t) => fast(r.id)?Math.min(XP.FAST,queue(r,t)):queue(r,t);
const SPEED=60;
const can = r => r.k!=='closed'&&r.cm<=S.cm&&S.cm<=(TALL[r.id]||999);
function sim(order){
  let t=S.start,at=S.from,dist=0,q=0,ate=S.lunch===0||S.start>S.lunch+90;const out=[];
  const eat=()=>{const p=by[at];const f=FOOD.slice().sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];out.push({rest:f.n,t,end:t+45});t+=45;ate=true};
  for(const id of order){
    if(!ate&&t>=S.lunch)eat();
    const r=by[id],m=metres(at,id);let a=t+m/SPEED,hold=0;
    if(r.z==='nin'&&a<S.nin){ // spend the wait for the timed ticket on lunch when it fits
      if(!ate&&t+45+m/SPEED<=S.nin+15&&t>=S.lunch-60){eat();a=t+m/SPEED}
      hold=Math.max(0,S.nin-a)}
    const w=queueX(r,a+hold),end=a+hold+w+r.d;
    out.push({id,x:fast(id),m,walk:m/SPEED,t:a,hold,w,end});t=end;at=id;dist+=m;q+=w;
  }
  if(!ate&&t>=S.lunch)eat();
  const back=metres(at,'gate');return {out,dist:dist+back,q,fin:t+back/SPEED};
}
const cost = o => {const s=sim(o);return S.mode==='walk'?s.dist+s.fin*.05:s.fin+s.dist*.004};
function optimise(ids){
  if(ids.length<2)return ids;
  let best=null,bc=Infinity;
  for(const first of ids){
    let o=[first],left=ids.filter(i=>i!==first);
    while(left.length){let b=null,c=Infinity;for(const i of left){const k=cost([...o,i]);if(k<c){c=k;b=i}}o.push(b);left=left.filter(i=>i!==b)}
    let c=cost(o),go=true;
    while(go){go=false;
      for(let i=0;i<o.length;i++)for(let j=0;j<o.length;j++){if(i===j)continue;
        const p=o.slice();p.splice(j,0,p.splice(i,1)[0]);const q=o.slice();[q[i],q[j]]=[q[j],q[i]];
        for(const x of [p,q]){const k=cost(x);if(k<c-1e-6){c=k;o=x;go=true}}}}
    if(c<bc){bc=c;best=o}
    if(ids.length>12&&first===ids[4])break;
  }
  return best;
}
function change(fn,keep){hist.push(JSON.stringify(S));if(hist.length>60)hist.shift();fn();S=clean(S);refresh(keep)}
function refresh(keep){
  S.sel=S.sel.filter(i=>!S.done.includes(i));
  const skipped=S.sel.filter(i=>!can(by[i]));
  let use=S.sel.filter(i=>can(by[i]));
  cov=XP.cover(S.pass,use,i=>by[i]?.w||0);
  if(S.mode!=='manual'&&!keep)use=optimise(use);
  S.sel=[...use,...skipped];
  plan=sim(use);plan.use=use;plan.skipped=skipped;
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  draw();if(view)view.route();
}

// ---------- panel ----------
const I={up:'<path d="M6 15l6-6 6 6"/>',dn:'<path d="M6 9l6 6 6-6"/>',ok:'<path d="M5 12l5 5 9-10"/>'};
const ib=(a,id,l,dis)=>`<button data-a="${a}" data-id="${id}" aria-label="${l}" title="${l}" ${dis?'disabled':''}><svg viewBox="0 0 24 24">${I[a]}</svg></button>`;
function draw(){
  const over=plan.fin>S.end;
  $('sum').innerHTML=`<div><b>${hm(plan.fin)}</b>กลับถึงประตู</div><div><b>${(plan.dist/1000).toFixed(1)} กม.</b>เดินรวม</div><div><b>${dur(plan.q)}</b>ต่อคิวรวม</div><div><b>${dur(plan.out.reduce((a,x)=>a+(x.rest?0:by[x.id].d),0))}</b>เล่นรวม</div>`;
  $('warn').textContent=(over?`เกินเวลาที่ต้องออกไป ${dur(plan.fin-S.end)} `:'')+(plan.skipped.length?`ส่วนสูงไม่ถึง: ${plan.skipped.map(i=>by[i].n).join(', ')}`:'');
  $('cut').disabled=!over;$('undo').disabled=!hist.length;$('auto').disabled=plan.use.length<2;$('walk').disabled=!plan.use.length;
  let k=0;
  $('plan').innerHTML=plan.out.map(s=>{
    if(s.rest)return `<li class="rest"><time>${hm(s.t)}</time><div><strong>พักกินข้าว</strong><small>ร้านใกล้ ๆ: ${s.rest}</small></div></li>`;
    const r=by[s.id],i=k++;
    return `<li class="${s.end>S.end?'late':''}"><time>${hm(s.t)}</time><div><strong>${i+1}. ${r.n}</strong><small>เดิน ${Math.round(s.m)} ม. (${Math.max(1,Math.round(s.walk))} นาที)${s.hold>=1?` · รอเวลาบัตร ${dur(s.hold)}`:''} · ${r.k==='show'?'รอรอบโชว์':s.x?'Express Pass รอ':'คิว'}ราว ${dur(s.w)} · เล่น ${RideTime.text(s.id)} · เสร็จ ${hm(s.end)}</small></div><div class="mini">${ib('up',s.id,'เลื่อนขึ้น '+r.n,i===0)}${ib('dn',s.id,'เลื่อนลง '+r.n,i===plan.use.length-1)}${ib('ok',s.id,'เล่นแล้ว '+r.n)}</div></li>`}).join('')||'<li><span></span><div>ยังไม่ได้เลือกเครื่องเล่น ลองกดข้อเสนอด้านล่าง</div></li>';
  $('nearSub').textContent=`จาก${S.from==='gate'?'':' '}${by[S.from].n} เวลา ${hm(S.start)} เรียงตามเวลาเดินรวมคิว กดเพื่อไปเป็นที่แรก`;
  const c=R.filter(r=>can(r)&&!S.done.includes(r.id)&&r.id!==S.from).map(r=>{const m=metres(S.from,r.id),a=S.start+m/SPEED,h=r.z==='nin'?Math.max(0,S.nin-a):0;return {r,m,w:queueX(r,a+h),tot:m/SPEED+h+queueX(r,a+h),h}}).sort((a,b)=>a.tot-b.tot).slice(0,4);
  $('near').innerHTML=c.map(({r,m,w,tot})=>`<button data-go="${r.id}"><span><strong>${r.n}</strong><small>เดิน ${Math.round(m)} ม. · ${r.k==='show'?'รอรอบ':'คิว'}ราว ${dur(w)} · เล่น ${RideTime.text(r.id)}${S.sel.includes(r.id)?' · อยู่ในแผน':''}</small></span><em>${Math.round(tot)} น.</em></button>`).join('')||'<p>เล่นครบทุกที่แล้ว</p>';
  $('pick').innerHTML=Object.entries(Z).map(([z,[n,col]])=>`<div><h3><i style="background:${col}"></i>${n}</h3>${R.filter(r=>r.z===z).map(r=>{const no=!can(r),d=S.done.includes(r.id);
    return `<label class="${no?'no':''}"><input type="checkbox" id="p-${r.id}" data-id="${r.id}" ${S.sel.includes(r.id)&&!no?'checked':''} ${no?'disabled':''}><span>${r.n}<small>${r.k==='closed'?'มีรายงานว่าปิดชั่วคราว':(d?'เล่นแล้ว · ':'')+(r.k==='show'?'โชว์ตามรอบ':`รอเฉลี่ย ${r.w} นาที`)+(r.cm?` · สูง ${r.cm} ซม. ขึ้นไป`:'')}<br>${r.k==='show'?'โชว์ยาว':'เล่น'}${RideTime.full(r.id)} · น่าเล่น ${ABOUT[r.id].score}/100</small></span><button type="button" class="b" data-info="${r.id}" aria-label="ข้อมูล ${r.n}">ข้อมูล</button></label>`}).join('')}</div>`).join('');
  $('from').innerHTML=[GATE,...R.filter(r=>r.k!=='closed')].map(r=>`<option value="${r.id}">${r.n}</option>`).join('');
  $('from').value=S.from;$('start').value=hm(S.start);$('end').value=hm(S.end);$('nin').value=hm(S.nin);$('crowd').value=S.crowd;$('cm').value=S.cm;$('mode').value=S.mode;$('lunch').value=S.lunch;
  passes();
  const lv=S.start-115;
  $('trip').innerHTML=S.from==='gate'&&lv>0?[[hm(lv),'ออกจากสถานีนาโกย่า','ชินคันเซ็นโนโซมิ ราว 50 นาที ตั๋วไม่จองที่นั่งราว 5,940 เยน'],[hm(lv+50),'ถึงชินโอซาก้า','ต่อรถไฟ JR เข้าโอซาก้า แล้วสายยูเมซากิ เผื่อ 40 นาที'],[hm(lv+90),'ถึงสถานี Universal City','เดินเข้าสวนและผ่านจุดตรวจ เผื่อ 25 นาที'],[hm(S.start),'เริ่มเดินในสวน','ถ้ารถไฟเที่ยวแรกไม่ทัน ควรนอนโอซาก้าคืนก่อนหน้า']].map(([a,b,c])=>`<div><b>${a}</b><strong>${b}</strong><p>${c}</p></div>`).join(''):'<p>แผนเริ่มจากในสวนแล้ว เปลี่ยน “ตอนนี้อยู่ที่” กลับเป็นประตูทางเข้าเพื่อดูเวลาออกจากนาโกย่า</p>';
}
// ---------- Express Pass ----------
const pname=id=>by[id]?.n||XP.NAMES[id];
function passes(){
  const use=plan.use,raw=plan.out.filter(s=>!s.rest).map(s=>({id:s.id,q:by[s.id].k==='show'?0:queue(by[s.id],s.t+s.hold)}));
  const L=XP.LIST.map(p=>{const c=XP.cover(p.id,use,i=>by[i]?.w||0),hit=raw.filter(x=>c.has(x.id));return {p,hit,save:hit.reduce((a,x)=>a+Math.max(0,x.q-XP.FAST),0)}}).sort((a,b)=>b.save-a.save||a.p.p[0]-b.p.p[0]);
  const cur=L.find(x=>x.p.id===S.pass);
  $('passLine').innerHTML=(cur?`ใช้ Express ${cur.p.n} ลดคิวราว ${dur(cur.save)}`:'ยังไม่ใช้ Express Pass')+' <a href="#passBand">ดูราคาและเวลา</a>';
  $('passes').innerHTML=L.map(({p,hit,save})=>{const on=p.id===S.pass,g=x=>x?` · เลือกหนึ่งอย่าง: ${x.map(pname).join(' หรือ ')}`:'';
    return `<div class="xp${on?' on':''}"><div class="xh"><strong>${p.n}</strong><b>${XP.from(p.p)}</b></div><p>${p.r.map(pname).join(', ')}${g(p.one)}${g(p.two)}</p><p>${p.nin?'รวมสิทธิ์เข้าโซนนินเทนโด':'ไม่รวมสิทธิ์เข้าโซนนินเทนโด'}</p><p class="xs">${hit.length?`ตรงกับแผน ${hit.length} จาก ${use.length} เครื่อง ลดคิวราว ${dur(save)}`:'ไม่ตรงกับเครื่องเล่นในแผน'}</p><button class="b" data-pass="${p.id}" aria-pressed="${on}">${on?'เลิกใช้ในแผน':'ลองใช้ในแผน'}</button></div>`}).join('');
}
{ // per-ride table and dated prices do not depend on the plan
  const ids=RideStats.rank('y2026').map(r=>r.id).filter(i=>XP.cheapest(i));
  $('passRides').innerHTML='<tr><th>เครื่องเล่น</th><th>คิวปกติ เฉลี่ย / พีค</th><th>ใช้ Express</th><th>ประหยัดราว</th><th>แพ็กถูกสุดที่มี</th></tr>'+ids.map(i=>{const [a,m]=RideStats.byId[i].years[2026],w=XP.wait(i),c=XP.cheapest(i);
    return `<tr><td>${pname(i)}</td><td>${a} / ${m} นาที</td><td>${w[0]}–${w[1]} นาที${w[2]?'':' *'}</td><td>${Math.max(0,a-XP.FAST)}–${Math.max(0,m-XP.FAST)} นาที</td><td>${XP.yen(c.p[0])}<small>${c.n}${c.r.includes(i)?'':' (ต้องเลือกเครื่องนี้)'}</small></td></tr>`}).join('');
  $('passDates').innerHTML=XP.DATES.map(([d,t])=>`<tr><th>${d}</th><td>${t}</td></tr>`).join('');
}
$('passes').addEventListener('click',e=>{const b=e.target.closest('[data-pass]');if(!b)return;const id=b.dataset.pass;change(()=>{S.pass=S.pass===id?'':id});document.querySelector(`[data-pass="${id}"]`)?.focus({preventScroll:true})});
const visited = id => change(()=>{const s=plan.out.find(x=>x.id===id);S.done=[...S.done.filter(i=>i!==id),id];S.sel=S.sel.filter(i=>i!==id);if(s)S.start=Math.min(1439,Math.round(s.end));S.from=id});
const toggle = id => change(()=>{const r=by[id];if(!can(r))return;S.done=S.done.filter(i=>i!==id);S.sel=S.sel.includes(id)?S.sel.filter(i=>i!==id):[...S.sel,id]});
$('pick').addEventListener('click',e=>{const b=e.target.closest('[data-info]');if(b){e.preventDefault();view?.info(b.dataset.info)}});
$('pick').addEventListener('change',e=>{const id=e.target.dataset.id;toggle(id);$('p-'+id)?.focus({preventScroll:true})});
$('plan').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.id,a=b.dataset.a;
  change(()=>{if(a==='ok'){const s=plan.out.find(x=>x.id===id);S.done=[...S.done,id];S.sel=S.sel.filter(i=>i!==id);S.from=id;S.start=Math.min(1439,Math.round(s.end))}
    else{S.mode='manual';const i=S.sel.indexOf(id),j=i+(a==='up'?-1:1);[S.sel[i],S.sel[j]]=[S.sel[j],S.sel[i]]}})});
$('near').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;change(()=>{const id=b.dataset.go;const rest=S.sel.filter(i=>i!==id);S.mode='manual';S.sel=[id,...rest]})});
for(const id of ['start','end','nin'])$(id).addEventListener('change',e=>{if(e.target.value)change(()=>{S[id]=mins(e.target.value)});else draw()});
for(const id of ['crowd','lunch'])$(id).addEventListener('change',e=>change(()=>{S[id]=+e.target.value}));
$('cm').addEventListener('change',e=>{const v=+e.target.value;if(v>=70&&v<=210)change(()=>{S.cm=v});else draw()});
$('mode').addEventListener('change',e=>change(()=>{S.mode=e.target.value}));
$('from').addEventListener('change',e=>change(()=>{S.from=e.target.value}));
$('auto').onclick=()=>change(()=>{if(S.mode==='manual')S.mode='fast'});
$('undo').onclick=()=>{if(hist.length){S=clean(JSON.parse(hist.pop()));refresh(true)}};
$('cut').onclick=()=>change(()=>{let u=plan.use.slice();while(u.length&&sim(u).fin>S.end){let b=null,f=Infinity;for(const i of u){const o=u.filter(x=>x!==i),k=sim(o).fin;if(k<f){f=k;b=o}}u=S.mode==='manual'?b:optimise(b)}S.sel=u});
$('copy').onclick=async()=>{const t='แผนเดิน Universal Studios Japan\n'+plan.out.map(s=>s.rest?`${hm(s.t)} พักกินข้าว (${s.rest})`:`${hm(s.t)} ${by[s.id].n} (${s.x?'Express Pass รอ':'คิว'}ราว ${Math.round(s.w)} นาที เล่น ${RideTime.text(s.id)})`).join('\n')+`\n${hm(plan.fin)} กลับถึงประตู`;
  let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){ok=false}$('copy').textContent=ok?'คัดลอกแล้ว':'คัดลอกไม่ได้';setTimeout(()=>$('copy').textContent='คัดลอกแผน',1800)};

// ---------- 3D model ----------
let view=null;
function boot(saved){
  let s=saved;if(!s||!s.sel){try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}}
  if(s&&s.sel)S=clean(s);
  refresh(true);if(!saved?.sel&&S.mode!=='manual')refresh();
  try{view=window.makeModel({D,R,Z,GATE,FOOD,by,adj,reach,snap,metres,path,near,queue,can,toggle,hm,dur,visited,get S(){return S},get plan(){return plan}});view.route()}catch(e){console.error(e);$('say').textContent='เครื่องนี้แสดงโมเดล 3 มิติไม่ได้ แต่ยังใช้แผนได้ตามปกติ';$('walk').hidden=true;document.querySelector('.tools').hidden=true}
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
}

RideStats.mount(document.getElementById('board'));
