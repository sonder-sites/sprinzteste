const WHATSAPP="557996461452"; // número com 55 + DDD, só dígitos
const link=m=>"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m);
const liga=()=>document.querySelectorAll("[data-msg]").forEach(a=>{a.href=link(a.dataset.msg);a.target="_blank";a.rel="noopener"});
let atual="Quartzo rosa",peca="colar";
function joia(){const s=document.getElementById("joia"),col=peca=="colar";let h="";
for(let i=0;i<30;i++){const a=i/30*Math.PI*2,x=150+95*Math.cos(a),y=(col?110:140)+(col?100:95)*Math.sin(a);
h+=`<circle class="conta" style="animation-delay:${i*25}ms" cx="${x}" cy="${y}" r="9"/>`}
h+=`<g class="pingente"><path d="M150 ${col?208:233}l17 18v35l-17 22-17-22v-35z"/></g>`;s.innerHTML=h;
pedir.dataset.msg=`Oi! Vocês têm ${peca} com ${atual}?`}
document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{peca=b.dataset.p;document.querySelectorAll("[data-p]").forEach(x=>x.setAttribute("aria-pressed",x===b));joia();liga()});
const P={Amor:["Quartzo rosa","Ligado ao carinho e ao amor-próprio.","#e59ab0"],Calma:["Ametista","Associada à serenidade.","#8a5bb5"],"Proteção":["Turmalina negra","Tradicionalmente usada como amuleto de proteção.","#222"],Prosperidade:["Citrino","Ligado à alegria e à abundância.","#e0a526"],"Renovação":["Quartzo verde","Associado a novos começos.","#4f9d6e"]};
function escolhe(k,b){const[n,t,c]=P[k],d=document.getElementById("pedra");
document.querySelectorAll("#chips button").forEach(x=>x.setAttribute("aria-pressed",x===b));
d.style.setProperty("--cor",c);d.innerHTML=`<h3>${n}</h3><p>${t}</p><a data-msg="Oi! Quero conhecer ${n}">Perguntar sobre ${n}</a>`;
d.classList.remove("muda");void d.offsetWidth;d.classList.add("muda");document.body.style.setProperty("--cor",c);atual=n;joia();liga()}
Object.keys(P).forEach((k,i)=>{const b=document.createElement("button");b.textContent=k;b.onclick=()=>escolhe(k,b);chips.append(b);if(!i)escolhe(k,b)});
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("[data-c]").forEach(x=>{x.classList.remove("revelada");x.disabled=false});
  b.classList.add("revelada");b.disabled=true;
  carta.textContent="";requestAnimationFrame(()=>carta.textContent=b.dataset.c);
});

// brilhos ao toque e revelação das seções
const calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!calmo){let t=0;addEventListener("pointermove",e=>{if(Date.now()-t<70)return;t=Date.now();const i=document.createElement("i");i.className="brilho";i.style.left=e.clientX+"px";i.style.top=e.clientY+"px";document.body.append(i);setTimeout(()=>i.remove(),700)});
const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visto");o.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll("section:not(.topo)").forEach(x=>{x.classList.add("revela");o.observe(x)})}

// fadinha viva: cabelo ondulando, respiração, flutuação e partículas
(()=>{const cv=document.getElementById("fada"),x=cv.getContext("2d"),img=new Image(),W=720,H=960;cv.width=W;cv.height=H;
const parado=matchMedia("(prefers-reduced-motion: reduce)").matches;let px=0,py=0,sx=0,sy=0,ver=true;
img.onerror=()=>{if(!img.src.endsWith("guia.png"))img.src="guia.png"};img.src="fada.png";
addEventListener("pointermove",e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5});
new IntersectionObserver(l=>ver=l[0].isIntersecting).observe(cv);
const P=Array.from({length:45},()=>({a:Math.random()*6.28,r:.25+Math.random()*.25,v:.1+Math.random()*.25,s:1+Math.random()*3}));
function quadro(ms){const t=parado?0:ms/1000;if(!parado)requestAnimationFrame(quadro);if(!ver||!img.complete||!img.naturalWidth)return;
sx+=(px-sx)*.05;sy+=(py-sy)*.05;x.clearRect(0,0,W,H);
const k=Math.min(W*.92/img.width,H*.92/img.height),w=img.width*k,h=img.height*k,f=1+Math.sin(t*1.6)*.008,
ox=(W-w)/2+sx*16,oy=(H-h)/2+Math.sin(t*1.1)*12+sy*10,N=160;
for(let i=0;i<N;i++){const u=i/N,forca=Math.pow(Math.max(0,u-.3),1.6)*16,d=Math.sin(t*1.8-u*7)*forca,l=w*(1+(f-1)*Math.sin(u*3.14));
x.drawImage(img,0,u*img.height,img.width,img.height/N,ox+d-(l-w)/2,oy+u*h,l,h/N+1)}
for(const p of P){const a=p.a+t*p.v;x.globalAlpha=.35+.65*Math.abs(Math.sin(t*2+p.a));x.fillStyle="#e8c66a";
x.beginPath();x.arc(W/2+Math.cos(a)*p.r*W*1.5,H/2+Math.sin(a*1.3)*p.r*H,p.s,0,7);x.fill()}x.globalAlpha=1}
if(parado)img.onload=()=>quadro(0);else requestAnimationFrame(quadro)})();
