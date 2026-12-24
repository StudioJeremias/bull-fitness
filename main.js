{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5567992601052?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Bull Fitness e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// o touro responde ao mouse e ao toque
const lg=$(".topo__l"),t0=performance.now(),mexe=()=>{if(performance.now()-t0<3200||lg.classList.contains("de-novo"))return;lg.classList.add("de-novo");setTimeout(()=>lg.classList.remove("de-novo"),600)};lg.onpointerenter=mexe;lg.onclick=mexe;
// horário de Dourados
const S=[[5,23]],H={0:[[8,11]],1:S,2:S,3:S,4:S,5:S,6:[[8,11],[15,18]]},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Campo_Grande",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,ja=H[d].find(o=>h>=o[0]&&h<o[1]),vem=H[d].find(o=>h<o[0]);
const s=ja?`até as ${ja[1]}h de hoje`:vem?`abre hoje às ${vem[0]}h`:`abre amanhã às ${H[(d+1)%7][0][0]}h`,e=ja?"Aberta agora":"Fechada agora";
document.body.classList.toggle("on",!!ja);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;
$$(".tubos em").forEach(x=>x.remove());$$(".tubos li").forEach(l=>{const o=+l.dataset.d==d;l.classList.toggle("hoje",o);if(o&&h>=5&&h<23){const m=document.createElement("em");m.style.left=(h-5)/18*100+"%";l.querySelector(".tubo").append(m)}})};
hora();setInterval(hora,6e4);
// pilha de pesos: a placa escolhida e as de cima sobem, como na máquina
const pl=$$(".placa"),pilha=$(".pilha"),pino=$(".pino"),msg=$("[data-msg]"),cabo=$(".cabo");
const poe=(n,mexeu)=>{pilha.style.setProperty("--n",n);pl.forEach((b,i)=>{b.setAttribute("aria-pressed",i==n);b.classList.toggle("sobe",i<=n)});msg.textContent=pl[n].dataset.m;liga($("[data-envia]"),"Olá! Vi o site da Bull Fitness. "+pl[n].dataset.m+" Como funciona?");
if(mexeu)[[pino,"tira"],[msg,"muda"]].forEach(([x,c])=>{x.classList.remove(c);void x.offsetWidth;x.classList.add(c)})};
pl.forEach((b,i)=>b.onclick=()=>poe(i,true));poe(0);
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);if(e.classList.contains("maq")){e.classList.add("cai");setTimeout(()=>e.classList.remove("cai"),900)}e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe(lg)}
