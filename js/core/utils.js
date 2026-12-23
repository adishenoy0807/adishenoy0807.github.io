/* Small helpers used everywhere: $ (get element by id), RM (reduced motion on?), esc (escape text for HTML), inkOn (readable text colour) and trapTab (focus trap). */
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Text colour for a coloured background: white if it reaches 4.5:1 contrast, otherwise the site's dark ink */
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const inkOn=bg=>/^#[0-9a-f]{6}$/i.test(bg)&&1.05/(lum(bg)+.05)<4.5?'#1b1b2f':'#fff';
/* Keep Tab and Shift+Tab inside an open dialog (box), wrapping round at either end */
function trapTab(e,box){if(e.key!=='Tab')return;
  const f=[...box.querySelectorAll('a[href],button:not([disabled]),input,textarea,select,[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length);
  if(!f.length){e.preventDefault();return}
  const first=f[0],last=f[f.length-1],a=document.activeElement;
  if(e.shiftKey&&(a===first||!box.contains(a))){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&(a===last||!box.contains(a))){e.preventDefault();first.focus()}}

export { $, RM, esc, inkOn, trapTab };
