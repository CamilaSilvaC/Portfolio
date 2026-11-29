const $=s=>document.querySelector(s),tr=$("#track"),md=$("#modal"),sh=$("#sheet");
const pad=n=>String(n+1).padStart(2,"0");
P.forEach((p,i)=>{const w=document.createElement("div");w.className="fw";w.innerHTML=`<button class="fi" aria-label="Abrir ${p.t}"><img src="${IMGS[p.m]||""}" alt="Pasta do projeto ${p.t}"></button><div class="lb"><i>${pad(i)}</i><b>${p.t}</b></div>`;w.querySelector(".fi").onclick=()=>{if(!drg.m)open(i)};tr.appendChild(w)});
const fw=[...document.querySelectorAll(".fw")];let cur=0;
function tilt(){const c=innerWidth/2;let best=1e9;fw.forEach((e,i)=>{const r=e.getBoundingClientRect(),d=(r.left+r.width/2-c)/r.width,a=Math.min(Math.abs(d),2.5);e.style.transform=`rotateY(${Math.max(-38,Math.min(38,-d*22))}deg) scale(${1-a*.07}) translateZ(${-a*40}px)`;e.style.opacity=1-Math.min(a*.16,.5);if(Math.abs(d)<best){best=Math.abs(d);cur=i}});$("#ct").textContent=pad(cur)+" / "+pad(P.length-1)}
tr.addEventListener("scroll",()=>requestAnimationFrame(tilt));addEventListener("resize",tilt);
function go(i){i=Math.max(0,Math.min(P.length-1,i));const e=fw[i];tr.scrollTo({left:e.offsetLeft+e.offsetWidth/2-tr.clientWidth/2,behavior:"smooth"})}
$("#pv").onclick=()=>go(cur-1);$("#nx").onclick=()=>go(cur+1);
tr.addEventListener("keydown",e=>{if(e.key=="ArrowRight")go(cur+1);if(e.key=="ArrowLeft")go(cur-1)});
const drg={m:0};let dx=0,ds=0,dn=false;
tr.addEventListener("pointerdown",e=>{if(e.pointerType=="mouse"){dn=true;dx=e.clientX;ds=tr.scrollLeft;drg.m=0;tr.style.scrollSnapType="none"}});
addEventListener("pointermove",e=>{if(dn){const m=e.clientX-dx;if(Math.abs(m)>6)drg.m=1;tr.scrollLeft=ds-m}});
addEventListener("pointerup",()=>{if(dn){dn=false;tr.style.scrollSnapType="";if(drg.m)go(cur);setTimeout(()=>drg.m=0,60)}});
let oi=0;
function open(i){oi=i;const p=P[i];sh.innerHTML=`<button class="x" aria-label="Fechar">✕</button><button class="pv" aria-label="Projeto anterior">←</button><button class="nx" aria-label="Próximo projeto">→</button><div class="sh" style="background-image:url(${IMGS[p.m]||""})"></div><div class="sb"><small>Projeto ${pad(i)}</small><h3>${p.t}</h3><h4>${p.s}</h4>${p.d.map(x=>`<p>${x}</p>`).join("")}${p.r?`<div class="rl2"><b>Minha atuação:</b> ${p.r}</div>`:""}${p.h&&p.h.length?`<ul class="hl"><li class="hh">${p.hh||"O que este projeto mostra"}</li>${p.h.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}<div class="tg">${p.g.map(x=>`<span>${x}</span>`).join("")}</div><div class="lk">${p.l.map(l=>`<a href="${l[1].startsWith('http')?l[1]:G+l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join("")}</div></div>`;
sh.querySelector(".x").onclick=close;sh.querySelector(".pv").onclick=()=>open((i+P.length-1)%P.length);sh.querySelector(".nx").onclick=()=>open((i+1)%P.length);sh.scrollTop=0;md.classList.add("on");document.body.style.overflow="hidden"}
function close(){md.classList.remove("on");document.body.style.overflow="";go(oi)}
md.addEventListener("click",e=>{if(e.target==md)close()});
addEventListener("keydown",e=>{if(!md.classList.contains("on"))return;if(e.key=="Escape")close();if(e.key=="ArrowRight")open((oi+1)%P.length);if(e.key=="ArrowLeft")open((oi+P.length-1)%P.length)});
if(PHOTO)$("#ph").innerHTML=`<img src="${PHOTO}" alt="Foto de Camila">`;
/* crachá com física de pêndulo duplo */
const pend=$("#pend"),cw=$("#cardw"),card=$("#card"),stage=$("#stage");
let th=0,w=2.4,ps=0,pw=0,drag=false,last=0,mv=0,tgt=0;
function tick(t){const dt=Math.min((t-last)/1000||.016,.033);last=t;let nw,nt;
 if(drag){nt=tgt;nw=w+((nt-th)/dt-w)*.35}else{nw=w+(-26*Math.sin(th)-1.05*w)*dt;nt=th+nw*dt}
 const a=(nw-w)/dt;w=nw;th=nt;pw+=(-60*ps-3.4*pw-.42*a)*dt;ps=Math.max(-.9,Math.min(.9,ps+pw*dt));
 pend.style.transform=`rotate(${th}rad)`;cw.style.transform=`rotate(${ps}rad)`;requestAnimationFrame(tick)}
requestAnimationFrame(tick);
card.addEventListener("pointerdown",e=>{drag=true;mv=0;card.setPointerCapture(e.pointerId);card.style.cursor="grabbing"});
card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.querySelectorAll(".face").forEach(f=>{f.style.setProperty("--mx",x*100+"%");f.style.setProperty("--my",y*100+"%");f.style.setProperty("--sx",(x*240-120)+"%")});
 if(drag){const s=stage.getBoundingClientRect(),ax=s.left+s.width/2,ay=s.top-30,ddx=e.clientX-ax,ddy=e.clientY-ay;mv+=Math.abs(e.movementX||0)+Math.abs(e.movementY||0);tgt=Math.max(-1.1,Math.min(1.1,-Math.atan2(ddx,Math.max(ddy,60))))}});
card.addEventListener("pointerup",()=>{drag=false;card.style.cursor="grab";if(mv<8)card.classList.toggle("f")});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.15});document.querySelectorAll(".rv").forEach(e=>io.observe(e));
setTimeout(()=>{tilt();go(0)},50);
