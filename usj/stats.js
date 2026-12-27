// Queue history, rider limits and the big wait board. Self-contained: no dependency on app.js or model.js.
// Waits: Queue-Times stats pages read 2026-12-23. [average wait, average of each day's longest wait], minutes. null = not listed.
// day / busy: Happyell ranges for an average / busy day in five blocks (see BLOCKS). Limits: Checklist, Happyell (Sep 2026). Not official.
{
const BLOCKS=['เช้า','12–14 น.','14–16 น.','16–18:30 น.','ค่ำ'];
const COL={hol:'#e8505b',won:'#f58fb8',har:'#a493cc',nin:'#3fbf62',wat:'#cf8a50',ami:'#4aaee6',jur:'#79b85f',min:'#f2c21a'};
// id, zone, name, all, 2023, 2024, 2025, 2026
const W=[
['mine','nin','Mine-Cart Madness (Donkey Kong)',[143,222],null,[147,210],[140,201],[145,244]],
['mk','nin',"Mario Kart: Koopa's Challenge",[98,140],[96,125],[100,133],[97,142],[98,151]],
['hdb','hol','Hollywood Dream – Backdrop',[80,112],[101,132],[84,111],[70,102],[75,114]],
['hd','hol','Hollywood Dream – The Ride',[66,96],[85,114],[75,103],[60,89],[64,100]],
['yos','nin',"Yoshi's Adventure",[64,94],[63,88],[63,87],[65,95],[65,103]],
['hip','har','Flight of the Hippogriff',[75,109],[81,114],[90,123],[72,109],[60,94]],
['fj','har','Harry Potter and the Forbidden Journey',[61,92],[73,109],[69,104],[59,89],[49,77]],
['fd','jur','The Flying Dinosaur',[59,90],[71,105],[59,91],[52,84],[55,88]],
['mm','min','Despicable Me: Minion Mayhem',[51,82],[64,104],[55,85],[46,74],[46,78]],
['jaw','ami','JAWS',[40,66],[47,77],[45,74],[37,60],[33,58]],
['ace','won',"Snoopy's Flying Ace Adventure",[42,67],null,null,[46,74],[41,64]],
['fs','won','The Flying Snoopy',[40,62],[44,67],[44,68],[38,58],[37,56]],
['jp','jur','Jurassic Park – The Ride',[38,68],[47,77],null,[38,71],[35,64]],
['kit','won',"Hello Kitty's Ribbon Collection",[35,54],[37,60],[38,62],[37,55],[37,56]],
['vil','min','Villain-Con Minion Blast',[31,52],null,null,[35,55],[30,50]],
['fr','min','Freeze Ray Sliders',[31,50],[35,55],[33,52],[27,44],[31,51]],
['oll','har','Ollivanders',[21,35],[22,40],[23,41],[20,32],[20,32]],
['geo','hol','Playing with Curious George',[15,23],[35,35],null,[10,10],[17,31]],
['cup','won',"Hello Kitty's Cupcake Dream",[10,25],[11,21],[11,21],[10,20],[10,43]],
['space','hol','Space Fantasy – The Ride',[43,65],null,null,[43,65],null],
['c4d','hol','Shrek / Sesame Street 4-D',[26,35],null,[22,33],[30,37],[22,25]]];
const H={ // average day, busy day
mk:['90-120 90-110 90-130 90-120 80-100','90-120 100-120 100-140 100-120 80-110'],mine:['70-150 140-160 140-200 100-120 50-90','200-240 200-240 200-240 180-200 160-200'],yos:['50-90 60-80 50-80 50-80 40-60','60-90 70-90 60-100 50-80 50-60'],hd:['60-90 50-80 50-70 60-140 60-100','90-110 80-120 80-100 90-130 60-110'],fd:['20-80 50-100 60-70 40-60 10-50','70-100 70-110 80-110 60-100 20-70'],fj:['30-90 80-110 80-100 80-100 20-40','70-100 80-120 80-110 60-130 20-60'],hip:['60-90 100-120 100-120 80-120 20-60','80-120 90-150 80-120 60-120 40-70'],jaw:['30-70 30-60 40-80 30-60 5-40','50-80 50-80 60-90 60-80 5-60'],fs:['20-60 50-70 50-70 40-70 10-30','60-80 50-80 80-100 50-80 20-60'],mm:['40-80 40-60 40-60 50-70 30-50','70-100 60-80 80-110 60-90 10-50']};
// h: height rule, l: other limits. Only what a source states.
const kid=(a,b)=>`สูง ${b} ซม. ขึ้นไปเล่นคนเดียวได้ · ${a}–${b-1} ซม. ต้องมีผู้ดูแลเล่นด้วย · ต่ำกว่า ${a} ซม. เล่นไม่ได้`;
const store='ต้องเก็บของติดตัวทั้งหมดและผ่านเครื่องตรวจโลหะ',nt='ปกติต้องมีบัตรกำหนดเวลาเข้าโซนนินเทนโด',preg='ผู้ตั้งครรภ์เล่นไม่ได้',sit='เด็กต้องนั่งเองได้ นั่งตักไม่ได้',kid0='ทุกความสูง · ต่ำกว่า 122 ซม. ต้องมีผู้ดูแล';
const X={
mine:[kid(107,122),[preg,nt,'รถนั่ง 4 คน','ฝนหรือลมแรงอาจหยุดให้บริการ']],
mk:[kid(107,122),[preg,nt,'ผู้ใช้รถเข็นต้องย้ายไปนั่งที่นั่งเครื่องเล่น']],
hdb:['สูง 132 ซม. ขึ้นไปเท่านั้น',['คนเมารถง่ายควรระวังเป็นพิเศษ เพราะวิ่งถอยหลัง',store]],
hd:['สูง 132 ซม. ขึ้นไปเท่านั้น',[preg,'ไม่เหมาะกับคนเมารถง่าย',store,'เปียกได้ในวันฝนตก']],
yos:[kid(92,122),[nt,'เส้นทางกลางแจ้ง เปียกได้ในวันฝนตก']],
hip:[kid(92,122)+' · สูงเกิน 195 ซม. เล่นไม่ได้',[]],
fj:['สูง 122 ซม. ขึ้นไปเท่านั้น แม้มีผู้ดูแล',[preg,'เสี่ยงเมาสูงมาก (5/5) เลี่ยงตอนหิวจัด เพิ่งกินอิ่ม หรือเหนื่อย']],
fd:['สูง 132–198 ซม. เท่านั้น',[preg,'ไม่เหมาะกับคนกลัวความสูงหรือไม่ชอบตีลังกา',store,'ฝนหรือลมแรงอาจหยุดให้บริการ']],
mm:[kid(102,122),['จอภาพอาจทำให้เมา ไม่ควรเล่นหลังเพิ่งกิน','ที่นั่งขยับแรง']],
jaw:[kid0,[preg,sit,'อาจโดนน้ำกระเซ็น ขึ้นกับที่นั่ง']],
ace:[kid(92,122),['เสี่ยงเมาเล็กน้อย (1–2/5)']],
fs:[kid(92,122),['เสี่ยงเมาเล็กน้อย (1/5)']],
jp:[kid(107,122),['เปียกแน่ ควรเตรียมเสื้อกันฝน']],
kit:['ไม่พบข้อกำหนดส่วนสูง',[]],
vil:[kid0,['ยืนเล่นบนทางเลื่อน','อุ้มเด็กเล่นไม่ได้']],
fr:[kid(92,122),['หมุนต่อเนื่อง คนเมาง่ายควรระวัง','อาจโดนน้ำกระเซ็น']],
oll:['ไม่จำกัดส่วนสูง',[]],geo:['ไม่จำกัดส่วนสูง',[]],
cup:[kid0,[sit,'ยิ่งหมุนพวงมาลัยยิ่งเร็ว อย่าหมุนเกินไปถ้าเมาง่าย']],
space:[kid(102,122),['หมุน ไม่เหมาะกับคนเมาง่าย']],c4d:['ไม่จำกัดส่วนสูง',[]]};
const CLOSED=['space','c4d'];
const RIDES=W.map(([id,z,n,all,y23,y24,y25,y26])=>({id,zone:z,name:n,closed:CLOSED.includes(id),all,years:{2023:y23,2024:y24,2025:y25,2026:y26},day:H[id]?H[id][0].split(' '):null,busy:H[id]?H[id][1].split(' '):null,height:X[id][0],limits:X[id][1],note:id==='jaw'?'Queue-Times มี JAWS อีกรายการหนึ่ง เฉพาะปี 2026 เฉลี่ย 54 นาที จึงอาจรอนานกว่าตัวเลขนี้':''}));
const MODES={y2026:['ปี 2026',r=>r.years[2026]],all:['เฉลี่ยทุกปี',r=>r.all],y2025:['ปี 2025',r=>r.years[2025]],y2024:['ปี 2024',r=>r.years[2024]],y2023:['ปี 2023',r=>r.years[2023]]};
// longest first; closed rides and rides without data for that period are left out
const rank=(mode='y2026',by=0)=>RIDES.filter(r=>!r.closed&&MODES[mode][1](r)).map(r=>({...r,avg:MODES[mode][1](r)[0],peak:MODES[mode][1](r)[1]})).sort((a,b)=>by?b.peak-a.peak||b.avg-a.avg:b.avg-a.avg||b.peak-a.peak);
const tone=m=>m>=90?'#ff6b5e':m>=60?'#ffa04d':m>=35?'#ffd84d':'#7fe08a';

const CSS=`.wb{background:#0d2f4f;color:#fff;border-radius:14px;padding:clamp(16px,3vw,32px);font:16px/1.5 Anuphan,"Noto Sans Thai",sans-serif}
.wb h2{font:600 clamp(26px,4vw,40px)/1.15 Mitr,Anuphan,sans-serif;margin:0;color:#fff}.wb p{margin:4px 0 0;color:#c4d8e8;max-width:75ch}
.wb nav{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.wb nav button{min-height:44px;padding:6px 14px;border-radius:8px;border:1px solid #5b7f9d;background:none;color:#fff;font:inherit;cursor:pointer}.wb nav button[aria-pressed=true]{background:#fff;color:#0d2f4f;border-color:#fff;font-weight:700}
.wb ol{list-style:none;margin:0;padding:0}.wb li{border-top:1px solid #2f5474}
.wb summary{display:grid;grid-template-columns:34px minmax(150px,290px) minmax(0,1fr) 92px;gap:12px;align-items:center;min-height:52px;padding:6px 0;cursor:pointer;list-style:none}.wb summary::-webkit-details-marker{display:none}.wb summary:hover strong{text-decoration:underline}
.wb :focus-visible{outline:3px solid #ffd84d;outline-offset:2px}
.wb strong small{display:block;font-size:13px;font-weight:400;color:#c4d8e8}.wb .no{font:600 20px/1 Mitr,sans-serif;color:#a9c4d8}.wb strong{font-weight:500;line-height:1.3}.wb strong i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:7px}
.wb .bar{position:relative;height:22px;background:#1b4265;border-radius:4px}.wb .bar b{position:absolute;inset:0 auto 0 0;border-radius:4px}.wb .bar u{position:absolute;top:-3px;bottom:-3px;width:3px;margin-left:-1.5px;background:#fff}
.wb .m{text-align:right;font:600 28px/1 Mitr,sans-serif;white-space:nowrap}.wb .m small{font:400 14px Anuphan,sans-serif}
.wb .more{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:18px;padding:8px 0 20px 46px;font-size:15px}.wb h3{font:500 16px/1.3 Mitr,sans-serif;margin:0 0 6px;color:#fff}.wb .more ul{margin:0;padding-left:18px}.wb dl{display:grid;grid-template-columns:auto 1fr;gap:2px 14px;margin:0}.wb dt{color:#c4d8e8}.wb dd{margin:0}.wb a{color:#a8dcff}
@media(max-width:640px){.wb summary{grid-template-columns:28px minmax(0,1fr) 84px;gap:4px 8px}.wb .bar{grid-column:2/4;grid-row:2;height:12px;margin-bottom:6px}.wb .more{padding-left:0}}`;
function mount(el,opt={}){
  if(!document.getElementById('wb-css')){const s=document.createElement('style');s.id='wb-css';s.textContent=CSS;document.head.append(s)}
  let mode='y2026',by=0;const opened=new Set();el.classList.add('wb');
  const draw=()=>{const L=rank(mode,by),max=Math.max(...L.map(r=>r.peak));
    el.innerHTML=`<h2>บอร์ดเวลารอคิว นานสุดไปไวสุด</h2><p>แถบสี = รอเฉลี่ย ขีดขาว = ค่าเฉลี่ยของช่วงคิวยาวสุดในแต่ละวัน แตะแต่ละแถวเพื่อดูประวัติและข้อจำกัด</p>
<nav aria-label="ช่วงข้อมูล">${Object.entries(MODES).map(([k,[n]])=>`<button data-m="${k}" aria-pressed="${k===mode}">${n}</button>`).join('')}<button data-by aria-pressed="${!!by}">เรียงตามช่วงคิวยาวสุด</button></nav>
<ol>${L.map((r,i)=>`<li><details data-id="${r.id}" ${opened.has(r.id)?'open':''}><summary><span class="no">${i+1}</span><strong><i style="background:${COL[r.zone]}"></i>${r.name}<small>เล่น${RideTime.full(r.id)}</small></strong><span class="bar"><b style="width:${r.avg/max*100}%;background:${tone(r.avg)}"></b><u style="left:${r.peak/max*100}%"></u></span><span class="m">${by?r.peak:r.avg} <small>นาที</small></span></summary>
<div class="more"><div><h3>ประวัติรอเฉลี่ย / ช่วงยาวสุด</h3><dl>${Object.entries(r.years).map(([y,v])=>`<dt>${y}</dt><dd>${v?`${v[0]} / ${v[1]} นาที`:'ไม่มีข้อมูล'}</dd>`).join('')}<dt>ทุกปี</dt><dd>${r.all[0]} / ${r.all[1]} นาที</dd></dl>${r.note?`<p>${r.note}</p>`:''}</div>
<div><h3>ช่วงเวลา: วันปกติ / วันแน่น</h3>${r.day?`<dl>${BLOCKS.map((b,k)=>`<dt>${b}</dt><dd>${r.day[k].replace('-','–')} / ${r.busy[k].replace('-','–')} นาที</dd>`).join('')}</dl>`:'<p>ไม่พบข้อมูลแยกช่วงเวลา</p>'}</div>
<div><h3>ข้อจำกัด</h3><ul><li style="border:0">${r.height}</li>${r.limits.map(x=>`<li style="border:0">${x}</li>`).join('')}</ul></div></div></details></li>`).join('')}</ol>
<p style="margin-top:14px">ไม่จัดอันดับ: Space Fantasy และ Shrek / Sesame Street 4-D มีรายงานว่าปิดชั่วคราว ส่วน WaterWorld และ Universal Monsters Live เป็นโชว์ตามรอบ ไม่มีสถิติคิว</p>
<p>สถิติในอดีต ไม่ใช่คิวสด ปี 2026 นับถึง 23 ธ.ค. ที่มา: <a href="https://queue-times.com/en-US/parks/284/stats">Queue-Times</a> · <a href="https://happyell.co.jp/world/usjwait">Happyell</a> · <a href="https://happyell.co.jp/world/usj-height-limit/">ส่วนสูง</a> · <a href="https://checklist.com/universal-studios-japan-rides">Checklist</a> ข้อจำกัดไม่ได้มาจากเว็บทางการ ตรวจที่ป้ายหน้าเครื่องเล่นก่อนเล่น</p>`};
  el.addEventListener('click',e=>{const b=e.target.closest('nav button');if(!b)return;const key=b.dataset.m;if(key)mode=key;else by=by?0:1;draw();el.querySelector(key?`[data-m="${key}"]`:'[data-by]').focus()});
  el.addEventListener('toggle',e=>{const id=e.target.dataset?.id;if(!id)return;if(e.target.open){opened.add(id);opt.onOpen?.(id)}else opened.delete(id)},true);
  draw();return {draw};
}
// Paints the same ranking on a canvas, for a large sign standing in the 3D park (1024 x 1536 suits a 6 x 9 m board).
function paint(c,mode='y2026'){const g=c.getContext('2d'),w=c.width,h=c.height,L=rank(mode),k=w/1024,top=190*k,row=(h-top-70*k)/L.length,max=L[0].avg;
  g.fillStyle='#0d2f4f';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='left';g.font=`600 ${62*k}px Mitr,Anuphan,sans-serif`;g.fillText('เวลารอคิวเฉลี่ย',44*k,70*k);g.font=`500 ${32*k}px Anuphan,sans-serif`;g.fillStyle='#c4d8e8';g.fillText(`${MODES[mode][0]} · นานสุดไปไวสุด · ไม่ใช่คิวสด`,44*k,135*k);
  L.forEach((r,i)=>{const y=top+row*(i+.5);g.fillStyle=i%2?'#0d2f4f':'#133a5e';g.fillRect(0,y-row/2,w,row);g.fillStyle=COL[r.zone];g.fillRect(0,y-row/2,12*k,row);g.fillStyle='#fff';g.font=`600 ${30*k}px Mitr,Anuphan,sans-serif`;g.fillText(i+1,34*k,y);let s=30;do g.font=`500 ${s--*k}px Anuphan,sans-serif`;while(g.measureText(r.name).width>520*k&&s>16);g.fillText(r.name,88*k,y);
    g.fillStyle=tone(r.avg);g.fillRect(630*k,y-row*.2,Math.max(6*k,250*k*r.avg/max),row*.4);g.fillStyle='#fff';g.textAlign='right';g.font=`600 ${40*k}px Mitr,sans-serif`;g.fillText(r.avg,980*k,y);g.textAlign='left'});
  g.fillStyle='#c4d8e8';g.font=`500 ${24*k}px Anuphan,sans-serif`;g.fillText('หน่วยเป็นนาที · ที่มา Queue-Times',44*k,h-35*k)}
window.RideStats={RIDES,byId:Object.fromEntries(RIDES.map(r=>[r.id,r])),BLOCKS,MODES,rank,tone,mount,paint};
}
