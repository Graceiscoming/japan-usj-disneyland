// Universal Express Pass: bundles, prices and estimated waits. Read 26 Dec 2026.
// Contents: castel. p = [lowest, highest] "from" price between the sources, yen per person. one = choose one of these.
{
const NAMES={hdb:'Hollywood Dream – Backdrop',conan:'Detective Conan 4-D',sailor:'Sailor Moon 4-D',sing:'Sing On Tour',sadako:"Sadako's Curse"};
const LIST=[
{id:'rt',n:'Pass 5 Race & Trolley Special',p:[16800,18900],r:['mine','mk','fd','fj','mm'],nin:1},
{id:'adv',n:'Pass 5 Adventure Special',p:[18900,18900],r:['mk','yos','hd','fd','mm'],nin:1},
{id:'rm',n:'Pass 5 Race & Minion Special',p:[14700,18900],r:['mk','fj','vil','mm'],one:['jaw','jp'],nin:1},
{id:'mh',n:'Pass 4 Minion & Hollywood Dream',p:[14800,14800],r:['mine','fj','mm'],one:['hd','jaw'],nin:1},
{id:'tj',n:'Pass 4 Trolley & Jaws',p:[14800,14800],r:['mine','mk'],one:['fj','fd'],two:['jaw','jp'],nin:1},
{id:'tp',n:'Pass 4 Trolley & Jurassic Park',p:[14800,16800],r:['mine','yos','mm'],one:['jp','jaw'],nin:1},
{id:'mr',n:'Pass 4 Minion & Race',p:[16800,16800],r:['mk','mm','conan'],one:['fj','fd'],nin:1},
{id:'rh',n:'Pass 4 Race & Theater',p:[12800,12800],r:['mk','yos','fj'],one:['mm','conan'],nin:1},
{id:'mt',n:'Pass 4 Minion & Theater',p:[10800,12800],r:['yos','mm','vil'],one:['jaw','conan'],nin:1},
{id:'sm',n:'Pass 4 4-D & Hollywood Dream',p:[11800,13800],r:['sailor','hd','vil'],one:['fj','jp']},
{id:'cs',n:'Pass 4 Classic & Show',p:[9000,9800],r:['ww','mon','jaw'],one:['jp','fj']},
{id:'pr',n:'Premium ทุกเครื่องหลัก อย่างละครั้ง',p:[35200,44000],r:['mine','mk','yos','fj','hip','fd','hdb','hd','mm','vil','jaw','jp','conan','sing','sadako'],nin:1},
{id:'un',n:'Premium Unlimited เล่นซ้ำได้ไม่จำกัด',p:[99000,99000],r:['mine','mk','yos','fj','hip','fd','hdb','hd','mm','vil','jaw','jp','conan','sing','sadako'],nin:1}];
// waits with the pass: [min, max, 1 = reported for this ride by expo2025]. Others use the general 5-15 minutes.
const WAIT={mine:[5,15,1],mk:[5,15,1],fd:[5,15,1],hdb:[5,10,1],hd:[5,10,1],fj:[5,10,1]};
const FAST=10;
// seen on sale 18 Dec 2026 by expo2025, lowest price of each
const DATES=[['26 ธ.ค.','Pass 5 ¥26,900 · Trolley & Jurassic ¥20,800 · Minion & Hollywood Dream ¥18,800 · Minion & Race ¥16,800 · Race & Theater ¥14,800 · Classic & Show ¥9,000'],['27 ธ.ค.','Race & Trolley Special ¥26,900 เหลือแบบเดียว'],['28 ธ.ค.','Minion & Hollywood Dream ¥18,800 · แบบไม่มีนินเทนโด ¥13,800'],['29 ธ.ค.','Minion & Hollywood Dream ¥18,800 · 4-D & Hollywood Dream ¥13,800'],['30 ธ.ค.','Minion & Race ¥16,800 · Race & Theater ¥14,800 · Thrill Max และ Classic & Show ¥9,800'],['31 ธ.ค.','Minion & Theater ¥14,800 · 4-D & Hollywood Dream ¥13,800'],['1 ม.ค.','Flying Dinosaur & Trolley ¥16,800 · Backdrop & Thrill ¥13,800 · Thrill Max ¥9,800'],['2 ม.ค.','Race & Adventure ¥16,800 · Backdrop & Thrill ¥13,800 · Thrill Max ¥9,800'],['3 ม.ค.','Trolley & Mission ¥18,900 · Flying Dinosaur & Trolley ¥16,800 · Race & Theater ¥14,800 · Classic & Show ¥9,800'],['4 ม.ค.','Trolley & Mission ¥18,900 · Backdrop & Thrill ¥13,800 · Classic & Show ¥9,800'],['5 ม.ค.','Premium Unlimited ¥99,000 · Pass 4 ¥9,800']];
const yen=n=>'¥'+n.toLocaleString('en-US'),from=p=>p[0]===p[1]?`${yen(p[0])} ขึ้นไป`:`${yen(p[0])}–${p[1].toLocaleString('en-US')} ขึ้นไป`;
const get=id=>LIST.find(p=>p.id===id),wait=id=>WAIT[id]||[5,15,0];
// rides a pass covers for a given day: fixed ones plus the slowest chosen ride out of each either/or pair
const cover=(id,ids,w)=>{const p=get(id),s=new Set(p?p.r:[]);if(p)for(const g of [p.one,p.two])if(g){const o=g.filter(x=>ids.includes(x)).sort((a,b)=>w(b)-w(a))[0];if(o)s.add(o)}return s};
const has=(p,id)=>[...p.r,...(p.one||[]),...(p.two||[])].includes(id);
// cheapest bundle holding a ride; "sure" = not an either/or choice
const cheapest=id=>LIST.filter(p=>has(p,id)).sort((a,b)=>a.p[0]-b.p[0])[0];
window.USJPass={LIST,NAMES,DATES,FAST,yen,from,get,wait,cover,has,cheapest};
}
