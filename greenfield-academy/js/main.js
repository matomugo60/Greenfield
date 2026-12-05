/* Theme, page transitions, 3D tilt, back-to-top, hero intro and the Three.js scenes */
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
root.dataset.theme=localStorage.getItem('gia-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
const tb=$('#tbtn');tb.setAttribute('aria-pressed',root.dataset.theme==='dark');
tb.onclick=()=>{const d=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=d;localStorage.setItem('gia-theme',d);tb.setAttribute('aria-pressed',d==='dark')};

/* Curtain transition between pages */
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.origin!==location.origin||(a.pathname===location.pathname&&a.hash)||!/\.html$|\/$/.test(a.pathname))return;
 e.preventDefault();$('.curtain').classList.add('go');setTimeout(()=>location.href=a.href,calm?0:520);
});
addEventListener('pageshow',e=>e.persisted&&location.reload());

/* 3D card tilt (delegated, so it also covers cards rendered from JSON) */
let hot;document.addEventListener('pointermove',e=>{
 const c=e.target.closest?.('[data-tilt]');
 if(hot&&hot!==c){hot.style.setProperty('--rx','0deg');hot.style.setProperty('--ry','0deg')}
 hot=c;if(!c||calm)return;const r=c.getBoundingClientRect();
 c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*12+'deg');
});

const tp=$('#top');addEventListener('scroll',()=>tp.classList.toggle('show',scrollY>700),{passive:true});tp.onclick=()=>scrollTo({top:0});

if(window.gsap){
 gsap.from('.w i',{yPercent:110,duration:1.2,stagger:.1,ease:'expo.out',delay:.75});
 gsap.from('.hero p,.hero .btn,.banner p',{y:24,opacity:0,stagger:.12,duration:1,delay:1.1});
}

/* Three.js: hero = ring of floating campus photos; inner banners = wireframe gem. Both with gold particles */
function scene(cv,ring){
 if(!window.THREE)return;
 const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.1,100),G=new THREE.Group();
 C.position.z=9;R.setPixelRatio(Math.min(devicePixelRatio,2));S.add(G);
 if(ring){
  const L=new THREE.TextureLoader();
  ['campus-hero','students','library','sports','science-fair','digital-centre'].forEach((n,i)=>{
   const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),new THREE.MeshBasicMaterial({map:L.load(`assets/images/${n}.jpg`)})),
    fr=new THREE.Mesh(new THREE.PlaneGeometry(2.36,2.36),new THREE.MeshBasicMaterial({color:0xd5a64a})),a=i/6*Math.PI*2;
   fr.position.z=-.02;m.add(fr);m.position.set(Math.sin(a)*3.2,Math.sin(i*2.1)*.7,Math.cos(a)*3.2);m.rotation.set(0,a,Math.sin(i)*.08);G.add(m);
  });
 }else{const w=new THREE.Mesh(new THREE.IcosahedronGeometry(1.7,1),new THREE.MeshBasicMaterial({color:0xa9c49a,wireframe:true}));w.position.x=4.5;G.add(w);}
 const P=new Float32Array(900).map(()=>(Math.random()-.5)*18),g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.BufferAttribute(P,3));
 const pts=new THREE.Points(g,new THREE.PointsMaterial({size:.05,color:0xd5a64a,transparent:true,opacity:.8}));S.add(pts);
 let mx=0,my=0,vis=true;
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 const rs=()=>{const w=cv.clientWidth,h=cv.clientHeight,wide=innerWidth>900;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();
  if(ring){G.position.set(wide?3.6:0,wide?0:-2.4,0);G.scale.setScalar(wide?1:.62)}else G.position.x=wide?0:-1};
 rs();addEventListener('resize',rs);
 (function f(t){
  if(vis){const k=calm?0:t;
   G.rotation.y=k*.00018+scrollY*.0008+mx*.7;G.rotation.x=my*.25;pts.rotation.y=k*.00003+scrollY*.0002;
   if(!ring)G.children[0].rotation.set(k*.0003,k*.0004,0);
   R.render(S,C)}
  requestAnimationFrame(f);
 })(0);
}
$$('.hero canvas,.banner canvas').forEach(c=>scene(c,!!c.closest('.hero')));
