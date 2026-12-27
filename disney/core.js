// Planner logic: waits, closures, walking network, day simulation. No page or 3D code here, so it can be tested alone.
window.makeCore=(D,I)=>{
const by={};
I.rides.forEach(r=>{const p=D.rides[r.id];by[r.id]=Object.assign(r,{x:p[0],y:p[1],zone:I.Z[r.z],col:I.Z[r.z].c})});
const R=I.rides,GATE=by.gate={id:'gate',th:'ประตูทางเข้า',x:D.gate[0],y:D.gate[1]+12};
const hm=t=>{t=Math.round(t);return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
const min=s=>{const [a,b]=s.split(':');return a*60+ +b};
const dur=m=>{m=Math.round(m);return m<60?m+' นาที':Math.floor(m/60)+' ชม.'+(m%60?' '+m%60+' นาที':'')};
// ride length as text; the official pages give no length for the FREE places or the shooting gallery
const mins=m=>[Math.floor(m)?Math.floor(m)+' นาที':'',m%1?Math.round(m%1*60)+' วินาที':''].filter(Boolean).join(' ');
const FREE=['penny','toon','chip','boat','minnie'];
const playT=id=>FREE.includes(id)?`ตามใจ เผื่อไว้ ${mins(by[id].min)}`:id==='shoot'?`ราว ${mins(by[id].min)} (ประเมิน)`:id==='raft'?'1.5–3 นาที':id==='space'?mins(by[id].min)+' (เครื่องเดิม)':mins(by[id].min);
const TM=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const day=d=>{const [y,m,k]=d.split('-');return +k+' '+TM[m-1]+' '+y};
// sunrise / sunset for Urayasu in minutes (JST)
function sunTimes(date){const d=new Date(date+'T00:00Z'),n=(d-Date.UTC(d.getUTCFullYear(),0,1))/864e5+1,b=2*Math.PI*(n-81)/364,e=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b),dec=-23.44*Math.PI/180*Math.cos(2*Math.PI*(n+10)/365),la=35.63*Math.PI/180;
  const h=Math.acos((Math.sin(-.0145)-Math.sin(la)*Math.sin(dec))/(Math.cos(la)*Math.cos(dec)))*720/Math.PI,noon=720-(139.88-135)*4-e;return [noon-h,noon+h]}
// ---- status on a date
function closed(id,date){const o=I.opens[id];if(o&&date<o)return {why:'ยังไม่เปิด',txt:'เปิด '+day(o)};
  for(const [a,b] of I.close[id]||[])if(date>=a&&(!b||date<=b))return {why:'ปิด',txt:b?`ปิดซ่อม ${day(a)} ถึง ${day(b)}`:`ปิดตั้งแต่ ${day(a)} ยังไม่ประกาศวันเปิด`};return null}
function soon(id,date){for(const [a] of I.close[id]||[])if(date<a)return 'จะปิดซ่อมตั้งแต่ '+day(a);return ''}
function pass(id,date){const p=I.dpa[id];return p&&(!p[1]||date>=p[1])&&(!p[2]||date<=p[2])&&!closed(id,date)?p[0]:0}
// Busy = weekend, the New Year holiday week, or the user chose a packed park. Which days count as busy is an estimate.
const busyDay=(date,crowd)=>crowd==='high'||[0,6].includes(new Date(date+'T00:00Z').getUTCDay())||(date>='2026-12-28'&&date<='2027-01-04');
const soldBy=(id,date,crowd)=>{const s=I.sold[id];return s?min(s.guide[busyDay(date,crowd)?0:1]):0};
// ---- waits. Average and daily max are measured (Queue-Times 2026); the shape within a day is an estimate.
const S=[[540,-.75],[570,-.15],[615,.4],[690,.9],[780,1],[840,.92],[960,.55],[1080,.05],[1170,-.5],[1230,-.9],[1260,-1]];
const shape=t=>{if(t<=S[0][0])return S[0][1];for(let i=1;i<S.length;i++)if(t<=S[i][0]){const [a,b]=S[i-1],[c,d]=S[i];return b+(d-b)*(t-a)/(c-a)}return -1};
const CROWD={low:.7,mid:1,high:1.35};
const base=id=>{const h=by[id].hist;if(!h)return id==='sugar'?[45,70]:[5,5];return h[4]||h[2]||h[0]};
function wait(id,t,crowd='mid'){const [a,m]=base(id);return Math.max(5,Math.round((a+(m-a)*shape(t))*CROWD[crowd]))}
const known=id=>!!by[id].hist&&id!=='space';
function busy(w){return w<=15?['#2f8f5b','น้อย']:w<=35?['#7d8f1f','พอรอได้']:w<=60?['#c9711a','คิวยาว']:['#c0353f','ยาวมาก']}
const dusk=date=>Math.floor(sunTimes(date)[1]/15)*15-15;
const lastRide=(id,date,end)=>['canoe','raft','omni'].includes(id)?Math.min(end,dusk(date)):end;
// ---- walking network
const N=D.n,adj=N.map(()=>[]);D.e.forEach(([a,b])=>{const l=Math.hypot(N[a][0]-N[b][0],N[a][1]-N[b][1]);adj[a].push([b,l]);adj[b].push([a,l])});
const near=(x,y)=>{let b=-1,m=1e9;for(let i=0;i<N.length;i++){if(!adj[i].length)continue;const d=Math.hypot(N[i][0]-x,N[i][1]-y);if(d<m){m=d;b=i}}return b};
const snap={};for(const id in by)snap[id]=near(by[id].x,by[id].y);
D.food.forEach((f,i)=>{by['f'+i]={id:'f'+i,th:f[0],x:f[1],y:f[2],food:1};snap['f'+i]=near(f[1],f[2])});
for(const k in I.shows){const s=I.shows[k];by['s_'+k]={id:'s_'+k,th:s.n,x:s.at[0],y:s.at[1],show:k};snap['s_'+k]=near(...s.at)}
const cache={};
function tree(src){if(cache[src])return cache[src];const d=new Float64Array(N.length).fill(1e9),p=new Int32Array(N.length).fill(-1),h=[[0,src]];d[src]=0;
  const push=x=>{let i=h.push(x)-1;while(i){const q=i-1>>1;if(h[q][0]<=h[i][0])break;[h[q],h[i]]=[h[i],h[q]];i=q}},pop=()=>{const r=h[0],l=h.pop();if(h.length){h[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=h.length)break;if(c+1<h.length&&h[c+1][0]<h[c][0])c++;if(h[i][0]<=h[c][0])break;[h[c],h[i]]=[h[i],h[c]];i=c}}return r};
  while(h.length){const [a,u]=pop();if(a>d[u])continue;for(const [v,l] of adj[u])if(a+l<d[v]){d[v]=a+l;p[v]=u;push([d[v],v])}}return cache[src]={d,p}}
const off=id=>Math.hypot(by[id].x-N[snap[id]][0],by[id].y-N[snap[id]][1]);
const dist=(a,b)=>a===b?0:tree(snap[a]).d[snap[b]]+Math.min(25,off(a))+Math.min(25,off(b));
function path(a,b){const t=tree(snap[a]),o=[];let v=snap[b];while(v>=0){o.push(N[v]);v=t.p[v]}return o.reverse()}
// ---- one day
const PACE={low:66,mid:60,high:52}; // metres per minute
const wmin=(a,b,c)=>dist(a,b)/PACE[c];
const showEv=s=>{const [k,t]=s.split('@');return {id:'s_'+k,k,t:+t,len:I.shows[k].min,early:I.shows[k].min>=30?20:15}};
function simulate(order,S){const steps=[];let at='gate',t=S.start,walk=0,waitSum=0,dist0=0,late=0,bad=0;
  // passes are bought one per hour, soonest to sell out first
  const buys=order.filter(id=>S.dpa.includes(id)&&pass(id,S.date)).sort((a,b)=>(soldBy(a,S.date,'high')||1440)-(soldBy(b,S.date,'high')||1440)),bt=id=>S.start+60*buys.indexOf(id);
  const ev=(S.shows||[]).map(showEv);if(S.food>=0)ev.push({id:'f'+S.food,food:1,t:S.foodAt,len:45,early:0});ev.sort((a,b)=>a.t-b.t);
  const go=id=>{const d=dist(at,id),m=d/PACE[S.crowd];dist0+=d;walk+=m;const s={id,from:at,d,walk:m,leave:t,arr:t+m};at=id;t+=m;return s};
  const doEv=e=>{const s=go(e.id);s.kind=e.food?'food':'show';s.at=e.t;s.wait=Math.max(0,e.t-t);if(t>e.t+(e.food?60:0)){s.miss=true;bad++}else{t=Math.max(t,e.t)+e.len}s.ride=e.len;s.out=t;steps.push(s)};
  for(const id of order){const r=by[id];
    for(;;){const e=ev[0];if(!e)break;const a=t+wmin(at,id,S.crowd),dp=S.dpa.includes(id)&&pass(id,S.date),slot=bt(id)+30,w=dp?Math.max(0,slot-a)+10:wait(id,a,S.crowd);
      if(a+w+r.min+wmin(id,e.id,S.crowd)<=e.t-e.early+(e.food?50:0))break;ev.shift();doEv(e)}
    const s=go(id),dp=S.dpa.includes(id)&&pass(id,S.date);s.kind='ride';if(dp){s.buy=bt(id);const slot=s.buy+30;s.dpa=dp;s.slot=slot;s.hold=Math.max(0,slot-t);s.wait=s.hold+10}else s.wait=wait(id,t,S.crowd);
    if(t>lastRide(id,S.date,S.end)-1){s.miss=true;bad++;late+=t-S.end;s.wait=0;s.ride=0}else{t+=s.wait+r.min;s.ride=r.min;waitSum+=s.wait}s.out=t;steps.push(s)}
  while(ev.length)doEv(ev.shift());
  if(steps.length){const s=go('gate');s.kind='gate';s.wait=s.ride=0;s.out=t;steps.push(s)}
  return {steps,end:t,walk,wait:waitSum,dist:dist0,bad,late,yen:order.reduce((a,id)=>a+(S.dpa.includes(id)?pass(id,S.date):0),0)}}
const can=(id,S)=>!closed(id,S.date)&&!(by[id].cm&&S.cm<by[id].cm);
function optimise(ids,S){const n=ids.length;if(n<2||S.mode==='manual')return ids.slice();
  const cost=o=>{const r=simulate(o,S);return r.bad*1e5+(S.mode==='walk'?r.dist+r.end*.05:r.end+r.dist*.002)};
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;let best=null,bc=1e18;
  const lim=n>24?2:n>14?4:7;
  for(let k=0;k<lim;k++){let left=ids.slice(),o=[],at='gate';if(k<2){while(left.length){let b=0,m=1e9;left.forEach((id,i)=>{const c=dist(at,id)+(k&&S.mode!=='walk'?-base(id)[0]*8:0);if(c<m){m=c;b=i}});at=left[b];o.push(at);left.splice(b,1)}}else{while(left.length)o.push(left.splice(Math.floor(rnd()*left.length),1)[0])}
    let c=cost(o),imp=true,guard=0;while(imp&&guard++<30){imp=false;
      for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(i===j)continue;const p=o.slice();p.splice(j,0,p.splice(i,1)[0]);const q=cost(p);if(q<c-.01){o=p;c=q;imp=true}}
      for(let i=0;i<n-1;i++)for(let j=i+2;j<=n;j++){const p=[...o.slice(0,i),...o.slice(i,j).reverse(),...o.slice(j)],q=cost(p);if(q<c-.01){o=p;c=q;imp=true}}}
    if(c<bc){bc=c;best=o}}
  return best}
const showsOn=date=>{const t=I.times.find(x=>date>=x[0]&&date<=x[1]);if(!t)return null;const o=[];for(const k in t[2])t[2][k].split(' ').forEach(s=>o.push({key:k+'@'+min(s),k,t:min(s),...I.shows[k]}));return o.sort((a,b)=>a.t-b.t)};
return {D,I,R,by,GATE,busyDay,soldBy,hm,min,dur,mins,playT,day,sunTimes,closed,soon,pass,wait,shape,base,known,busy,dusk,lastRide,adj,snap,dist,path,simulate,optimise,can,showsOn,CROWD,PACE}};
