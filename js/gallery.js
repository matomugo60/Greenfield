/* Accessible lightbox built on <dialog> (Esc closes, arrow keys navigate, focus is trapped natively) */
const lb=$('#lb'),im=$('#lbi'),cap=$('#lbc'),items=$$('.gi');let cur=0;
const show=n=>{cur=(n+items.length)%items.length;const g=$('img',items[cur]);im.src=g.src;im.alt=g.alt;cap.textContent=g.alt};
items.forEach((b,n)=>b.onclick=()=>{show(n);lb.showModal()});
$('#lbp').onclick=()=>show(cur-1);$('#lbn').onclick=()=>show(cur+1);$('#lbx').onclick=()=>lb.close();
lb.onkeydown=e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)};
lb.onclick=e=>e.target===lb&&lb.close();
