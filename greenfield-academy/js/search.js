/* Global search across news, events and programmes */
const dlg=$('#sdlg'),sq=$('#sq'),res=$('#sres');let idx;
const build=async()=>idx??=await Promise.all([load('news'),load('events'),load('academics')]).then(([n,e,a])=>[
 ...n.news.map(x=>({t:x.title,k:'News',s:x.excerpt,u:`news-detail.html?id=${x.id}`})),
 ...e.events.map(x=>({t:x.title,k:'Event',s:x.description,u:`events.html#e${x.id}`})),
 ...a.programmes.map(x=>({t:x.name,k:'Programme',s:x.description,u:`academics.html#p${x.id}`}))]);
$('#sbtn').onclick=()=>{dlg.showModal();sq.focus()};
$('#sx').onclick=()=>dlg.close();
dlg.onclick=e=>e.target===dlg&&dlg.close();
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('#sbtn').click()}});
sq.oninput=async()=>{
 const t=sq.value.trim().toLowerCase();if(t.length<2){res.innerHTML='';return}
 try{const r=(await build()).filter(x=>(x.t+' '+x.s).toLowerCase().includes(t));
  res.innerHTML=r.map(x=>`<li><a href="${x.u}"><span class="tag">${x.k}</span> <b>${esc(x.t)}</b><small>${esc(x.s)}</small></a></li>`).join('')||'<li class="muted">No results. Try another word.</li>'}
 catch{res.innerHTML='<li class="muted">Search is unavailable. Serve the site over http.</li>'}
};
