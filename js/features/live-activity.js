/* Live activity: fetches the real numbers behind the rows in data/activity.js that name a live source, and tells the
   Departures board and Express when they arrive. Results are cached in the browser so repeat visits don't refetch.
   If a source is down, its last saved result is used; with nothing saved the row says so. Numbers are never made up. */
import { D } from '../core/state.js';

const KEY='zmLive',FRESH=30*60e3,STALE=7*864e5,A=D.accounts||{};
const rows=D.activity.map(r=>[...r]);
const subs=[];
/* fn(index, row) runs each time a row gets new text */
const onLive=fn=>subs.push(fn);
const setRow=(src,details,status)=>rows.forEach((r,i)=>{if(r[3]!==src||(r[1]===details&&r[2]===status))return;r[1]=details;r[2]=status;subs.forEach(fn=>fn(i,r))});

const plural=(n,w)=>n+' '+w+(n===1?'':'s');
const ago=t=>{const m=Math.max(0,(Date.now()-t)/6e4);return m<1?'Just now':m<60?Math.floor(m)+'m ago':m<1440?Math.floor(m/60)+'h ago':Math.floor(m/1440)+'d ago'};
const count=n=>{if(!Number.isInteger(n)||n<0)throw Error('unexpected data');return n};
async function getJSON(url){const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
  try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}}

/* Current run of days with a contribution (today may still be empty) and the best run in the list */
function streaks(days){let run=0,best=0;days.forEach(n=>{run=n?run+1:0;best=Math.max(best,run)});
  const d=days.at(-1)?days:days.slice(0,-1);let now=0;while(now<d.length&&d[d.length-1-now])now++;
  return {now,best}}

/* Each source: load() returns the few values to save, show() turns them into board rows, rows = the rows it fills */
const SOURCES={
  github:{rows:['contributions','streak'],on:A.github,
    async load(){const j=await getJSON(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(A.github)}?y=last`);
      return {year:count(j.total.lastYear),...streaks(j.contributions.map(d=>count(d.count)))}},
    show(d){setRow('contributions',plural(d.year,'contribution')+' in the last year','On time');
      if(d.now)setRow('streak',plural(d.now,'day')+' in a row','Running');else setRow('streak','Best run: '+plural(d.best,'day')+' in a row','Resting')}},
  commit:{rows:['commit'],on:A.github&&A.repo,
    async load(){const [c]=await getJSON(`https://api.github.com/repos/${encodeURIComponent(A.github)}/${encodeURIComponent(A.repo)}/commits?per_page=1`);
      const at=Date.parse(c.commit.author.date),msg=c.commit.message.split('\n')[0];if(!at||!msg)throw Error('unexpected data');
      return {msg:msg.length>72?msg.slice(0,71)+'…':msg,at}},
    show(d){setRow('commit',d.msg,ago(d.at))}},
  /* LeetCode has no public API for browsers, so this uses two community ones: the second only if the first fails */
  leetcode:{rows:['leetcode'],on:A.leetcode,
    async load(){const u=encodeURIComponent(A.leetcode),pick=(all,e,m,h)=>({all:count(all),e:count(e),m:count(m),h:count(h)});
      try{const j=await getJSON(`https://leetcode-api-faisalshohag.vercel.app/${u}`);return pick(j.totalSolved,j.easySolved,j.mediumSolved,j.hardSolved)}
      catch(e){const j=await getJSON(`https://alfa-leetcode-api.onrender.com/${u}/solved`);return pick(j.solvedProblem,j.easySolved,j.mediumSolved,j.hardSolved)}},
    show(d){setRow('leetcode',[d.all+' solved',d.e&&d.e+' easy',d.m&&d.m+' medium',d.h&&d.h+' hard'].filter(Boolean).join(' · '),'Boarding')}}
};

let cache={};try{const c=JSON.parse(localStorage.getItem(KEY));if(c&&typeof c==='object')cache=c}catch(e){}
async function refresh(name){
  const s=SOURCES[name];if(!s.on||!rows.some(r=>s.rows.includes(r[3])))return;
  const id=[A.github,A.repo,A.leetcode].join('/'),old=cache[name],age=old&&old.id===id?Date.now()-old.t:Infinity;
  const show=d=>{try{s.show(d);return true}catch(e){return false}};
  const shown=age<STALE&&show(old.d);if(shown&&age<FRESH)return;
  try{const d=await s.load();s.show(d);cache[name]={id,t:Date.now(),d};try{localStorage.setItem(KEY,JSON.stringify(cache))}catch(e){}}
  catch(e){if(!shown)s.rows.forEach(r=>setRow(r,'Not available right now','Delayed'))}
}
Object.keys(SOURCES).forEach(refresh);

export { rows, onLive };
