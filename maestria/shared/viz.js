/* <vz> ===== Gráficos de las lecciones (compartido por Valuación y FOS) =====
 Sin dependencias. Colores por tokens CSS que define cada app: --vz-s1/--vz-s2/--vz-s3 (serie, orden fijo, validado
 con el validador de paletas en claro y oscuro), --vz-ink (texto), --vz-mu (texto secundario), --vz-grid, --vz-line, --vz-card.
 VZ.widget(host,{title,cap,controls,draw}) arma la figura con controles; draw(v,{chart,read}) dibuja con:
 VZ.line (curvas), VZ.flows (barras por período), VZ.waterfall (cascada en filas). Todo con lectura táctil y tabla. */
const VZ=(function(){
const CSS=`.vz{border:1px solid var(--vz-line);border-radius:10px;padding:10px 12px;margin:8px 0;background:var(--vz-card);color:var(--vz-ink)}
.vz h5{margin:0 0 2px;font-size:15px;line-height:1.3}.vz .vzcap{font-size:13px;color:var(--vz-mu);margin:0 0 6px;line-height:1.4}
.vz svg{display:block;width:100%;height:auto;touch-action:pan-y;overflow:visible}
.vzctl{display:flex;flex-wrap:wrap;gap:6px 14px;margin:6px 0}
.vzctl label{display:flex;flex-direction:column;font-size:12px;color:var(--vz-mu);min-width:130px;flex:1 1 130px}.vzctl label.vzsel{flex-basis:100%}
.vzctl input[type=range]{width:100%;min-height:36px;margin:0;accent-color:var(--vz-s1)}
.vzctl select{font:inherit;font-size:14px;min-height:44px;padding:6px;border-radius:8px;border:1px solid var(--vz-line);background:var(--vz-card);color:var(--vz-ink)}
.vzctl .vzv{font-variant-numeric:tabular-nums;color:var(--vz-ink);font-weight:600}
.vzleg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12px;color:var(--vz-ink);margin:2px 0 4px}
.vzleg span{display:inline-flex;align-items:center;gap:6px}.vzleg svg{width:22px;height:8px;display:inline}
.vzbox{position:relative}.vztip{position:absolute;top:4px;pointer-events:none;background:var(--vz-card);border:1px solid var(--vz-line);border-radius:6px;padding:4px 8px;font-size:12px;line-height:1.35;color:var(--vz-ink);box-shadow:0 2px 8px rgba(0,0,0,.18);white-space:nowrap;font-variant-numeric:tabular-nums;z-index:3}
.vzread{font-size:13px;margin:4px 0 2px;color:var(--vz-ink);font-variant-numeric:tabular-nums;line-height:1.45}
.vz details{font-size:12px;color:var(--vz-mu);margin-top:4px}.vz details summary{cursor:pointer;min-height:32px;display:flex;align-items:center}
.vz .vztw{overflow-x:auto}.vz table{border-collapse:collapse;font-variant-numeric:tabular-nums;color:var(--vz-ink)}.vz td,.vz th{padding:2px 8px;text-align:right;border-bottom:1px solid var(--vz-line);font-weight:400}.vz th{color:var(--vz-mu)}`;
const W=340,ML=46,MR=12,MT=12,MB=30;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(v,d)=>{if(!isFinite(v))return"—";d=d===undefined?2:d;const s=Math.abs(v).toLocaleString("es-AR",{minimumFractionDigits:d,maximumFractionDigits:d});return(v<-1e-12&&s.replace(/[0,.]/g,"")!==""?"−":"")+s};
const col=s=>`var(--vz-s${s||1})`;
function inject(){if(document.getElementById("vzcss"))return;const st=document.createElement("style");st.id="vzcss";st.textContent=CSS;document.head.appendChild(st)}
function nice(lo,hi,n){const span=hi-lo||1,raw=span/(n||4),p=Math.pow(10,Math.floor(Math.log10(raw))),m=raw/p,step=(m<1.5?1:m<3?2:m<7?5:10)*p;
 const a=Math.ceil(lo/step-1e-9)*step,out=[];for(let v=a;v<=hi+step*1e-6;v+=step)out.push(+v.toFixed(10));return out}
function legend(series){if(series.length<2)return"";return`<div class="vzleg">`+series.map(s=>`<span><svg viewBox="0 0 22 8" aria-hidden="true"><line x1="1" y1="4" x2="21" y2="4" stroke="${col(s.slot)}" stroke-width="${s.w||2}" ${s.dash?`stroke-dasharray="${s.dash}"`:""} stroke-linecap="round"/></svg>${esc(s.name)}</span>`).join("")+`</div>`}
/* Curvas: cfg {x:[lo,hi], series:[{name,f,slot,dash,w}], xLabel, yLabel, dx, dy, marker:x, vlines:[{x,label}], dots:[{x,y,label}], h, zero, y:[lo,hi]} */
function line(host,cfg){const H=cfg.h||210,[x0,x1]=cfg.x,n=160,xs=[];for(let i=0;i<=n;i++)xs.push(x0+(x1-x0)*i/n);
 const S=cfg.series.map(s=>({...s,ys:xs.map(x=>s.f(x))}));let lo=Infinity,hi=-Infinity;S.forEach(s=>s.ys.forEach(y=>{if(isFinite(y)){lo=Math.min(lo,y);hi=Math.max(hi,y)}}));
 if(cfg.y){lo=cfg.y[0];hi=cfg.y[1]}else{if(cfg.zero!==false){lo=Math.min(lo,0);hi=Math.max(hi,0)}const pad=(hi-lo||1)*0.1;lo-=pad;hi+=pad}
 const px=x=>ML+(x-x0)/(x1-x0)*(W-ML-MR),py=y=>MT+(hi-Math.max(lo,Math.min(hi,y)))/(hi-lo)*(H-MT-MB),dx=cfg.dx===undefined?0:cfg.dx,dy=cfg.dy===undefined?1:cfg.dy;
 let o=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.aria||cfg.yLabel||"gráfico")}">`;
 nice(lo,hi,4).forEach(t=>{o+=`<line x1="${ML}" x2="${W-MR}" y1="${py(t)}" y2="${py(t)}" stroke="var(--vz-grid)" stroke-width="1"/><text x="${ML-5}" y="${py(t)+4}" text-anchor="end" font-size="10.5" fill="var(--vz-mu)">${fmt(t,dy)}</text>`});
 if(lo<0&&hi>0)o+=`<line x1="${ML}" x2="${W-MR}" y1="${py(0)}" y2="${py(0)}" stroke="var(--vz-mu)" stroke-width="1.2"/>`;
 (cfg.xticks||nice(x0,x1,4)).forEach(t=>{o+=`<text x="${px(t)}" y="${H-MB+15}" text-anchor="middle" font-size="10.5" fill="var(--vz-mu)">${fmt(t,dx)}</text>`});
 if(cfg.xLabel)o+=`<text x="${W-MR}" y="${H-3}" text-anchor="end" font-size="11" fill="var(--vz-mu)">${esc(cfg.xLabel)}</text>`;
 if(cfg.yLabel)o+=`<text x="${ML}" y="${MT-2}" font-size="11" fill="var(--vz-mu)">${esc(cfg.yLabel)}</text>`;
 (cfg.vlines||[]).forEach(v=>{if(v.x<x0||v.x>x1)return;o+=`<line x1="${px(v.x)}" x2="${px(v.x)}" y1="${MT}" y2="${H-MB}" stroke="var(--vz-mu)" stroke-dasharray="3 3" stroke-width="1"/>`+(v.label?`<text x="${px(v.x)+3}" y="${MT+10}" font-size="10.5" fill="var(--vz-ink)">${esc(v.label)}</text>`:"")});
 S.forEach(s=>{let d="",pen=false;s.ys.forEach((y,i)=>{if(!isFinite(y)){pen=false;return}d+=(pen?"L":"M")+px(xs[i]).toFixed(1)+","+py(y).toFixed(1);pen=true});
  o+=`<path d="${d}" fill="none" stroke="${col(s.slot)}" stroke-width="${s.w||2}" stroke-linejoin="round" stroke-linecap="round" ${s.dash?`stroke-dasharray="${s.dash}"`:""}/>`});
 (cfg.dots||[]).forEach(p=>{o+=`<circle cx="${px(p.x)}" cy="${py(p.y)}" r="4.5" fill="${col(p.slot||1)}" stroke="var(--vz-card)" stroke-width="2"/>`+(p.label?`<text x="${px(p.x)}" y="${py(p.y)+(p.below?17:-9)}" text-anchor="middle" font-size="10.5" fill="var(--vz-ink)">${esc(p.label)}</text>`:"")});
 if(cfg.marker!==undefined){const m=cfg.marker;o+=`<line x1="${px(m)}" x2="${px(m)}" y1="${MT}" y2="${H-MB}" stroke="var(--vz-ink)" stroke-width="1.2"/>`;S.forEach(s=>{const y=s.f(m);if(isFinite(y))o+=`<circle cx="${px(m)}" cy="${py(y)}" r="4.5" fill="${col(s.slot)}" stroke="var(--vz-card)" stroke-width="2"/>`})}
 o+=`<line class="vzx" x1="0" x2="0" y1="${MT}" y2="${H-MB}" stroke="var(--vz-mu)" stroke-width="1" visibility="hidden"/></svg>`;
 host.innerHTML=legend(S)+`<div class="vzbox">${o}<div class="vztip" hidden></div></div>`;
 const svg=host.querySelector("svg"),tip=host.querySelector(".vztip"),xl=host.querySelector(".vzx");
 const show=e=>{const r=svg.getBoundingClientRect(),sx=(e.clientX-r.left)/r.width*W;if(sx<ML||sx>W-MR){hide();return}const x=x0+(sx-ML)/(W-ML-MR)*(x1-x0);
  xl.setAttribute("x1",sx);xl.setAttribute("x2",sx);xl.setAttribute("visibility","visible");tip.hidden=false;
  tip.innerHTML=`<b>${esc(cfg.xLabel||"x")} = ${fmt(x,Math.max(dx,1))}</b>`+S.map(s=>`<div>${esc(s.name)}: ${fmt(s.f(x),Math.max(dy,2))}</div>`).join("");
  const left=e.clientX-r.left;tip.style.left=(left>r.width/2?Math.max(0,left-tip.offsetWidth-10):left+10)+"px"};
 const hide=()=>{tip.hidden=true;xl.setAttribute("visibility","hidden")};
 svg.addEventListener("pointermove",show);svg.addEventListener("pointerdown",show);svg.addEventListener("pointerleave",hide);
 const tx=nice(x0,x1,6);host.insertAdjacentHTML("beforeend",`<details><summary>Ver como tabla</summary><div class="vztw"><table><tr><th>${esc(cfg.xLabel||"x")}</th>${S.map(s=>`<th>${esc(s.name)}</th>`).join("")}</tr>`+tx.map(x=>`<tr><td>${fmt(x,dx)}</td>${S.map(s=>`<td>${fmt(s.f(x),Math.max(dy,2))}</td>`).join("")}</tr>`).join("")+`</table></div></details>`)}
/* Barras por período (flujos): cfg {cats:[..], series:[{name,slot,vals}], yLabel, dy} — positivos arriba (cobrás), negativos abajo (pagás). */
function flows(host,cfg){const H=cfg.h||200,n=cfg.cats.length,k=cfg.series.length;let lo=0,hi=0;cfg.series.forEach(s=>s.vals.forEach(v=>{lo=Math.min(lo,v);hi=Math.max(hi,v)}));const pad=(hi-lo||1)*0.12;lo-=pad;hi+=pad;
 const py=y=>MT+(hi-y)/(hi-lo)*(H-MT-MB),cw=(W-ML-MR)/n,bw=Math.max(4,Math.min(18,(cw-6)/k-2)),dy=cfg.dy===undefined?0:cfg.dy;
 let o=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.aria||"flujos por período")}">`;
 nice(lo,hi,4).forEach(t=>{o+=`<line x1="${ML}" x2="${W-MR}" y1="${py(t)}" y2="${py(t)}" stroke="var(--vz-grid)"/><text x="${ML-5}" y="${py(t)+4}" text-anchor="end" font-size="10.5" fill="var(--vz-mu)">${fmt(t,dy)}</text>`});
 o+=`<line x1="${ML}" x2="${W-MR}" y1="${py(0)}" y2="${py(0)}" stroke="var(--vz-mu)" stroke-width="1.2"/>`;
 cfg.cats.forEach((c,i)=>{const cx=ML+cw*i+cw/2;o+=`<text x="${cx}" y="${H-MB+15}" text-anchor="middle" font-size="10.5" fill="var(--vz-mu)">${esc(c)}</text>`;
  cfg.series.forEach((s,j)=>{const v=s.vals[i];if(!v)return;const x=cx-(k*(bw+2))/2+j*(bw+2)+1,y0=py(0),y1=py(v),top=Math.min(y0,y1),h=Math.max(1,Math.abs(y1-y0)),r=Math.min(4,bw/2,h/2);
   const d=v>0?`M${x},${y0}V${top+r}Q${x},${top} ${x+r},${top}H${x+bw-r}Q${x+bw},${top} ${x+bw},${top+r}V${y0}Z`:`M${x},${y0}V${top+h-r}Q${x},${top+h} ${x+r},${top+h}H${x+bw-r}Q${x+bw},${top+h} ${x+bw},${top+h-r}V${y0}Z`;
   o+=`<path d="${d}" fill="${col(s.slot)}"><title>${esc(s.name)} · ${esc(c)}: ${fmt(v,Math.max(dy,2))}</title></path>`})});
 if(cfg.yLabel)o+=`<text x="${ML}" y="${MT-2}" font-size="11" fill="var(--vz-mu)">${esc(cfg.yLabel)}</text>`;o+=`</svg>`;
 host.innerHTML=(k>1?legend(cfg.series.map(s=>({...s,w:6}))):"")+`<div class="vzbox">${o}</div>`+
  `<details><summary>Ver como tabla</summary><div class="vztw"><table><tr><th></th>${cfg.series.map(s=>`<th>${esc(s.name)}</th>`).join("")}</tr>`+cfg.cats.map((c,i)=>`<tr><td>${esc(c)}</td>${cfg.series.map(s=>`<td>${fmt(s.vals[i]||0,Math.max(dy,2))}</td>`).join("")}</tr>`).join("")+`</table></div></details>`}
/* Cascada en filas (legible en el teléfono): items [{label, v, kind:"total"|"add"|"sub"}]; "total" se dibuja desde 0. */
function waterfall(host,cfg){const it=cfg.items,rh=30,H=it.length*rh+8,LW=118,BX=LW+6,BW=W-BX-58;let acc=0;const rows=it.map(r=>{let a,b;if(r.kind==="total"){a=0;b=r.v;acc=r.v}else{a=acc;b=acc+(r.kind==="sub"?-Math.abs(r.v):Math.abs(r.v));acc=b}return{...r,a,b}});
 let lo=Math.min(0,...rows.map(r=>Math.min(r.a,r.b))),hi=Math.max(0,...rows.map(r=>Math.max(r.a,r.b)));const px=v=>BX+(v-lo)/(hi-lo||1)*BW,dy=cfg.dy===undefined?0:cfg.dy;
 let o=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.aria||"cascada")}"><line x1="${px(0)}" x2="${px(0)}" y1="2" y2="${H-4}" stroke="var(--vz-mu)" stroke-width="1"/>`;
 rows.forEach((r,i)=>{const y=4+i*rh,x=Math.min(px(r.a),px(r.b)),w=Math.max(2,Math.abs(px(r.b)-px(r.a))),slot=r.kind==="total"?2:r.kind==="add"?3:1,sign=r.kind==="total"?"":r.kind==="add"?"+ ":"− ";
  o+=`<text x="${LW}" y="${y+rh/2+4}" text-anchor="end" font-size="12" fill="var(--vz-ink)" ${r.kind==="total"?'font-weight="700"':""}>${esc(r.label)}</text>`+
   `<rect x="${x}" y="${y+5}" width="${w}" height="${rh-12}" rx="4" fill="${col(slot)}"><title>${esc(r.label)}: ${sign}${fmt(Math.abs(r.v),dy)}</title></rect>`+
   `<text x="${W-4}" y="${y+rh/2+4}" text-anchor="end" font-size="12" fill="var(--vz-ink)" font-variant-numeric="tabular-nums" ${r.kind==="total"?'font-weight="700"':""}>${sign}${fmt(Math.abs(r.v),dy)}</text>`;
  if(i<rows.length-1&&rows[i+1].kind!=="total")o+=`<line x1="${px(r.b)}" x2="${px(r.b)}" y1="${y+rh-7}" y2="${y+rh+5}" stroke="var(--vz-mu)" stroke-width="1" stroke-dasharray="2 2"/>`});
 host.innerHTML=`<div class="vzleg"><span><svg viewBox="0 0 22 8" aria-hidden="true"><rect width="22" height="8" rx="2" fill="${col(2)}"/></svg>Total</span><span><svg viewBox="0 0 22 8" aria-hidden="true"><rect width="22" height="8" rx="2" fill="${col(3)}"/></svg>Suma (+)</span><span><svg viewBox="0 0 22 8" aria-hidden="true"><rect width="22" height="8" rx="2" fill="${col(1)}"/></svg>Resta (−)</span></div><div class="vzbox">${o}</svg></div>`}
/* Figura con controles: controls [{id,label,min,max,step,value,fmt}] o [{id,label,options:[[valor,texto]],value}] */
function widget(host,o){inject();const fig=document.createElement("figure");fig.className="vz";fig.style.margin="8px 0";
 fig.innerHTML=`<h5>${esc(o.title)}</h5>`+(o.cap?`<p class="vzcap">${esc(o.cap)}</p>`:"");const ctl=document.createElement("div");ctl.className="vzctl";const v={};
 (o.controls||[]).forEach(c=>{const lab=document.createElement("label");v[c.id]=c.value;
  if(c.options){lab.className="vzsel";lab.innerHTML=`<span>${esc(c.label)}</span>`;const s=document.createElement("select");c.options.forEach(([val,t])=>{const op=document.createElement("option");op.value=val;op.textContent=t;s.appendChild(op)});s.value=c.value;s.onchange=()=>{v[c.id]=s.value;draw()};lab.appendChild(s)}
  else{const sp=document.createElement("span"),r=document.createElement("input");r.type="range";r.min=c.min;r.max=c.max;r.step=c.step;r.value=c.value;r.setAttribute("aria-label",c.label);
   const upd=()=>{sp.innerHTML=`${esc(c.label)}: <span class="vzv">${esc(c.fmt?c.fmt(v[c.id]):fmt(v[c.id],2))}</span>`};upd();r.oninput=()=>{v[c.id]=+r.value;upd();draw()};lab.append(sp,r)}ctl.appendChild(lab)});
 const chart=document.createElement("div"),read=document.createElement("div");read.className="vzread";
 if(o.controls&&o.controls.length)fig.appendChild(ctl);fig.append(chart,read);host.appendChild(fig);
 function draw(){try{o.draw(v,{chart,read})}catch(e){chart.textContent="No se pudo dibujar el gráfico."}}draw();return fig}
const N=x=>{const t=1/(1+0.2316419*Math.abs(x)),d=0.3989422804014327*Math.exp(-x*x/2),p=d*t*(0.31938153+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>=0?1-p:p};
const bs=(S,K,r,s,T)=>{if(T<=1e-9){return{c:Math.max(S-K,0),p:Math.max(K-S,0),d1:S>K?Infinity:-Infinity}}const d1=(Math.log(S/K)+(r+s*s/2)*T)/(s*Math.sqrt(T)),d2=d1-s*Math.sqrt(T);
 return{c:S*N(d1)-K*Math.exp(-r*T)*N(d2),p:K*Math.exp(-r*T)*N(-d2)-S*N(-d1),d1,d2,g:Math.exp(-d1*d1/2)/Math.sqrt(2*Math.PI)/(S*s*Math.sqrt(T))}};
return{widget,line,flows,waterfall,fmt,esc,N,bs,nice}})();
/* </vz> */
