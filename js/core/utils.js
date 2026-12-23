/* Small helpers used everywhere: $ (get element by id), RM (reduced motion on?) and esc (escape text for HTML). */
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export { $, RM, esc };
