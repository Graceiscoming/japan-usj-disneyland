// Walkable raster (1 m cells) and flow-field guidance for walk mode. No three.js here, so it can be tested alone.
window.makeGrid=C=>{
const D=C.D,X0=-580,Y0=-480,W=1130,H=930,walk=new Uint8Array(W*H),solid=new Uint8Array(W*H);
const fill=(g,fn)=>{let a=1e9,b=-1e9;for(const p of g){a=Math.min(a,p[1]);b=Math.max(b,p[1])}
  for(let j=Math.max(0,Math.floor(a-Y0));j<=Math.min(H-1,Math.ceil(b-Y0));j++){const y=j+Y0+.5,xs=[];for(let i=0,k=g.length-1;i<g.length;k=i++){const p=g[i],q=g[k];if((p[1]>y)!==(q[1]>y))xs.push(p[0]+(y-p[1])/(q[1]-p[1])*(q[0]-p[0]))}
    xs.sort((m,n)=>m-n);for(let i=0;i+1<xs.length;i+=2)for(let c=Math.max(0,Math.ceil(xs[i]-X0-.5));c<=Math.min(W-1,xs[i+1]-X0-.5);c++)fn(j*W+c)}};
const band=(p,q,r,v=1)=>{const n=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])*1.5)||1,R=Math.ceil(r);for(let s=0;s<=n;s++){const x=p[0]+(q[0]-p[0])*s/n-X0,y=p[1]+(q[1]-p[1])*s/n-Y0;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)if(i*i+j*j<=r*r){const c=Math.floor(x)+i,k=Math.floor(y)+j;if(c>=0&&k>=0&&c<W&&k<H)walk[k*W+c]=v}}};
D.a.forEach(g=>fill(g,i=>walk[i]=1));fill(D.plaza,i=>walk[i]=1);fill(D.arr.lot,i=>walk[i]=1);
D.b.forEach(b=>{if(!b.k||b.i===72443625)fill(b.p,i=>{solid[i]=1;walk[i]=0})});D.arr.b.forEach(b=>{if(!b.k)fill(b.p,i=>{solid[i]=1;walk[i]=0})});
D.e.forEach(([a,b])=>band(D.n[a],D.n[b],1.6));
const keep=new Uint8Array(W*H);
for(let k=1;k<D.arr.path.length;k++)band(D.arr.path[k-1],D.arr.path[k],3);
for(const [a,b] of D.e)band(D.n[a],D.n[b],1.6);
for(let i=0;i<W*H;i++)if(walk[i])solid[i]=0;
const block=g=>fill(g,i=>{walk[i]=0;solid[i]=1});
const at=(m,x,y)=>{const c=Math.floor(x-X0),r=Math.floor(y-Y0);return c>=0&&r>=0&&c<W&&r<H?m[r*W+c]:0};
const cell=(x,y)=>Math.floor(y-Y0)*W+Math.floor(x-X0),pos=i=>[i%W+X0+.5,Math.floor(i/W)+Y0+.5];
const ok=(x,y)=>at(walk,x,y)===1,wall=(x,y)=>at(solid,x,y)===1;
const free=(x,y)=>{for(let r=0;r<60;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(Math.max(Math.abs(i),Math.abs(j))===r&&ok(x+i,y+j)&&(!main||main[cell(x+i,y+j)]))return [Math.floor(x+i)+.5,Math.floor(y+j)+.5];return [x,y]};
let main=null,edge;
function finish(){ // distance to the nearest unwalkable cell, then the component that contains the car park
  edge=new Uint8Array(W*H);let q=[];for(let i=0;i<W*H;i++)if(!walk[i])q.push(i);else edge[i]=99;
  for(let d=1;d<12;d++){const n=[];for(const i of q)for(const k of [1,-1,W,-W]){const j=i+k;if(j>=0&&j<W*H&&edge[j]===99){edge[j]=d;n.push(j)}}q=n}
  const s=free(...D.arr.start);const m=new Uint8Array(W*H);const st=[cell(...s)];m[st[0]]=1;while(st.length){const i=st.pop();for(const k of [1,-1,W,-W]){const j=i+k;if(walk[j]&&!m[j]){m[j]=1;st.push(j)}}}main=m}
const N8=[[1,0,5],[-1,0,5],[0,1,5],[0,-1,5],[1,1,7],[1,-1,7],[-1,1,7],[-1,-1,7]];
const open=(i,x,y)=>walk[i+x+y*W]&&(!x||!y||(walk[i+x]&&walk[i+y*W]));
function flow(x,y){const f=new Int32Array(W*H).fill(1e9),s=cell(...free(x,y)),B=[[s]];f[s]=0;
  for(let d=0;d<B.length;d++){const q=B[d];if(!q)continue;for(const i of q){if(f[i]!==d)continue;for(const [a,b,c] of N8){if(!open(i,a,b))continue;const n=i+a+b*W,e=d+c+Math.max(0,3-edge[n])*5;if(e<f[n]){f[n]=e;(B[e]||(B[e]=[])).push(n)}}}B[d]=null}return f}
function trail(f,x,y){let i=cell(...(ok(x,y)&&main[cell(x,y)]?[x,y]:free(x,y)));const raw=[];
  for(let k=0;k<4000;k++){raw.push(pos(i));if(f[i]===0)break;let b=i,m=1e9;for(const [a,c,w] of N8){if(!open(i,a,c))continue;const n=i+a+c*W;if(f[n]+w<m&&f[n]<f[i]){m=f[n]+w;b=n}}if(b===i)break;i=b}
  const o=raw.map((_,k)=>{let a=0,b=0,n=0;for(let q=Math.max(0,k-3);q<=Math.min(raw.length-1,k+3);q++){a+=raw[q][0];b+=raw[q][1];n++}return [a/n,b/n]});o[o.length-1]=raw[raw.length-1];return [[x,y],...o.slice(Math.min(1,o.length-1))]}
return {X0,Y0,W,H,walk,solid,ok,wall,free,block,fill,finish,flow,trail,cell,pos,edgeAt:(x,y)=>at(edge,x,y),inMain:(x,y)=>at(main,x,y)===1}};
