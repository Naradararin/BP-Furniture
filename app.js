// State lives in the URL (?lang=&type=) so the review page can show several versions side by side.
(()=>{const r=document.documentElement,q=new URLSearchParams(location.search);
const st={lang:q.get('lang')==='th'||q.get('lang')==='en'?q.get('lang'):r.dataset.lang,type:r.dataset.type};
const T=JSON.parse(document.getElementById('meta').textContent);
function apply(){r.dataset.lang=r.lang=st.lang;r.dataset.type=st.type;document.title=T.title[st.lang];document.querySelector('meta[name=description]').content=T.desc[st.lang];
 document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');if(!/^[\w-]+\.html/.test(h))return;const [p,rest='']=h.split('?'),[qs,hash]=rest.split('#'),s=new URLSearchParams(qs);s.set('lang',st.lang);a.setAttribute('href',p.split('#')[0]+'?'+s+(p.includes('#')?'#'+p.split('#')[1]:hash?'#'+hash:''))});
 document.querySelectorAll('[data-ph-en]').forEach(e=>e.placeholder=st.lang==='th'?e.dataset.phTh:e.dataset.phEn);
 document.querySelectorAll('option[data-en]').forEach(e=>e.textContent=e.dataset[st.lang]);
 document.querySelectorAll('[data-alt-en]').forEach(e=>e.alt=e.dataset[st.lang==='th'?'altTh':'altEn']);
 const s=new URLSearchParams(location.search);s.set('lang',st.lang);history.replaceState(null,'','?'+s+location.hash);fit()}
// Shrinks [data-fit] lines so the longest word always fits, whichever type system is active.
function fit(){document.querySelectorAll('[data-fit]').forEach(x=>{x.style.setProperty('--fit',1);const p=x.closest('.d'),w=p.clientWidth,m=x.scrollWidth;if(m>w&&w)x.style.setProperty('--fit',(w/m*.995).toFixed(4))});const l=[...document.querySelectorAll('.stage b:last-child')].find(b=>b.offsetHeight);if(l)l.closest('.stage').style.setProperty('--base',l.offsetHeight+'px')}
apply();document.fonts.addEventListener('loadingdone',fit);addEventListener('resize',fit);
document.querySelectorAll('[data-langswitch]').forEach(b=>b.addEventListener('click',()=>{st.lang=st.lang==='th'?'en':'th';apply()}));
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data||!e.data.bp)return;if(e.data.lang)st.lang=e.data.lang;apply()});
const m=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
if(m){const set=o=>{m.setAttribute('aria-expanded',o);r.classList.toggle('nav-open',o)};m.addEventListener('click',()=>set(m.getAttribute('aria-expanded')!=='true'));addEventListener('keydown',e=>{if(e.key==='Escape'&&r.classList.contains('nav-open')){set(false);m.focus()}});matchMedia('(min-width:861px)').addEventListener('change',()=>set(false))}
// Enquiry: builds the message in the page. Nothing leaves the browser.
const f=document.querySelector('form.enq');
if(f){const o=q.get('object');if(o)f.object.value=o;f.addEventListener('submit',e=>{e.preventDefault();const out=f.querySelector('output'),t=f.object.selectedOptions[0].textContent;out.hidden=false;out.querySelector('pre').textContent=[f.name.value,f.email.value,t,'',f.message.value].join('\n');out.scrollIntoView({block:'nearest'})})}
// Concept C: hovering or focusing a row changes the plate.
const pl=document.querySelector('[data-plate]');
if(pl)document.querySelectorAll('[data-show]').forEach(a=>{const f=()=>{pl.querySelectorAll('[data-id]').forEach(x=>x.classList.toggle('on',x.dataset.id===a.dataset.show))};a.addEventListener('mouseenter',f);a.addEventListener('focus',f)});
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.ledger').dataset.mode=b.dataset.view;document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b))}));
})();
