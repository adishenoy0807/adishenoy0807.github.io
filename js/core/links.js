/* Station links: each stop's #name link, keeping the address bar in step and the Copy link button. */
import { D, S } from './state.js';
import { toast } from './hud.js';

/* ======= Station links ======= */
const slug=id=>(D.st[id].slug||D.st[id].name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const BYSLUG={};for(const id in D.st)BYSLUG[slug(id)]=id;
function setHash(h){if(S.express)return;try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(e){}}
function share(id){const h=slug(id);let framed=true;try{framed=window.top!==window.self}catch(e){}
  if(!framed&&navigator.clipboard){navigator.clipboard.writeText(location.href).then(()=>toast('Link copied! It opens straight at '+D.st[id].name+'.'),()=>toast('Copy the link from your address bar: it ends in #'+h))}
  else toast('This stop has its own link: add #'+h+' to the end of the site address.')}

/* Résumé buttons only show once a real link is set in data/profile.js */
const hasResume=()=>!!D.resume&&D.resume!=='#';

/* Where people get in touch: the LinkedIn link in data/profile.js ('' if there isn't one) */
const linkedIn=()=>D.links.find(l=>l[0]==='LinkedIn')?.[1]||'';

export { slug, BYSLUG, setHash, share, hasResume, linkedIn };
