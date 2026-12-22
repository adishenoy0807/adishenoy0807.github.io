/* Zych Metro app: all of the site's behaviour (map, train, station board, search, tour, passport, departures board,
   seasons, easter eggs, mini-games and Express mode). Loaded by index.html as an ES module.
   It is being split into smaller files: see ARCHITECTURE.md. */
/* ======= Your content: edit this block ======= */
const D={
  name:'Zych',
  role:'Computer engineering student · web & game developer',
  summary:'I build playful, fast web experiences and small games. Currently learning full-stack development and looking for internships and collaborations.',
  email:'zych@example.com',
  resume:'#',
  links:[['GitHub','https://github.com/'],['LinkedIn','https://www.linkedin.com/'],['LeetCode','https://leetcode.com/']],
  stats:[['3','Projects built'],['1','Hackathon'],['150+','Problems solved'],['2027','Next stop: more']],
  facts:['I learned CSS by remaking old game menus.','Favourite debugging fuel: cutting chai.','This whole map is drawn in code, one pixel at a time.','Ask me about my unfinished game ideas folder.'],
  ticker:['Now learning: Next.js and Three.js','Next stop: a summer internship','Latest build: campus event finder','Open to collabs on games and web apps'],
  activity:[['GitHub','512 contributions this year','On time'],['Streak','23 days in a row','Running'],['LeetCode','172 solved · 150 easy · 21 medium · 1 hard','Boarding'],['Latest commit','fix: train honk volume','2h ago'],['Now learning','Next.js and Three.js','Exams delay']],
  /* Add real testimonials only, e.g. ['Quote here','Name','Role · where you worked together'] */
  reviews:[],
  /* Seasonal background for each month, January → December: 'snow' 'petals' 'fireflies' 'rain' 'leaves', or '' for none */
  seasons:['snow','petals','petals','fireflies','fireflies','rain','rain','rain','rain','leaves','leaves','snow'],
  /* Months (1–12) that also get festive string lights */
  lightsMonths:[10,11],
  lines:{p:['Projects','#f0642e'],j:['Journey','#7d5cf0'],s:['Skills','#2fae5c'],u:['Under construction','#8a8f9c']},
  st:{
    central:{name:'Zych central',x:600,y:380,line:'p',kind:'hub',lx:634,ly:432,title:'Welcome aboard',text:'Hi, I\'m Zych. I build playful web experiences and games. Ride any line to explore my projects, journey and skills. In a hurry? The Express button gives you the one-page version.'},
    p1:{name:'Project one',x:250,y:380,line:'p',icon:'floppy',ix:250,iy:318,lx:250,ly:424,title:'Campus event finder',date:'2026',text:'A web app that gathers college fests and club events in one place, with filters and reminders.',tags:['React','Firebase','Tailwind'],demo:'#',code:'#'},
    hack:{name:'Hackathon',x:925,y:380,line:'p',icon:'trophy',ix:925,iy:318,lx:925,ly:424,title:'24-hour hackathon build',date:'2026',text:'Built a working prototype with a team of four in one night: idea, UI, backend and pitch.',tags:['JavaScript','Node.js','Figma'],demo:'#',code:'#'},
    soon:{name:'Opening 2027',x:1095,y:380,line:'u',kind:'soon',icon:'cone',ix:1030,iy:330,lx:1095,ly:424,title:'Track under construction',date:'Coming soon',text:'New projects are being built on this stretch of line. Check back soon: this map grows with every build.'},
    c12:{name:'Class 12',x:600,y:110,line:'j',icon:'cap',ix:600,iy:56,lx:622,ly:118,title:'Class 12, science stream',date:'2024',text:'Where I wrote my first lines of code and got hooked on making things move on screen.'},
    club:{name:'Coding club',x:600,y:220,line:'j',kind:'inter',icon:'laptop',ix:520,iy:180,lx:578,ly:256,la:'end',title:'College coding club',date:'2025 – now',text:'Weekly contests, workshops and team projects. This is where my Journey and Skills lines meet.',tags:['Contests','Workshops','Teamwork']},
    intern:{name:'Internship',x:600,y:520,line:'j',icon:'brief',ix:790,iy:512,lx:622,ly:528,title:'My résumé (first internship loading…)',date:'Next stop',text:'No internship yet: this station is reserved for my first one. Until then, my résumé waits here with my skills, projects and education on one page. Click the briefcase on the map to open it any time.',tags:['Résumé','Open to internships'],resume:1},
    contact:{name:'Contact',x:600,y:620,line:'j',kind:'end',icon:'arcade',ix:540,iy:606,lx:640,ly:628,title:'End of the line: say hi',text:'Open to internships, freelance work and fun collaborations.'},
    py:{name:'Python',x:250,y:600,line:'s',icon:'snake',ix:172,iy:584,lx:250,ly:640,title:'Python',text:'Scripting, automation and problem solving.',tags:['Automation','DSA','Pandas']},
    ui:{name:'UI design',x:860,y:220,line:'s',icon:'palette',ix:860,iy:160,lx:860,ly:262,title:'UI design',text:'Wireframes, pixel art and interfaces that feel good to use.',tags:['Figma','Pixel art','Prototyping']},
    web:{name:'Web dev',x:1070,y:220,line:'s',icon:'window',ix:1070,iy:158,lx:1070,ly:262,title:'Web development',text:'Responsive sites and web apps, from layout to deployment.',tags:['HTML','CSS','JavaScript','React']}
  }
};
/* ======= Track layout ======= */
const L=[
  {k:'s',pts:['py','club','ui','web']},
  {k:'p',pts:[[110,380],'p1','central','hack']},
  {k:'u',pts:['hack','soon'],dash:1},
  {k:'j',pts:['c12','club','central','intern','contact']}
];

const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S={focus:'',night:false,express:false,sound:false,visited:[],got:[],coins:0,score:0,at:'central',q:0,f:{}};
let T=300,moving=false,pending=null,ac=null,trainDir=1;

/* ======= Pixel sprites ======= */
const P={k:'#1b1b2f',w:'#ffffff',g:'#9aa4b8',d:'#4a5068',y:'#f8c838',Y:'#fff1a8',o:'#f08a24',r:'#e04848',b:'#3a7bd5',l:'#8fd0ff',n:'#7a4a22',N:'#b0743e',G:'#3aa048',L:'#86d670',p:'#8a5cd8',m:'#e9e6c9',c:'var(--cloud)',C:'var(--cloud2)',S:'#f4f8ff',B:'#c9d6f0',P:'#ff8fbf',Q:'#ffd6e6',R:'#b0302a',U:'#6b3e1a',W:'#5f9cf0',V:'#b6d4ff'};
const SP={
 coin:['..kkkk..','.kyyyyk.','kyyYyyyk','kyyYyyyk','kyyYyyyk','kyyyyyyk','.kyyyyk.','..kkkk..'],
 q:['kkkkkkkk','kooooook','kowwwwok','koooowok','kooowwok','kooooook','kooowook','kooooook','kkkkkkkk'],
 floppy:['kkkkkkkkk.','kbbgggbbbk','kbbgdgbbbk','kbbgggbbbk','kbbbbbbbbk','kbwwwwwwbk','kbwddddwbk','kbwwwwwwbk','kbwddddwbk','kkkkkkkkkk'],
 trophy:['yyyyyyyyyy','y.yYyyyy.y','yyyYyyyyyy','.yyyyyyyy.','..yyyyyy..','...yyyy...','....yy....','....yy....','..oooooo..','..oooooo..'],
 cap:['....dddd....','..dgggggdd..','dddddddddddd','..dkkkkkkd.y','..dkkkkkkd.y','...dddddd..y','..........yy'],
 brief:['...nnnn...','...n..n...','nnnnnnnnnn','nNNNNNNNNn','nNNNyyNNNn','nNNNNNNNNn','nNNNNNNNNn','nnnnnnnnnn'],
 palette:['..NNNNNN..','.NNrNNbNN.','NNNNNNNNNN','NyNNN..NNN','NNNN....NN','NGNNN..NN.','.NNNNNNN..','..NNNNN...'],
 window:['kkkkkkkkkkkk','kryGbbbbbbbk','kkkkkkkkkkkk','kwwwwwwwwwwk','kwllllwgggwk','kwllllwwwwwk','kwllllwgggwk','kwwwwwwwwwwk','kkkkkkkkkkkk'],
 laptop:['..kkkkkkkk..','..kllllllk..','..kllGllLk..','..kllllllk..','..kkkkkkkk..','kggggggggggk','kddddddddddk'],
 snake:['......GGG.','.....GkGGr','.....GGG..','..GGGGG...','.GG.......','.GGGGGG...','......GG..','GGGGGGG...'],
 arcade:['pppppppp','pyyyyyyp','pkkkkkkp','pkLlLlkp','pkllllkp','pkkkkkkp','pppppppp','pprpbppp','pppppppp','pp.kk.pp','pppppppp','pppppppp'],
 cone:['...oo...','...oo...','..owwo..','..oooo..','.owwwwo.','.oooooo.','oooooooo','kkkkkkkk'],
 sun:['...yyyy...','..yyyyyy..','.yyYYyyyy.','yyYYyyyyyy','yyyyyyyyyy','yyyyyyyyyy','yyyyyyyyyy','.yyyyyyyy.','..yyyyyy..','...yyyy...'],
 moon:['...mmmm...','..mmmm....','.mmmm.....','mmmm......','mmmm......','mmmm......','mmmmm.....','.mmmmm....','..mmmmmm..','...mmmm...'],
 cloud:['.....cccc.......','...cccccccc.cc..','.cccccccccccccc.','cccccccccccccccc','cccccccccccccccc','.CCCCCCCCCCCCCC.'],
 tree:['..GGGG..','.GGLGGG.','GGGGGLGG','GLGGGGGG','GGGGGGGG','.GGGGGG.','...nn...','...nn...','...nn...','...nn...','...nn...','...nn...'],
 /* seasonal ground props */
 snowman:['...kkk...','..kkkkk..','...SSS...','..SkSkS..','..SSSoo..','...SSS...','..rrrrr..','.SSSkSSS.','SSSSSSSSB','SSSSkSSSB','SSSSSSSSB','.SSSSSSB.'],
 snowpile:['..SSSS..','.SSSSSSB','SSSSSSSB'],
 tulips:['.P.....r.','PPP...rrr','PPP.Q.rrr','.G.QQQ.G.','.G..G..G.','GG..G.GG.','.G..GG.G.'],
 sunflower:['..yyy..','.yUUUy.','yUUUUUy','.yUUUy.','..yyy..','...G...','.GGG...','...G...','...GGG.','...G...','...G...'],
 mushroom:['..rrr..','.rwrrr.','rrrrwrr','rwrrrrr','..mmm..','..mmm..','..mmm..'],
 puddle:['..WWWWWW..','.WVWWWWVW.','WWWWWWWWWW'],
 leafpile:['...oR...','..oRyo..','.yRoyoRo','oyoRoyoR'],
 pumpkin:['...nG...','.oooooo.','ooRooRoo','oooooooo','ooRooRoo','.oooooo.'],
 diya:['...y...','..yYy..','...o...','NNNNNNN','.NnnnN.','..NNN..']
};
function hit(n,cx,cy,s,p){const R=SP[n],w=Math.max(...R.map(r=>r.length))*s+p*2,h=R.length*s+p*2;return `<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" fill="transparent"/>`}
function spr(n,cx,cy,s,pal){const R=SP[n],w=Math.max(...R.map(r=>r.length))*s,h=R.length*s,x0=cx-w/2,y0=cy-h/2;let o='';R.forEach((r,j)=>{let i=0;while(i<r.length){const c=r[i];if(c==='.'){i++;continue}let k=i;while(k<r.length&&r[k]===c)k++;o+=`<rect x="${x0+i*s}" y="${y0+j*s}" width="${(k-i)*s}" height="${s}" fill="${(pal&&pal[c])||P[c]}"/>`;i=k}});return o}

/* ======= Map drawing ======= */
const pt=v=>typeof v==='string'?[D.st[v].x,D.st[v].y]:v;
const ADJ={};
L.forEach(l=>{const ids=l.pts.filter(v=>typeof v==='string');ids.forEach((a,i)=>{const b=ids[i+1];if(!b)return;(ADJ[a]=ADJ[a]||[]).push(b);(ADJ[b]=ADJ[b]||[]).push(a)})});

const ks=id=>{const a=new Set([D.st[id].line,...L.filter(l=>l.pts.includes(id)).map(l=>l.k)]);if(a.has('u'))a.add('p');return [...a].join(' ')};
function focusLine(k){S.focus=k||'';document.querySelectorAll('#map [data-ks]').forEach(el=>el.classList.toggle('dim',!!S.focus&&!el.dataset.ks.split(' ').includes(S.focus)));document.querySelectorAll('.linesel button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.focus))}
function draw(){
  let s=`<defs><pattern id="brick" width="32" height="16" patternUnits="userSpaceOnUse"><rect width="32" height="16" fill="#c8642c"/><rect width="32" height="2" fill="#6e2f12"/><rect y="8" width="32" height="2" fill="#6e2f12"/><rect width="2" height="8" fill="#6e2f12"/><rect x="16" y="8" width="2" height="8" fill="#6e2f12"/><rect x="3" y="3" width="8" height="2" fill="#e8925a"/></pattern></defs>`;
  let st='';const seed=[37,211,90,402,515,688,744,830,905,1010,1122,168,295,470,560,640,960,1160,60,1080];
  seed.forEach((x,i)=>{st+=`<rect x="${x}" y="${(i*53)%300+20}" width="${i%3?4:6}" height="${i%3?4:6}" fill="#fff"/>`});
  s+=`<g id="pStars"><g id="stars">${st}</g></g><g id="pSky"><g id="sun">${hit('sun',150,70,6,10)}${spr('sun',150,70,6)}</g><g id="moon">${hit('moon',150,70,6,10)}${spr('moon',150,70,6)}</g></g><g id="pClouds">`;
  [[90,96],[340,80],[930,70],[1110,140],[730,40],[420,300]].forEach(([x,y],i)=>{s+=`<g class="cloud" style="animation-delay:-${i*1.7}s">${spr('cloud',x,y,5)}</g>`});
  s+='</g>';s+=season();
  s+=`<rect x="0" y="656" width="1200" height="44" fill="var(--ground)"/><rect x="0" y="652" width="1200" height="10" fill="var(--grass)"/>`;
  for(let x=14;x<1200;x+=46)s+=`<rect x="${x}" y="${672+(x%3)*7}" width="8" height="6" fill="var(--dirt)"/>`;
  const tp=TREE_PAL[SEASON];s+=spr('tree',40,622,5,tp)+spr('tree',1155,622,5,tp)+spr('tree',1105,632,4,tp)+groundDecor();
  [[150,170,4],[390,545,4],[870,560,5]].forEach(([x,y,n],i)=>{s+=`<rect class="brick" data-b="${i}" x="${x}" y="${y}" width="${n*32}" height="32" fill="url(#brick)" stroke="#3a180a" stroke-width="3"/>`});
  const coins=[[166,128],[198,128],[230,128],[262,128],[414,503],[446,503],[478,503],[894,518],[934,518],[974,518],[1014,518]];
  coins.forEach(([x,y],i)=>{const g=S.got.includes(i);s+=`<g class="coin${g?' got':''}" data-c="${i}" role="button" tabindex="${g?-1:0}" aria-label="Collect coin">${hit('coin',x,y,3,8)}${spr('coin',x,y,3)}</g>`});
  s+=`<g class="qb" id="qb" role="button" tabindex="0" aria-label="Question block: fun fact">${spr('q',1112,470,4)}</g>`;
  L.forEach(l=>{const d='M'+l.pts.map(v=>pt(v).join(' ')).join(' L');const c=D.lines[l.k][1];s+=`<g data-ks="${l.k==='u'?'p u':l.k}">`;
    s+=l.dash?`<path d="${d}" stroke="${c}" stroke-width="9" fill="none" stroke-dasharray="14 10"/>`:`<path d="${d}" stroke="#1b1b2f" stroke-width="22" fill="none" stroke-linejoin="miter"/><path d="${d}" stroke="${c}" stroke-width="13" fill="none" stroke-linejoin="miter"/><path d="${d}" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" transform="translate(0,-3)"/>`;s+='</g>'});
  for(const id in D.st){const t=D.st[id];if(t.icon)s+=`<g data-sid="${id}" data-ks="${ks(id)}"${IL[t.icon]?` class="ico ${t.icon}" role="button" tabindex="0" aria-label="${IL[t.icon]}"`:''}>${IL[t.icon]?hit(t.icon,t.ix,t.iy,4,16):''}${spr(t.icon,t.ix,t.iy,4)}</g>`}
  s+=`<g data-ks="p u" transform="translate(1100,316)"><rect x="-44" y="-16" width="88" height="32" fill="#ffcf4a" stroke="#1b1b2f" stroke-width="3"/><text x="0" y="6" text-anchor="middle" style="font:12px var(--px);fill:#1b1b2f">WIP</text><rect x="-36" y="16" width="6" height="22" fill="#1b1b2f"/><rect x="30" y="16" width="6" height="22" fill="#1b1b2f"/></g>`;
  s+=`<g id="train"${S.egg?' class="gold"':''}>${train()}</g>`;
  for(const id in D.st){const t=D.st[id],c=D.lines[t.line][1],seen=S.visited.includes(id)?' seen':'';let m;
    if(t.kind==='hub')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="24" fill="#fff" stroke="#1b1b2f" stroke-width="6"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="13" fill="#fff" stroke="#e04848" stroke-width="6"/>`;
    else if(t.kind==='inter')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="19" fill="#fff" stroke="#1b1b2f" stroke-width="6"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="8" fill="#fff" stroke="${c}" stroke-width="5"/>`;
    else if(t.kind==='soon')m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="14" fill="var(--sky)" stroke="${c}" stroke-width="5" stroke-dasharray="6 4"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="4" fill="${c}"/>`;
    else if(t.kind==='end')m=`<rect class="ring" x="${t.x-30}" y="${t.y-9}" width="60" height="18" fill="${c}" stroke="#1b1b2f" stroke-width="4"/><rect class="dot" x="${t.x-6}" y="${t.y-4}" width="12" height="8" fill="#fff"/>`;
    else m=`<circle class="ring" cx="${t.x}" cy="${t.y}" r="15" fill="${c}" stroke="#1b1b2f" stroke-width="5"/><circle class="dot" cx="${t.x}" cy="${t.y}" r="6" fill="#fff" fill-opacity=".85"/>`;
    s+=`<g class="st${seen}" data-id="${id}" data-sid="${id}" data-ks="${ks(id)}" role="button" tabindex="0" aria-label="${esc(t.name)} station">${m}</g>`;
    s+=`<text data-sid="${id}" data-ks="${ks(id)}" class="lbl${t.kind==='hub'?' big':''}" x="${t.lx}" y="${t.ly}" text-anchor="${t.la||(t.lx===t.x?'middle':'start')}">${esc(t.name)}</text>`}
  $('map').innerHTML=s;
  place(D.st[S.at].x,D.st[S.at].y);
  focusLine(S.focus);
}
function train(){
  const bullet='<path d="M-60 -20H18L30 -18L40 -14L50 -8L58 -1L63 5V11H-60Z" fill="#f4f6fb" stroke="#1b1b2f" stroke-width="4" stroke-linejoin="round"/><rect x="-34" y="-27" width="14" height="4" fill="#4a5068"/><rect x="-30" y="-31" width="3" height="5" fill="#4a5068"/><rect x="-52" y="-14" width="72" height="8" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/><path d="M-34 -14V-6M-16 -14V-6M2 -14V-6" stroke="#f4f6fb" stroke-width="2"/><path d="M28 -14L40 -10L48 -4H28Z" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/><rect x="-60" y="-1" width="118" height="3" fill="#ffd23f"/><rect x="-60" y="2" width="121" height="5" fill="#2b6fd6"/><rect x="-56" y="11" width="112" height="4" fill="#1b1b2f"/><rect x="56" y="5" width="4" height="3" fill="#ffd23f"/>';
  const std=`<rect x="-50" y="-24" width="100" height="30" fill="#e8ecf2" stroke="#1b1b2f" stroke-width="4"/><rect x="-46" y="-30" width="80" height="6" fill="#9aa4b8" stroke="#1b1b2f" stroke-width="3"/><rect x="-48" y="-2" width="96" height="6" fill="#e04848"/>${[-40,-20,0,20].map(x=>`<rect x="${x}" y="-18" width="14" height="11" fill="var(--win)" stroke="#1b1b2f" stroke-width="2"/>`).join('')}<rect x="38" y="-18" width="8" height="11" fill="#1b1b2f"/><rect x="-38" y="6" width="14" height="8" fill="#1b1b2f"/><rect x="22" y="6" width="14" height="8" fill="#1b1b2f"/><rect x="50" y="-10" width="6" height="6" fill="#ffd23f"/>`;
  return `<g id="tb"><g id="th">${S.egg?bullet:std}</g></g>`}
function place(x,y){const g=$('train');if(!g)return;g.setAttribute('transform',`translate(${x},${y-4})`);$('tb').setAttribute('transform',`scale(${trainDir},1)`)}

/* ======= Riding ======= */
function route(a,b){const prev={[a]:null},q=[a];while(q.length){const c=q.shift();if(c===b)break;(ADJ[c]||[]).forEach(n=>{if(!(n in prev)){prev[n]=c;q.push(n)}})}const p=[];for(let c=b;c;c=prev[c])p.unshift(c);return p}
function go(id){
  if(moving){pending=id;return}
  if(id===S.at){arrive(id);return}
  const path=route(S.at,id).map(i=>[D.st[i].x,D.st[i].y]);
  closeCard(true);
  if(RM||path.length<2){S.at=id;place(...pt(id));arrive(id);return}
  moving=true;beep(523,.06);
  let seg=0,d=0,last=performance.now();
  const step=now=>{const dt=now-last;last=now;let adv=dt*.5;
    while(adv>0&&seg<path.length-1){const [x1,y1]=path[seg],[x2,y2]=path[seg+1],len=Math.hypot(x2-x1,y2-y1);if(x2!==x1)trainDir=x2>x1?1:-1;const rem=len-d;if(adv>=rem){adv-=rem;seg++;d=0}else{d+=adv;adv=0}}
    if(seg>=path.length-1){place(...path[path.length-1]);moving=false;S.at=id;arrive(id);if(pending&&pending!==id){const n=pending;pending=null;go(n)}else pending=null;return}
    const [x1,y1]=path[seg],[x2,y2]=path[seg+1],len=Math.hypot(x2-x1,y2-y1),f=d/len;place(x1+(x2-x1)*f,y1+(y2-y1)*f);requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
function arrive(id){
  if(!S.visited.includes(id)){S.visited.push(id);S.score+=100;document.querySelector(`.st[data-id="${id}"]`)?.classList.add('seen');stamped(id)}
  beep(784,.08);setTimeout(()=>beep(1047,.12),90);hud();card(id);save();tourNext(id);
}
function nextOf(id){const l=L.find(l=>l.k===D.st[id].line),ids=l.pts.filter(v=>typeof v==='string');return ids[(ids.indexOf(id)+1)%ids.length]}
function lineIds(k){const o=[];L.filter(l=>l.k===k||(k==='p'&&l.k==='u')).forEach(l=>l.pts.forEach(v=>{if(typeof v==='string'&&!o.includes(v))o.push(v)}));return o}
function closeCard(quiet){const c=$('card');if(c.hidden)return;c.hidden=true;$('veil').classList.remove('on');setHash('');if(!quiet)document.querySelector(`.st[data-id="${S.at}"]`)?.focus()}
function card(id){
  const t=D.st[id],k=t.line==='u'?'p':t.line,col=D.lines[t.line][1],ids=lineIds(k),i=ids.indexOf(id),prev=ids[i-1],next=ids[i+1],nm=x=>esc(D.st[x].name);
  const other=[...new Set(L.filter(l=>l.pts.includes(id)).map(l=>l.k==='u'?'p':l.k))].filter(x=>x!==k);
  const side=(t.tags?`<div class="bl">${t.line==='s'?'Toolkit':t.line==='j'?'Highlights':'Built with'}</div><div class="tags">${t.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}</div>`:'')+(t.demo?`<a class="pxbtn" href="${t.demo}">Live demo ↗</a>`:'')+(t.code?`<a class="pxbtn" href="${t.code}">Source code</a>`:'')+(t.resume?`<button class="pxbtn express-btn" id="resB">Open my résumé ↗</button>`:'');
  let h=`<div class="bhead" style="--lc:${col}"><div class="bk">${esc(D.lines[k][0])} line · stop ${i+1} of ${ids.length}</div><h2 id="bt">${esc(t.name)}</h2><button class="x" id="cx" aria-label="Close">×</button></div>
  <ol class="strip" style="--lc:${D.lines[k][1]}">${ids.map(x=>`<li><button data-go="${x}" class="${x===id?'cur':''}${S.visited.includes(x)?' seen':''}" aria-label="Ride to ${nm(x)}"${x===id?' aria-current="step"':''}><span class="sd"></span><span class="sn">${nm(x)}</span></button></li>`).join('')}</ol>
  <div class="bbody${side?'':' one'}"><div class="bmain"><h3>${esc(t.title)}</h3>${t.date?`<div class="date">${esc(t.date)}</div>`:''}<p class="desc">${esc(t.text)}</p>${other.length?`<div class="change">Change here for ${other.map(o=>`<button class="chip" data-line="${o}" style="background:${D.lines[o][1]}">${esc(D.lines[o][0])}</button>`).join('')}</div>`:''}</div>${side?`<div class="bside">${side}</div>`:''}</div>`;
  if(t.kind==='end')h+=`<form id="cf" class="bform" novalidate><p class="note">${esc(D.email)}</p><input data-f="n" id="cn" placeholder="Your name" aria-label="Your name" value="${esc(S.f.n||'')}"><input data-f="e" id="ce" type="email" placeholder="Your email" aria-label="Your email" value="${esc(S.f.e||'')}"><textarea data-f="m" id="cm" rows="3" placeholder="Message" aria-label="Message">${esc(S.f.m||'')}</textarea><button class="pxbtn">Insert coin & send</button><div class="note" id="cfn"></div></form>`;
  h+=t.kind==='hub'?`<div class="bfoot"><span class="note">Pick a line above, or click any station on the map.</span><button class="pxbtn express-btn" id="nx">Start exploring ▸</button></div>`
    :`<div class="bfoot">${prev?`<button class="pxbtn" data-go="${prev}">◂ ${nm(prev)}</button>`:'<span></span>'}<button class="pxbtn" id="shareB">Copy link</button>${next?`<button class="pxbtn" data-go="${next}">${nm(next)} ▸</button>`:'<span class="note">End of the line</span>'}</div>`;
  const c=$('card');c.innerHTML=h;c.hidden=false;c.scrollTop=0;$('veil').classList.add('on');c.focus({preventScroll:true});
  $('cx').onclick=()=>closeCard();if($('nx'))$('nx').onclick=()=>closeCard();
  c.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  c.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>{focusLine(b.dataset.line);closeCard()});
  setHash(t.kind==='hub'?'':slug(id));if($('resB'))$('resB').onclick=askResume;if($('shareB'))$('shareB').onclick=()=>share(id);
  const f=$('cf');if(f){f.oninput=e=>{S.f[e.target.dataset.f]=e.target.value};f.onsubmit=e=>{e.preventDefault();sendForm('cn','ce','cm','cfn')}}
}
function sendForm(n,e,m,out){const ok=$(n).value.trim()&&/\S+@\S+\.\S+/.test($(e).value)&&$(m).value.trim();
  $(out).textContent=ok?'Message ready! In the full build this goes straight to my inbox.':'Please fill in your name, a valid email and a message.';
  if(ok){S.f={};[n,e,m].forEach(i=>$(i).value='');beep(1319,.15);S.score+=300;hud()}}

/* ======= HUD, coins, toast, sound ======= */
function hud(){if($('stampN'))$('stampN').textContent=S.visited.length+'/'+Object.keys(D.st).length;$('score').textContent=String(S.score).padStart(6,'0');$('coins').textContent='×'+String(S.coins).padStart(2,'0');$('time').textContent=String(T).padStart(3,'0')}
let tt;function toast(m){const t=$('toast');t.textContent=m;t.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>t.style.opacity=0,2800)}
function beep(f,d){if(!S.sound)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.value=.04;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function save(){try{localStorage.setItem('zm',JSON.stringify({night:S.night,sound:S.sound}))}catch(e){}}

/* ======= Modes ======= */
function setNight(on){S.night=on;document.documentElement.classList.toggle('night',on);const b=$('nightBtn');b.innerHTML=on?ICON.sun:ICON.moon;b.setAttribute('aria-label',on?'Switch to day':'Switch to night');b.setAttribute('aria-pressed',on);const xb=$('xnight');if(xb)xb.textContent=on?'Light mode':'Dark mode';save()}
function setExpress(on){S.express=on;$('scenic').hidden=on;$('express').hidden=!on;$('chip').hidden=true;if(on)renderX();
  try{if(on)history.replaceState(null,'','#express');else if(location.hash==='#express')history.replaceState(null,'',location.pathname+location.search)}catch(e){}window.scrollTo(0,0)}
function renderX(){
  const by=k=>Object.entries(D.st).filter(([i,t])=>(t.line===k||(k==='p'&&t.line==='u'))&&t.kind!=='hub'&&t.kind!=='end');
  const C=k=>D.lines[k][1];
  const secs=[['xprojects','Projects','p'],['xjourney','Journey','j'],['xskills','Skills','s'],['xactivity','Activity','s'],['xcontact','Contact','j']];
  if(D.reviews.length)secs.splice(4,0,['xreviews','Reviews','p']);
  const head=(id,k)=>{const sc=secs.find(x=>x[0]===id);return `<h2 class="rv"><i class="xst" style="--c:${C(k)}"></i>${esc(sc[1])}<span class="xline" style="--c:${C(k)}"></span></h2>`};
  const stat=([n,l])=>{const m=String(n).match(/^(\d+)(.*)$/);const cnt=m&&+m[1]<1000;return `<div><b${cnt?` data-n="${m[1]}" data-s="${esc(m[2])}"`:''}>${esc(n)}</b><span>${esc(l)}</span></div>`};
  const tags=t=>t.tags?`<div class="xtags">${t.tags.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:'';
  let rail='';try{rail=`<svg viewBox="-58 -34 116 50" aria-hidden="true">${train()}</svg>`}catch(e){}
  $('xw').innerHTML=`<header class="xbar"><div class="xbar-in"><button class="xlogo" data-to="xhome">${esc(D.name)} <span>Express</span></button>
    <nav class="xnav" aria-label="Sections">${secs.map(([id,n,k])=>`<button data-to="${id}" style="--c:${C(k)}">${n}</button>`).join('')}</nav>
    <div class="xrow"><button class="xbtn" id="xnight">${S.night?'Light mode':'Dark mode'}</button><button class="xbtn" id="xback">◂ Scenic route</button></div></div></header>
  <div class="xw2">
  <section class="xhero xsec" id="xhome">
    <svg class="xroute" viewBox="0 0 600 40" aria-hidden="true"><path d="M12 20H200" stroke="${C('p')}"/><path d="M200 20H400" stroke="${C('j')}"/><path d="M400 20H588" stroke="${C('s')}"/>${[12,200,400,588].map((x,i)=>`<circle cx="${x}" cy="20" r="8" style="--i:${i}"/>`).join('')}</svg>
    <div class="xin"><p class="xkick" style="--i:0"><span class="xlive"></span>${esc(D.available||'Open to internships and collaborations')}</p>
    <h1 style="--i:1">${esc(D.name)}</h1><p class="role" style="--i:2">${esc(D.role)}</p><p style="--i:3">${esc(D.summary)}</p>
    <div class="xrow" style="--i:4"><a class="xbtn pri" href="${D.resume}">Download résumé <span class="xar">↓</span></a><button class="xbtn" data-to="xcontact">Contact</button>${D.links.map(([n,u])=>`<a class="xbtn" href="${u}">${esc(n)} <span class="xar">↗</span></a>`).join('')}</div></div>
  </section>
  <div class="xstats rv">${D.stats.map(stat).join('')}</div>
  <section class="xsec" id="xprojects">${head('xprojects','p')}<div class="xgrid">${by('p').map(([i,t],n)=>`<article class="xcard rv${t.kind==='soon'?' soon':''}" data-d="${n}" style="--c:${C(t.line)}"><div class="xcat"><i></i>${t.kind==='soon'?'Under construction':'Projects line'}</div><h3>${esc(t.title)}</h3><div class="xmeta">${esc(t.date||'')}</div><p>${esc(t.text)}</p>${tags(t)}${t.demo?`<div class="xlinks"><a href="${t.demo}">Live demo <span class="xar">↗</span></a><a href="${t.code}">Code <span class="xar">↗</span></a></div>`:''}</article>`).join('')}</div></section>
  <section class="xsec" id="xjourney">${head('xjourney','j')}<ol class="tl rv">${by('j').reverse().map(([i,t],n)=>`<li class="rv" data-d="${n+1}"><h3>${esc(t.title)}</h3><div class="xmeta">${esc(t.date||'')}</div><p>${esc(t.text)}</p></li>`).join('')}</ol></section>
  <section class="xsec" id="xskills">${head('xskills','s')}<div class="xgrid">${by('s').map(([i,t],n)=>`<article class="xcard rv" data-d="${n}" style="--c:${C('s')}"><div class="xcat"><i></i>Skills line</div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>${tags(t)}</article>`).join('')}</div></section>
  <section class="xsec" id="xactivity">${head('xactivity','s')}<div class="xgrid xact">${D.activity.map(([a,b,c],n)=>`<article class="xcard rv" data-d="${n}" style="--c:${C('s')}"><div class="xcat"><span class="xlive"></span>${esc(a)}</div><h3>${esc(b)}</h3><div class="xmeta">${esc(c)}</div></article>`).join('')}</div></section>
  ${D.reviews.length?`<section class="xsec" id="xreviews">${head('xreviews','p')}<div class="xgrid">${D.reviews.map(([q,n,w],k)=>`<figure class="xcard rv" data-d="${k}" style="margin:0;--c:${C('p')}"><p>“${esc(q)}”</p><figcaption class="xmeta">${esc(n)} · ${esc(w)}</figcaption></figure>`).join('')}</div></section>`:''}
  <section class="xsec" id="xcontact">${head('xcontact','j')}<div class="xcontact"><div class="rv"><p>${esc(D.contactText||D.st.contact.text)}</p><p class="xmail">${esc(D.email)}</p><div class="xrow">${D.links.map(([n,u])=>`<a class="xbtn" href="${u}">${esc(n)} <span class="xar">↗</span></a>`).join('')}</div></div>
  <form class="xform rv" data-d="1" id="xf" novalidate><input id="xn" placeholder="Your name" aria-label="Your name"><input id="xe" type="email" placeholder="Your email" aria-label="Your email"><textarea id="xm" rows="4" placeholder="Message" aria-label="Message"></textarea><button class="xbtn pri">Send message <span class="xar">→</span></button><div class="xmeta" id="xfn"></div></form></div></section>
  <footer class="xfoot"><div class="xrail">${rail}</div><div class="xfrow"><span>Sample content, swap in your own · Activity figures go live from GitHub and LeetCode in the full build.</span><button class="xlinkbtn" id="xback2">Ride the scenic route ↗</button></div></footer>
  </div>`;
  const X=$('xw');
  $('xback').onclick=()=>setExpress(false);$('xback2').onclick=()=>setExpress(false);$('xnight').onclick=()=>setNight(!S.night);
  $('xf').onsubmit=e=>{e.preventDefault();sendForm('xn','xe','xm','xfn')};
  X.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.to)?.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'}));
  const countUp=b=>{const t=+b.dataset.n,suf=b.dataset.s||'';if(RM)return;const s0=performance.now();b.textContent='0'+suf;const f=now=>{const p=Math.min(1,(now-s0)/1000);b.textContent=Math.round(t*(1-(1-p)**3))+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target;setTimeout(()=>el.classList.add('in'),(+el.dataset.d||0)*90);if(el.matches('.xstats'))el.querySelectorAll('b[data-n]').forEach(countUp)}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});
  X.querySelectorAll('.rv').forEach(el=>io.observe(el));
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)X.querySelectorAll('.xnav button').forEach(b=>b.classList.toggle('on',b.dataset.to===e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
  X.querySelectorAll('.xsec').forEach(sec=>spy.observe(sec));
  const fx=$('xfx');if(fx&&!fx.innerHTML){let o='';
    const sc=SEASON_COLS[SEASON];
    if(SEASON==='snow'||SEASON==='petals'||SEASON==='leaves'){const n=SEASON==='snow'?55:36;for(let i=0;i<n;i++){const sz=4+(i*7)%7,du=12+(i*11)%13;o+=`<i class="xsnow" style="left:${(i*137)%100}%;--y:${(i*53)%100}%;--dx:${((i*29)%60)-30}px;width:${sz}px;height:${sz}px;animation-duration:${du}s;animation-delay:-${((i*2.3)%du).toFixed(1)}s${SEASON==='snow'?'':`;background:${sc[i%sc.length]};border-radius:${SEASON==='leaves'?'2px':'50% 0'}`}"></i>`}}
    else if(SEASON==='rain'){for(let i=0;i<60;i++){o+=`<i class="xrain" style="left:${(i*137)%110}%;animation-duration:${(.8+(i%5)*.15).toFixed(2)}s;animation-delay:-${((i*.31)%1.4).toFixed(2)}s"></i>`}}
    else if(SEASON==='fireflies'){for(let i=0;i<22;i++){o+=`<i class="xbokeh xfly" style="left:${(i*61)%96}%;top:${(i*37)%92}%;width:12px;height:12px;background:${sc[0]};--dx:${((i*53)%120)-60}px;--dy:${((i*41)%90)-45}px;animation-delay:-${(i*.7)%3.5}s,-${i%9}s"></i>`}}
    if(LIGHTS){const c=['#ffd23f','#e04848','#2fae5c','#3a7bd5','#f08a24','#7d5cf0'];for(let i=0;i<16;i++){const sz=30+(i*17)%44;o+=`<i class="xbokeh" style="left:${(i*61)%96}%;top:${i<10?(i*7)%16:30+(i*23)%60}%;width:${sz}px;height:${sz}px;background:${c[i%6]};animation-delay:-${(i*.7)%3.5}s"></i>`}}
    fx.innerHTML=o}
}

/* ======= Easter egg: all coins ======= */
const CT={};let roundT=0;
function restoreCoin(i){S.got=S.got.filter(x=>x!==i);const el=document.querySelector(`.coin[data-c="${i}"]`);if(!el)return;el.classList.remove('got');el.classList.add('back');el.setAttribute('tabindex','0');setTimeout(()=>el.classList.remove('back'),600)}
function respawnCoin(i,ms){clearTimeout(CT[i]);CT[i]=setTimeout(()=>{if(S.got.length<11&&S.got.includes(i)){restoreCoin(i);beep(1568,.05)}},ms)}
function newRound(){Object.keys(CT).forEach(k=>clearTimeout(CT[k]));S.round=(S.round||1)+1;[...S.got].forEach(restoreCoin);S.got=[];beep(784,.08);setTimeout(()=>beep(1175,.12),100);toast('Round '+S.round+'! Fresh coins have arrived on the line.')}
function celebrate(){
  const first=!S.egg;if(first){S.egg=true;S.score+=1000}else S.score+=500;
  const tr=$('train');tr.classList.add('gold');tr.innerHTML=train();place(...pt(S.at));
  hud();toast(first?'All 11 coins! +1000 · your train is now a bullet train. New coins arrive soon.':'Round '+(S.round||1)+' cleared! +500 · more coins on the way.');boom();
  clearTimeout(roundT);roundT=setTimeout(newRound,8000)}
function boom(){
  const cols=['#ffd23f','#e04848','#3a7bd5','#2fae5c','#f08a24','#ffffff','#8a5cd8'];
  [[300,150,0],[620,110,250],[900,170,500],[460,230,750],[1040,110,1000],[200,260,1250]].forEach(([x,y,dl])=>setTimeout(()=>{
    let h='<g class="fx">';for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=60+(i%3)*18;h+=`<rect class="fw" x="${x-4}" y="${y-4}" width="8" height="8" fill="${cols[(i+dl/250)%cols.length]}" style="--dx:${(Math.cos(a)*r).toFixed(0)}px;--dy:${(Math.sin(a)*r).toFixed(0)}px"/>`}
    h+='</g>';$('map').insertAdjacentHTML('beforeend',h);const g=$('map').lastElementChild;beep(400+dl/2,.12);setTimeout(()=>g.remove(),1200)},dl));
}

/* ======= Cursor parallax ======= */
let mx=0,my=0,px=0,py=0,praf=0;
function par(){px+=(mx-px)*.1;py+=(my-py)*.1;
  [['pStars',8],['pSky',16],['pClouds',30],['pSnow',20]].forEach(([id,k])=>{const g=$(id);if(g)g.setAttribute('transform',`translate(${(-px*k).toFixed(1)} ${(-py*k*.6).toFixed(1)})`)});
  praf=Math.abs(mx-px)+Math.abs(my-py)>.002?requestAnimationFrame(par):0}
if(!RM){const sc=document.querySelector('.scene');
  sc.addEventListener('pointermove',e=>{const r=$('map').getBoundingClientRect();mx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));my=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));if(!praf)praf=requestAnimationFrame(par)});
  sc.addEventListener('pointerleave',()=>{mx=my=0;if(!praf)praf=requestAnimationFrame(par)})}

/* ======= Arcade: Metro Dash ======= */
const G={on:false,raf:0,hi:0};
try{G.hi=+localStorage.getItem('zmArcade')||0}catch(e){}
function resetGame(){Object.assign(G,{y:0,vy:0,obs:[],t:0,sc:0,spd:4,next:50})}
function openGame(){G.prev=document.activeElement;$('arc').hidden=false;resetGame();G.on=false;$('arcGo').textContent='Start';drawGame('PRESS START');$('arcGo').focus();beep(660,.08)}
function closeGame(){G.on=false;cancelAnimationFrame(G.raf);$('arc').hidden=true;G.prev?.focus?.()}
function startGame(){resetGame();G.on=true;$('arcGo').textContent='Restart';$('arcN').textContent='Space, ↑ or tap to jump. High score: '+G.hi;let last=performance.now();cancelAnimationFrame(G.raf);
  const loop=now=>{if(!G.on)return;const k=Math.min(3,(now-last)/16.67);last=now;stepGame(k);if(G.on){drawGame();G.raf=requestAnimationFrame(loop)}};G.raf=requestAnimationFrame(loop)}
function jump(){if(!G.on){startGame();return}if(G.y===0){G.vy=10.5;beep(660,.05)}}
function stepGame(k){G.vy-=.55*k;G.y=Math.max(0,G.y+G.vy*k);if(G.y===0&&G.vy<0)G.vy=0;G.t+=k;G.spd=4+G.t/700;G.next-=k;
  if(G.next<=0){const r=Math.random();if(r<.3)G.obs.push({x:480,c:1,y:84+Math.floor(Math.random()*3)*14});else G.obs.push({x:480,w:r<.75?16:32});G.next=45+Math.random()*55-Math.min(20,G.t/200)}
  G.obs.forEach(o=>o.x-=G.spd*k);G.obs=G.obs.filter(o=>o.x>-40&&!o.gone);
  const top=146-G.y,bot=170-G.y;
  for(const o of G.obs){if(o.c){if(o.x<90&&o.x+12>40&&bot>o.y&&top<o.y+12){o.gone=1;G.sc+=10;beep(1319,.06)}}
    else if(o.x<86&&o.x+o.w>46&&G.y<20){over();return}}
  G.score=Math.floor(G.t/6)+G.sc}
function over(){G.on=false;beep(200,.25);const s=G.score||0;let m='Game over! Score '+s+'.';
  if(s>G.hi){G.hi=s;m+=' New high score!';try{localStorage.setItem('zmArcade',s)}catch(e){}}
  S.score+=s*10;hud();$('arcN').textContent=m+' +'+s*10+' points added to your 1UP.';drawGame('GAME OVER')}
function drawGame(msg){const c=$('arcC'),x=c.getContext('2d'),n=S.night;
  x.fillStyle=n?'#141a3a':'#7cc8ff';x.fillRect(0,0,480,200);
  if(n){x.fillStyle='#fff';[[40,30],[130,60],[220,20],[330,50],[420,28]].forEach(([a,b])=>x.fillRect(a,b,3,3))}
  x.fillStyle=n?'#5a3420':'#c8743a';x.fillRect(0,170,480,30);x.fillStyle=n?'#2a7a2a':'#4cbb3c';x.fillRect(0,170,480,5);
  x.fillStyle=n?'#3e2216':'#9a5226';for(let i=0;i<12;i++)x.fillRect(((i*46-(G.t*G.spd||0))%480+480)%480,182+(i%3)*5,8,5);
  const ty=146-G.y;x.fillStyle='#1b1b2f';x.fillRect(38,ty-2,54,24);x.fillStyle=S.egg?'#f4f6fb':'#e8ecf2';x.fillRect(40,ty,50,20);if(S.egg){x.fillStyle='#1b1b2f';x.fillRect(92,ty+3,6,19);x.fillRect(98,ty+8,5,14);x.fillStyle='#f4f6fb';x.fillRect(90,ty+5,6,15);x.fillRect(96,ty+10,4,10)}
  x.fillStyle=S.egg?'#2b6fd6':'#e04848';x.fillRect(40,ty+12,S.egg?58:50,3);x.fillStyle=n?'#ffe27a':'#2b4a8a';[44,58,72].forEach(a=>x.fillRect(a,ty+3,10,7));
  x.fillStyle='#1b1b2f';x.fillRect(46,ty+20,10,4);x.fillRect(74,ty+20,10,4);x.fillStyle='#ffd23f';x.fillRect(90,ty+8,4,4);
  for(const o of G.obs){if(o.c){x.fillStyle='#1b1b2f';x.fillRect(o.x,o.y,12,12);x.fillStyle='#f8c838';x.fillRect(o.x+2,o.y+2,8,8);x.fillStyle='#fff1a8';x.fillRect(o.x+4,o.y+3,2,6)}
    else for(let p=0;p<o.w;p+=16){const cx=o.x+p;x.fillStyle='#f08a24';x.fillRect(cx+6,150,4,4);x.fillRect(cx+4,154,8,4);x.fillRect(cx+2,160,12,4);x.fillRect(cx,164,16,4);x.fillStyle='#fff';x.fillRect(cx+3,158,10,2);x.fillStyle='#1b1b2f';x.fillRect(cx,168,16,2)}}
  x.fillStyle=n?'#f4f1ff':'#1b1b2f';x.font='12px "Press Start 2P", monospace';x.textAlign='right';x.fillText(String(G.score||0).padStart(5,'0'),470,22);x.textAlign='left';x.fillText('HI '+String(G.hi).padStart(5,'0'),10,22);
  if(msg){x.textAlign='center';x.font='16px "Press Start 2P", monospace';x.fillText(msg,240,100)}}
$('arcGo').onclick=startGame;$('arcX').onclick=closeGame;
$('arcC').addEventListener('pointerdown',e=>{e.preventDefault();jump()});
$('arc').addEventListener('click',e=>{if(e.target===$('arc'))closeGame()});
document.addEventListener('keydown',e=>{if($('arc').hidden)return;if(e.key==='Escape')closeGame();else if((e.key===' '||e.key==='ArrowUp')&&e.target!==$('arcX')){e.preventDefault();jump()}});

/* ======= Events ======= */
function act(e){const st=e.target.closest('.st'),cn=e.target.closest('.coin'),qb=e.target.closest('.qb');
  if(st)go(st.dataset.id);
  else if(cn){const i=+cn.dataset.c;if(S.got.includes(i))return;S.got.push(i);S.coins++;S.score+=200;cn.classList.add('got');cn.setAttribute('tabindex','-1');beep(988,.07);setTimeout(()=>beep(1319,.2),80);hud();if(S.got.length>=11)celebrate();else respawnCoin(i,40000)}
  else if(e.target.closest('.arcade'))openGame()
  else if(e.target.closest('.brief'))askResume()
  else if(e.target.closest('.ico'))iconEgg(e.target.closest('.ico'))
  else if(e.target.closest('#train')){const h=$('th');h.classList.remove('hop');void h.getBBox();h.classList.add('hop');S.honk=(S.honk||0)+1;beep(330,.15);setTimeout(()=>beep(262,.2),160);if(S.honk===1){S.score+=150;hud()}toast(S.honk%5===0?'The driver politely asks you to stop poking the train.':'Choo choo! All aboard.')}
  else if(e.target.closest('#sun,#moon')){setNight(!S.night);beep(S.night?440:880,.12);toast(S.night?'You switched off the sun. Night service begins.':'Good morning! Day service resumes.')}
  else if(e.target.closest('.brick')){const bk=e.target.closest('.brick');bk.classList.remove('bump');void bk.getBBox();bk.classList.add('bump');beep(200,.06);const i=+bk.dataset.b;S.bk=S.bk||[];if(!S.bk.includes(i)){S.bk.push(i);S.score+=50;hud();if(S.bk.length===3){S.score+=500;hud();toast('All three bricks bumped! +500. You really do read every pixel.')}}}
  else if(qb){qb.classList.remove('bump');void qb.getBBox();qb.classList.add('bump');if(!S.q){S.q=1;S.score+=500;hud()}beep(660,.1);toast('Fun fact: '+D.facts[Math.floor(Math.random()*D.facts.length)])}}
$('map').addEventListener('click',act);
$('map').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCard();closePlanner();closeM();stopTour()}});
$('veil').onclick=()=>closeCard();
$('nightBtn').onclick=()=>setNight(!S.night);
$('stage').onclick=()=>{beep(220,.12);toast('Stage 1-2 is locked. It opens when the next project ships.')};
const KC=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let kp=0;
document.addEventListener('keydown',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;kp=k===KC[kp]?kp+1:(k===KC[0]?1:0);if(kp===KC.length){kp=0;if(S.express)return;boom();if(!S.kon){S.kon=1;S.score+=3000;hud()}toast('Konami code! +30 lives… well, +3000 points.')}});
try{console.log('%cZych Metro','font:16px monospace;color:#ffcf4a;background:#1b1b2f;padding:4px 8px','\nPeeking under the hood? You\'re my kind of person. Say hi at '+D.email)}catch(e){}
$('soundBtn').onclick=toggleSound;
$('expBtn').onclick=()=>setExpress(true);
document.querySelector('.linesel').onclick=e=>{const b=e.target.closest('button');if(b)focusLine(b.dataset.k===S.focus?'':b.dataset.k)};
$('chipGo').onclick=()=>setExpress(true);
$('chipX').onclick=()=>{$('chip').hidden=true};
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='express'){setExpress(true);return}if(S.express)setExpress(false);if(BYSLUG[h]&&BYSLUG[h]!==S.at)go(BYSLUG[h])});
setInterval(()=>{if(S.express)return;T--;if(T<=0){T=300;toast("Time's up! Short on time? Try the Express line.");if(!S.express)$('chip').hidden=false}hud()},1000);


/* ======= Icons ======= */
const pix=(d,c)=>`<svg viewBox="0 0 8 8" width="22" height="22" aria-hidden="true" shape-rendering="crispEdges"><path d="${d}" fill="${c}"/></svg>`;
const ICON={moon:pix('M3 0h3v1H3zM2 1h2v1H2zM1 2h2v4H1zM2 6h2v1H2zM3 7h3v1H3zM6 6h1v1H6z','#3b3f8f'),sun:pix('M3 0h2v1H3zM3 7h2v1H3zM0 3h1v2H0zM7 3h1v2H7zM2 2h4v4H2zM1 1h1v1H1zM6 1h1v1H6zM1 6h1v1H1zM6 6h1v1H6z','#e09a00'),
  son:pix('M0 3h2v2H0zM2 2h1v4H2zM3 1h1v6H3zM5 2h1v1H5zM6 3h1v2H6zM5 5h1v1H5z','#1b1b2f'),soff:pix('M0 3h2v2H0zM2 2h1v4H2zM3 1h1v6H3zM5 2h1v1H5zM7 2h1v1H7zM6 3h1v2H6zM5 5h1v1H5zM7 5h1v1H7z','#8a8f9c')};
function setSoundUI(){const b=$('soundBtn');b.innerHTML=S.sound?ICON.son:ICON.soff;b.setAttribute('aria-pressed',S.sound);b.setAttribute('aria-label',S.sound?'Sound on':'Sound off')}
function toggleSound(){S.sound=!S.sound;setSoundUI();beep(880,.08);save()}

/* ======= Station links ======= */
const slug=id=>(D.st[id].slug||D.st[id].name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const BYSLUG={};for(const id in D.st)BYSLUG[slug(id)]=id;
function setHash(h){if(S.express)return;try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(e){}}
function share(id){const h=slug(id);let framed=true;try{framed=window.top!==window.self}catch(e){}
  if(!framed&&navigator.clipboard){navigator.clipboard.writeText(location.href).then(()=>toast('Link copied! It opens straight at '+D.st[id].name+'.'),()=>toast('Copy the link from your address bar: it ends in #'+h))}
  else toast('This stop has its own link: add #'+h+' to the end of the site address.')}

/* ======= Journey planner (search) ======= */
const TAGS=[...new Set(Object.values(D.st).flatMap(t=>t.tags||[]))].sort((a,b)=>a.localeCompare(b));
function openPlanner(){closeCard(true);stopTour();closeM();$('planner').hidden=false;$('q').value='';runQ('');$('q').focus()}
function closePlanner(){if($('planner').hidden)return;$('planner').hidden=true;$('map').classList.remove('search');document.querySelectorAll('#map .hit').forEach(e=>e.classList.remove('hit'))}
function runQ(raw){const q=raw.trim().toLowerCase();
  const ids=q?Object.keys(D.st).filter(id=>{const t=D.st[id];return [t.name,t.title,t.text,...(t.tags||[])].join(' ').toLowerCase().includes(q)}):[];
  $('map').classList.toggle('search',!!q);
  document.querySelectorAll('#map [data-sid]').forEach(e=>e.classList.toggle('hit',ids.includes(e.dataset.sid)));
  $('pltags').innerHTML=q?'':TAGS.map(t=>`<button data-t="${esc(t)}">${esc(t)}</button>`).join('');
  $('plres').innerHTML=!q?'':ids.length?ids.map(id=>{const t=D.st[id];return `<li><button data-r="${id}"><i style="background:${D.lines[t.line][1]}"></i><span><b>${esc(t.name)}</b> · ${esc(t.title)}</span><small>${esc(D.lines[t.line][0])}</small></button></li>`}).join(''):`<li class="note">No stops match “${esc(raw.trim())}”. Try a skill like React or Python.</li>`}
$('findBtn').onclick=openPlanner;$('plX').onclick=closePlanner;
$('q').addEventListener('input',e=>runQ(e.target.value));
$('q').addEventListener('keydown',e=>{if(e.key==='Enter'){const b=$('plres').querySelector('[data-r]');if(b)b.click()}});
$('pltags').onclick=e=>{const b=e.target.closest('[data-t]');if(b){$('q').value=b.dataset.t;runQ(b.dataset.t);$('q').focus()}};
$('plres').onclick=e=>{const b=e.target.closest('[data-r]');if(b){const id=b.dataset.r;closePlanner();go(id)}};

/* ======= Auto-ride tour ======= */
const TOUR=['p1','hack','soon','c12','club','intern','py','ui','web','contact'];let tourI=0,tourT=0;
function updPill(){$('tourpill').innerHTML=`<span>Tour · stop ${tourI+1} of ${TOUR.length}</span><button class="pxbtn" id="tourStop">Stop</button>`;$('tourStop').onclick=()=>stopTour()}
function startTour(){closePlanner();closeM();S.touring=true;tourI=0;$('tourBtn').textContent='Stop the tour';$('tourpill').hidden=false;updPill();go(TOUR[0])}
function stopTour(msg){if(!S.touring)return;S.touring=false;clearTimeout(tourT);$('tourpill').hidden=true;$('tourBtn').textContent='Take the tour';if(msg)toast(msg)}
function tourNext(id){if(!S.touring||TOUR[tourI]!==id)return;clearTimeout(tourT);tourT=setTimeout(()=>{if(!S.touring)return;tourI++;if(tourI>=TOUR.length){stopTour('Tour complete! That was the whole network.');return}updPill();go(TOUR[tourI])},RM?7000:5500)}
$('tourBtn').onclick=()=>S.touring?stopTour():startTour();
document.querySelector('.mapwrap').addEventListener('pointerdown',e=>{if(S.touring&&e.isTrusted&&!e.target.closest('#tourpill'))stopTour()},true);

/* ======= Modals: passport, boarding pass, shortcuts ======= */
/* ======= Station icon easter eggs ======= */
const IL={arcade:'Play the arcade game',brief:'Open my résumé',snake:'Play Snake',palette:'Splash some paint',floppy:'Save the game',trophy:'Celebrate the hackathon',cap:'Toss the graduation cap',laptop:'Run some code',window:'Open dev tools',cone:'Poke the traffic cone'};
const SN={iv:0,hi:0};try{SN.hi=+localStorage.getItem('zmSnake')||0}catch(e){}
const FXL=document.createElement('div');FXL.className='fxl';FXL.setAttribute('aria-hidden','true');document.body.appendChild(FXL);
function replay(el,c){el.classList.remove(c);void el.getBBox();el.classList.add(c)}
function iconEgg(el){const k=['snake','palette','floppy','trophy','cap','laptop','window','cone'].find(c=>el.classList.contains(c));if(!k)return;
  S.eggs=S.eggs||[];if(!S.eggs.includes(k)){S.eggs.push(k);S.score+=100;hud()}
  ({snake:openSnake,palette:paint,floppy:saveGame,trophy:()=>confetti(el),cap:()=>{replay(el,'toss');beep(880,.08);setTimeout(()=>beep(1320,.1),450);toast('Class of 2024! Hat toss achievement unlocked.')},
    laptop:terminal,window:inspect,cone:()=>{replay(el,'fall');beep(180,.12);toast('Careful! Track under construction. Opening 2027.')}})[k]()}
function paint(){const cols=['#e04848','#3a7bd5','#ffd23f','#2fae5c','#8a5cd8','#f08a24'];let h='';
  for(let i=0;i<6;i++){const sz=150+Math.random()*190,c=cols[i],x=Math.random()*(innerWidth-sz*.6)-sz*.2,y=Math.random()*(innerHeight-sz*.8)-sz*.1;let sat='';
    for(let j=0;j<7;j++){const a=j/7*6.283+Math.random(),d=40+Math.random()*14;sat+=`<circle cx="${(Math.cos(a)*d).toFixed(0)}" cy="${(Math.sin(a)*d).toFixed(0)}" r="${3+Math.random()*7}"/>`}
    h+=`<svg class="splat" style="left:${x}px;top:${y}px;width:${sz}px;animation-delay:${i*90}ms" viewBox="-60 -60 120 150" fill="${c}"><circle r="33"/>${sat}${[-18,2,20].map((dx,k)=>`<rect class="drip" x="${dx-4}" y="20" width="8" height="${35+k*18}" rx="4" style="animation-delay:${i*90}ms"/>`).join('')}</svg>`}
  const g=document.createElement('div');g.innerHTML=h;FXL.appendChild(g);beep(300,.06);setTimeout(()=>beep(220,.08),120);setTimeout(()=>g.remove(),RM?900:2400);toast('Splat! Every good UI starts with a messy first draft.')}
function saveGame(){let n=0;const iv=setInterval(()=>{n++;toast('Saving… ['+'■'.repeat(n)+'□'.repeat(5-n)+']');beep(500+n*80,.04);if(n>=5){clearInterval(iv);setTimeout(()=>{toast('Game saved! Stored safely on a 1.44 MB floppy.');beep(1047,.12)},250)}},200)}
function confetti(el){if(RM){toast('Hackathon memories: 24 hours, 6 pizzas, 1 working demo.');return}const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top,cols=['#ffd23f','#e04848','#3a7bd5','#2fae5c','#f08a24','#fff'];let h='';
  for(let i=0;i<48;i++)h+=`<i class="conf" style="left:${cx}px;top:${cy}px;background:${cols[i%6]};--dx:${((Math.random()-.5)*360).toFixed(0)}px;--up:${(-60-Math.random()*120).toFixed(0)}px;animation-delay:${(Math.random()*.15).toFixed(2)}s"></i>`;
  const g=document.createElement('div');g.innerHTML=h;FXL.appendChild(g);replay(el,'wig');beep(784,.08);setTimeout(()=>beep(1047,.08),90);setTimeout(()=>beep(1568,.15),180);setTimeout(()=>g.remove(),2000);toast('Hackathon memories: 24 hours, 6 pizzas, 1 working demo.')}
let termT=0;function terminal(){document.querySelector('.term')?.remove();clearTimeout(termT);const t=document.createElement('div');t.className='term';t.setAttribute('role','status');document.body.appendChild(t);
  const lines=['> npm run dream','compiling ideas…','✓ built with 0 errors (rare)'],full=lines.join('\n');let i=0;
  const iv=setInterval(()=>{i+=RM?full.length:2;t.textContent=full.slice(0,i)+(i<full.length?'▌':'');if(i%6===0)beep(1200,.01);if(i>=full.length){clearInterval(iv);termT=setTimeout(()=>{t.style.opacity=0;setTimeout(()=>t.remove(),400)},2200)}},30)}
let devT=0;function inspect(){const w=document.querySelector('.mapwrap');w.classList.add('devmode');clearTimeout(devT);devT=setTimeout(()=>w.classList.remove('devmode'),3000);beep(660,.06);toast('Inspect mode: 11 stations, 3 lines, 0 bugs (today).')}
/* Snake */
function openSnake(){openM('Snake',`<canvas id="snC" width="320" height="320"></canvas><p class="note" id="snN">Arrow keys or WASD to steer. Eat the coins, don't bite your tail. High score: ${SN.hi}</p>
  <div class="cact" style="justify-content:center"><button class="pxbtn express-btn" id="snGo">Start</button></div>
  <div class="dpad"><span></span><button class="pxbtn" data-d="0,-1" aria-label="Up">▲</button><span></span><button class="pxbtn" data-d="-1,0" aria-label="Left">◀</button><button class="pxbtn" data-d="0,1" aria-label="Down">▼</button><button class="pxbtn" data-d="1,0" aria-label="Right">▶</button></div>`);
  resetSnake();drawSnake('PRESS START');$('snGo').onclick=startSnake;$('snGo').focus();
  $('mdlB').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const [x,y]=b.dataset.d.split(',').map(Number);if(!SN.iv)startSnake();else setDir(x,y)});
  let sx=0,sy=0;$('snC').addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;if(!SN.iv)startSnake()});
  $('snC').addEventListener('pointerup',e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;Math.abs(dx)>Math.abs(dy)?setDir(Math.sign(dx),0):setDir(0,Math.sign(dy))})}
function resetSnake(){Object.assign(SN,{body:[{x:8,y:8},{x:7,y:8},{x:6,y:8}],dir:{x:1,y:0},nd:{x:1,y:0},sc:0,spd:130});placeFood()}
function placeFood(){let f;do{f={x:Math.floor(Math.random()*16),y:Math.floor(Math.random()*16)}}while(SN.body.some(b=>b.x===f.x&&b.y===f.y));SN.food=f}
function setDir(x,y){if(x===-SN.dir.x&&y===-SN.dir.y)return;SN.nd={x,y}}
function startSnake(){clearInterval(SN.iv);resetSnake();$('snGo').textContent='Restart';$('snN').textContent='Arrow keys or WASD to steer. High score: '+SN.hi;SN.iv=setInterval(tickSnake,SN.spd);beep(660,.06)}
function tickSnake(){SN.dir=SN.nd;const h={x:SN.body[0].x+SN.dir.x,y:SN.body[0].y+SN.dir.y};
  if(h.x<0||h.y<0||h.x>15||h.y>15||SN.body.some(b=>b.x===h.x&&b.y===h.y)){overSnake();return}
  SN.body.unshift(h);if(h.x===SN.food.x&&h.y===SN.food.y){SN.sc++;beep(988,.05);placeFood();if(SN.sc%5===0&&SN.spd>70){SN.spd-=12;clearInterval(SN.iv);SN.iv=setInterval(tickSnake,SN.spd)}}else SN.body.pop();drawSnake()}
function overSnake(){clearInterval(SN.iv);SN.iv=0;beep(200,.25);let m='Game over! You ate '+SN.sc+' coin'+(SN.sc===1?'':'s')+'.';if(SN.sc>SN.hi){SN.hi=SN.sc;m+=' New high score!';try{localStorage.setItem('zmSnake',SN.sc)}catch(e){}}
  S.score+=SN.sc*50;hud();$('snN').textContent=m+' +'+SN.sc*50+' points added to your 1UP.';drawSnake('GAME OVER')}
function drawSnake(msg){const c=$('snC');if(!c)return;const x=c.getContext('2d');x.fillStyle='#9bbc0f';x.fillRect(0,0,320,320);x.fillStyle='#8bac0f';for(let i=0;i<16;i++)for(let j=0;j<16;j++)if((i+j)%2)x.fillRect(i*20,j*20,20,20);
  x.fillStyle='#0f380f';x.fillRect(SN.food.x*20+4,SN.food.y*20+4,12,12);x.fillStyle='#f8c838';x.fillRect(SN.food.x*20+6,SN.food.y*20+6,8,8);
  SN.body.forEach((b,i)=>{x.fillStyle=i?'#306230':'#0f380f';x.fillRect(b.x*20+1,b.y*20+1,18,18)});
  const hd=SN.body[0];x.fillStyle='#9bbc0f';x.fillRect(hd.x*20+5+SN.dir.x*4,hd.y*20+5+SN.dir.y*4,4,4);x.fillRect(hd.x*20+11+SN.dir.x*4,hd.y*20+11+SN.dir.y*4,4,4);
  x.fillStyle='#0f380f';x.font='12px "Press Start 2P", monospace';x.textAlign='left';x.fillText('SCORE '+SN.sc,8,16);x.textAlign='right';x.fillText('HI '+SN.hi,312,16);
  if(msg){x.textAlign='center';x.font='16px "Press Start 2P", monospace';x.fillText(msg,160,166)}}
document.addEventListener('keydown',e=>{if(!SN.iv||$('mdl').hidden)return;const k=e.key.length===1?e.key.toLowerCase():e.key;const m={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[k];if(!m)return;e.preventDefault();e.stopImmediatePropagation();setDir(...m)},true);

function openM(title,html){closeCard(true);closePlanner();$('mdlT').textContent=title;$('mdlB').innerHTML=html;$('mdl').hidden=false;$('mdlX').focus()}
function closeM(){if(SN.iv){clearInterval(SN.iv);SN.iv=0}if(!$('mdl').hidden)$('mdl').hidden=true}
$('mdlX').onclick=closeM;$('mdl').addEventListener('click',e=>{if(e.target===$('mdl'))closeM()});
const TOT=()=>Object.keys(D.st).length;
function stamped(id){const n=S.visited.length;if(n===TOT()){S.score+=2000;hud();boom();toast('Passport complete! +2000 · your boarding pass is unlocked.')}else toast('Stamp collected: '+D.st[id].name+' · '+n+'/'+TOT())}
function openPassport(){const n=S.visited.length,ids=Object.keys(D.st);
  openM('Your passport',`<p>${n} of ${TOT()} stops stamped. ${n===TOT()?'Every stop visited. Nice riding!':'Visit every station to fill it up.'}</p>
  <div class="stamps">${ids.map((id,i)=>{const t=D.st[id],ok=S.visited.includes(id);return `<button class="stamp${ok?'':' no'}" data-s="${id}" style="--c:${D.lines[t.line][1]};--r:${(i*37)%15-7}deg" aria-label="${ok?'Stamped':'Not visited yet'}: ${esc(t.name)}">${ok?esc(t.name):'?'}<small>${ok?esc(D.lines[t.line][0]):esc(t.name)}</small></button>`}).join('')}</div>
  <div class="cact"><button class="pxbtn express-btn" id="toPass">${n===TOT()?'Open your boarding pass':'Preview the boarding pass'}</button></div>`);
  $('mdlB').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{closeM();go(b.dataset.s)});$('toPass').onclick=openPass}
function openPass(){const sk=Object.values(D.st).filter(t=>t.line==='s').map(t=>t.name).join(' · ');let x=0,bars='';
  [...(D.name+D.email)].forEach((ch,i)=>{const w=1+ch.charCodeAt(0)%3;bars+=`<rect x="${x}" y="0" width="${w}" height="40" fill="#1b1b2f"/>`;x+=w+1+(i%2)});
  openM('Boarding pass',`<div class="pass"><div class="passh">Zych Metro · boarding pass</div>
  <div class="pf"><div><span>Passenger</span><b>${esc(D.name)}</b></div><div><span>Class</span><b>Scenic &amp; Express</b></div><div><span>From</span><b>${esc(D.st.c12.name)}</b></div><div><span>To</span><b>Your team</b></div><div style="grid-column:1/-1"><span>Route</span><b>${esc(sk)}</b></div><div style="grid-column:1/-1"><span>Role</span><b>${esc(D.role)}</b></div></div>
  <div class="pstub"><div><span style="font:600 14px var(--pf);color:#5a5f73">Gate</span><br><b style="font:800 22px var(--rd)">Contact</b></div><svg viewBox="0 0 ${x} 40" width="100%" height="46" preserveAspectRatio="none" aria-hidden="true">${bars}</svg><a class="pxbtn express-btn" href="${D.resume}">Download résumé</a></div></div>
  <p class="note">Tip: open Express mode and print the page for a one-page résumé.</p>`)}
function openKeys(){openM('Keyboard shortcuts',`<dl class="keys">${[['/','Search stops'],['T','Start or stop the tour'],['P','Open your passport'],['N','Day or night'],['M','Sound on or off'],['E','Express mode'],['?','This list'],['Esc','Close whatever is open']].map(([k,v])=>`<dt><kbd>${k}</kbd></dt><dd>${v}</dd>`).join('')}</dl><p class="note">There might be one more secret code. Old gamers will know it.</p>`)}
$('passBtn').onclick=openPassport;$('keysBtn').onclick=openKeys;
document.addEventListener('keydown',e=>{const tg=e.target;if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||!$('arc').hidden)return;
  const k=e.key;if(k==='/'){e.preventDefault();if(!S.express)openPlanner()}else if(k==='?'){openKeys()}else if(k==='n')setNight(!S.night);else if(k==='m')toggleSound();else if(k==='e')setExpress(!S.express);
  else if(S.express)return;else if(k==='t')S.touring?stopTour():startTour();else if(k==='p')openPassport()});

/* ======= Ticker, departures board, reviews ======= */
$('tk').innerHTML=[...D.ticker,...D.ticker].map(t=>`<span>▸ ${esc(t)}</span>`).join('');
$('board').innerHTML=`<div class="brow h" role="row"><span role="columnheader">Destination</span><span role="columnheader">Details</span><span role="columnheader">Status</span></div>`+D.activity.map(([a,b,c])=>`<div class="brow" role="row"><span class="cell" role="cell" data-t="${esc(a)}"></span><span class="cell v" role="cell" data-t="${esc(b)}"></span><span class="cell s" role="cell" data-t="${esc(c)}"></span></div>`).join('');
function flap(el){const t=el.dataset.t,A='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';if(RM){el.textContent=t;return}let f=0;const n=Math.min(t.length,18)+6;
  const iv=setInterval(()=>{f++;const done=Math.floor(f/n*t.length);el.textContent=t.slice(0,done)+[...t.slice(done)].map(ch=>ch===' '?' ':A[Math.floor(Math.random()*A.length)]).join('');if(f>=n){clearInterval(iv);el.textContent=t}},50)}
document.querySelectorAll('#board .cell').forEach(c=>c.textContent=c.dataset.t);
const bo=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){bo.disconnect();document.querySelectorAll('#board .cell').forEach((c,i)=>setTimeout(()=>flap(c),i*70));beep(500,.05)}},{threshold:.3});bo.observe($('board'));
const tick=()=>{const d=new Date();$('clock').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};tick();setInterval(tick,15000);
if(D.reviews.length)$('revs').innerHTML=`<h2 style="margin-top:28px">Passenger reviews</h2><div class="revs">${D.reviews.map(([q,n,w])=>`<figure class="rev"><p>“${esc(q)}”</p><footer>${esc(n)} · ${esc(w)}</footer></figure>`).join('')}</div>`;

/* ======= Seasonal touches ======= */
/* Season comes from the month (D.seasons), or D.season to force one, or ?season=rain in the address bar to preview */
const MONTH=new Date().getMonth(),SEASON_Q=(()=>{try{return new URLSearchParams(location.search).get('season')}catch(e){return null}})();
const SEASON=SEASON_Q??D.season??(D.seasons||[])[MONTH]??'';
const LIGHTS=SEASON==='lights'||(SEASON_Q==null&&D.season==null&&(D.lightsMonths||[]).includes(MONTH+1));
if(SEASON)document.documentElement.classList.add('s-'+SEASON); /* seasonal grass/ground colours live in CSS (html.s-snow etc.) */
/* Seasonal trees (palette swaps of the tree sprite) and ground props: [sprite, x, y, scale] */
const TREE_PAL={snow:{G:'#2f7d44',L:'#f4f8ff'},petals:{G:'#ff9cc6',L:'#ffd6e6'},fireflies:{G:'#2f9a3a',L:'#7fd65a'},rain:{G:'#2c8a46',L:'#5fbf6f'},leaves:{G:'#e07a2a',L:'#f2b33d'}};
const DECOR={snow:[['snowpile',330,645,5],['snowpile',470,646,4],['snowman',905,628,4],['snowpile',990,645,5]],
  petals:[['tulips',420,638,4],['tulips',880,638,4],['tulips',985,638,4]],
  fireflies:[['tulips',430,638,4],['sunflower',880,630,4],['sunflower',920,626,4],['sunflower',990,630,4]],
  rain:[['puddle',420,658,5],['mushroom',870,638,4],['mushroom',898,642,3],['puddle',985,658,5]],
  leaves:[['leafpile',410,642,5],['pumpkin',900,640,4],['leafpile',985,642,5]]};
function groundDecor(){let o=(DECOR[SEASON]||[]).map(([n,x,y,s])=>spr(n,x,y,s)).join('');
  if(LIGHTS)o+=[340,480,800,1040].map(x=>`<g class="flick">${spr('diya',x,640,4)}</g>`).join('');
  return o?`<g aria-hidden="true" pointer-events="none">${o}</g>`:''}
const SEASON_COLS={snow:['#ffffff'],petals:['#ffb7d5','#ff8fbf','#ffd6e6'],leaves:['#e8742a','#d94a2b','#c8932f','#b5651d'],rain:['#9fc6ff'],fireflies:['#fff27a']};
function season(){const m=SEASON,c=SEASON_COLS[m],ry=i=>RM?(i*137)%600:0;let o='';
  if(m==='snow'){for(let i=0;i<30;i++){const x=(i*263)%1200,sz=i%3?3:5,du=10+(i*7)%9;o+=`<rect class="flake" x="${x}" y="${ry(i)}" width="${sz}" height="${sz}" fill="#fff" opacity=".5" style="animation-duration:${du}s;animation-delay:-${(i*1.3)%du}s"/>`}}
  else if(m==='petals'||m==='leaves'){for(let i=0;i<26;i++){const x=(i*263)%1200,lf=m==='leaves',du=12+(i*7)%10;o+=`<rect class="tumble" x="${x}" y="${ry(i)}" width="${lf?(i%2?7:6):5}" height="${lf?5:4}" fill="${c[i%c.length]}" style="--dx:${((i*53)%160)-80}px;--rot:${(i%2?1:-1)*(360+(i*97)%360)}deg;animation-duration:${du}s;animation-delay:-${((i*1.7)%du).toFixed(1)}s"/>`}}
  else if(m==='rain'&&!RM){for(let i=0;i<60;i++){const du=.7+((i*13)%6)/10;o+=`<rect class="drop" x="${(i*97)%1260}" y="0" width="2" height="16" fill="${c[0]}" opacity=".45" style="animation-duration:${du.toFixed(1)}s;animation-delay:-${((i*.37)%du).toFixed(2)}s"/>`}}
  else if(m==='fireflies'){for(let i=0;i<22;i++){const x=40+(i*271)%1120,y=180+(i*137)%440;o+=`<g class="ffly" style="--dx:${((i*61)%120)-60}px;--dy:${((i*43)%80)-40}px;animation-duration:${5+(i%5)}s,${(1.4+(i%4)*.4).toFixed(1)}s;animation-delay:-${i%5}s,-${((i*.3)%2).toFixed(1)}s"><rect x="${x-5}" y="${y-5}" width="15" height="15" fill="${c[0]}" opacity=".3"/><rect x="${x}" y="${y}" width="5" height="5" fill="${c[0]}"/></g>`}}
  if(LIGHTS){o+='<path d="M0 6 Q300 40 600 6 T1200 6" stroke="#1b1b2f" stroke-width="3" fill="none"/>';const c=['#ffd23f','#e04848','#2fae5c','#3a7bd5','#f08a24'];for(let i=0;i<24;i++){const x=25+i*48,y=6+34*Math.sin(Math.PI*((x%600)/600))*0.9;o+=`<rect class="bulb" x="${x-5}" y="${y}" width="10" height="12" fill="${c[i%5]}" stroke="#1b1b2f" stroke-width="2" style="animation-delay:${(i%3)*.4}s"/>`}}
  return o?`<g id="pSnow" pointer-events="none" aria-hidden="true">${o}</g>`:''}

/* Departures seasonal effect: particles fall (or fly) behind the board on a canvas, collect along its top edge, and react to the cursor.
   snow: piles up, cursor brushes it off · petals/leaves: tumble, pile up, cursor kicks them · rain: streaks, puddle + splashes, cursor is an umbrella · fireflies: wander and glow, scatter from the cursor */
const DFX={
  snow:{per:11,fall:[.6,1.5],sway:.4,push:1.8,land:.45,max:12,start:6,cols:['rgba(255,255,255,.8)'],pile:'#eef4ff',shade:'#c9d6f0',size:[4,4,6]},
  petals:{per:16,fall:[.4,.9],sway:.9,push:2.2,land:.35,max:8,start:2,cols:SEASON_COLS.petals,shade:'#d97aa0',size:[4,5],spin:1},
  leaves:{per:18,fall:[.5,1.1],sway:1.1,push:2.8,land:.4,max:10,start:3,cols:SEASON_COLS.leaves,shade:'#7a3a14',size:[5,6,7],spin:1},
  rain:{per:5,fall:[7,10],wind:-1.2,sway:0,push:3.2,land:.6,max:4,start:0,cols:['rgba(160,200,255,.6)'],pile:'rgba(120,170,255,.5)',shade:'rgba(210,230,255,.9)',size:[2],rain:1},
  fireflies:{per:40,push:3,cols:SEASON_COLS.fireflies,size:[3],fly:1}
};
function depFx(fx,type){const C=DFX[type],dep=$('dep'),board=$('board'),cv=document.createElement('canvas'),x=cv.getContext&&cv.getContext('2d');if(!C||!x||!window.ResizeObserver)return false;
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';fx.appendChild(cv);
  const PX=4,R=C.rain?60:C.fly?90:70,F=[],m={x:-999,y:-999,vx:0,vy:0},pick=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.random()*(b-a);
  let W=0,H=0,bx=0,by=0,cols=[],cc=[],run=0,vis=false,last=0,base=0;
  const make=(top,o)=>Object.assign({x:Math.random()*W,y:C.fly?rnd(40,Math.max(60,H-30)):top?-10:Math.random()*H,vx:C.wind||0,vy:C.fall?rnd(...C.fall):0,s:pick(C.size),w:Math.random()*6.28,
    f:C.fall?rnd(...C.fall):0,z:Math.random()<(C.land||0),c:pick(C.cols),a:Math.random()*6.28,va:C.spin?rnd(-.08,.08):0},o);
  const size=()=>{const r=dep.getBoundingClientRect(),b=board.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);x.setTransform(d,0,0,d,0,0);
    bx=b.left-r.left;by=b.top-r.top;const n=Math.ceil(b.width/PX),oh=cols,oc=cc;cols=Array.from({length:n},(_,i)=>oh[i]??C.start??0);cc=Array.from({length:n},(_,i)=>oc[i]??pick(C.cols));
    base=Math.min(C.rain?230:110,Math.round(W/C.per));while(F.length<base)F.push(make(false))};
  const settle=c=>{for(const j of [c-1,c+1]){if(j<0||j>=cols.length)continue;const df=cols[c]-cols[j];if(df>PX){const mv=(df-PX)/2;cols[c]-=mv;cols[j]+=mv}}cols[c]=Math.min(cols[c],C.max)};
  const respawn=(p,i)=>{if(p.tmp||F.length>base)F.splice(i,1);else Object.assign(p,make(true))};
  const step=k=>{
    if(!C.fly&&Math.hypot(m.vx,m.vy)>1.5)for(let i=0;i<cols.length;i++){const cx=bx+i*PX+PX/2,top=by-cols[i];if(cols[i]<=0||Math.abs(cx-m.x)>22||Math.abs(m.y-top)>22)continue;
      cols[i]-=Math.min(cols[i],C.rain?1:PX/2);if(F.length<260&&Math.random()<.7)F.push(make(false,{x:cx,y:top-3,vx:m.vx*.5+rnd(-1,1),vy:rnd(-4,-1.5)+m.vy*.3,s:C.rain?2:pick(C.size),c:cc[i],
        z:!C.rain,tmp:1,f:C.rain?6:rnd(.6,1.2),life:C.rain?40:0,va:C.spin?rnd(-.2,.2):0}))}
    for(let i=F.length-1;i>=0;i--){const p=F[i],dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);
      if(d<R&&d>0){const f=1-d/R;p.vx+=(dx/d*C.push+m.vx*.25)*f*k;p.vy+=(dy/d*C.push+m.vy*.25)*f*k}
      p.w+=.03*k;p.a+=p.va*k;
      if(C.fly){p.vx+=(Math.cos(p.w*1.3+p.a)*.45-p.vx)*.03*k;p.vy+=(Math.sin(p.w+p.a)*.3-p.vy)*.03*k;p.x+=p.vx*k;p.y+=p.vy*k;
        if(p.x<-10)p.x=W+10;else if(p.x>W+10)p.x=-10;if(p.y<20)p.vy+=.08*k;else if(p.y>H-20)p.vy-=.08*k;continue}
      p.vx+=((C.wind||0)+Math.sin(p.w)*C.sway-p.vx)*.04*k;p.vy+=(p.f-p.vy)*(C.rain?.1:.04)*k;const py=p.y;p.x+=p.vx*k;p.y+=p.vy*k;
      if(p.life&&(p.life-=k)<=0){respawn(p,i);continue}
      if(p.z&&p.vy>0&&p.x>=bx&&p.x<bx+cols.length*PX){const c=Math.floor((p.x-bx)/PX),surf=by-cols[c];if(py<=surf&&p.y>=surf){
        if(C.rain){cols[c]=Math.min(C.max,cols[c]+.12);for(let j=0;j<2;j++)if(F.length<260)F.push(make(false,{x:p.x,y:surf-2,vx:rnd(-1.5,1.5),vy:rnd(-2.5,-1),s:2,z:false,tmp:1,f:6,life:18}))}
        else{if(cols[c]<C.max)cols[c]+=p.s*.35;cc[c]=p.c;settle(c)}
        respawn(p,i);continue}}
      if(p.y>H+20||p.x<-30||p.x>W+30)respawn(p,i)}
    m.vx*=.85;m.vy*=.85};
  const draw=()=>{x.clearRect(0,0,W,H);
    for(const p of F){const px=Math.round(p.x),py=Math.round(p.y);x.fillStyle=p.c;
      if(C.rain&&!p.tmp){x.strokeStyle=p.c;x.lineWidth=2;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*1.8,p.y-p.vy*1.8);x.stroke()}
      else if(C.fly){const b=.35+.65*Math.abs(Math.sin(p.w*2+p.a));x.globalAlpha=b*.3;x.fillRect(px-5,py-5,14,14);x.globalAlpha=b;x.fillRect(px,py,4,4);x.globalAlpha=1}
      else if(C.spin){x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillRect(-p.s/2,-p.s/3,p.s,Math.max(2,Math.round(p.s*.6)));x.restore()}
      else x.fillRect(px,py,p.s,p.s)}
    const b0=Math.round(by);for(let i=0;i<cols.length;i++){const h=C.rain?Math.round(cols[i]):Math.round(cols[i]/2)*2;if(h<=0)continue;const cx=Math.round(bx)+i*PX;
      x.fillStyle=C.pile||cc[i];x.fillRect(cx,b0-h,PX,h);x.fillStyle=C.shade;x.fillRect(cx,C.rain?b0-h:b0-2,PX,C.rain?1:2)}};
  const loop=now=>{const k=Math.min(3,(now-last)/16.67)||1;last=now;step(k);draw();run=vis&&!document.hidden?requestAnimationFrame(loop):0};
  const start=()=>{if(!run&&vis&&!document.hidden){last=performance.now();run=requestAnimationFrame(loop)}};
  new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis){size();start()}}).observe(dep);
  new ResizeObserver(size).observe(dep);document.addEventListener('visibilitychange',start);
  const clamp=v=>Math.max(-25,Math.min(25,v)),away=()=>{m.x=m.y=-999;m.vx=m.vy=0};
  dep.addEventListener('pointermove',e=>{const r=dep.getBoundingClientRect(),nx=e.clientX-r.left,ny=e.clientY-r.top;if(m.x>-900){m.vx=clamp(nx-m.x);m.vy=clamp(ny-m.y)}m.x=nx;m.y=ny},{passive:true});
  dep.addEventListener('pointerleave',away);dep.addEventListener('pointercancel',away);
  return true}

function depSeason(){const fx=$('depfx'),c=SEASON_COLS[SEASON];let o='';
  if(DFX[SEASON]&&!(!RM&&depFx(fx,SEASON))&&SEASON!=='rain'){for(let i=0;i<70;i++){const sz=i%3?4:6,du=6+(i*7)%8;o+=`<i class="dflake" style="left:${(i*137)%100}%;--y:${(i*53)%100}%;width:${sz}px;height:${sz}px;background:${c[i%c.length]};animation-duration:${du}s;animation-delay:-${((i*1.7)%du).toFixed(1)}s"></i>`}if(SEASON==='snow')$('dep').classList.add('snowy')}
  if(LIGHTS){const c=['#ffd23f','#e04848','#2fae5c','#3a7bd5','#f08a24'];o+=`<div class="dlights">${Array.from({length:26},(_,i)=>`<i style="background:${c[i%5]};animation-delay:${(i%3)*.4}s"></i>`).join('')}</div>`}
  fx.insertAdjacentHTML('beforeend',o)}
depSeason();

/* ======= Express: seasonal backdrop drifts with the mouse (mouse only, off for reduced motion) ======= */
if(matchMedia('(pointer: fine)').matches&&!RM){
  const fx=$('xfx');let tx=0,ty=0,cx=0,cy=0,xraf=0;
  const drift=()=>{cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;fx.style.transform=`translate(${(-cx*30).toFixed(1)}px,${(-cy*20).toFixed(1)}px)`;xraf=Math.abs(tx-cx)+Math.abs(ty-cy)>.002?requestAnimationFrame(drift):0};
  addEventListener('pointermove',e=>{if(!S.express||e.pointerType!=='mouse')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!xraf)xraf=requestAnimationFrame(drift)},{passive:true});
  document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&S.express){tx=ty=0;if(!xraf)xraf=requestAnimationFrame(drift)}});
}

function askResume(){const none=!D.resume||D.resume==='#';
  openM('Open my résumé?',`<p>It opens in a new tab, so the map stays right where you left it.</p>${none?'<p class="note">The résumé link isn\'t added yet: put it in the resume field of the data block.</p>':''}<div class="cact"><a class="pxbtn express-btn" id="resGo" href="${D.resume}" target="_blank" rel="noopener">Open résumé ↗</a><button class="pxbtn" id="resNo">Stay on the map</button></div>`);
  $('resNo').onclick=closeM;$('resGo').onclick=()=>setTimeout(closeM,150);beep(660,.08)}

/* ======= Splash ======= */
/* Route chooser: shown once per visit (browser session) unless the link already points somewhere (#express, #python…) */
function splash(){const sp=$('splash'),sc=$('spScenic'),ex=$('spExpress');let seen=false;try{seen=!!sessionStorage.getItem('zmRoute');sessionStorage.setItem('zmRoute','1')}catch(e){}
  if(seen)return;$('sptrack').innerHTML=`<svg viewBox="-58 -34 116 50" aria-hidden="true">${train()}</svg>`;$('spTrain').innerHTML=train();sp.classList.remove('out');sp.hidden=false;sc.focus();
  let gone=false;const out=express=>{if(gone)return;gone=true;removeEventListener('keydown',key,true);sp.classList.add('out');setTimeout(()=>sp.hidden=true,450);beep(express?1047:784,.1);
    if(express)setExpress(true);else if(!$('card').hidden)$('card').focus({preventScroll:true})};
  const key=e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;
    if(k==='Tab'){e.preventDefault();(document.activeElement===sc?ex:sc).focus();return}
    if(k==='Enter'||k===' ')return;e.stopImmediatePropagation();
    if(k==='Escape'||k==='s')out(false);else if(k==='e')out(true)};
  addEventListener('keydown',key,true);sc.onclick=()=>out(false);ex.onclick=()=>out(true)}

function boot(saved){
  let pref={};try{pref=JSON.parse(localStorage.getItem('zm')||'{}')}catch(e){}
  Object.assign(S,saved||{});
  if(!saved||saved.night===undefined)S.night=pref.night??true; /* night mode by default; a visitor's own day/night choice is remembered */
  S.touring=false;const deep=BYSLUG[location.hash.slice(1)];if(deep)S.at=deep;
  if(pref.sound)S.sound=false;
  draw();setNight(S.night);setSoundUI();hud();
  if(S.got.length>=11)roundT=setTimeout(newRound,8000);else S.got.forEach((i,n)=>respawnCoin(i,15000+n*700));
  setExpress(location.hash==='#express'||!!(saved&&saved.express));
  if(!S.express){card(S.at);if(!deep)splash();setTimeout(()=>{if(!S.express)$('chip').hidden=false},20000)}
  window.claude?.hot?.snapshot?.(()=>S);
}
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??null);
