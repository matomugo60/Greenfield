/* Shared helpers + JSON loading and rendering. Everything below comes from /data/*.json */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmt=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const cache={},load=n=>cache[n]??=fetch(`data/${n}.json`).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
const ERR='<p class="muted" role="alert">Could not load this content. Serve the site over http (for example with Live Server), not file://.</p>';
const ul=a=>'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const watch=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));
window.gsap&&gsap.registerPlugin(ScrollTrigger);
watch();

const T={
 news:n=>`<a class="ncard rv" data-tilt href="news-detail.html?id=${n.id}"><img src="${n.image}" alt="" loading="lazy"><div><span class="tag">${esc(n.category)}</span><h3>${esc(n.title)}</h3><time datetime="${n.date}">${fmt(n.date)}</time><p>${esc(n.excerpt)}</p></div></a>`,
 ev:e=>{const d=new Date(e.date+'T00:00:00');return `<article class="ev rv" id="e${e.id}"><div class="dt"><b>${d.getDate()}</b>${d.toLocaleString('en-GB',{month:'short'})}</div><div><span class="tag">${esc(e.category)}</span><h3>${esc(e.title)}</h3><p class="muted">${esc(e.time)} · ${esc(e.venue)}</p><p>${esc(e.description)}</p></div></article>`}
};
async function fill(sel,file,key,fn){
 const el=$(sel);if(!el)return;
 try{el.innerHTML=fn((await load(file))[key])}catch(e){el.innerHTML=ERR;console.error(e)}
 watch();return el;
}
async function listing(id,file,key,tpl,asc){
 const box=$('#'+id);if(!box)return;
 let all;try{all=(await load(file))[key]}catch(e){box.innerHTML=ERR;return}
 all.sort((a,b)=>asc?a.date.localeCompare(b.date):b.date.localeCompare(a.date));
 const chips=$('#'+id+'-chips'),q=$('#'+id+'-q');let cat='All';
 const draw=()=>{const t=q.value.trim().toLowerCase();
  box.innerHTML=all.filter(x=>(cat=='All'||x.category==cat)&&JSON.stringify(x).toLowerCase().includes(t)).map(tpl).join('')||'<p class="muted">No matches found. Try another word or category.</p>';watch()};
 chips.innerHTML=['All',...new Set(all.map(x=>x.category))].map(c=>`<button class="chip${c=='All'?' on':''}" aria-pressed="${c=='All'}">${esc(c)}</button>`).join('');
 chips.onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.textContent;$$('button',chips).forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});draw()};
 q.addEventListener('input',draw);draw();
}

fill('#stats','school','school',s=>[[s.students,'Learners'],[s.teachers,'Teachers'],[s.staff,'Support staff'],[new Date().getFullYear()-s.founded,'Years of excellence']].map(([n,l])=>`<div class="stat rv"><b data-n="${n}">${n}</b><span>${l}</span></div>`).join('')).then(()=>window.gsap&&$$('[data-n]').forEach(el=>{const o={v:0};el.textContent=0;gsap.to(o,{v:+el.dataset.n,duration:2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%'},onUpdate:()=>el.textContent=Math.round(o.v)})}));

fill('#track','academics','programmes',d=>d.map(p=>`<article class="pcard" data-tilt><img src="${p.image}" alt="" loading="lazy"><div><span class="age">${esc(p.ageRange)}</span><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><a href="academics.html#p${p.id}">Explore ${esc(p.name)}</a></div></article>`).join('')).then(tr=>{
 if(tr&&window.ScrollTrigger&&matchMedia('(min-width:700px)').matches)gsap.to(tr,{x:()=>-(tr.scrollWidth-innerWidth),ease:'none',scrollTrigger:{trigger:'#progs',pin:true,scrub:1,end:()=>'+='+tr.scrollWidth,invalidateOnRefresh:true}});
});

fill('#proglist','academics','programmes',d=>d.map(p=>`<article class="prog rv" id="p${p.id}"><img src="${p.image}" alt="${esc(p.name)} learners" loading="lazy"><div><span class="age">${esc(p.ageRange)}</span><h2>${esc(p.name)}</h2><p>${esc(p.description)}</p><div class="cols"><div><h4>Learning objectives</h4>${ul(p.learningObjectives)}</div><div><h4>Activities</h4>${ul(p.activities)}</div><div><h4>Subjects</h4>${ul(p.subjects)}</div></div></div></article>`).join(''));

fill('#staff','staff','staff',d=>d.map(s=>`<article class="person rv" data-tilt><img src="${s.image}" alt="Portrait placeholder for ${esc(s.name)}" loading="lazy"><div><h3>${esc(s.name)}</h3><p class="role">${esc(s.position)}</p><p>${esc(s.bio)}</p></div></article>`).join(''));
fill('#mv','school','school',s=>`<article class="card pad rv" data-tilt><h3>Our vision</h3><p>${esc(s.vision)}</p></article><article class="card pad rv" data-tilt><h3>Our mission</h3><p>${esc(s.mission)}</p></article>`);
fill('#values','school','school',s=>s.values.map(v=>`<li class="rv">${esc(v)}</li>`).join(''));
fill('#faqs','faqs','faqs',d=>d.map(q=>`<details class="faq rv"><summary>${esc(q.question)}</summary><p>${esc(q.answer)}</p></details>`).join(''));
fill('#news-home','news','news',d=>d.sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3).map(T.news).join(''));
fill('#pev','events','events',d=>d.sort((a,b)=>a.date.localeCompare(b.date)).map(T.ev).join(''));
listing('nl','news','news',T.news);
listing('ev','events','events',T.ev,true);

fill('#article','news','news',d=>{
 const n=d.find(x=>x.id==new URLSearchParams(location.search).get('id'));
 if(!n)return '<p>Story not found. <a href="news.html">Back to all news</a></p>';
 document.title=n.title+' | Greenfield International Academy';
 return `<img src="${n.image}" alt="" style="border-radius:24px;margin-bottom:2rem;width:100%;aspect-ratio:16/9;object-fit:cover"><span class="tag">${esc(n.category)}</span><h2>${esc(n.title)}</h2><p class="muted">${fmt(n.date)} · ${esc(n.author)}</p>${String(n.content).split(/\n+/).map(p=>`<p>${esc(p)}</p>`).join('')}<p><a class="btn dark" href="news.html">All news</a></p>`;
});

fill('#car','testimonials','testimonials',d=>d.map((t,i)=>`<figure class="slide${i?'':' on'}"><blockquote>“${esc(t.quote)}”</blockquote><figcaption>${esc(t.name)}, ${esc(t.role)} <span role="img" aria-label="${t.rating} out of 5 stars">${'★'.repeat(t.rating)}</span></figcaption></figure>`).join('')).then(()=>{
 const s=$$('#car .slide');if(!s.length)return;let i=0;
 const go=n=>{s[i].classList.remove('on');i=(n+s.length)%s.length;s[i].classList.add('on')};
 $('#cp').onclick=()=>go(i-1);$('#cn').onclick=()=>go(i+1);
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!$('#car-wrap:hover,#car-wrap:focus-within'))go(i+1)},7000);
});
