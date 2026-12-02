/* ===== Lecciones «a mano»: visor dentro de la app (compartido por Valuación y FOS) =====
 Cada lección es una página completa (con su estilo y sus tableros) que se abre a pantalla completa en un marco.
 El puente dentro de la página avisa cada «Comprobar»; acá se registra el mejor resultado antes de ver la solución,
 una sola vez por ejercicio, cuando aparece otro ejercicio, cambiás de lección o cerrás. */
const AMANO=(function(){let P={},onLog=null,ov=null;const pend={},done=new Set();
 function css(){if(document.getElementById("amcss"))return;const s=document.createElement("style");s.id="amcss";s.textContent=
  ".amov{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;background:#f6f7f9}"+
  "@media (prefers-color-scheme:dark){.amov{background:#12161c}}"+
  ".ambar{display:flex;align-items:center;gap:10px;padding:calc(6px + env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) 6px max(12px,env(safe-area-inset-left,0px));background:#18202b;color:#fff;font:600 14px system-ui,-apple-system,sans-serif}"+
  ".ambar button{font:inherit;min-height:44px;padding:0 14px;border-radius:8px;border:1px solid rgba(255,255,255,.4);background:transparent;color:#fff;cursor:pointer;flex:none}"+
  ".ambar button:focus-visible{outline:2px solid #6aa5ec;outline-offset:2px}.ambar span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
  ".amov iframe{flex:1;min-height:0;width:100%;border:0;background:transparent}";document.head.appendChild(s)}
 function flush(k){Object.keys(pend).forEach(id=>{const p=pend[id];if(k&&p.k!==k)return;delete pend[id];if(p.best<0||done.has(id))return;done.add(id);
  if(onLog&&P[p.k])try{onLog(P[p.k],p.best,p.n,p.prob)}catch(e){}})}
 function open(k){const p=P[k];if(!p)return;css();flush();
  if(!ov){ov=document.createElement("div");ov.className="amov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
   ov.innerHTML='<div class="ambar"><button type="button" class="amx">← Volver a la app</button><span></span></div><iframe title="Lección a mano"></iframe>';
   ov.querySelector(".amx").onclick=close;document.body.appendChild(ov);document.addEventListener("keydown",esc);document.documentElement.style.overflow="hidden"}
  ov.setAttribute("aria-label",p.title);ov.querySelector(".ambar span").textContent=p.title;ov.querySelector("iframe").srcdoc=p.html;ov.querySelector(".amx").focus()}
 function esc(e){if(e.key==="Escape")close()}
 function close(){flush();if(ov){ov.remove();ov=null;document.removeEventListener("keydown",esc)}document.documentElement.style.overflow=""}
 window.__amanoGo=k=>open(k);
 window.__amanoNew=k=>flush(k);
 window.__amanoLog=(k,ok,n,prob,shown)=>{const id=k+"|"+prob;if(done.has(id))return;
  if(!pend[id]){flush(k);pend[id]={k,prob,n,best:-1,seen:false}}const p=pend[id];if(shown)p.seen=true;else if(!p.seen)p.best=Math.max(p.best,ok)};
 addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flush()});addEventListener("pagehide",()=>flush());
 return{init(pages,log){P=pages;onLog=log},open,close,flush,list:()=>Object.keys(P).map(k=>P[k]),isOpen:()=>!!ov}})();
