// What each ride is about, how people rate it, and a small playable version of it.
// vote = [score out of 100, voters] from ranking.net; est = our own estimate where no vote was found.
// thrill = stars out of 5 (Happyell; null = not rated there).
window.ABOUT = {
hd:{t:'รถไฟเหาะกลางแจ้งที่วิ่งเหนือสวน เลือกเพลงฟังระหว่างเล่นได้ จุดเด่นคือช่วงตัวลอยออกจากเบาะหลายครั้ง',vote:[81.5,964],thrill:3.5,play:'เลือกเพลง แล้วกดค้างเพื่อชูมือตอนตัวลอย'},
geo:{t:'โชว์ในสตูดิโอถ่ายทำกับลิงจอมซน George ผู้ชมได้เข้าไปมีส่วนร่วมในฉาก เหมาะกับเด็กเล็ก',vote:[59.4,101],thrill:null,play:'แตะตามจังหวะเพื่อช่วยกันแสดง'},
mon:{t:'โชว์ร้องเพลงร็อกของเหล่าปีศาจคลาสสิกจากหนังสยองขวัญ ออกแนวตลกและคึกคักมากกว่าน่ากลัว',est:62,thrill:null,play:'แตะตามจังหวะเพลงร็อก'},
space:{t:'รถไฟเหาะในร่มที่รถหมุนได้ พาเดินทางผ่านอวกาศ บางช่วงเปลี่ยนเป็นธีมพิเศษ',vote:[70,290],thrill:null,play:'กดค้างเพื่อชูมือ'},
c4d:{t:'โรงหนังสี่มิติ ฉายเรื่อง Shrek กับ Sesame Street สลับกัน มีลมและน้ำพ่นประกอบ',est:55,thrill:null},
ace:{t:'รถไฟเหาะในร่มสำหรับมือใหม่ Snoopy สวมบทนักบิน พาบินผ่านท้องฟ้า',est:64,thrill:2,play:'กดค้างเพื่อชูมือ'},
fs:{t:'นั่งบนหลัง Snoopy บินวนเป็นวงกลม บังคับขึ้นลงเองได้',vote:[61,69],thrill:1,play:'กดค้างเพื่อบินขึ้น ปล่อยเพื่อลง เก็บดาวให้ได้มากที่สุด'},
cup:{t:'ถ้วยคัพเค้กหมุนธีม Hello Kitty ยิ่งหมุนพวงมาลัยแรงก็ยิ่งเร็ว',est:52,thrill:1,play:'กดค้างเพื่อหมุนถ้วยให้เร็วขึ้น'},
kit:{t:'เข้าไปพบและถ่ายรูปกับ Hello Kitty ในห้องแต่งตัวของเธอ ไม่ใช่เครื่องเล่น',est:50,thrill:1,play:'แตะถ่ายรูปให้ตรงจังหวะโพส'},
fj:{t:'เข้าไปในปราสาท Hogwarts แล้วบินตาม Harry ผ่านฉากจริงสลับจอยักษ์ เรื่องราวแน่น แต่คนเมาง่ายควรระวัง',vote:[84.7,1353],thrill:3,play:'บังคับทิศให้บินลอดห่วงทอง'},
hip:{t:'รถไฟเหาะครอบครัวข้างกระท่อม Hagrid สั้นและนุ่มนวล เห็นวิวปราสาท',vote:[62.1,127],thrill:null,play:'กดค้างเพื่อชูมือ'},
oll:{t:'ร้านไม้กายสิทธิ์ มีการแสดงเล็ก ๆ ที่ไม้กายสิทธิ์เป็นฝ่ายเลือกเจ้าของ',est:66,thrill:1,play:'ลองไม้ทีละอันจนกว่าไม้จะเลือกคุณ'},
mk:{t:'แข่งโกคาร์ตในปราสาท Bowser ใส่แว่น AR ช่วยกันบังคับรถและปากระดองใส่คู่แข่งเพื่อเก็บเหรียญ',vote:[73.4,131],thrill:1,play:'แตะคู่แข่งเพื่อปากระดอง'},
yos:{t:'ขี่ Yoshi ชมวิวรอบโซนนินเทนโดช้า ๆ พร้อมตามหาไข่ตามทาง เหมาะกับเด็ก',est:66,thrill:null,play:'แตะไข่ที่ซ่อนอยู่ตามทาง'},
mine:{t:'รถเหมืองในป่าของ Donkey Kong รางดูเหมือนขาดเป็นช่วง ๆ แล้วรถกระโดดข้ามไป',est:82,thrill:3,play:'กดค้างเพื่อชูมือตอนรถกระโดดข้ามราง'},
ww:{t:'โชว์ผาดโผนกลางน้ำจากหนัง WaterWorld มีเจ็ตสกี ระเบิด และเครื่องบิน แถวหน้าเปียกแน่นอน',vote:[70.3,286],thrill:2.5,play:'แตะตามจังหวะเพื่อเชียร์'},
jaw:{t:'ล่องเรือชมเมือง Amity แล้วเจอฉลามยักษ์โจมตี กัปตันเรือแสดงสดตลอดทาง มีไฟและน้ำกระเซ็น',vote:[75.2,408],thrill:2.5,play:'แตะฉลามให้ทันก่อนถึงเรือ'},
jp:{t:'ล่องเรือชมไดโนเสาร์แบบสงบ ๆ จนเกิดเรื่อง แล้วจบด้วยการดิ่งลงน้ำ เปียกได้ทั้งตัว',vote:[79.4,574],thrill:null,play:'กดค้างเพื่อชูมือตอนดิ่ง'},
fd:{t:'รถไฟเหาะแบบนอนคว่ำหน้า เหมือนถูก Pteranodon คาบบิน มีช่วงตีลังกา น่ากลัวที่สุดในสวน',vote:[80.1,612],thrill:5,play:'กดค้างเพื่อกางแขนบิน'},
mm:{t:'เข้าห้องทดลองของ Gru นั่งรถจำลองหน้าจอโค้งขนาดใหญ่ แล้วถูกเปลี่ยนเป็น Minion',vote:[80.6,604],thrill:null,play:'บังคับทิศเก็บห่วงในห้องทดลอง'},
vil:{t:'ยืนบนทางเลื่อนแล้วใช้ปืนยิงเป้าบนจอ แข่งกันเป็นสุดยอดวายร้าย',est:70,thrill:1,play:'แตะเป้าให้ได้มากที่สุด'},
fr:{t:'เครื่องเล่นหมุนเหวี่ยงกลางแจ้ง นั่งบนน้ำแข็งที่ลื่นไถลออกด้านข้าง',vote:[62.5,72],thrill:null,play:'กดค้างเพื่อเหวี่ยงแรงขึ้น'}
};
// Minutes one round takes once the queue is over, from each ride's page on usj.co.jp, read 27 Dec 2026.
// kit has no stated time there, so it is our own estimate.
window.RideTime = {
  min:{hd:3,hdb:3,geo:20,mon:30,space:10,c4d:20,ace:1,fs:2,cup:2,kit:5,fj:5,hip:2,oll:10,mk:5,yos:5,mine:2,ww:20,jaw:7,jp:7,fd:3,mm:25,vil:7,fr:1.5},
  est:['kit'],
  note:{mm:'รวมห้องก่อนขึ้นเครื่องเล่น'},
  text(id){const m=this.min[id];return `${Math.floor(m)} นาที${m%1?'ครึ่ง':''}`},
  full(id){return `ราว ${this.text(id)}${this.note[id]?` (${this.note[id]})`:''}${this.est.includes(id)?' (ประเมินเอง)':''}`}
};
for (const k in ABOUT) ABOUT[k].score = Math.round(ABOUT[k].vote ? ABOUT[k].vote[0] : ABOUT[k].est);

window.makeRide = (id, ren, done) => {
const T=THREE,$=i=>document.getElementById(i),lin=c=>new T.Color(c).convertSRGBToLinear(),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=[...id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,77)&0x7fffffff||7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
// kind, sky, ground, scenery, options
const day='#8ccaf0',C={
hd:{k:'rail',m:'coaster',H:40,R:92,n:18,sky:day,gr:'#b9b0a0',track:'#d9414d',prop:['house','palm'],songs:1},
fd:{k:'rail',m:'coaster',H:44,R:98,n:18,sky:'#9fd0e6',gr:'#4f7f3a',track:'#c62f36',prop:['palm','rock'],roll:[8,13],prone:1},
hip:{k:'rail',m:'coaster',H:14,R:44,n:14,sky:'#b5c6d6',gr:'#6d8a4a',track:'#8a5a34',prop:['tree','castle'],v:.8},
mine:{k:'rail',m:'coaster',H:17,R:56,n:16,sky:'#f2b872',gr:'#5b7a35',track:'#8a5a34',prop:['palm','rock','barrel'],gaps:1,v:.9},
ace:{k:'rail',m:'coaster',H:13,R:42,n:14,sky:'#6db8ee',gr:'#8fb6d2',track:'#e24b4b',prop:['cloud'],v:.85},
space:{k:'rail',m:'coaster',H:19,R:54,n:16,sky:'#070a24',gr:'#0b0f33',track:'#5f7dff',prop:['star','planet'],glow:1},
jaw:{k:'rail',m:'boat',R:44,n:12,sky:'#a9cfe2',gr:'#2f86ab',water:1,prop:['house','tree'],v:5.2,shoot:'shark',N:10},
jp:{k:'rail',m:'boat',R:46,n:14,sky:'#9cc6cf',gr:'#2f7f8e',water:1,prop:['palm','rock','dino'],v:6.5,drop:1},
mk:{k:'rail',m:'kart',R:56,n:14,sky:'#3a1420',gr:'#4a2430',prop:['tower','lava'],v:9,shoot:'kart',N:20,glow:1},
yos:{k:'rail',m:'kart',R:42,n:12,sky:day,gr:'#6cc04a',prop:['hill','block','cloud'],v:5,shoot:'egg',N:14,y:4},
vil:{k:'rail',m:'kart',R:38,n:12,sky:'#1c2b4a',gr:'#31456b',prop:['tower','block'],v:4.6,shoot:'robot',N:24,glow:1},
fj:{k:'rail',m:'fly',R:96,n:16,sky:'#26304f',gr:'#2d3b33',prop:['castle','tree','star'],v:15,rings:22,glow:1},
mm:{k:'rail',m:'fly',R:84,n:16,sky:'#f3d25a',gr:'#8f9aa6',prop:['block','tower'],v:13,rings:22},
cup:{k:'spin',sky:'#ffd3e2',gr:'#f7a9c4',prop:['house','cloud']},
fr:{k:'spin',sky:'#cfeaf6',gr:'#a9cbdc',prop:['rock','cloud'],slide:1},
fs:{k:'spin',sky:day,gr:'#8ccf70',prop:['house','cloud'],fly:1},
ww:{k:'show',sky:'#9ccbe0',gr:'#3f8fae',a:['#b5653a','#4d6a75','#d2a04a'],prop:['tower'],blast:1},
mon:{k:'show',sky:'#1b1230',gr:'#3a2a4a',a:['#6fae5a','#e9e4d8','#5b3a7a','#a33'],prop:['tower'],glow:1},
geo:{k:'show',sky:'#ffe39a',gr:'#c98f4e',a:['#7a4a26','#f2c94c'],prop:['block']},
kit:{k:'show',sky:'#ffd9e6',gr:'#f3a9c2',a:['#fbfbfb'],prop:['block'],photo:1},
oll:{k:'wand',sky:'#2a1c12',gr:'#4a321f',glow:1}
}[id];
if(!C)return null;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(72,1,.1,1400);scene.background=new T.Color(C.sky);scene.fog=new T.Fog(lin(C.sky),C.k==='rail'?60:40,C.k==='rail'?420:260);
scene.add(new T.HemisphereLight(0xffffff,0x887766,C.glow?.75:.85));const sun=new T.DirectionalLight(0xfff0d0,C.glow?.6:1);sun.position.set(-60,100,40);scene.add(sun,cam);
const mats={},mat=(c,g)=>mats[c+g]||(mats[c+g]=new T.MeshStandardMaterial({color:lin(c),roughness:.8,side:T.DoubleSide,flatShading:true,emissive:g?lin(c):0,emissiveIntensity:g?.7:0}));
const mesh=(g,c,p,x=0,y=0,z=0,glow)=>{const o=new T.Mesh(g,mat(c,glow));o.position.set(x,y,z);p.add(o);return o};
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n=10)=>new T.CylinderGeometry(a,b,h,n),ball=(r,n=12)=>new T.SphereGeometry(r,n,n*.7|0),cone=(r,h,n=8)=>new T.ConeGeometry(r,h,n);
const ground=mesh(new T.CircleGeometry(900,40),C.gr,scene,0,-.02,0);ground.rotation.x=-Math.PI/2;if(C.water){ground.material=new T.MeshStandardMaterial({color:lin(C.gr),roughness:.15,metalness:.15})}
// scenery: each kind is a list of [geometry, colour, x, y, z, glow]
const pal=(...a)=>a[Math.floor(rnd()*a.length)];
const KIND={
tree:()=>[[cyl(.3,.45,4),'#6b4f38',0,2,0],[ball(2.6,8),'#4f8f3f',0,5.6,0],[ball(1.8,8),'#5fa046',1.3,4.6,.6]],
palm:()=>[[cyl(.22,.36,8),'#9b7e5a',0,4,0],...[0,1,2,3,4,5].map(i=>{const g=cone(.7,4.4,4);g.rotateZ(1.95);g.translate(2,0,0);g.rotateY(i*1.047);return [g,'#4f9442',0,8,0]})],
rock:()=>[[new T.IcosahedronGeometry(4,0),'#7d6a52',0,1.5,0],[new T.IcosahedronGeometry(2.4,0),'#8a765b',3.4,.8,1]],
house:()=>[[box(9,8,8),pal('#f0cfa0','#e39a7e','#9cc7cc','#f4f1e6','#ffc3d6'),0,4,0],[(()=>{const g=cone(7.4,4,4);g.rotateY(.785);return g})(),'#8a4b3c',0,10,0],[box(1.6,2.6,.3),'#4a3222',0,1.3,4.05],[box(1.6,1.6,.3),'#8fb8cc',-2.8,5,4.05],[box(1.6,1.6,.3),'#8fb8cc',2.8,5,4.05]],
castle:()=>[[cyl(4,4.6,22),'#a89d8c',0,11,0],[cone(5.4,10),'#3e465c',0,27,0],[cyl(2.4,2.8,15),'#b8ad9b',6,7.5,2],[cone(3.4,7),'#3e465c',6,18.5,2],...[6,11,16].map(y=>[box(1,1.8,9.2),'#f2c667',0,y,0,1])],
tower:()=>{const c=pal('#5d6f8a','#7a4a3a','#4d6a75');return [[box(5,16,5),c,0,8,0],[box(5.6,1,5.6),'#d8b04a',0,16,0,1],...[4,8,12].map(y=>[box(5.2,.7,2),'#ffd26a',0,y,0,1])]},
block:()=>{const c=pal('#e8a23a','#d9534a','#4aa3d9','#7ac25a');return [[box(3,3,3),c,0,1.5,0],[box(3,3,3),pal('#f0c55a','#e8edf2'),0,4.6,0],[box(3.2,.4,3.2),'#ffffff',0,3.05,0]]},
hill:()=>[[(()=>{const g=ball(7,14);g.scale(1,1.3,1);return g})(),'#58b43c',0,0,0],[ball(.9),'#ffffff',-1.6,6,5.6],[ball(.9),'#ffffff',1.6,6,5.6]],
cloud:()=>{const y=14+rnd()*26;return [[ball(3.4,9),'#ffffff',0,y,0],[ball(2.6,9),'#ffffff',3.4,y-.6,0],[ball(2.4,9),'#f4f9ff',-3.2,y-.5,.5]]},
star:()=>[[new T.OctahedronGeometry(.45),pal('#fff3b0','#bcd0ff','#ffffff'),0,6+rnd()*70,0,1]],
planet:()=>{const y=12+rnd()*36,c=pal('#e0784a','#7aa8ff','#c98be0','#62c9a8');return [[ball(5,16),c,0,y,0],[(()=>{const g=new T.TorusGeometry(8,.5,5,28);g.rotateX(1.3);return g})(),'#e8dcae',0,y,0,1]]},
lava:()=>[[(()=>{const g=new T.CircleGeometry(6,14);g.rotateX(-Math.PI/2);return g})(),'#ff6a1f',0,.05,0,1],[cone(1.6,6,6),'#3a2a2a',5,3,3]],
barrel:()=>[[cyl(1.1,1.1,2.4,12),'#a5682e',0,1.2,0],[cyl(1.16,1.16,.3,12),'#4a4038',0,.7,0],[cyl(1.16,1.16,.3,12),'#4a4038',0,1.8,0]],
dino:()=>{const c=pal('#7a8f55','#8a7250','#5f7f72');return [[(()=>{const g=ball(3,12);g.scale(1.7,1,.9);return g})(),c,0,5,0],[(()=>{const g=cyl(.6,1.3,9);g.rotateZ(-.6);return g})(),c,6.4,9,0],[(()=>{const g=ball(1.1,10);g.scale(1.6,.8,.9);return g})(),c,9.4,12.6,0],[(()=>{const g=cone(1.3,9);g.rotateZ(1.75);return g})(),c,-8,4.3,0],...[[-2.6,1.4],[2.6,1.4],[-2.6,-1.4],[2.6,-1.4]].map(([x,z])=>[cyl(.7,.8,4.4),c,x,2.2,z]),[ball(.22,6),'#111',10.4,13,.7]]}
};
function prop(kind,x,z,s=1,ry=rnd()*6.28){const g=new T.Group();for(const [geo,c,a,b,d,gl] of KIND[kind]())mesh(geo,c,g,a,b,d,gl);g.position.set(x,C.water&&kind!=='dino'?.1:0,z);g.scale.setScalar(s);g.rotation.y=ry;scene.add(g);return g}

// ---------- sound (made in the browser, no files) ----------
let ac=null,wind=null,mute=false,tune=0,beat=0;
try{ac=new (window.AudioContext||window.webkitAudioContext)();const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const n=ac.createBufferSource();n.buffer=b;n.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=500;f.Q.value=.6;wind=ac.createGain();wind.gain.value=0;n.connect(f);f.connect(wind);wind.connect(ac.destination);wind.f=f;n.start();ac.resume?.().catch(()=>{})}catch(e){ac=null}
const note=(f,l=.2,v=.07,type='triangle')=>{if(!ac||mute)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0008,ac.currentTime+l);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+l)}catch(e){}};
const SONG=[[0,4,7,12,7,4,9,12],[0,3,7,10,12,10,7,3],[0,7,5,12,9,7,5,2]];
const music=dt=>{if(!C.songs&&C.k==='rail')return;beat+=dt*(C.songs?6.4:4);while(beat>=1){beat--;const s=SONG[tune],i=music.i=(music.i||0)+1,b=[0,-3,5,-5][(i>>4)%4];note(330*2**((s[i%8]+b)/12),.22,.045,tune===1?'square':'triangle');if(i%4===0)note(82.5*2**(b/12),.3,.09)}};

// ---------- shared state ----------
let score=0,time=0,hold=false,over=false,msgT=0,W=1,H=1,raf=0,last=0;const keys={},steer={x:0,y:0};
const say=(t,s=1.4)=>{$('rideMsg').textContent=t;msgT=s},pts=n=>{score+=n};
const bits=[];const burst=(p,c,n=16,sp=7)=>{for(let i=0;i<n;i++){const o=new T.Mesh(burst.g||(burst.g=new T.OctahedronGeometry(.16)),mat(c,1));o.position.copy(p);o.v=new T.Vector3(rnd()-.5,rnd()*.9,rnd()-.5).multiplyScalar(sp*2);o.life=.9;scene.add(o);bits.push(o)}};
burst.g=new T.OctahedronGeometry(.16);
const arms=new T.Group();for(const s of [-1,1]){const a=mesh(cyl(.055,.07,.75),'#d3202f',arms,s*.42,-.2,-.75);a.rotation.z=-s*.18;mesh(ball(.09),'#f0c4a0',arms,s*.36,.24,-.75)}arms.position.y=-1.1;cam.add(arms);

let step;
if(C.k==='rail'){
  // ---------- rail rides: coaster, boat, kart, broom ----------
  const n=C.n,P=[];
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=C.R*(1+.2*Math.sin(a*3+1)+.09*Math.sin(a*5));let y=C.water?.5:C.y||1.2;
    if(C.m==='coaster')y=i<2?4:i<5?4+(C.H-4)*(i-1)/3:i===5?C.H:Math.max(4,C.H*(1-(i-5)/(n-5))*(i%2?.95:.18)+3);
    if(C.m==='fly')y=14+9*Math.sin(a*3)+5*Math.sin(a*5+2);
    if(C.drop){y=i<n-6?.5:i===n-6?5:i===n-5?14:i===n-4?21:i===n-3?21:.5}
    P.push(new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r))}
  const curve=new T.CatmullRomCurve3(P,true,'centripetal');curve.arcLengthDivisions=900;const len=curve.getLength(),N=1400,pos=[],tan=[],roll=[];
  for(let i=0;i<=N;i++){const u=i/N;pos.push(curve.getPointAt(u%1));tan.push(curve.getTangentAt(u%1));let r=0;if(C.roll&&!calm)for(const q of C.roll){const t=curve.getUtoTmapping(u%1)*n-q;r+=t<=0?0:t>=1.4?1:(1-Math.cos(t/1.4*Math.PI))/2}roll.push(r*Math.PI*2)}
  const side=new T.Vector3(),up=new T.Vector3(),Y=new T.Vector3(0,1,0),upAt=i=>{const t=tan[i],q=tan[(i+14)%N];side.crossVectors(t,Y).normalize();up.crossVectors(side,t).normalize();const turn=Math.atan2(t.x*q.z-t.z*q.x,t.x*q.x+t.z*q.z);up.applyAxisAngle(t,Math.max(-.9,Math.min(.9,(C.m==='coaster'?turn*2.4:C.m==='fly'?turn*2:turn*.25)))+roll[i]);side.crossVectors(t,up).normalize();return up};
  if(C.m!=='fly'){ // track or channel
    const w=C.m==='boat'?3.2:C.m==='kart'?1.9:.75,rails=[[],[]];for(let i=0;i<N;i+=4){upAt(i);rails[0].push(pos[i].clone().addScaledVector(side,w));rails[1].push(pos[i].clone().addScaledVector(side,-w))}
    const inGap=i=>C.gaps&&[.42,.58,.74,.88].some(g=>Math.abs(i/N-g)<.009);
    if(C.gaps){let run=[];for(const s of [0,1]){run=[];const cut=()=>{if(run.length>2)mesh(new T.TubeGeometry(new T.CatmullRomCurve3(run),run.length*2,.13,5),C.track,scene);run=[]};rails[s].forEach((p,j)=>inGap(j*4)?cut():run.push(p));cut()}}
    else for(const r of rails)mesh(new T.TubeGeometry(new T.CatmullRomCurve3(r,true),700,C.m==='coaster'?.13:.22,5,true),C.track||(C.water?'#8a6a48':'#d8dde2'),scene);
    const ties=[],o=new T.Object3D(),tg=new T.InstancedMesh(C.m==='coaster'?box(1.6,.12,.3):box(w*2,.08,.5),mat(C.m==='coaster'?'#dfe5e8':'#6a7482'),N);let k=0;if(!C.water)for(let i=0;i<N;i+=5){if(inGap(i))continue;upAt(i);o.position.copy(pos[i]).addScaledVector(up,-.15);o.up.copy(up);o.lookAt(pos[i].clone().add(tan[i]).addScaledVector(up,-.15));o.updateMatrix();tg.setMatrixAt(k++,o.matrix)}tg.count=k;tg.frustumCulled=false;scene.add(tg);
    if(C.m==='coaster'||C.y||C.drop)for(let i=0;i<N;i+=28){const y=pos[i].y;if(y>2.5){const l=Math.hypot(tan[i].x,tan[i].z)||1,k=C.prone?5:0,x=pos[i].x-tan[i].z/l*k,z=pos[i].z+tan[i].x/l*k,t=C.prone?y+1:y-.3;mesh(cyl(.22,.3,t,7),'#e3e8ea',scene,x,t/2,z);if(k){const b=mesh(box(.3,.3,k),'#e3e8ea',scene,(x+pos[i].x)/2,t,(z+pos[i].z)/2);b.lookAt(pos[i].x,t,pos[i].z)}}}
    if(C.drop){const hill=[];for(let i=0;i<N;i+=10)if(pos[i].y>3)mesh(box(9,pos[i].y,6),'#6f7f5a',scene,pos[i].x,pos[i].y/2-1.2,pos[i].z)}}
  // scenery, kept clear of the track
  const clear=(x,z,d)=>{for(let i=0;i<N;i+=9)if((pos[i].x-x)**2+(pos[i].z-z)**2<d*d)return false;return true};
  const size={dino:9,castle:12,house:10,hill:11,planet:14,tower:7},many={star:160,cloud:34,planet:9,castle:9,dino:9,tower:26,lava:18,hill:16,rock:22,house:30,block:34,barrel:24,palm:46,tree:46};
  for(const k of C.prop)for(let i=0,t=0;i<many[k]&&t<many[k]*6;t++){const a=rnd()*6.283,r=C.R*(.1+rnd()*1.75),x=Math.cos(a)*r,z=Math.sin(a)*r;if(k!=='star'&&!clear(x,z,(size[k]||5)+(C.m==='boat'?3:1)))continue;prop(k,x,z,k==='house'||k==='tower'?.8+rnd()*.7:.8+rnd()*.5);i++}
  // front of the vehicle
  const car=new T.Group();scene.add(car);
  if(C.m==='coaster'&&!C.prone){mesh(box(1.5,.5,1.1),C.track,car,0,.35,1.5);const nose=mesh(cyl(.3,.75,1.1,10),C.track,car,0,.4,2.4);nose.rotation.x=Math.PI/2;mesh(cyl(.05,.05,1.2),'#30363b',car,0,.95,1.25).rotation.z=Math.PI/2}
  if(C.m==='boat'){for(const s of [-1,1])mesh(box(.25,.9,7),'#f1ead8',car,s*1.7,.25,1.5);mesh(box(3.6,.2,7),'#b98a5a',car,0,-.1,1.5);const b=mesh((()=>{const g=cone(2.5,2.6,4);g.rotateY(.785);g.rotateX(Math.PI/2);g.scale(1,.26,1);return g})(),'#f1ead8',car,0,.25,6.2);mesh(box(3.2,.12,.12),'#c33',car,0,.95,4.6)}
  if(C.m==='kart'){mesh(box(1.7,.35,1.6),id==='yos'?'#58b43c':'#d3202f',car,0,.3,1.6);mesh(new T.TorusGeometry(.32,.05,6,18),'#222',car,0,.95,1.15).rotation.x=-.5}
  if(C.m==='fly'&&id==='fj')mesh(cyl(.05,.05,3.4),'#6b4427',car,0,-.55,1.3).rotation.x=Math.PI/2;
  // things to aim at
  const targets=[];
  const MODEL={shark:g=>{const b=mesh(ball(1.5,14),'#5f7280',g);b.scale.set(1,1,2.3);const j=mesh(ball(1.15,12),'#a8263a',g,0,-.25,2.2);j.scale.set(1,.75,.9);for(let i=-3;i<=3;i++){mesh(cone(.16,.5,4),'#fff',g,i*.28,.38,2.95).rotation.x=Math.PI;mesh(cone(.16,.5,4),'#fff',g,i*.28,-.85,2.9)}mesh(cone(.8,2,4),'#4e606d',g,0,1.9,-.3).scale.z=.35;for(const s of [-1,1])mesh(ball(.17,8),'#111',g,s*.85,.65,2.1)},
    kart:g=>{const c=pal('#4aa3d9','#e8a23a','#7ac25a','#c065c9');mesh(box(1.7,.6,2.4),c,g,0,.5,0);mesh(ball(.62),'#f0d0a8',g,0,1.6,-.1);mesh(cone(.6,.8),c,g,0,2.3,-.1);for(const x of [-1,1])for(const z of [-.8,.8])mesh(cyl(.42,.42,.35,12),'#222',g,x,.4,z).rotation.z=Math.PI/2},
    egg:g=>{const b=mesh(ball(1,14),'#fff8ea',g,0,1.1,0);b.scale.y=1.3;const c=pal('#e24b4b','#3f9fd9','#f2c21a','#58b43c');for(const [x,y,z] of [[.5,1.7,.7],[-.6,1,.72],[.3,.6,.85],[-.2,1.9,-.7]])mesh(ball(.28,8),c,g,x,y,z)},
    robot:g=>{const c=pal('#e8662f','#c23b6a','#7e57c2');mesh(cyl(.8,1,1.8),c,g,0,1.2,0);mesh(box(1.2,.9,1),'#dfe6ec',g,0,2.6,0);for(const s of [-1,1])mesh(ball(.2,8),'#ffe36a',g,s*.3,2.7,.55,1);mesh(cyl(.05,.05,.8),'#dfe6ec',g,0,3.4,0);mesh(ball(.18,8),'#ff4d4d',g,0,3.9,0,1)}};
  if(C.shoot)for(let j=0;j<C.N;j++){const i=Math.floor((.05+.9*j/C.N)*N),g=new T.Group();MODEL[C.shoot](g);upAt(i);const s=(j%2?1:-1)*(C.shoot==='shark'?5.4:4+rnd()*5);g.position.copy(pos[i]).addScaledVector(side,s);g.position.y=C.shoot==='shark'?-4:C.y?Math.max(0,rnd()*4):0;const back=pos[(i-60+N)%N];g.rotation.y=Math.atan2(back.x-g.position.x,back.z-g.position.z);scene.add(g);targets.push({g,i,y0:g.position.y,hit:false,gone:false,ph:rnd()*6})}
  const rings=[];if(C.rings)for(let j=0;j<C.rings;j++){const i=Math.floor((.05+.91*j/C.rings)*N),g=mesh(new T.TorusGeometry(2.3,.2,8,28),'#ffcf3f',scene,0,0,0,1);upAt(i);const ox=(rnd()-.5)*10.5,oy=(rnd()-.5)*5;g.position.copy(pos[i]).addScaledVector(side,ox).addScaledVector(up,oy);g.lookAt(g.position.clone().add(tan[i]));rings.push({g,i,ox,oy,done:false})}
  let s=0,v=0,ox=0,oy=0,air=0;const top=Math.max(...P.map(p=>p.y)),vf=C.v||1,look=new T.Vector3(),eye=new T.Vector3();let g0=0,hits=0;
  const shots=[];const fire=t=>{hits++;t.hit=true;const o=mesh(ball(.28,8),'#fff2a8',scene,0,0,0,1);o.position.copy(cam.position).y-=.5;shots.push({o,t,k:0})};
  const tap=(x,y)=>{if(!C.shoot)return;let b=null,m=1e9;const q=new T.Vector3();for(const t of targets){if(t.hit||t.gone)continue;q.copy(t.g.position);q.y+=1.2;const d=q.distanceTo(cam.position);if(d>58)continue;q.project(cam);if(q.z>1||Math.abs(q.x)>1.05||Math.abs(q.y)>1.1||(C.shoot==='shark'&&t.g.position.y<-2.4))continue;const px=(q.x+1)/2*W,py=(1-q.y)/2*H,r=x===null?d*4:Math.hypot(px-x,py-y);if(r<(x===null?1e8:Math.max(56,900/d))&&r<m){m=r;b=t}}if(b)fire(b);else note(140,.08,.03)};
  step=dt=>{
    const i=Math.min(N-1,Math.floor(s/len*N)),p=pos[i],t=tan[i];
    if(C.m==='coaster'){const lift=s/len<5.1/n;const goal=lift?(time<2?2:11):Math.max(7,Math.sqrt(2*9.8*Math.max(0,top-p.y)*.62+36))*vf;v+=(goal-v)*Math.min(1,dt*(lift?1.2:2.2))}
    else if(C.drop)v+=((t.y<-.2?21:C.v)-v)*Math.min(1,dt*(t.y<-.2?1.4:1.1));else v+=(C.v-v)*Math.min(1,dt);
    if(calm)v=Math.min(v,14);s+=v*dt;if(s>=len*.992)return true;
    const f=s/len*N,a=Math.floor(f),k=f-a,b=(a+1)%N;eye.copy(pos[a]).lerp(pos[b],k);look.copy(tan[a]).lerp(tan[b],k).normalize();const u=upAt(a).clone(),sd=side.clone();
    car.position.copy(eye).addScaledVector(u,C.m==='boat'?.2:0);car.up.copy(u);car.lookAt(car.position.clone().add(look));
    if(C.m==='fly'){ox+=((keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+steer.x)*dt*9;oy+=((keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0)+steer.y)*dt*8;ox=Math.max(-6,Math.min(6,ox));oy=Math.max(-4,Math.min(4,oy));eye.addScaledVector(sd,ox).addScaledVector(u,oy);car.position.copy(eye);
      for(const r of rings)if(!r.done&&f>=r.i){r.done=true;if(Math.hypot(ox-r.ox,oy-r.oy)<2){pts(100);hits++;say('+100');note(880,.25);burst(r.g.position,'#ffe07a',14,5)}r.g.visible=false}}
    const hgt=C.m==='boat'?2.1:C.m==='fly'?0:C.prone?-1.7:1.5;cam.position.copy(eye).addScaledVector(u,hgt);cam.up.copy(u);
    const q=cam.position.clone().addScaledVector(look,10);if(C.prone)q.addScaledVector(u,-3.2);if(C.m==='boat')q.addScaledVector(u,-.7);cam.lookAt(q);
    // weightless moments: track curving down while moving fast
    const curveY=(tan[(a+10)%N].y-t.y)/(10*len/N)*v*v,g=1+curveY/9.8;g0+=(g-g0)*Math.min(1,dt*6);
    if(hold&&(C.m==='coaster'||C.drop)&&v>8){const w=g0<.45?90:18;pts(w*dt);if(g0<.45){air+=dt;if(msgT<=0)say('ตัวลอย! คะแนน x5',.5)}}
    if(C.gaps)for(const q of [.42,.58,.74,.88])if(Math.abs(s/len-q)<.008&&msgT<=0){say('รางขาด กระโดด!',1);note(220,.4,.08,'sawtooth')}
    for(const x of targets){const d=(x.i-f)*len/N;if(C.shoot==='shark'){const up2=!x.hit&&d<30&&d>-3;x.g.position.y+=((up2?.4+Math.sin(time*3)*.3:-4.5)-x.g.position.y)*Math.min(1,dt*(up2?2.6:4));if(up2&&!x.seen){x.seen=true;say('ฉลามมา!',1);note(82,.6,.12,'sawtooth')}}else if(!x.hit){x.g.position.y=x.y0+Math.abs(Math.sin(time*2.4+x.ph))*.7}if(d<-4&&!x.gone){x.gone=true;if(!x.hit&&C.shoot==='shark')say('ฉลามชนเรือ!',1);if(C.shoot!=='shark')x.g.visible=false}}
    for(let j=shots.length-1;j>=0;j--){const h=shots[j];h.k+=dt*3.4;const e=h.t.g.position.clone();e.y+=1.2;h.o.position.lerp(e,Math.min(1,h.k));if(h.k>=1){scene.remove(h.o);shots.splice(j,1);burst(e,'#ffd34d');pts(100);say('+100',.7);note(660,.15);note(990,.25);if(C.shoot!=='shark')h.t.g.visible=false}}
    $('rideStat').textContent=C.shoot?`โดน ${hits}/${C.N}`:C.rings?`ห่วง ${hits}/${C.rings}`:`${Math.round(v*3.6)} กม./ชม.`;$('rideBar').style.width=s/len*100+'%';
    if(wind)wind.gain.value=mute?0:Math.min(.16,v*v*.00028);return false};
  step.tap=tap;step.info=()=>({len,s,v,hits,targets:targets.length,rings});
}
else if(C.k==='spin'){
  // ---------- spinning rides ----------
  for(const k of C.prop)for(let i=0;i<14;i++){const a=i/14*6.283+rnd()*.3,r=30+rnd()*28;prop(k,Math.cos(a)*r,Math.sin(a)*r,1,Math.atan2(-Math.cos(a),-Math.sin(a)))}
  const hub=new T.Group();scene.add(hub);mesh(cyl(13,13.6,.6,40),C.slide?'#bfe3f2':C.fly?'#f2c94c':'#fff1f6',hub,0,.3,0);mesh(cyl(1.2,1.8,7,14),C.fly?'#e24b4b':'#f08fb0',hub,0,3.6,0);mesh(cone(4.2,3,14),C.fly?'#3f7fc4':C.slide?'#f2c21a':'#ff7fa8',hub,0,8.4,0);
  const cars=[];for(let i=0;i<8;i++){const g=new T.Group(),c=['#e24b4b','#f2c94c','#6fc6a2','#7aa8e8'][i%4];if(C.fly){const b=mesh(ball(1.1),'#ffffff',g,0,.9,0);b.scale.z=1.6;mesh(ball(.75),'#ffffff',g,0,2,1.5);for(const s of [-1,1])mesh(ball(.34),'#222',g,s*.68,1.9,1.35).scale.y=1.7;mesh(ball(.16),'#222',g,0,2.05,2.25);mesh(box(1.5,.3,.7),c,g,0,1.5,-.3)}else if(C.slide){mesh(box(2,1,2.6),'#a9dcf0',g,0,.9,0);mesh(box(2,1,.3),c,g,0,1.8,-1.1)}else{const s=new T.CylinderGeometry(1.7,1.1,1.5,18,1,true);mesh(s,c,g,0,1.35,0);mesh(cyl(1.15,1.1,.15,18),'#fff',g,0,.7,0);mesh(cyl(.55,.55,.1,18),'#fff',g,0,1.7,0)}hub.add(g);const arm=C.fly?mesh(box(.25,.25,8.4),'#ffffff',hub):null;cars.push({g,arm,a:i/8*6.283})}
  const stars=[];if(C.fly)for(let i=0;i<22;i++){const o=mesh(new T.OctahedronGeometry(.6),'#ffd83a',scene,0,0,0,1);stars.push({o,a:3+i*2.1,y:2.2+rnd()*6.4,done:false})}
  let w=0,rot=0,own=0,sp=0,h=1.2,vh=0,slide=0,hits=0,D=38;if(C.fly)stars.forEach((s,i)=>s.y=5.4+2.9*Math.sin(i*.8));
  step=dt=>{const end=time>D;w+=((end?0:C.fly?.75:C.slide?1.5:.75)*(calm?.6:1)-w)*dt*.8;if(C.slide&&hold)w+=dt*.7;rot+=w*dt;sp+=((hold&&!end?(C.fly||C.slide?0:calm?1.5:4.6):C.fly||C.slide?0:.7)-sp)*dt*1.1;own+=sp*dt;slide+=((C.slide?Math.min(3.4,w*w*.95):0)-slide)*dt*2;
    if(C.fly){vh+=((hold&&!end?4.4:-3.4)-vh)*dt*3;h+=vh*dt;if(h<1.2){h=1.2;vh=0}if(h>9){h=9;vh=0}}
    hub.rotation.y=-rot;cars.forEach((c,i)=>{const r=C.fly?9.5:8.6+slide+(C.slide?Math.sin(rot*2+i)*.6:0);const y=C.fly?(i?3+2.4*Math.sin(time*.8+i*1.7):h):.4;c.g.position.set(Math.cos(c.a)*r,y,Math.sin(c.a)*r);c.g.rotation.y=C.fly?-c.a:C.slide?-c.a+Math.PI/2:i?time*1.3*(i%2?1:-1):own;if(c.arm){c.arm.position.set(Math.cos(c.a)*5,(y+3.5)/2,Math.sin(c.a)*5);c.arm.up.set(0,1,0);c.arm.lookAt(hub.localToWorld(new T.Vector3(Math.cos(c.a)*r,y+.7,Math.sin(c.a)*r)))}});
    const r=C.fly?9.5:8.6+slide,x=Math.cos(rot)*r,z=Math.sin(rot)*r,f=C.fly||C.slide?rot+Math.PI/2:rot+Math.PI-own*1;cars[0].g.visible=!C.fly;cam.up.set(0,1,0);const y=C.fly?h+2.4:3.5;
    cam.position.set(x-(C.slide?0:0),y,z);cam.lookAt(x+Math.cos(f)*10,y-(C.fly?1.2:1.4),z+Math.sin(f)*10);
    for(const q of stars){q.o.position.set(Math.cos(q.a)*9.5,q.y,Math.sin(q.a)*9.5);q.o.rotation.y=time*3;q.o.visible=!q.done&&q.a-rot<4.5&&q.a>rot-.2;if(!q.done&&rot>=q.a){q.done=true;if(Math.abs(h+1.6-q.y)<1.9){hits++;pts(100);say('+100',.6);note(880,.2);burst(q.o.position,'#ffe07a',10,4)}}}
    if(!C.fly)pts((Math.abs(sp)+w*(C.slide?2.5:0))*dt*12*(hold?1:.2));
    $('rideStat').textContent=C.fly?`ดาว ${hits} ดวง`:`${((Math.abs(own)+rot)/6.283).toFixed(1)} รอบ`;$('rideBar').style.width=Math.min(100,time/D*100)+'%';if(wind)wind.gain.value=mute?0:Math.min(.05,(w+sp)*.01);music(dt);return time>D+2};
  step.info=()=>({hits,rot,own});
}
else{
  // ---------- shows, photo spot and wand shop ----------
  const wand=C.k==='wand',st=mesh(box(26,1.2,12),wand?'#5b3c22':'#6b4a35',scene,0,.6,-12),wall=mesh(box(28,13,.6),wand?'#3a2616':C.sky,scene,0,6.5,-18.4);
  for(const k of C.prop||[])for(const x of [-17,-12,12,17])prop(k,x,-17+Math.abs(x)*.1,.8,0);
  const acts=[];const person=(c,x,z,y=1.2)=>{const g=new T.Group();mesh(cyl(.45,.62,1.7),c,g,0,1.7,0);const hd=mesh(ball(.55,14),id==='kit'?'#ffffff':id==='mon'&&c==='#6fae5a'?'#86c46e':id==='geo'&&c==='#7a4a26'?'#8a5a34':'#f0c4a0',g,0,3.05,0);for(const s of [-1,1]){const a=new T.Group();a.position.set(s*.58,2.4,0);const m=mesh(cyl(.13,.12,1.2),c,a,0,-.55,0);g.add(a);g['a'+s]=a;mesh(cyl(.17,.15,1),'#2f3540',g,s*.25,.5,0);mesh(ball(.07,6),'#111',g,s*.2,3.12,.5);if(id==='kit')mesh(cone(.24,.42,4),'#fff',g,s*.38,3.62,0);if(id==='geo'&&c==='#7a4a26')mesh(ball(.2,8),'#c99a6a',g,s*.58,3.1,0)}if(id==='kit')mesh(ball(.2,8),'#e8305a',g,.4,3.6,.2);g.position.set(x,y,z);scene.add(g);return g};
  if(!wand)C.a.forEach((c,i)=>acts.push(person(c,(i-(C.a.length-1)/2)*4.4,-11)));
  if(id==='kit')acts.push(person('#e8305a',2.6,-9.6,1.2));
  const crowdN=wand?0:26;for(let i=0;i<crowdN;i++){const x=(i%13-6)*1.35+(i>12?.6:0),z=i>12?-1.4:-2.8,c=['#3f7fc4','#e24b4b','#43a06b','#f2c94c','#8b5fb0'][i%5];mesh(cyl(.35,.4,1),c,scene,x,.5,z);mesh(ball(.27,8),['#2a1d17','#4b3020','#111418'][i%3],scene,x,1.25,z)}
  const lamps=[];for(let i=0;i<5;i++){const l=mesh(cone(1.6,11,14),['#ff6fa3','#6fc3ff','#ffe36a','#9bff8f','#d59bff'][i],scene,(i-2)*5,8,-12);l.material=new T.MeshBasicMaterial({color:lin(['#ff6fa3','#6fc3ff','#ffe36a','#9bff8f','#d59bff'][i]),transparent:true,opacity:C.glow?.16:.07,depthWrite:false});l.visible=!wand;lamps.push(l)}
  const wands=[];let pick=Math.floor(Math.random()*5),tries=0,won=0;
  if(wand){for(let j=0;j<4;j++)for(let i=0;i<34;i++)mesh(box(.62,.34,.5),pal('#7a2f2a','#2f4a3a','#5a4a7a','#8a6a2a'),scene,-12+i*.73,3+j*1.7+rnd()*.12,-17.6);mesh(box(12,.35,2.4),'#7a5230',scene,0,2.4,-6);for(let i=0;i<5;i++){const g=new T.Group(),m=mesh(cyl(.05,.1,2,8),['#5b3a22','#2b2420','#a5784a','#7a4a4a','#c9b48c'][i],g);m.rotation.x=1.2;mesh(box(.8,.16,2.1),['#7a2f2a','#2f4a3a','#5a4a7a','#8a6a2a','#2f3f6a'][i],g,0,-.45,0);g.position.set((i-2)*2.1,3.15,-6);scene.add(g);wands.push({g,used:false})}const c=person('#4a3a5a',0,-9.4,0);acts.push(c)}
  let beatT=1.4,ring=0,good=0,all=0,D=wand?90:34,lastTap=-9;const q=new T.Vector3();
  const tryWand=k=>{const t=wands[k];if(!t||t.used||won)return;t.used=true;tries++;if(k===pick||tries===5){won=time;pts(Math.max(100,600-tries*100));say('ไม้กายสิทธิ์เลือกคุณแล้ว!',4);[523,659,784,1047].forEach((f,i)=>setTimeout(()=>note(f,.5),i*140));burst(t.g.position,'#ffe07a',60,6)}else{say(['ไม่ใช่อันนี้ กล่องร่วงหมดเลย','แจกันแตก ลองอันอื่น','ไฟดับวูบ ยังไม่ใช่','ลมพัดแรง ยังไม่ใช่'][tries-1]||'ยังไม่ใช่',2);note(120,.4,.1,'sawtooth');burst(t.g.position,'#8aa0ff',20,8);t.g.rotation.z=.5}};
  const tap=(x,y)=>{if(wand){let b=-1,m=1e9;wands.forEach((t,i)=>{if(t.used)return;if(x===null){if(b<0)b=i;return}q.copy(t.g.position).project(cam);const d=Math.hypot((q.x+1)/2*W-x,(1-q.y)/2*H-y);if(d<Math.max(48,W*.09)&&d<m){m=d;b=i}});tryWand(b);return}
    if(time-lastTap<.25)return;lastTap=time;const e=Math.min(ring,1-ring)*beatT;if(e<.17){good++;pts(100);say(C.photo?'แชะ! รูปสวย +100':'ตรงจังหวะ +100',.7);note(784,.18);if(C.photo){const f=$('rideFlash');f.style.opacity=.85;setTimeout(()=>f.style.opacity=0,90)}else burst(new T.Vector3((rnd()-.5)*14,4+rnd()*3,-9),pal('#ffd34d','#6fc3ff','#ff6fa3'),16,5)}else say('เร็วหรือช้าไปนิด',.6)};
  step=dt=>{const o=ring;if(!won||!wand)ring=(ring+dt/beatT)%1;if(ring<o&&!wand){all++;note(all%4?196:262,.16,.07);if(C.blast&&all%3===0){burst(new T.Vector3((rnd()-.5)*20,2,-14),'#ff9a3a',46,9);burst(new T.Vector3((rnd()-.5)*20,1,-8),'#cfeeff',36,8);note(60,.7,.2,'sawtooth')}}
    acts.forEach((g,i)=>{const w=Math.sin(ring*6.283+i);g.position.y=(wand?0:1.2)+Math.abs(w)*(wand?.04:.35);g.rotation.y=Math.sin(time*.9+i)*.5;g['a1'].rotation.z=.5+Math.abs(w)*1.9;g['a-1'].rotation.z=-.5-Math.abs(w)*1.9});lamps.forEach((l,i)=>l.rotation.z=Math.sin(time*.9+i*1.3)*.5);wands.forEach((t,i)=>{if(!t.used)t.g.position.y=3.15+Math.sin(time*2+i)*.06});
    cam.up.set(0,1,0);const far=Math.max(1,1.25/(W/H));cam.position.set(Math.sin(time*.2)*.6,wand?4.6:3.6,wand?1.6*far:3.4*far);cam.lookAt(0,wand?3.1:3.7,-10);
    $('rideRing').style.transform=`scale(${1+.9*(ring<.5?ring*2:2-ring*2)})`;$('rideStat').textContent=wand?`ลองแล้ว ${tries} อัน`:`ตรงจังหวะ ${good} ครั้ง`;$('rideBar').style.width=Math.min(100,time/D*100)+'%';if(!wand)music(dt*.7);return time>D||(wand&&won&&time-won>4)};
  // the beat lands when the ring is smallest: ring value 0 and 1 are the beat, drawn as scale(1)
  step.tap=tap;step.info=()=>({ring,good,won,wands,tryWand});$('rideRing').hidden=$('rideDot').hidden=wand;
}

// ---------- overlay and input ----------
const A=ABOUT[id],cl=ren.domElement;$('ride').hidden=false;$('rideEnd').hidden=true;$('rideName').textContent=A.name||'';$('rideHint').textContent=A.play;$('rideMsg').textContent='';$('rideScore').textContent='0';if(C.k!=='show')$('rideRing').hidden=$('rideDot').hidden=true;
$('songs').hidden=!C.songs;$('rideBtn').hidden=C.k==='wand'||C.m==='fly';$('rideBtn').textContent=C.shoot==='egg'?'เก็บไข่':C.shoot?'ยิง':C.k==='show'?'แตะ':C.fly?'บินขึ้น':C.k==='spin'?'หมุนแรงขึ้น':C.prone?'กางแขน':'ชูมือ';$('mute').textContent='ปิดเสียง';
const press=on=>{hold=on;if(on&&step.tap&&C.k!=='wand')step.tap(null)};
const kd=e=>{if(e.code==='Escape'){e.preventDefault();return end(true)}if(e.ctrlKey||e.metaKey||e.altKey)return;if(/^(Arrow|Key[WASD])/.test(e.code)){keys[e.code]=true;e.preventDefault()}if(e.code==='Space'&&!over&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat){press(true);if(C.k==='wand')step.tap(null)}}},ku=e=>{keys[e.code]=false;if(e.code==='Space')hold=false};
let pid=null,px=0,py=0;const pd=e=>{if(over)return;pid=e.pointerId;px=e.clientX;py=e.clientY;const b=cl.getBoundingClientRect();if(step.tap)step.tap(e.clientX-b.left,e.clientY-b.top);if(!C.shoot)hold=true},pm=e=>{if(e.pointerId!==pid||C.m!=='fly')return;steer.x=Math.max(-1,Math.min(1,(e.clientX-px)/60));steer.y=Math.max(-1,Math.min(1,-(e.clientY-py)/60))},pu=e=>{if(e.pointerId===pid){pid=null;hold=false;steer.x=steer.y=0}};
const blur=()=>{hold=false;for(const k in keys)keys[k]=false};
addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',blur);cl.addEventListener('pointerdown',pd);cl.addEventListener('pointermove',pm);addEventListener('pointerup',pu);addEventListener('pointercancel',pu);
$('rideBtn').onpointerdown=e=>{e.preventDefault();press(true)};$('rideBtn').onpointerup=$('rideBtn').onpointerleave=$('rideBtn').onpointercancel=()=>{hold=false};$('rideBtn').onclick=e=>{if(e.detail===0&&step.tap)step.tap(null)};
$('mute').onclick=()=>{mute=!mute;$('mute').textContent=mute?'เปิดเสียง':'ปิดเสียง';if(wind&&mute)wind.gain.value=0};$('rideQuit').onclick=()=>end(true);
$('songs').onclick=e=>{const b=e.target.closest('button');if(!b)return;tune=+b.dataset.s;for(const x of $('songs').children)x.setAttribute('aria-pressed',x===b)};for(const x of $('songs').children)x.setAttribute('aria-pressed',x.dataset.s==='0');
function tick(dt){time+=dt;msgT-=dt;if(msgT<=0)$('rideMsg').textContent='';if(time>7)$('rideHint').textContent='';
  const fin=step(dt);if(C.songs)music(dt);for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.life-=dt;b.v.y-=14*dt;b.position.addScaledVector(b.v,dt);b.scale.setScalar(Math.max(.01,b.life));if(b.life<=0){scene.remove(b);bits.splice(i,1)}}
  arms.visible=(C.m==='coaster'||C.drop)?true:false;arms.position.y+=((hold?-.05:-1.15)-arms.position.y)*Math.min(1,dt*7);$('rideScore').textContent=Math.round(score);
  if(fin&&!over)finish()}
function finish(){over=true;if(wind)wind.gain.value=0;$('rideEnd').hidden=false;$('rideFinal').textContent=Math.round(score)+' คะแนน';let best=0;try{const k='usj-ride-best',o=JSON.parse(localStorage.getItem(k)||'{}');best=o[id]||0;if(score>best){o[id]=Math.round(score);localStorage.setItem(k,JSON.stringify(o))}}catch(e){}$('rideBest').textContent=score>best?'สถิติใหม่ของคุณ':`สถิติเดิม ${best} คะแนน`;$('rideDone').focus({preventScroll:true})}
function loop(t){const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;if(!over)tick(dt);ren.render(scene,cam);raf=requestAnimationFrame(loop)}
function end(quit,again){cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',blur);cl.removeEventListener('pointerdown',pd);cl.removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu);try{ac?.close()}catch(e){}scene.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose()});$('ride').hidden=true;done({quit:!!quit,again:!!again,score:Math.round(score)})}
$('rideAgain').onclick=()=>end(false,true);$('rideDone').onclick=()=>end(false);
const api={resize(w,h){W=w;H=h;cam.aspect=w/h;cam.fov=w<h?84:70;cam.updateProjectionMatrix()},tick,draw:()=>ren.render(scene,cam),info:()=>({score,time,over,...step.info()}),tap:(x,y)=>step.tap&&step.tap(x,y),hold:b=>{hold=b},steer,end,pause:()=>cancelAnimationFrame(raf)};
raf=requestAnimationFrame(loop);return api;
};
