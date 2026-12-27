// 3D park model and walk mode. Units are metres, x = east, z = south.
// ---------- walkable grid (no three.js here, so it can be tested alone) ----------
window.BOARD=(a=>[254,-127,Math.cos(a),Math.sin(a),a])(Math.atan2(-9,-19));
window.makeGrid = (D, reach) => {
  const X0=-500,Y0=-470,W=940,H=870,walk=new Uint8Array(W*H),solid=new Uint8Array(W*H);
  const fill=(g,fn)=>{let a=1e9,b=-1e9;g.forEach(p=>{a=Math.min(a,p[1]);b=Math.max(b,p[1])});
    for(let j=Math.max(0,Math.floor(a-Y0));j<=Math.min(H-1,Math.ceil(b-Y0));j++){const y=j+Y0+.5,xs=[];
      for(let i=0,k=g.length-1;i<g.length;k=i++){const p=g[i],q=g[k];if((p[1]>y)!==(q[1]>y))xs.push(p[0]+(y-p[1])/(q[1]-p[1])*(q[0]-p[0]))}
      xs.sort((m,n)=>m-n);for(let i=0;i+1<xs.length;i+=2)for(let c=Math.max(0,Math.ceil(xs[i]-X0-.5));c<=Math.min(W-1,xs[i+1]-X0-.5);c++)fn(j*W+c)}};
  D.a.forEach(g=>fill(g,i=>walk[i]=1));
  for(const [a,b] of D.e){if(!reach.has(a))continue;const p=D.n[a],q=D.n[b],l=Math.hypot(p[0]-q[0],p[1]-q[1]),n=Math.ceil(l)||1;
    for(let s=0;s<=n;s++){const x=p[0]+(q[0]-p[0])*s/n,y=p[1]+(q[1]-p[1])*s/n;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<=8){const c=Math.floor(x-X0)+i,r=Math.floor(y-Y0)+j;if(c>=0&&r>=0&&c<W&&r<H)walk[r*W+c]=1}}}
  const A=D.arr;
  if(A){fill(A.lot,i=>walk[i]=1);for(let k=1;k<A.path.length;k++){const p=A.path[k-1],q=A.path[k],n=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1]))||1;for(let s=0;s<=n;s++)for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(i*i+j*j<=10)walk[(Math.floor(p[1]+(q[1]-p[1])*s/n-Y0)+j)*W+Math.floor(p[0]+(q[0]-p[0])*s/n-X0)+i]=1}
    const {u,n}=A;for(const [x,y] of A.cars)for(let s=-2.4;s<=2.4;s+=.4)for(let t=-1;t<=1;t+=.4)walk[Math.floor(y+n[1]*s+u[1]*t-Y0)*W+Math.floor(x+n[0]*s+u[0]*t-X0)]=0;
    A.b.forEach(b=>{if(!b.k)fill(b.p,i=>{solid[i]=1;walk[i]=0})})}
  {const [x,z,c,s]=window.BOARD;fill([[-3.9,-1.2],[3.9,-1.2],[3.9,1.3],[-3.9,1.3]].map(([u,v])=>[x+u*c+v*s,z-u*s+v*c]),i=>walk[i]=0)}
  D.b.forEach(b=>{if(!b.k)fill(b.p,i=>{solid[i]=1;walk[i]=0})});
  const at=(m,x,y)=>{const c=Math.floor(x-X0),r=Math.floor(y-Y0);return c>=0&&r>=0&&c<W&&r<H?m[r*W+c]:0};
  return {X0,Y0,W,H,walk,solid,ok:(x,y)=>at(walk,x,y)===1,wall:(x,y)=>at(solid,x,y)===1,
    // closest walkable cell centre
    free(x,y){for(let r=0;r<40;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(Math.max(Math.abs(i),Math.abs(j))===r&&at(walk,x+i,y+j))return [Math.floor(x+i)+.5,Math.floor(y+j)+.5];return [x,y]}};
};

window.makeModel = C => {
const {D,R,Z,GATE,FOOD,by,adj,reach,snap,path,queue,can,toggle,hm,dur} = C;
const $=id=>document.getElementById(id),T=THREE,box=$('model'),scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,10,4000);
const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(1.75,devicePixelRatio));ren.outputEncoding=T.sRGBEncoding;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
box.prepend(ren.domElement);
const ctl=new T.OrbitControls(cam,ren.domElement);ctl.maxPolarAngle=1.35;ctl.minDistance=120;ctl.maxDistance=1500;ctl.screenSpacePanning=false;
const hemi=new T.HemisphereLight(0xdcefff,0x8a8064,.7),sun=new T.DirectionalLight(0xffe9c4,1.12),SUN=new T.Vector3(-420,520,-260);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(hemi,sun,sun.target);
function sunAt(x,z,r){const k=r>200?1:.35;sun.target.position.set(x,0,z);sun.position.set(x,0,z).addScaledVector(SUN,k);Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:r>200?50:5,far:r>200?1500:600});sun.shadow.bias=r>200?-.0008:-.0004;sun.shadow.normalBias=r>200?0:.12;sun.shadow.camera.updateProjectionMatrix();ren.shadowMap.needsUpdate=true}

// ---------- drawn textures ----------
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)];
const lin=c=>new T.Color(c).convertSRGBToLinear();
function tex(size,draw,metres,flip){let c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,size,size);draw(g,size);
  // walls: shops at street level, then the window row repeated above, 24 m in all
  if(flip){const d=document.createElement('canvas');d.width=size;d.height=size*3;const k=d.getContext('2d');for(let i=0;i<4;i++)k.drawImage(c,0,0,size,size/2,0,i*size/2,size,size/2);k.drawImage(c,0,size*2);c=d}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/metres,flip?-1/24:1/metres);if(flip)t.offset.set(0,1/24);t.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy());return t}
const speck=(g,s,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,255,255'},${rnd()*a})`;const w=.6+rnd()*s/200;g.fillRect(rnd()*s,rnd()*s,w,w)}};
const paving=tex(512,(g,s)=>{const n=8,u=s/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=214+rnd()*36;g.fillStyle=`rgb(${v},${v-3},${v-9})`;g.fillRect(i*u,j*u,u-2,u-2);g.fillStyle='rgba(70,60,50,.35)';g.fillRect(i*u+u-2,j*u,2,u);g.fillRect(i*u,j*u+u-2,u,2)}speck(g,s,6000,.08)},6);
const grass=tex(256,(g,s)=>{g.fillStyle='#d8e4c4';g.fillRect(0,0,s,s);for(let i=0;i<5200;i++){g.strokeStyle=`rgba(${rnd()<.5?'40,70,20':'240,250,190'},.22)`;const x=rnd()*s,y=rnd()*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd()*4-2,y-3-rnd()*4);g.stroke()}},5);
const roofT=tex(256,(g,s)=>{speck(g,s,2600,.12);g.strokeStyle='rgba(0,0,0,.14)';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,i*s/4);g.lineTo(s,i*s/4);g.stroke()}},9);
const ripple=tex(256,(g,s)=>{for(let i=0;i<170;i++){const x=rnd()*s,y=rnd()*s,w=14+rnd()*40;g.strokeStyle=`rgba(${rnd()<.55?'20,70,110':'255,255,255'},.2)`;g.lineWidth=1+rnd()*2;for(const [a,b] of [[0,0],[-s,0],[0,-s]]){g.beginPath();g.moveTo(x+a,y+b);g.quadraticCurveTo(x+a+w/2,y+b-5,x+a+w,y+b);g.stroke()}}},14);
const glass=(g,x,y,w,h,fr='#f6f1e6')=>{g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x-5,y-3,w+12,h+12);g.fillStyle=fr;g.fillRect(x-6,y-6,w+12,h+12);const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#30495c');q.addColorStop(.5,'#7fa3b5');q.addColorStop(.52,'#3d586b');q.addColorStop(1,'#24394a');g.fillStyle=q;g.fillRect(x,y,w,h);g.fillStyle=fr;g.fillRect(x+w/2-2,y,4,h);g.fillRect(x,y+h/2-2,w,4)};
const shop=(g,s,aw)=>{ // ground floor: window, door, striped awning. Canvas is 8 m wide and tall
  g.fillStyle='#4a3a30';g.fillRect(24,s*.60,s-48,s*.40);glass(g,44,s*.68,s*.42,s*.22,'#e9dcc2');g.fillStyle='#6d3d28';g.fillRect(s*.66,s*.67,s*.2,s*.33);g.fillStyle='#8fb1bf';g.fillRect(s*.69,s*.70,s*.14,s*.16);g.fillStyle='#e8c15a';g.fillRect(s*.68,s*.86,7,7);
  for(let i=0;i<12;i++){g.fillStyle=i%2?'#fff8ea':aw;g.fillRect(16+i*(s-32)/12,s*.55,(s-32)/12+1,s*.09)}g.fillStyle='rgba(0,0,0,.3)';g.fillRect(16,s*.64,s-32,8)};
const base=(g,s)=>{const q=g.createLinearGradient(0,s*.8,0,s);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(40,25,10,.28)');g.fillStyle=q;g.fillRect(0,s*.8,s,s*.2)};
const F={
  stucco:aw=>tex(512,(g,s)=>{speck(g,s,5000,.07);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(0,s*.49,s,16);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,s*.49+16,s,5);glass(g,70,s*.12,110,140);glass(g,330,s*.12,110,140);shop(g,s,aw);base(g,s)},8,true),
  brick:aw=>tex(512,(g,s)=>{for(let j=0;j<32;j++)for(let i=-1;i<12;i++){const v=205+rnd()*50;g.fillStyle=`rgb(${v},${v-6},${v-10})`;g.fillRect(i*44+(j%2)*22,j*16,42,14)}g.fillStyle='#e8dcc6';g.fillRect(0,s*.5,s,14);glass(g,64,s*.12,96,150,'#e8dcc6');glass(g,350,s*.12,96,150,'#e8dcc6');shop(g,s,aw);base(g,s)},8,true),
  stone:()=>tex(512,(g,s)=>{for(let j=0;j<12;j++)for(let i=-1;i<8;i++){const v=170+rnd()*75;g.fillStyle=`rgb(${v},${v-3},${v-9})`;g.fillRect(i*74+(j%2)*36+rnd()*4,j*43,70,39)}for(const x of [80,330]){g.fillStyle='#3b332b';g.fillRect(x-8,60,116,150);g.fillStyle='#f2c667';g.fillRect(x,68,100,134);g.strokeStyle='#2c2620';g.lineWidth=4;for(let k=-3;k<8;k++){g.beginPath();g.moveTo(x+k*20,68);g.lineTo(x+k*20+67,202);g.moveTo(x+100-k*20,68);g.lineTo(x+33-k*20,202);g.save();g.beginPath();g.rect(x,68,100,134);g.restore();}g.save();g.beginPath();g.rect(x,68,100,134);g.clip();for(let k=-3;k<8;k++){g.beginPath();g.moveTo(x+k*20,68);g.lineTo(x+k*20+67,202);g.moveTo(x+100-k*20,68);g.lineTo(x+33-k*20,202);g.stroke()}g.restore()}g.fillStyle='#4a3222';g.fillRect(190,s*.62,120,s*.38);g.fillStyle='#2b1d13';for(let k=0;k<4;k++)g.fillRect(190+k*30,s*.62,3,s*.38);glass(g,40,s*.68,110,100,'#4a3a2c');glass(g,360,s*.68,110,100,'#4a3a2c');base(g,s)},8,true),
  wood:()=>tex(512,(g,s)=>{for(let j=0;j<26;j++){const v=212+rnd()*38;g.fillStyle=`rgb(${v},${v-2},${v-6})`;g.fillRect(0,j*20,s,17);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,j*20+17,s,3)}glass(g,70,s*.14,100,120,'#fffdf5');glass(g,340,s*.14,100,120,'#fffdf5');glass(g,50,s*.66,170,100,'#fffdf5');g.fillStyle='#38566b';g.fillRect(320,s*.62,110,s*.38);g.fillStyle='#fffdf5';g.fillRect(312,s*.60,8,s*.4);g.fillRect(430,s*.60,8,s*.4);base(g,s)},8,true),
  block:()=>tex(512,(g,s)=>{for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=205+rnd()*45;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(i*64,j*64,64,64);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(i*64,j*64,64,6);g.fillRect(i*64,j*64,6,64);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(i*64,j*64+58,64,6);g.fillRect(i*64+58,j*64,6,64)}},8,true),
  metal:()=>tex(256,(g,s)=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#e9e9e6':'#cfcfca';g.fillRect(i*16,0,16,s)}for(let i=0;i<60;i++){g.fillStyle=`rgba(120,70,30,${rnd()*.2})`;g.fillRect(rnd()*s,rnd()*s,4,20+rnd()*60)}base(g,s)},8,true),
  plain:()=>tex(256,(g,s)=>{speck(g,s,1500,.06);g.fillStyle='rgba(0,0,0,.1)';g.fillRect(0,s-3,s,3);g.fillRect(s-3,0,3,s);base(g,s)},8,true)};
const STY={hol:[['#f0cfa0','#e39a7e','#f3e6c8','#9cc7cc','#e8b0a4'],F.stucco('#c8433f')],won:[['#ffc3d6','#ffe08a','#a9dcf0','#ffd2b0'],F.stucco('#e8608f')],har:[['#b8ad9b','#a89d8c','#c4b8a2'],F.stone()],nin:[['#e79a4e','#6fc75a','#f0c55a','#c9713e'],F.block()],wat:[['#b98a62','#a3988a','#c2703f'],F.metal()],ami:[['#f4f1e6','#a9c6d4','#d9b99b','#c8d3c4'],F.wood()],jur:[['#a98a5e','#8c9a66','#c0a878'],F.wood()],min:[['#ffd84a','#f7edc9','#ffc94a','#9fd0e8'],F.stucco('#2f6fb0')],ny:[['#b3654d','#8f7a69','#c9a987','#9d5444'],F.brick('#2f6b4f')],back:[['#d9d4c6','#cfd0cb','#e2dccb'],F.plain()]};
const ROOF={hol:'#c9705c',won:'#ec8fb0',har:'#4d5566',nin:'#4fae4d',wat:'#a8683c',ami:'#54809a',jur:'#6d8a4a',min:'#eec23a',ny:'#8b8178',back:'#c9c5b8'};

// ---------- geometry helpers ----------
const mats={},mat=c=>mats[c]||(mats[c]=new T.MeshStandardMaterial({color:lin(c),roughness:.85,side:T.DoubleSide}));
const shape=g=>new T.Shape(g.map(p=>new T.Vector2(p[0],-p[1])));
let root=scene;
const add=(geo,m,x=0,y=0,z=0,cast=true)=>{const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;root.add(o);return o};
const flat=(g,m,y)=>{const o=new T.ShapeGeometry(shape(g));o.rotateX(-Math.PI/2);put3(o,m,0,y,0,false)};
const ext=(g,h)=>{const o=new T.ExtrudeGeometry(shape(g),{depth:h,bevelEnabled:false});o.rotateX(-Math.PI/2);return o};
const mid=g=>g.reduce((s,p)=>[s[0]+p[0]/g.length,s[1]+p[1]/g.length],[0,0]);
const area=g=>Math.abs(g.reduce((s,a,i)=>{const b=g[(i+1)%g.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2);
const inside=(x,y,g)=>{let c=false;for(let i=0,j=g.length-1;i<g.length;j=i++){const a=g[i],b=g[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const ribbon=(lines,w,y)=>{const v=[],uv=[];for(const pts of lines)for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[p,q]=pts[i],l=Math.hypot(p-a,q-b)||1,nx=-(q-b)/l*w/2,nz=(p-a)/l*w/2;for(const [x,z] of [[a+nx,b+nz],[p+nx,q+nz],[p-nx,q-nz],[a+nx,b+nz],[p-nx,q-nz],[a-nx,b-nz]]){v.push(x,y,z);uv.push(x,-z)}}
  const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.setAttribute('normal',new T.Float32BufferAttribute(v.map((_,i)=>i%3===1?1:0),3));return o};
// static pieces are collected per material and drawn in one call each
const bins=new Map(),put3=(geo,ms,x=0,y=0,z=0,cast=true)=>{const g=geo.index?geo.toNonIndexed():geo,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,list=Array.isArray(ms)?ms:[ms],gs=list.length>1?g.groups:[{start:0,count:P.count,materialIndex:0}];
  for(const q of gs){let m=list[q.materialIndex];if(typeof m==='string')m=mat(m);const k=m.uuid+cast;let b=bins.get(k);if(!b)bins.set(k,b={m,cast,p:[],n:[],u:[]});for(let i=q.start;i<q.start+q.count;i++){b.p.push(P.getX(i)+x,P.getY(i)+y,P.getZ(i)+z);b.n.push(N.getX(i),N.getY(i),N.getZ(i));b.u.push(U?U.getX(i):0,U?U.getY(i):0)}}},
flush=()=>{for(const b of bins.values()){const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(b.p,3));o.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));o.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));add(o,b.m,0,0,0,b.cast)}bins.clear()};
const rim=(g,y0,y1)=>{const v=[];for(let i=1;i<g.length;i++){const [a,b]=g[i-1],[p,q]=g[i];for(const [x,y,z] of [[a,y0,b],[p,y0,q],[p,y1,q],[a,y0,b],[p,y1,q],[a,y1,b]])v.push(x,y,z)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.computeVertexNormals();return o};
const O=new T.Object3D();
const many=(geo,m,list,set,cast=true)=>{const o=new T.InstancedMesh(geo,typeof m==='string'?mat(m):m,Math.max(1,list.length));list.forEach((p,i)=>{O.position.set(0,0,0);O.rotation.set(0,0,0);O.scale.set(1,1,1);set(O,p,i);O.updateMatrix();o.setMatrixAt(i,O.matrix)});o.count=list.length;o.castShadow=cast;o.receiveShadow=true;o.frustumCulled=false;root.add(o);return o};
const std=(c,map,o={})=>new T.MeshStandardMaterial({color:lin(c),map:map||null,roughness:.9,side:T.DoubleSide,...o});

// ---------- ground, water, buildings ----------
const paveM=std('#d9c5a4',paving),waterM=std('#3f9fc4',ripple,{roughness:.18,metalness:.1});
{const o=add(ext(D.park,16),std('#8fc46a',grass),0,-16,0);o.castShadow=false}
const gridW=window.makeGrid(D,reach),lawn=std('#79b556',grass);D.g.forEach(g=>flat(g,lawn,.05));D.w.forEach(g=>flat(g,waterM,.1));
add(ribbon(D.w.map(g=>[...g,g[0]]),.8,.24),'#c9bda6',0,0,0,false);
D.a.forEach(g=>flat(g,paveM,.2));add(ribbon(D.e.filter(e=>reach.has(e[0])).map(([a,b])=>[D.n[a],D.n[b]]),5,.16),paveM,0,0,0,false);
const wallM={},roofM={};
D.b.forEach(b=>{const m=mid(b.p),A=area(b.p);let z='back',k=80;R.forEach(r=>{const d=Math.hypot(r.x-m[0],r.y-m[1]);if(d<k){k=d;z=r.z}});
  if(z==='back'&&m[0]>-125&&m[0]<235&&m[1]>85&&m[1]<265)z='ny';
  const rm=roofM[z]||(roofM[z]=std(ROOF[z],roofT));
  if(b.k){const o=ext(b.p,.7);put3(o,rm,0,4.6,0);const s=Math.max(1,Math.floor(b.p.length/8));b.p.forEach((p,i)=>{if(i%s===0&&!gridW.ok(p[0],p[1]))put3(new T.CylinderGeometry(.16,.16,4.6,6),'#efe9dc',p[0],2.3,p[1])});return}
  const h=Math.min(26,b.h||6.5+Math.min(12,Math.sqrt(A)/5)),c=pick(STY[z][0]),key=z+c,w=wallM[key]||(wallM[key]=std(c,STY[z][1]));
  put3(ext(b.p,h),[rm,w]);
  let hx0=1e9,hx1=-1e9,hy0=1e9,hy1=-1e9;b.p.forEach(p=>{hx0=Math.min(hx0,p[0]);hx1=Math.max(hx1,p[0]);hy0=Math.min(hy0,p[1]);hy1=Math.max(hy1,p[1])});
  if(/har|ami|won|jur/.test(z)&&A<700&&A/((hx1-hx0)*(hy1-hy0))>.6){ // pitched roof
    const g=b.p.slice(0,-1),v=[],uv=[],up=Math.min(z==='har'?8:4,Math.sqrt(A)*(z==='har'?.55:.28));const top=p=>[m[0]+(p[0]-m[0])*.18,m[1]+(p[1]-m[1])*.18],out=p=>[m[0]+(p[0]-m[0])*1.05,m[1]+(p[1]-m[1])*1.05];
    g.forEach((p,i)=>{const q=g[(i+1)%g.length],a=out(p),d=out(q),e=top(p),f=top(q);for(const [s,y] of [[a,h],[d,h],[f,h+up],[a,h],[f,h+up],[e,h+up],[e,h+up],[f,h+up],[m,h+up]]){v.push(s[0],y,s[1]);uv.push(s[0]+s[1],y)}});
    const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.computeVertexNormals();put3(o,rm)}
  else{put3(ribbon([b.p],.4,h+.7),'#e6dcc8',0,0,0,false);put3(rim(b.p,h-.35,h+.7),'#e6dcc8');if(A>300)for(let i=0;i<Math.min(5,A/500);i++){const x=hx0+rnd()*(hx1-hx0),y=hy0+rnd()*(hy1-hy0);if(inside(x,y,b.p))put3(new T.BoxGeometry(2+rnd()*3,1.4,2+rnd()*2),'#b9bdbd',x,h+.7,y)}}
});
flush();

// ---------- coaster tracks ----------
const posts=[];
D.rc.forEach((r,n)=>{if(r.p.length<3)return;const L=r.p.length,pts=r.p.map((p,i)=>new T.Vector3(p[0],13+11*Math.sin(i/L*9+n)**2,p[1]));
  const col=r.p[0][1]>150?'#c62f36':r.p[0][0]>0?'#d9414d':'#8a5a34',cv=new T.CatmullRomCurve3(pts),N=Math.min(300,L*5);
  add(new T.TubeGeometry(cv,N,.45,6),col);for(const s of [-.8,.8]){const q=[];for(let i=0;i<=N/2;i++){const t=i/(N/2),p=cv.getPoint(t),d=cv.getTangent(t);p.x+=-d.z*s;p.z+=d.x*s;p.y+=.6;q.push(p)}add(new T.TubeGeometry(new T.CatmullRomCurve3(q),N,.17,4),'#eceff1')}
  pts.forEach((p,i)=>{if(i%3===0)posts.push(p)})});
many(new T.CylinderGeometry(.3,.4,1,7),'#e6ebee',posts.filter(p=>!gridW.ok(p.x,p.z)),(o,p)=>{o.position.set(p.x,p.y/2,p.z);o.scale.y=p.y});

// ---------- landmarks (decorative) ----------
const cone=(x,z,r,h,y,c,s=10)=>add(new T.ConeGeometry(r,h,s),c,x,y+h/2,z),cyl=(x,z,r,h,y,c,s=14)=>add(new T.CylinderGeometry(r,r,h,s),c,x,y+h/2,z);
const ct=STY.har[1].clone();ct.needsUpdate=true;ct.repeat.set(3,1);ct.offset.set(0,0);const castle=std('#bfb29c',ct);
add(new T.CylinderGeometry(20,32,20,9,3),std('#857c6b',roofT,{flatShading:true}),-77,10,-303);
[[0,0,8,44],[-15,6,5,32],[14,-7,5,36],[10,11,4.5,27],[-9,-12,4.5,29],[3,15,3.5,20],[-4,10,3,36]].forEach(([x,z,r,h])=>{cyl(x-77,z-303,r,h,18,castle);cyl(x-77,z-303,r*1.15,1.4,17+h,'#8f8573');cone(x-77,z-303,r*1.25,r*2.7,18+h,'#3e465c')});
const gx=250,gz=-216;add(new T.SphereGeometry(9,36,24),std('#2b7fc0',null,{roughness:.35}),gx,15,gz);cyl(gx,gz,3,6,0,'#d9dee0');cyl(gx,gz,13,1,0,'#c9bda6',30);{const w=cyl(gx,gz,12,.1,1,waterM,30);w.castShadow=false;const r=add(new T.TorusGeometry(12,1,8,50),std('#f0b92e',null,{roughness:.35}),gx,15,gz);r.rotation.x=1.35;r.rotation.y=.25;
  for(const [a,b,s] of [[.4,.5,4.6],[1.7,-.2,3.8],[2.9,.6,4.2],[4.2,.1,5],[5.3,-.5,3.4]]){const m=add(new T.SphereGeometry(s,10,8),'#6fae5a',gx+Math.cos(a)*Math.cos(b)*5.4,15+Math.sin(b)*5.4,gz+Math.sin(a)*Math.cos(b)*5.4)}}
[[222,-150],[268,-143]].forEach(([x,z])=>{add(new T.BoxGeometry(5,13,5),std('#f3e3c4',STY.back[1]),x,6.5,z);add(new T.BoxGeometry(6,.9,6),'#d8bd8c',x,13,z);cone(x,z,4,4,13.4,'#0b5c94',4)});
const beam=add(new T.BoxGeometry(46,3.4,2.4),'#0b5c94',245,9.6,-146.5);beam.rotation.y=-.15;
cyl(-214,-262,13,22,0,STY.nin[1]?std('#e9c79a',(()=>{const t=STY.nin[1].clone();t.needsUpdate=true;t.repeat.set(10,1);t.offset.set(0,0);return t})()):'#e9c79a',20);[[0,0],[-13,8],[12,7]].forEach(([x,z],i)=>{cyl(x-214,z-262,4.6,i?28:38,0,'#f3dcb6');cone(x-214,z-262,6.4,10,i?28:38,'#d5362f',18)});
[[-262,-190],[-184,-203],[-160,-236]].forEach(([x,z])=>{cyl(x,z,2.4,7,0,'#2fa84f',20);cyl(x,z,3,1.8,7,'#37c25c',20)});
const rock=(x,z,r,h,c)=>{const g=new T.ConeGeometry(r,h,11,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1+(rnd()-.5)*.3;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();add(g,std(c,roofT,{flatShading:true}),x,h/2-.5,z)};
rock(-205,205,26,38,'#7d6a52');rock(-150,214,17,25,'#8a765b');

// ---------- trees, lamps, benches, signs ----------
const G=gridW,spots=[],palms=[],clear=(x,y)=>!G.ok(x,y)&&!G.wall(x,y)&&!D.w.some(w=>inside(x,y,w));
D.g.forEach(g=>{const xs=g.map(p=>p[0]),ys=g.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),n=Math.min(30,Math.ceil(area(g)/70));for(let i=0;i<n;i++){const x=x0+rnd()*(x1-x0),y=y0+rnd()*(y1-y0);if(inside(x,y,g)&&inside(x,y,D.park)&&clear(x,y))((y>60&&x<-110)||(x>60&&y<60&&rnd()<.6)?palms:spots).push([x,y,.75+rnd()*.7])}});
const lamps=[],benches=[];let gap=0;
for(const [a,b] of D.e){if(!reach.has(a))continue;const p=D.n[a],q=D.n[b],l=Math.hypot(q[0]-p[0],q[1]-p[1]);gap+=l;if(gap<24||l<5)continue;gap=0;const nx=-(q[1]-p[1])/l,ny=(q[0]-p[0])/l,s=rnd()<.5?1:-1;let d=2.6;const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;while(d<14&&G.ok(mx+nx*s*(d+1),my+ny*s*(d+1)))d++;
  (lamps.length%3===2&&benches.length<lamps.length?benches:lamps).push([mx+nx*s*d,my+ny*s*d,Math.atan2(-nx*s,-ny*s)]);if(lamps.length%3===2&&benches.length<lamps.length/2)benches.push([mx+nx*s*(d-.3)+ny*2,my+ny*s*(d-.3)-nx*2,Math.atan2(-nx*s,-ny*s)])}
// street trees beside the wider paths
D.a.forEach(g=>{for(let i=0;i+1<g.length;i++){const p=g[i],q=g[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]);for(let s=9;s<l-5;s+=15){const x=p[0]+(q[0]-p[0])*s/l,y=p[1]+(q[1]-p[1])*s/l,nx=-(q[1]-p[1])/l,ny=(q[0]-p[0])/l;for(const k of [1.8,-1.8])if(clear(x+nx*k,y+ny*k)){spots.push([x+nx*k,y+ny*k,.6+rnd()*.35]);break}}}});
many(new T.CylinderGeometry(.18,.3,1,7),'#6b4f38',spots,(o,[x,y,s])=>{o.position.set(x,1.7*s,y);o.scale.set(s,3.6*s,s)});
const blob=new T.IcosahedronGeometry(1,1);{const p=blob.attributes.position;for(let i=0;i<p.count;i++){const k=.88+Math.abs(Math.sin(p.getX(i)*9+p.getY(i)*7+p.getZ(i)*5))*.24;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}blob.computeVertexNormals()}
const leaves=[];spots.forEach(([x,y,s])=>{for(const [a,b,c,r] of [[0,4.9,0,2.1],[1.1,4.1,.5,1.5],[-1,4.3,-.7,1.6]])leaves.push([x+a*s,b*s,y+c*s,r*s])});
const crown=many(blob,new T.MeshStandardMaterial({roughness:.95}),leaves,(o,[x,y,z,r],i)=>{o.position.set(x,y,z);o.scale.set(r,r*.88,r);o.rotation.y=i});
{const cs=['#4f8f3f','#5fa046','#3f7d3c','#77ac4c'].map(lin);leaves.forEach((_,i)=>crown.setColorAt(i,cs[Math.floor(i/3)%4]))}
many(new T.CylinderGeometry(.16,.26,1,7),'#9b7e5a',palms,(o,[x,y,s])=>{o.position.set(x,4*s,y);o.scale.set(1,8*s,1)});
const frond=new T.PlaneGeometry(.75,3.4,2,5);{const p=frond.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getY(i)+1.7)/3.4;p.setXYZ(i,p.getX(i)*Math.sin(.35+t*2.6),t*.7-t*t*1.9-Math.abs(p.getX(i))*.4,t*3.2)}frond.computeVertexNormals()}
const fr=[];palms.forEach(([x,y,s],k)=>{for(let i=0;i<9;i++)fr.push([x,8*s,y,i*.698+k,s])});many(frond,std('#4f9442'),fr,(o,[x,y,z,a,s])=>{o.position.set(x,y,z);o.rotation.y=a;o.scale.setScalar(s)});
many(new T.CylinderGeometry(.06,.1,3.6,7),'#2d3b3a',lamps,(o,[x,y])=>o.position.set(x,2,y));
many(new T.SphereGeometry(.26,12,10),std('#fff3cf',null,{emissive:lin('#ffdf9a'),emissiveIntensity:.5}),lamps,(o,[x,y])=>o.position.set(x,3.95,y),false);
for(const [w,h,d,y,z,c] of [[1.8,.08,.5,.65,0,'#8a5f3c'],[1.8,.45,.07,1,-.24,'#8a5f3c'],[1.5,.45,.35,.42,0,'#3a4544']])many(new T.BoxGeometry(w,h,d),c,benches,(o,[x,yy,a])=>{o.position.set(x+Math.sin(a)*z,y,yy+Math.cos(a)*z);o.rotation.y=a});
const font='600 88px Mitr,Anuphan,sans-serif';
const signs=[];
function sign(x,z,fx,fz,name,sub,col,w){const c=document.createElement('canvas');c.width=1024;c.height=300;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;
  const paint=()=>{const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,1024,300);g.strokeStyle='#fff';g.lineWidth=10;g.strokeRect(14,14,996,272);g.fillStyle='#fff';g.textAlign='center';g.font=font;let s=88;while(g.measureText(name).width>940&&s>30){s-=4;g.font=font.replace('88',s)}g.fillText(name,512,sub?148:178);if(sub){g.font='500 50px Anuphan,sans-serif';g.fillText(sub,512,232)}t.needsUpdate=true};paint();signs.push(paint);
  const a=Math.atan2(fx-x,fz-z),o=new T.Group(),h=w*.293,m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.6}));m.position.set(0,2.6+h/2,.09);const back=new T.Mesh(new T.BoxGeometry(w+.15,h+.15,.14),mat('#5a4636'));back.position.y=2.6+h/2;o.add(m,back);
  const m2=m.clone();m2.rotation.y=Math.PI;m2.position.z=-.09;o.add(m2);for(const s of [-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.09,.09,2.7+h,7),mat('#5a4636'));p.position.set(s*w*.42,(2.7+h)/2,0);o.add(p)}o.children.forEach(q=>q.castShadow=true);o.position.set(x,.15,z);o.rotation.y=a;root.add(o)}
const dark={hol:'#b23440',won:'#c0467a',har:'#54456f',nin:'#1f7d3a',wat:'#8a4d26',ami:'#1f6a96',jur:'#3c6b2e',min:'#9a7400'};
const edgeSpot=(n,x,y)=>{const p=D.n[n],l=Math.hypot(x-p[0],y-p[1])||1,ux=(x-p[0])/l,uy=(y-p[1])/l;let d=1;while(d<l&&d<14&&G.ok(p[0]+ux*(d+1),p[1]+uy*(d+1)))d++;return [p[0]+ux*Math.max(3,d-.5),p[1]+uy*Math.max(3,d-.5),p]};
R.forEach(r=>{const [x,y,p]=edgeSpot(snap[r.id][0],r.x,r.y);sign(x,y,p[0],p[1],r.n,r.k==='closed'?'ปิดชั่วคราว':r.k==='show'?'โชว์ตามรอบ':`รอเฉลี่ย ${r.w} นาที`,r.k==='closed'?'#6b7378':dark[r.z],5.4)});
FOOD.forEach(f=>{const [n]=C.near(f,reach),[x,y,p]=edgeSpot(n,f.x,f.y);sign(x+1,y+1,p[0]+1,p[1]+1,f.n,'ร้านอาหาร','#5b3a26',3)});
{const s0=D.n[snap.gate[0]];sign(231,-139,s0[0]-8,s0[1]+30,'ประตูทางเข้า','ออกจากสวนทางนี้','#0b5c94',5)}

// ---------- the big wait board, just inside the gate ----------
{const [x,z,,,a]=window.BOARD,c=document.createElement('canvas');c.width=1024;c.height=1536;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;signs.push(()=>{RideStats.paint(c);t.needsUpdate=true});RideStats.paint(c);
const o=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(6,9),new T.MeshBasicMaterial({map:t}));m.position.set(0,5.7,.2);const b=new T.Mesh(new T.BoxGeometry(6.4,9.4,.36),mat('#d3202f'));b.position.y=5.7;const s=new T.Mesh(new T.BoxGeometry(6.4,1,.9),mat('#5a4636'));s.position.y=.5;o.add(m,b,s);b.castShadow=s.castShadow=true;o.position.set(x,.15,z);o.rotation.y=a;scene.add(o)}

// ---------- car park and the walk to the gate (shown in walk mode) ----------
const arrival=new T.Group();scene.add(arrival);arrival.visible=false;root=arrival;
{const A=D.arr,{u,n}=A,tarmac=std('#8b9095',roofT),slabM=std('#c9c8c2',roofT);
{const o=new T.PlaneGeometry(1100,620);o.rotateX(-Math.PI/2);o.translate(-90,0,-330);add(o,std('#93a57f',grass),0,-.07,0,false)}
A.roads.forEach(([w,l])=>put3(ribbon([l],w+1.6,-.03),'#b9b7ae',0,0,0,false));A.roads.forEach(([w,l])=>put3(ribbon([l],w,.02),tarmac,0,0,0,false));A.roads.forEach(([w,l])=>{if(w>6)put3(ribbon([l],.16,.05),'#f2f0e6',0,0,0,false)});
put3(ribbon([A.path],6.4,.17),paveM,0,0,0,false);
flat(A.lot,tarmac,.18);for(const y of [3.5,7,10.5]){put3(ext(A.lot,.4),slabM,0,y,0);put3(rim(A.lot,y+.3,y+1.3),'#dad7cd')}
const at=(s,t)=>[-307+u[0]*s+n[0]*t,-324+u[1]*s+n[1]*t],cols=[];for(let s=6;s<190;s+=10.8)for(let t=0;t<170;t+=8){const c=at(s,t+(t%16?.2:.2));if(inside(c[0],c[1],A.lot)&&(t%16===0))cols.push(c)}
many(new T.BoxGeometry(.6,3.4,.6),'#d4d1c7',cols,(o,[x,z])=>{o.position.set(x,1.85,z);o.rotation.y=Math.atan2(u[0],u[1])});many(new T.BoxGeometry(.63,.5,.63),'#f0b92e',cols,(o,[x,z])=>{o.position.set(x,.75,z);o.rotation.y=Math.atan2(u[0],u[1])});
const marks=[];for(let row=0;row<10;row++){const b=(row>>1)*16+(row%2?13.2:2.8);for(let s=8.65;s<120;s+=2.7){const c=at(s,b);if(inside(c[0],c[1],A.lot))marks.push([at(s,b-2.5),at(s,b+2.5)])}}put3(ribbon(marks,.12,.2),'#f7f5ec',0,0,0,false);
const tubes=[];for(let s=10;s<120;s+=9)for(let t=8;t<80;t+=16){const c=at(s,t);if(inside(c[0],c[1],A.lot))tubes.push(c)}many(new T.BoxGeometry(.16,.08,2.4),std('#ffffff',null,{emissive:lin('#fff6df'),emissiveIntensity:.9}),tubes,(o,[x,z])=>{o.position.set(x,3.4,z);o.rotation.y=Math.atan2(u[0],u[1])},false);
const hues=['#e9ebec','#23272b','#8f979d','#b3262e','#2c4f86','#f1f1ee','#5b6a4a'].map(lin),ry=Math.atan2(n[0],n[1]);const paint=(g,y,m)=>{const o=many(g,m,A.cars,(o,[x,z])=>{o.position.set(x,y,z);o.rotation.y=ry});return o};
const bodyM=()=>new T.MeshStandardMaterial({roughness:.35,metalness:.25}),b1=paint(new T.BoxGeometry(1.72,.62,4.3),.72,bodyM()),b2=paint((()=>{const g=new T.CylinderGeometry(.98,1.3,.62,4,1);g.rotateY(Math.PI/4);g.scale(.93,1,1.42);return g})(),1.32,std('#2b363f',null,{roughness:.2})),b3=paint((()=>{const g=new T.BoxGeometry(1.28,.07,1.86);return g})(),1.65,bodyM());A.cars.forEach((c,i)=>{b1.setColorAt(i,hues[c[2]]);b3.setColorAt(i,hues[c[2]])});
const wh=[];A.cars.forEach(([x,z])=>{for(const s of [-.8,.8])for(const t of [-1.35,1.35])wh.push([x+u[0]*s+n[0]*t,z+u[1]*s+n[1]*t])});many((()=>{const g=new T.CylinderGeometry(.33,.33,.22,12);g.rotateZ(Math.PI/2);return g})(),'#1c1e20',wh,(o,[x,z])=>{o.position.set(x,.52,z);o.rotation.y=ry});
A.b.forEach(b=>{const hh=Math.min(40,b.h||8);if(b.k){put3(ext(b.p,.6),slabM,0,4.6,0);return}const w=std(pick(STY.back[0]),STY.back[1]);put3(ext(b.p,hh),[slabM,w]);put3(rim(b.p,hh-.3,hh+.6),'#e6dcc8')});flush();
const tr=[],lp=[];for(let i=1,acc=0;i<A.path.length;i++){const p=A.path[i-1],q=A.path[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]);for(let s=0;s<l;s++,acc++)if(acc%14===0&&acc>50){const k=acc%28?5.2:-5.2,x=p[0]+(q[0]-p[0])*s/l-(q[1]-p[1])/l*k,z=p[1]+(q[1]-p[1])*s/l+(q[0]-p[0])/l*k;if(!gridW.ok(x,z)&&!gridW.wall(x,z))(acc%42===0?lp:tr).push([x,z])}}
many(new T.CylinderGeometry(.18,.28,3.6,7),'#6b4f38',tr,(o,[x,z])=>o.position.set(x,1.7,z));many(new T.IcosahedronGeometry(2.1,1),'#5a9a45',tr,(o,[x,z],i)=>{o.position.set(x,4.7,z);o.scale.set(1,1.15,1);o.rotation.y=i});many(new T.CylinderGeometry(.06,.1,4.2,7),'#2d3b3a',lp,(o,[x,z])=>o.position.set(x,2.2,z));many(new T.SphereGeometry(.26,12,10),'#fff3cf',lp,(o,[x,z])=>o.position.set(x,4.4,z),false)}
const along=m=>{const A=D.arr.path;for(let i=1;i<A.length;i++){const p=A[i-1],q=A[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(m<=l){const nx=-(q[1]-p[1])/l,nz=(q[0]-p[0])/l;return [p[0]+(q[0]-p[0])*m/l,p[1]+(q[1]-p[1])*m/l,nx,nz,-(q[0]-p[0])/l,-(q[1]-p[1])/l]}m-=l}return [...A[A.length-1],0,1,0,1]};
const way=(m,t,s,c,w=4,k=4.4)=>{const [x,z,nx,nz,bx,bz]=along(m);sign(x+nx*k,z+nz*k,x+nx*k+bx*9,z+nz*k+bz*9,t,s,c,w)};
way(62,'ไปประตูทางเข้า','เดินอีกราว 12 นาที','#0b5c94');way(235,'ไปประตูทางเข้า','เลี้ยวขวาแล้วตรงไป','#0b5c94');way(420,'ไปประตูทางเข้า','อีกราว 350 เมตร','#0b5c94',4,-4.6);way(600,'จุดตรวจกระเป๋า','เตรียมบัตรและเปิดกระเป๋า','#5b3a26',4.4);
root=scene;

// ---------- people ----------
const NP=150,hueS=['#e24b4b','#3f7fc4','#f2c94c','#f3f3f0','#43a06b','#8b5fb0','#2e3b46','#f08fb0'].map(lin),hueH=['#2a1d17','#4b3020','#111418','#8a5a34'].map(lin);
const inst=(g,m,n,cast)=>{const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.castShadow=cast;o.visible=false;scene.add(o);return o};
const white=()=>new T.MeshStandardMaterial({roughness:.9}),pBody=inst(new T.CylinderGeometry(.17,.24,.68,9),white(),NP),pHead=inst(new T.SphereGeometry(.15,12,10),std('#efc29d'),NP),pHair=inst(new T.SphereGeometry(.165,10,8,0,6.3,0,1.7),white(),NP),pLeg=inst((()=>{const g=new T.CylinderGeometry(.08,.07,.82,6);g.translate(0,-.41,0);return g})(),white(),NP*2),pArm=inst((()=>{const g=new T.CylinderGeometry(.05,.045,.6,6);g.translate(0,-.3,0);return g})(),white(),NP*2),pBlob=inst(new T.CircleGeometry(.36,14),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.24,depthWrite:false}),NP+1);
const edges=D.e.filter(([a,b])=>reach.has(a)&&G.ok((D.n[a][0]+D.n[b][0])/2,(D.n[a][1]+D.n[b][1])/2)&&Math.hypot(D.n[a][0]-D.n[b][0],D.n[a][1]-D.n[b][1])>3);
{const P0=D.arr.path;let prev=-1;P0.forEach((q,i)=>{const k=D.n.length;D.n.push(q);adj[k]=[];if(prev>=0){const l=Math.hypot(q[0]-D.n[prev][0],q[1]-D.n[prev][1]);adj[k].push([prev,l]);adj[prev].push([k,l]);if(l>3)for(let j=0;j<Math.ceil(l/9);j++)edges.push([prev,k])}prev=k})}
const folk=[...Array(NP)].map((_,i)=>{const [a,b]=pick(edges);const c=pick(hueS);pBody.setColorAt(i,c);pArm.setColorAt(i*2,c);pArm.setColorAt(i*2+1,c);pHair.setColorAt(i,pick(hueH));const l=pick(hueS.slice(5).concat([lin('#3b4f73'),lin('#c9b48c')]));pLeg.setColorAt(i*2,l);pLeg.setColorAt(i*2+1,l);return {a,b,t:rnd(),off:(rnd()-.5)*4,v:.8+rnd()*.7,ph:rnd()*6,s:rnd()<.25?.68:.92+rnd()*.16,yaw:0,x:0,z:0}});
const base4=new T.Matrix4(),part=new T.Matrix4(),q4=new T.Quaternion(),e3=new T.Euler(),v3=new T.Vector3(),s3=new T.Vector3(1,1,1);
const put=(o,i,x,y,z,rx)=>{q4.setFromEuler(e3.set(rx,0,0));part.compose(v3.set(x,y,z),q4,s3.set(1,1,1));o.setMatrixAt(i,part.premultiply(base4))};
const FLOOR=.21;
function crowd(dt,t){const n=C.S.crowd<1?60:C.S.crowd>1?NP:105;[pBody,pHead,pHair,pBlob].forEach(o=>o.count=n);pLeg.count=pArm.count=n*2;
  for(let i=0;i<n;i++){const f=folk[i];let p=D.n[f.a],q=D.n[f.b],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;f.t+=dt*f.v/l;
    if(f.t>=1){const o=adj[f.b].filter(e=>e[0]!==f.a&&G.ok((D.n[e[0]][0]+D.n[f.b][0])/2,(D.n[e[0]][1]+D.n[f.b][1])/2));const nx=o.length?pick(o)[0]:f.a;f.a=f.b;f.b=nx;f.t=0;p=D.n[f.a];q=D.n[f.b];l=Math.hypot(q[0]-p[0],q[1]-p[1])||1}
    let x=p[0]+(q[0]-p[0])*f.t,z=p[1]+(q[1]-p[1])*f.t;const ox=-(q[1]-p[1])/l*f.off,oz=(q[0]-p[0])/l*f.off;if(G.ok(x+ox,z+oz)){x+=ox;z+=oz}
    f.x+=(x-f.x)*(Math.hypot(x-f.x,z-f.z)>6?1:Math.min(1,dt*3));f.z+=(z-f.z)*(Math.hypot(x-f.x,z-f.z)>6?1:Math.min(1,dt*3));
    let dy=Math.atan2(q[0]-p[0],q[1]-p[1])-f.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));f.yaw+=dy*Math.min(1,dt*5);
    q4.setFromEuler(e3.set(0,f.yaw,0));base4.compose(v3.set(f.x,FLOOR,f.z),q4,s3.set(f.s,f.s,f.s));const w=Math.sin(t*f.v*5.4+f.ph)*.5;
    put(pBody,i,0,1.14,0,0);put(pHead,i,0,1.62,0,0);put(pHair,i,0,1.65,-.015,-.25);put(pLeg,i*2,.09,.84,0,w);put(pLeg,i*2+1,-.09,.84,0,-w);put(pArm,i*2,.24,1.42,0,-w*.8);put(pArm,i*2+1,-.24,1.42,0,w*.8);put(pBlob,i,0,.012,0,-Math.PI/2)}
  [pBody,pHead,pHair,pLeg,pArm,pBlob].forEach(o=>o.instanceMatrix.needsUpdate=true)}

// ---------- people waiting: one figure stands for about two minutes of queue ----------
const QM=1100,qBody=inst(new T.CylinderGeometry(.17,.24,.68,8),white(),QM,false),qHead=inst(new T.SphereGeometry(.15,10,8),std('#efc29d'),QM,false),qHair=inst(new T.SphereGeometry(.165,9,7,0,6.3,0,1.7),white(),QM,false),qLeg=inst(new T.CylinderGeometry(.15,.12,.82,7),white(),QM,false);
for(let i=0;i<QM;i++){qBody.setColorAt(i,pick(hueS));qHair.setColorAt(i,pick(hueH));qLeg.setColorAt(i,pick([lin('#3b4f73'),lin('#2e3b46'),lin('#c9b48c')]))}
const QP={};for(const r of R){if(r.k==='closed')continue;const p=path('gate',r.id).slice(0,-1).reverse(),L=[],need=Math.ceil(r.w*2.2/2);for(const rows of [[1.5,2.15],[2.8,3.45],[4.1,4.75],[.85]]){let side=1,acc=0;for(let i=1;i<p.length&&acc<70&&L.length<need;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)continue;const nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;for(let s=0;s<l;s+=.8){acc+=.8;if(acc<2.4)continue;const x=a[0]+(b[0]-a[0])*s/l,z=a[1]+(b[1]-a[1])*s/l;for(const k of rows){let ok=false;for(const d of [side,-side])if(G.ok(x+nx*k*d,z+nz*k*d)){L.push([x+nx*k*d+(rnd()-.5)*.16,z+nz*k*d+(rnd()-.5)*.16,Math.atan2(a[0]-b[0],a[1]-b[1])+(rnd()-.5)*.7]);if(d!==side)side=d;ok=true;break}}}}}QP[r.id]=L}
const inLine={};
function queues(t){let k=0;for(const r of R){if(!QP[r.id])continue;const n=inLine[r.id]=Math.min(QP[r.id].length,Math.ceil(queue(r,t)/2));for(let i=0;i<n&&k<QM;i++,k++){const [x,z,y]=QP[r.id][i],s=.84+((i*37)%10)*.024;q4.setFromEuler(e3.set(0,y,0));base4.compose(v3.set(x,FLOOR,z),q4,s3.set(s,s,s));put(qBody,k,0,1.14,0,0);put(qHead,k,0,1.62,0,0);put(qHair,k,0,1.65,-.015,-.25);put(qLeg,k,0,.42,0,0)}}for(const o of [qBody,qHead,qHair,qLeg]){o.count=k;o.instanceMatrix.needsUpdate=true}}
const busy=w=>w<30?['#23794a','คนน้อย']:w<60?['#a86400','ปานกลาง']:['#c01f2d','คนเยอะ'];
const discs=R.filter(r=>r.k!=='closed').map(r=>{const m=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshBasicMaterial({transparent:true,opacity:.42,depthTest:false,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(r.x,1,r.y);m.renderOrder=5;scene.add(m);return {r,m}});
let clock=660,heat=true;
function busyMap(){discs.forEach(({r,m})=>{const w=queue(r,clock);m.visible=heat&&!walkOn;m.scale.setScalar(9+w*.2);m.material.color.copy(lin(busy(w)[0]))});lab.forEach(l=>{if(l.r.id==='gate'||l.r.k==='closed')return;const w=queue(l.r,clock);l.b.textContent=heat?Math.round(w)+' น.':'';l.b.style.background=busy(w)[0];l.b.hidden=!heat;l.w=l.s.offsetWidth||l.w});$('whenT').textContent=hm(clock);$('when').value=clock;$('heat').setAttribute('aria-pressed',heat);ask()}

// ---------- your character ----------
const hero=new T.Group(),limb=(g,m,x,y)=>{const p=new T.Group(),o=new T.Mesh(g,mat(m));p.position.set(x,y,0);p.add(o);hero.add(p);return p},bit=(g,m,x,y,z)=>{const o=new T.Mesh(g,mat(m));o.position.set(x,y,z);hero.add(o);return o};
{const leg=new T.CylinderGeometry(.095,.08,.78,10);leg.translate(0,-.39,0);const arm=new T.CylinderGeometry(.06,.05,.58,10);arm.translate(0,-.29,0);
hero.legs=[limb(leg,'#2f4a72',.1,.84),limb(leg,'#2f4a72',-.1,.84)];hero.arms=[limb(arm,'#d3202f',.27,1.42),limb(arm,'#d3202f',-.27,1.42)];
hero.legs.forEach(l=>{const s=new T.Mesh(new T.BoxGeometry(.15,.1,.28),mat('#f4f4f2'));s.position.set(0,-.78,.05);l.add(s)});hero.arms.forEach(l=>{const s=new T.Mesh(new T.SphereGeometry(.06,10,8),mat('#f0c4a0'));s.position.y=-.6;l.add(s)});
const tor=bit(new T.CylinderGeometry(.2,.21,.64,14),'#d3202f',0,1.14,0);tor.scale.z=.72;bit(new T.CylinderGeometry(.07,.07,.12,10),'#f0c4a0',0,1.5,0);bit(new T.SphereGeometry(.165,20,16),'#f0c4a0',0,1.66,0);bit(new T.SphereGeometry(.18,18,12,0,6.3,0,1.75),'#33231b',0,1.68,-.02);bit(new T.SphereGeometry(.186,18,10,0,6.3,0,1.2),'#0b5c94',0,1.71,0);const br=bit(new T.CylinderGeometry(.15,.15,.025,18),'#0b5c94',0,1.76,.15);br.scale.z=.9;
const bag=bit(new T.BoxGeometry(.32,.42,.17),'#f2c21a',0,1.18,-.23);bit(new T.BoxGeometry(.22,.16,.06),'#d9a90c',0,1.08,-.34)}
const shade=new T.Mesh(new T.CircleGeometry(.42,20),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false}));shade.rotation.x=-Math.PI/2;shade.position.y=.015;hero.add(shade);hero.visible=false;scene.add(hero);

// sky for walk mode
const sky=(()=>{const c=document.createElement('canvas');c.width=2048;c.height=1024;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,600);q.addColorStop(0,'#2f7fc9');q.addColorStop(.6,'#8cc8ee');q.addColorStop(.86,'#dcefF6');q.addColorStop(1,'#eef3ee');g.fillStyle=q;g.fillRect(0,0,2048,1024);
  for(let k=0;k<26;k++){const x=rnd()*2048,y=190+rnd()*250,s=26+rnd()*50;for(let i=0;i<26;i++){const a=x+(rnd()-.5)*s*6,b=y+(rnd()-.6)*s*.9,r=s*(.35+rnd()*.7);for(const o of [0,-2048,2048]){const w=g.createRadialGradient(a+o,b,0,a+o,b,r);w.addColorStop(0,'rgba(255,255,255,.22)');w.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=w;g.fillRect(a+o-r,b-r,r*2,r*2)}}}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=new T.Mesh(new T.SphereGeometry(1500,40,24),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false}));m.visible=false;m.renderOrder=-1;scene.add(m);return m})();
const sea=new T.Mesh(new T.CircleGeometry(1500,48),std('#a9b5a4',roofT));sea.rotation.x=-Math.PI/2;sea.position.y=-.6;sea.visible=false;scene.add(sea);
const city=many(new T.BoxGeometry(1,1,1),std('#c3ccd2',STY.back[1]),[...Array(90)].map((_,i)=>{const a=i/90*6.283,r=560+rnd()*330;return [Math.cos(a)*r+20,Math.sin(a)*r,18+rnd()*30,18+rnd()*70]}),(o,[x,z,w,h])=>{o.position.set(x,h/2-1,z);o.scale.set(w,h,w);o.rotation.y=x},false);city.visible=false;

// ---------- overview: labels, route, play ----------
const man=new T.Group();[[new T.CylinderGeometry(3,5,12,10),'#d3202f',7],[new T.SphereGeometry(4,14,10),'#ffd9b3',17]].forEach(([g,c,y])=>{const m=new T.Mesh(g,mat(c));m.position.y=y;man.add(m)});scene.add(man);
const red=new T.MeshBasicMaterial({color:lin('#d3202f'),side:T.DoubleSide}),wht=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});
let ride=null,lines=[],legs=[],anim=null,W=1,H=1,want=false,walkOn=false;
const L=$('labels');L.innerHTML=[GATE,...R].map(r=>`<button data-id="${r.id}" class="${r.id==='gate'?'gate':r.k==='closed'?'closed':''}" style="--z:${r.z?Z[r.z][1]:'#10283a'}"><i></i><span>${r.n}<b hidden></b></span></button>`).join('');
const lab=[...L.children].map(e=>({e,r:by[e.dataset.id],i:e.firstChild,s:e.lastChild,b:e.querySelector('b'),w:0}));lab.forEach(l=>l.w=l.s.offsetWidth);
L.onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.id!=='gate')info(b.dataset.id)};
const v=new T.Vector3();
function render(){want=false;if(walkOn||ride)return;ren.render(scene,cam);const used=[],seen=[];
  lab.slice().sort((a,b)=>(b.r.id==='gate'?2:b.on?1:0)-(a.r.id==='gate'?2:a.on?1:0)).forEach(l=>{v.set(l.r.x,30,l.r.y).project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H,k=l.on?14:11,off=v.z>1||x<0||x>W||y<0||y>H;l.e.style.display=off?'none':'';if(off)return;l.e.style.transform=`translate(${x-k}px,${y-k}px)`;const dot=[x-k,y-k,x+k,y+k];used.push(dot);seen.push([l,x,y,k,dot])});
  seen.forEach(([l,x,y,k,dot])=>{const gate=l.r.id==='gate',flip=gate&&x+k+8+l.w>W;l.e.classList.toggle('flip',flip);if(flip)l.e.style.transform=`translate(${x+k-l.e.offsetWidth}px,${y-k}px)`;const bx=flip?[x-k-8-l.w,y-14,x-k-3,y+14]:[x+k+3,y-12,x+k+8+l.w,y+12];const show=gate||bx[2]<W&&!used.some(u=>u!==dot&&bx[0]<u[2]&&bx[2]>u[0]&&bx[1]<u[3]&&bx[3]>u[1]);l.s.style.display=show?'':'none';if(show)used.push(bx)})}
const ask=()=>{if(!want&&!walkOn&&!ride){want=true;requestAnimationFrame(render)}};
ctl.addEventListener('change',ask);
function route(){stop();lines.forEach(m=>{scene.remove(m);m.geometry.dispose()});lines=[];legs=[];let at=C.S.from;
  [...C.plan.use,'gate'].forEach(id=>{if(id===at)return;const p=path(at,id);legs.push({id,p});at=id});
  if(C.plan.use.length)[[7,wht,.5],[4,red,.7]].forEach(([w,m,y])=>{const o=new T.Mesh(ribbon(legs.map(l=>l.p),w,y),m);o.visible=!walkOn;scene.add(o);lines.push(o)});
  man.position.set(by[C.S.from].x,.3,by[C.S.from].y);
  lab.forEach(l=>{const n=C.plan.use.indexOf(l.r.id);l.on=n>=0;l.e.classList.toggle('on',l.on);l.i.textContent=l.on?n+1:'';l.e.setAttribute('aria-label',l.r.n+(l.on?' ลำดับ '+(n+1):'')+' ดูข้อมูล')});if(walkOn){retarget();queues(C.S.start)}busyMap()}
function stop(){if(anim)cancelAnimationFrame(anim);anim=null;$('walk').textContent='เดินจำลอง';$('say').textContent=C.plan.use.length?`${C.plan.use.length} จุด เริ่มที่${by[C.S.from].n}`:'แตะชื่อเครื่องเล่นเพื่อใส่ในแผน'}
function play(){if(anim)return route();if(!legs.length)return;$('walk').textContent='หยุด';let i=0,d=0,last=0,pause=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const say=()=>{const id=legs[i].id,s=C.plan.out.find(x=>x.id===id);$('say').textContent=s?`${hm(s.t)} ถึง ${by[id].n}`:`${hm(C.plan.fin)} กลับถึงประตู`};
  const step=t=>{const dt=last?Math.min(50,t-last):0;last=t;if(pause>0){pause-=dt}else{const p=legs[i].p;if(d===0)say();let left=(d+=dt*.11+.01),done=calm;
      if(!calm){let q=null;for(let j=1;j<p.length;j++){const l=Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]);if(left<=l){const k=l?left/l:0;q=[p[j-1][0]+(p[j][0]-p[j-1][0])*k,p[j-1][1]+(p[j][1]-p[j-1][1])*k];break}left-=l}if(q)man.position.set(q[0],.3,q[1]);else done=true}
      if(done){const e=p[p.length-1];man.position.set(e[0],.3,e[1]);i++;d=0;pause=calm?1500:700;if(i>=legs.length){render();anim=null;$('walk').textContent='เดินจำลอง';return}}}
    render();anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)}
function look(top){const s=Math.max(1,1.15/(W/H));ctl.target.set(5,0,top?0:35);cam.position.set(5,(top?1080:640)*s,(top?1:35+690*s));ctl.update();ask()}
const zoom=k=>{cam.position.sub(ctl.target).multiplyScalar(k).clampLength(120,1500).add(ctl.target);ctl.update();ask()};
const theme=()=>{if(walkOn)return;scene.background=new T.Color(getComputedStyle(box).backgroundColor);const dk=scene.background.getHSL({}).l<.4;hemi.intensity=dk?.4:.7;sun.intensity=dk?.7:1.12;sun.color.set(dk?'#b9d0ff':'#ffe9c4');ask()};
const size=()=>{W=box.clientWidth;H=box.clientHeight;ren.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();ride?.resize(W,H);ask()};

// ---------- ride details and playing a ride ----------
const stars=n=>n===null?'ไม่มีข้อมูล':'★'.repeat(Math.floor(n))+(n%1?'½':'')+'☆'.repeat(5-Math.ceil(n));
let infoId=null;
function info(id){const r=by[id],A=ABOUT[id];if(!r||!A)return;infoId=id;const t=walkOn?C.S.start:clock,w=r.k==='closed'?0:queue(r,t),[col,txt]=busy(w),worth=A.score-45-w*.35,plan=C.plan.use.includes(id),done=C.S.done.includes(id);
  $('iZone').textContent=Z[r.z][0];$('iName').textContent=r.n;$('iAbout').textContent=A.t;$('iScore').textContent=A.score;$('iBar').style.width=A.score+'%';$('iSrc').textContent=A.vote?`คะแนนโหวตจากผู้เล่น ${A.vote[1].toLocaleString()} คน (ranking.net)`:'ประเมินเอง ยังไม่พบคะแนนโหวต';
  $('iCrowd').textContent=r.k==='closed'?'ปิดชั่วคราว':`${txt} รอราว ${Math.round(w)} นาที ตอน ${hm(t)}`;$('iCrowd').style.color=r.k==='closed'?'':col;$('iCrowd').className=r.k==='closed'?'':'tag';
  $('iWorth').textContent=r.k==='closed'?'–':worth>12?'คุ้ม ไปได้เลย':worth>-5?'พอไหว':'รอนาน ลองเวลาอื่น';$('iTime').textContent=RideTime.full(id);$('iThrill').textContent=stars(A.thrill);{const X=window.USJPass,c=X.cheapest(id),x=X.wait(id);$('iPass').textContent=c&&r.k!=='show'?`รอราว ${x[0]}–${x[1]} นาที มีในแพ็กเริ่ม ${X.yen(c.p[0])}`:c?'มีในแพ็ก Classic & Show':'ไม่พบในแพ็กที่รวบรวมไว้'}$('iTall').textContent=r.cm?`${r.cm} ซม. ขึ้นไป`:'ไม่จำกัด';
  const hours=[540,660,780,900,1020,1140],m=Math.max(1,...hours.map(x=>queue(r,x)));$('iHours').innerHTML=r.k==='closed'||r.k==='show'?'':hours.map(x=>{const v=queue(r,x);return `<div><b>${Math.round(v)}</b><i style="height:${Math.max(6,v/m*54)}px;background:${busy(v)[0]}"></i><span>${x/60}:00</span></div>`}).join('');$('iHoursT').hidden=!$('iHours').innerHTML;
  {const s=RideStats.byId[id];$('iLim').innerHTML=(s?[s.height,...s.limits]:['ไม่พบข้อมูลข้อจำกัด']).map(x=>`<li>${x}</li>`).join('');$('iHist').hidden=!s;const m=v=>v?`${v[0]}</td><td>${v[1]}`:'–</td><td>–';
  if(s)$('iHistB').innerHTML=`<table><tr><th>ปี</th><th>รอเฉลี่ย</th><th>ช่วงยาวสุด</th></tr>${Object.entries(s.years).map(([y,v])=>`<tr><td>${y}</td><td>${m(v)}</td></tr>`).join('')}<tr><td>ทุกปี</td><td>${m(s.all)}</td></tr></table>`+(s.day?`<table><tr><th>ช่วงเวลา</th><th>วันปกติ</th><th>วันแน่น</th></tr>${RideStats.BLOCKS.map((b,k)=>`<tr><td>${b}</td><td>${s.day[k].replace('-','–')}</td><td>${s.busy[k].replace('-','–')}</td></tr>`).join('')}</table>`:'')+`<p>หน่วยเป็นนาที เป็นสถิติในอดีต ไม่ใช่คิวสด${s.note?' '+s.note:''}</p>`}
  $('iPlay').hidden=!A.play;$('iAdd').hidden=!can(r)||done;$('iAdd').textContent=plan?'เอาออกจากแผน':'เพิ่มในแผน';if(!$('info').open)$('info').showModal()}
$('iAdd').onclick=()=>{toggle(infoId);$('info').close()};$('iPlay').onclick=()=>{$('info').close();startRide(infoId)};$('iClose').onclick=()=>$('info').close();$('info').onclick=e=>{if(e.target===$('info'))$('info').close()};
function startRide(id){if(ride)return;stop();if(!walkOn){keep={p:cam.position.clone(),t:ctl.target.clone(),y:scrollY};document.documentElement.classList.add('walking')}cancelAnimationFrame(raf);for(const k in keys)keys[k]=false;setAuto(false);$('hud').hidden=true;ctl.enabled=false;ABOUT[id].name=by[id].n;
  try{ride=window.makeRide(id,ren,res=>{ride=null;if(res.again)return startRide(id);if(walkOn){$('hud').hidden=false;last=0;guideT=0;size();raf=requestAnimationFrame(loop)}else{document.documentElement.classList.remove('walking');ctl.enabled=true;size();scrollTo(0,keep.y);ask()}})}catch(e){console.error(e);ride=null}
  if(!ride){if(walkOn){$('hud').hidden=false;raf=requestAnimationFrame(loop)}else{document.documentElement.classList.remove('walking');ctl.enabled=true}return}size()}

// ---------- walk mode ----------
const P={x:0,z:0,y:0,vy:0,wave:0,arriving:false,yaw:0,cy:0,cp:.16,sp:0,ph:0,first:false,auto:false,run:false,real:false},keys={},joy={x:0,y:0};
let raf=0,last=0,goal=null,trail=[],guide=null,guideT=0,hereId=null,dismiss=null,shX=1e9,shZ=1e9,keep=null;
// distance to the goal for every walkable cell, keeping a little away from walls; the trail runs downhill on it
const tight=new Uint8Array(G.W*G.H);for(let r=2;r<G.H-2;r++)for(let c=2;c<G.W-2;c++){const i=r*G.W+c;if(!G.walk[i])continue;for(const [x,y,k] of [[1,0,2],[-1,0,2],[0,1,2],[0,-1,2],[1,1,2],[-1,1,2],[1,-1,2],[-1,-1,2],[2,0,1],[-2,0,1],[0,2,1],[0,-2,1]])if(!G.walk[i+x+y*G.W])tight[i]=Math.max(tight[i],k)}
const N8=[[1,0,10],[-1,0,10],[0,1,10],[0,-1,10],[1,1,14],[-1,1,14],[1,-1,14],[-1,-1,14]],field=new Int32Array(G.W*G.H);let fieldFor=null;
const cell=(x,y)=>Math.floor(y-G.Y0)*G.W+Math.floor(x-G.X0);
const open2=(i,x,y)=>G.walk[i+x+y*G.W]&&G.walk[i+x]&&G.walk[i+y*G.W];
function aim(id){if(fieldFor===id)return;fieldFor=id;field.fill(1e9);const s=D.n[snap[id][0]],f=G.free(s[0],s[1]),st=cell(f[0],f[1]),B=[[st]];field[st]=0;
  for(let d=0;d<B.length;d++){const q=B[d];if(!q)continue;for(const i of q){if(field[i]!==d)continue;for(const [x,y,c] of N8){if(!open2(i,x,y))continue;const n=i+x+y*G.W,e=d+c+tight[n]*12;if(e<field[n]){field[n]=e;(B[e]||(B[e]=[])).push(n)}}}B[d]=null}}
function wayTo(id){aim(id);const f=G.ok(P.x,P.z)?[P.x,P.z]:G.free(P.x,P.z);let i=cell(f[0],f[1]);const raw=[];
  for(let k=0;k<3000;k++){raw.push([i%G.W+G.X0+.5,Math.floor(i/G.W)+G.Y0+.5]);if(field[i]===0)break;let b=i,m=field[i];for(const [x,y,c] of N8){if(!open2(i,x,y))continue;const n=i+x+y*G.W;if(field[n]<m&&field[n]+c<=field[i]+1){m=field[n];b=n}}if(b===i)break;i=b}
  const out=raw.map((_,k)=>{let x=0,y=0,n=0;for(let q=Math.max(0,k-2);q<=Math.min(raw.length-1,k+2);q++){x+=raw[q][0];y+=raw[q][1];n++}return [x/n,y/n]});
  return [[P.x,P.z],...out.slice(Math.min(2,out.length-1))]}
const len=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s};
function retarget(){goal=P.arriving?'gate':C.plan.use[0]||'gate';dismiss=null;guideT=0}
function hud(){trail=wayTo(goal);const m=len(trail);if(guide){scene.remove(guide);guide.geometry.dispose()}
  // dashes on the ground
  const dash=[];let acc=0;for(let i=1;i<trail.length&&acc<160;i++){const a=trail[i-1],b=trail[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=acc<1.4?1.4-acc:(2-acc%2)%2;s<l;s+=2){const f=k=>[a[0]+(b[0]-a[0])*Math.min(1,k/l),a[1]+(b[1]-a[1])*Math.min(1,k/l)];dash.push([f(s),f(s+1.1)])}acc+=l}
  guide=new T.Mesh(ribbon(dash,.24,.26),red);scene.add(guide);
  const g=by[goal];$('goal').textContent=g.n;$('goalSub').textContent=m<12?'ถึงแล้ว':`อีก ${Math.round(m)} ม. เดินจริงราว ${Math.max(1,Math.round(m/60))} นาที`;
  // place nearby
  let n=null,dm=17;for(const r of [GATE,...R]){const q=D.n[snap[r.id][0]],d=Math.min(Math.hypot(q[0]-P.x,q[1]-P.z),Math.hypot(r.x-P.x,r.y-P.z));if(d<(r.id===goal?17:11)&&(d<dm||r.id===goal)){n=r;dm=r.id===goal?-1:d}}
  if(n&&(n.id==='gate'?goal!=='gate':C.S.done.includes(n.id)))n=null;const id=n&&n.id;if(id&&id!==dismiss)dismiss=null;hereId=id;$('here').hidden=!id||id===dismiss;
  if(id){const r=n,inPlan=C.plan.use.includes(id);$('hereName').textContent=r.n;$('hereInfo').hidden=id==='gate';$('herePlay').hidden=!ABOUT[id]?.play;$('hereSub').textContent=id==='gate'?(P.arriving?'ถึงแล้ว จากที่จอดรถเดินจริงราว 13 นาที ไม่รวมเวลาตรวจกระเป๋า':'กลับถึงประตูแล้ว ครบตามแผน'):r.k==='closed'?'มีรายงานว่าปิดชั่วคราว':!can(r)?`ต้องสูง ${r.cm} ซม. ขึ้นไป`:C.S.done.includes(id)?'เล่นแล้ว':`${r.k==='show'?'รอรอบ':'คิว'}ราว ${dur(queue(r,C.S.start))} ${busy(queue(r,C.S.start))[1]} · น่าเล่น ${ABOUT[id].score}/100${r.cm?` · สูง ${r.cm} ซม. ขึ้นไป`:''}`;
    $('hereBtn').textContent=id==='gate'?(P.arriving?'เข้าสวน':'กลับแผนที่'):inPlan?'เล่นแล้ว ไปต่อ':can(r)&&!C.S.done.includes(id)?'เพิ่มในแผน':'เดินต่อ'}}
$('hereBtn').onclick=()=>{const id=hereId;if(!id)return;if(id==='gate'){if(!P.arriving)return leave();P.arriving=false;const go=P.resume;P.resume=false;retarget();dismiss='gate';$('here').hidden=true;if(go&&goal!=='gate')setAuto(true);guideT=0;return}if(C.plan.use.includes(id)){C.visited(id);if(P.resume)setAuto(true)}else if(can(by[id])&&!C.S.done.includes(id)){toggle(id);dismiss=null;guideT=0;return}P.resume=false;dismiss=id;$('here').hidden=true;guideT=0};
// minimap base
const mb=document.createElement('canvas');mb.width=940;mb.height=870;{const g=mb.getContext('2d');g.translate(500,470);const poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.fill()};poly(D.arr.lot,'#b6b9bd');g.lineCap=g.lineJoin='round';g.strokeStyle='#8e959b';D.arr.roads.forEach(([w,l])=>{g.lineWidth=w;g.beginPath();l.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()});poly(D.park,'#a9d48a');D.w.forEach(p=>poly(p,'#54b3da'));D.a.forEach(p=>poly(p,'#fff4de'));g.strokeStyle='#fff4de';g.lineWidth=5;g.beginPath();D.e.forEach(([a,b])=>{if(reach.has(a)){g.moveTo(...D.n[a]);g.lineTo(...D.n[b])}});g.stroke();g.beginPath();D.arr.path.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();D.arr.b.concat(D.b).forEach(b=>{if(!b.k)poly(b.p,'#b9ab97')})}
function mini(){const c=$('mini'),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle='#8fb6c6';g.fillRect(0,0,300,300);g.translate(150,150);g.rotate(P.cy-Math.PI);g.scale(1.9,1.9);g.translate(-P.x,-P.z);g.drawImage(mb,-500,-470);g.strokeStyle='#d3202f';g.lineWidth=3;g.beginPath();trail.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();
  const q=by[goal];g.fillStyle='#d3202f';g.beginPath();g.arc(q.x,q.y,5,0,7);g.fill();g.setTransform(1,0,0,1,150,150);g.rotate(P.cy-P.yaw);g.fillStyle='#0b5c94';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(0,-17);g.lineTo(12,13);g.lineTo(0,6);g.lineTo(-12,13);g.closePath();g.stroke();g.fill()}
const turn=(a,b,k)=>{const d=Math.atan2(Math.sin(b-a),Math.cos(b-a));return a+d*Math.min(1,k)};
function move(dx,dz){const r=.35,free=(x,z)=>G.ok(x+Math.sign(dx)*r,z)&&G.ok(x,z+Math.sign(dz)*r)&&G.ok(x,z);const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.3));let hit=false;
  for(let i=0;i<n;i++){const a=dx/n,b=dz/n;if(free(P.x+a,P.z+b)){P.x+=a;P.z+=b}else if(G.ok(P.x+a+Math.sign(a)*r,P.z)){P.x+=a;hit=true}else if(G.ok(P.x,P.z+b+Math.sign(b)*r)){P.z+=b;hit=true}else hit=true}return hit}
function step(dt,t){
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x;let m=Math.min(1,Math.hypot(f,s));
  if(m>.12){P.resume=false;if(P.auto)setAuto(false)}
  let dir;
  if(P.auto){while(trail.length>1&&Math.hypot(trail[1][0]-P.x,trail[1][1]-P.z)<1.1)trail.splice(1,1);if(trail.length>1){dir=Math.atan2(trail[1][0]-P.x,trail[1][1]-P.z);m=1;P.cy=turn(P.cy,dir,dt*2)}else{setAuto(false);P.resume=true;m=0}}
  else if(m>.12)dir=P.cy+Math.atan2(-s,f);else m=0;
  const run=P.run||keys.ShiftLeft||keys.ShiftRight,vmax=(P.real?(run?2.6:1):run?9:4)*m;P.sp+=(vmax-P.sp)*Math.min(1,dt*9);
  if(dir!==undefined){P.yaw=turn(P.yaw,dir,dt*11);P.d=dir}
  if(P.sp>.05&&P.d!==undefined){const ox=P.x,oz=P.z;move(Math.sin(P.d)*P.sp*dt,Math.cos(P.d)*P.sp*dt);if(P.auto&&Math.hypot(P.x-ox,P.z-oz)<P.sp*dt*.2){P.stuck=(P.stuck||0)+dt;if(P.stuck>.6&&trail.length>1){P.x=trail[1][0];P.z=trail[1][1];P.stuck=0}}else P.stuck=0}
  const slow=Math.min(1,P.sp)*Math.max(0,1-P.sp/4);P.ph+=(P.sp*2.6+slow*3)*dt;const w=Math.sin(P.ph)*Math.min(.75,P.sp*.17+slow*.2);hero.legs[0].rotation.x=w;hero.legs[1].rotation.x=-w;hero.arms[0].rotation.x=-w;hero.arms[1].rotation.x=w;
  if(P.y>0||P.vy>0){P.vy-=14*dt;P.y=Math.max(0,P.y+P.vy*dt);if(P.y===0)P.vy=0;hero.legs[0].rotation.x=.7;hero.legs[1].rotation.x=-.5;hero.arms.forEach((l,i)=>{l.rotation.x=-2.2;l.rotation.z=i?-.4:.4})}else hero.arms.forEach(l=>l.rotation.z=0);
  if(P.wave>0){P.wave-=dt;hero.arms[0].rotation.x=0;hero.arms[0].rotation.z=2.6+Math.sin(t*14)*.35}
  shade.position.y=.015-P.y;shade.scale.setScalar(1-Math.min(.5,P.y*.35));
  hero.position.set(P.x,FLOOR+P.y+Math.abs(Math.cos(P.ph))*Math.min(.05,P.sp*.01),P.z);hero.rotation.y=P.yaw;hero.visible=!P.first;
  crowd(dt,t);ripple.offset.set(t*.012,t*.008);
  // camera
  const sx=Math.sin(P.cy),cz=Math.cos(P.cy);
  if(P.first){const y=FLOOR+P.y+1.62+Math.abs(Math.sin(P.ph))*Math.min(.05,P.sp*.01);cam.position.set(P.x,y,P.z);cam.lookAt(P.x+sx,y-Math.tan(P.cp-.16),P.z+cz)}
  else{let d=5.2;for(let k=.6;k<=5.4;k+=.3)if(G.wall(P.x-sx*k*Math.cos(P.cp),P.z-cz*k*Math.cos(P.cp))){d=Math.max(.9,k-.5);break}P.cd=P.cd===undefined||d<P.cd?d:P.cd+(d-P.cd)*Math.min(1,dt*3);const h=Math.cos(P.cp)*P.cd;cam.position.set(P.x-sx*h,Math.max(.6,FLOOR+1.7+P.y*.45+Math.sin(P.cp)*P.cd),P.z-cz*h);cam.lookAt(P.x+sx*2,FLOOR+1.6+P.y*.6,P.z+cz*2)}
  sky.position.set(P.x,0,P.z);
  if(Math.hypot(P.x-shX,P.z-shZ)>18){shX=P.x;shZ=P.z;sunAt(P.x+sx*25,P.z+cz*25,85)}
  if((guideT-=dt)<=0){guideT=.4;hud()}
  const g=trail[Math.min(trail.length-1,trail.length>2&&Math.hypot(trail[1][0]-P.x,trail[1][1]-P.z)<6?2:1)]||[by[goal].x,by[goal].y];$('arrow').style.transform=`rotate(${P.cy-Math.atan2(g[0]-P.x,g[1]-P.z)}rad)`;mini();
}
function loop(t){if(!walkOn||ride)return;const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;step(dt,t/1000);ren.render(scene,cam);raf=requestAnimationFrame(loop)}
function setAuto(on){P.auto=on;P.stuck=0;if(on){trail=wayTo(goal);guideT=0}$('autoWalk').setAttribute('aria-pressed',on)}
function enter(fromCar){stop();P.arriving=fromCar;keep={p:cam.position.clone(),t:ctl.target.clone(),y:scrollY};walkOn=true;document.documentElement.classList.add('walking');$('hud').hidden=false;ctl.enabled=false;
  const s=fromCar?D.arr.start:D.n[snap[C.S.from][0]],f=G.free(s[0],s[1]);P.y=P.vy=P.wave=0;P.x=f[0];P.z=f[1];P.sp=0;P.cd=undefined;retarget();trail=wayTo(goal);const g=trail[Math.min(2,trail.length-1)];P.yaw=P.cy=Math.atan2(g[0]-P.x,g[1]-P.z);P.d=P.yaw;P.cp=.16;
  cam.near=.25;cam.far=2600;cam.fov=62;cam.updateProjectionMatrix();sky.visible=sea.visible=city.visible=true;scene.background=null;scene.fog=new T.Fog(lin('#dcebf0'),140,1100);hemi.intensity=.7;sun.intensity=1.12;sun.color.set('#ffe9c4');man.visible=false;lines.forEach(l=>l.visible=false);[pBody,pHead,pHair,pLeg,pArm,pBlob,qBody,qHead,qHair,qLeg].forEach(o=>o.visible=true);arrival.visible=true;discs.forEach(d=>d.m.visible=false);queues(C.S.start);folk.forEach(f=>f.x=1e4);
  shX=1e9;last=0;guideT=0;size();$('tip').textContent='W A S D หรือลูกศรเพื่อเดิน · ลากเมาส์เพื่อหันมอง · Shift วิ่ง · R ความเร็วจริง · Space กระโดด · E โบกมือ · F ดูข้อมูล · V เปลี่ยนมุม';$('leave').focus({preventScroll:true});$('leave').blur();raf=requestAnimationFrame(loop)}
function leave(){if(!walkOn)return;walkOn=false;cancelAnimationFrame(raf);setAuto(false);for(const k in keys)keys[k]=false;joy.x=joy.y=0;document.documentElement.classList.remove('walking');$('hud').hidden=true;ctl.enabled=true;cam.near=10;cam.far=4000;cam.fov=38;cam.position.copy(keep.p);ctl.target.copy(keep.t);sky.visible=sea.visible=city.visible=hero.visible=false;scene.fog=null;man.visible=true;if(guide){scene.remove(guide);guide=null}[pBody,pHead,pHair,pLeg,pArm,pBlob,qBody,qHead,qHair,qLeg].forEach(o=>o.visible=false);arrival.visible=false;P.arriving=false;sunAt(0,0,520);theme();size();ctl.update();route();scrollTo(0,keep.y);$('enter').focus({preventScroll:true})}
const jump=()=>{if(P.y===0){P.vy=5.4;P.y=.001}},wave=()=>{P.wave=1.8};
const real=()=>{P.real=!P.real;$('real').setAttribute('aria-pressed',P.real)};
const eye=()=>{P.first=!P.first;$('eye').textContent=P.first?'มุมตามหลัง':'มุมสายตา'};
addEventListener('keydown',e=>{if(!walkOn||ride||$('info').open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Space'){if(e.target.tagName!=='BUTTON'){e.preventDefault();jump()}return}if(/^(Key[WASD]|Arrow|Shift)/.test(e.code)){keys[e.code]=true;if(!/^Shift/.test(e.code))e.preventDefault()}else if(e.repeat)return;else if(e.code==='KeyV')eye();else if(e.code==='KeyE')wave();else if(e.code==='KeyR'&&!e.repeat)real();else if(e.code==='KeyF'&&hereId&&hereId!=='gate')info(hereId);else if(e.code==='Escape')leave()});
addEventListener('keyup',e=>{keys[e.code]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
{let id=null,x=0,y=0;const c=ren.domElement;c.addEventListener('pointerdown',e=>{if(!walkOn||id!==null)return;id=e.pointerId;x=e.clientX;y=e.clientY;try{c.setPointerCapture(id)}catch(_){}});c.addEventListener('pointermove',e=>{if(!walkOn||e.pointerId!==id)return;P.cy-=(e.clientX-x)*.0052;P.cp=Math.max(-.12,Math.min(1.1,P.cp+(e.clientY-y)*.004));x=e.clientX;y=e.clientY});for(const n of ['pointerup','pointercancel'])c.addEventListener(n,e=>{if(e.pointerId===id)id=null})}
{const s=$('stick'),k=s.firstElementChild;let id=null;const set=e=>{const b=s.getBoundingClientRect(),m=b.width/2;let x=(e.clientX-b.left-m)/(m*.75),y=(e.clientY-b.top-m)/(m*.75);const l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=y/l;k.style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`};s.addEventListener('pointerdown',e=>{id=e.pointerId;s.setPointerCapture(id);set(e)});s.addEventListener('pointermove',e=>{if(e.pointerId===id)set(e)});for(const n of ['pointerup','pointercancel'])s.addEventListener(n,()=>{id=null;joy.x=joy.y=0;k.style.transform=''})}
$('enter').onclick=()=>enter(true);$('enter2').onclick=()=>enter(false);$('jump').onclick=jump;$('wave').onclick=wave;$('heat').onclick=()=>{heat=!heat;busyMap()};$('when').oninput=e=>{clock=+e.target.value;busyMap()};$('hereInfo').onclick=()=>hereId&&info(hereId);$('herePlay').onclick=()=>hereId&&startRide(hereId);$('leave').onclick=leave;$('eye').onclick=eye;$('autoWalk').onclick=()=>setAuto(!P.auto);$('real').onclick=real;$('run').onclick=()=>{P.run=!P.run;$('run').setAttribute('aria-pressed',P.run)};

sunAt(0,0,520);size();look(false);theme();
const ro=new ResizeObserver(size);ro.observe(box);
const mo=new MutationObserver(theme);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);
document.fonts?.ready.then(()=>{signs.forEach(p=>p());lab.forEach(l=>{l.s.style.display='';l.e.style.display='';l.w=l.s.offsetWidth});busyMap()});
$('zin').onclick=()=>zoom(.78);$('zout').onclick=()=>zoom(1.28);$('top').onclick=()=>look(true);$('tilt').onclick=()=>look(false);$('door').onclick=()=>{ctl.target.set(GATE.x,0,GATE.y);cam.position.set(GATE.x-40,170,GATE.y+250);ctl.update();ask()};$('walk').onclick=play;
return {route,stop,info,test:{startRide,get ride(){return ride},QP,inLine,P,G,step,enter,leave,keys,setAuto,draw:()=>ren.render(scene,cam),get trail(){return trail},get goal(){return goal},info:ren.info}};
};
