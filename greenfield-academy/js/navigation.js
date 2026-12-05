/* Mobile menu + active link state */
const nav=$('#nav'),mb=$('#mbtn');
const closeNav=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false')};
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.addEventListener('click',e=>e.target.closest('a')&&closeNav());
addEventListener('keydown',e=>e.key==='Escape'&&closeNav());
const here=location.pathname.split('/').pop()||'index.html',alias={'news-detail.html':'news.html','events.html':'news.html'};
$$('#nav a').forEach(a=>a.getAttribute('href')===(alias[here]||here)&&a.setAttribute('aria-current','page'));
