/* Materias: estado (por rendir / rendida), fecha del final, nota y «¿cómo te fue?».
   Lo comparten la barra del hub (guarda en la base de claude.ai) y el inicio de la PWA (guarda en el dispositivo).
   Cada materia es un registro {k, estado:"pend"|"rend", fecha:"AAAA-MM-DD"|"", nota, com, at}; gana el de «at» más nuevo.
   Sin registro guardado vale el estado inicial de DEF. */
var MFIN_MAT=(function(){
var ORD=["fc","cf","pye","imc","tfi","val","fos"];
var N={fc:{c:"FC",l:"Finanzas Corporativas"},cf:{c:"CF",l:"Contabilidad Financiera"},pye:{c:"PyE",l:"Probabilidad y Estadística"},imc:{c:"IMC",l:"Instrumentos de Mercado de Capitales"},tfi:{c:"TFI",l:"Tópicos de Finanzas Internacionales"},val:{c:"Valuación",l:"Valuación"},fos:{c:"FOS",l:"Futuros, Opciones y Swaps"}};
var DEF={fc:{estado:"rend",fecha:""},cf:{estado:"rend",fecha:""},pye:{estado:"pend",fecha:""},imc:{estado:"pend",fecha:""},tfi:{estado:"rend",fecha:""},val:{estado:"rend",fecha:"2026-12-11"},fos:{estado:"rend",fecha:"2026-12-12"}};
var DS=["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"],DL=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
function okDate(f){return typeof f==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(f)&&!isNaN(new Date(f+"T12:00").getTime())}
function str(s,n){return typeof s==="string"?s.slice(0,n):typeof s==="number"?String(s):""}
function full(saved){var o={};ORD.forEach(function(k){var s=saved&&saved[k];
  o[k]=s&&typeof s.at==="number"?{k:k,estado:s.estado==="rend"?"rend":"pend",fecha:okDate(s.fecha)?s.fecha:"",nota:str(s.nota,12).trim(),com:str(s.com,2000),at:s.at}
   :{k:k,estado:DEF[k].estado,fecha:DEF[k].fecha,nota:"",com:"",at:0}});return o}
function newer(a,b){return !a||typeof a.at!=="number"?b:!b||typeof b.at!=="number"?a:b.at>a.at?b:a}
function dt(f){var p=f.split("-");return new Date(+p[0],+p[1]-1,+p[2])}
function days(f){if(!okDate(f))return null;var t=new Date(),a=new Date(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((dt(f)-a)/864e5)}
function fmt(f,long){if(!okDate(f))return"";var d=dt(f);return(long?DL:DS)[d.getDay()]+" "+d.getDate()+"/"+(d.getMonth()+1)}
/* ¿Pasó la fecha y sigue «por rendir»? Entonces toca preguntar cómo fue. */
function ask(m){var n=days(m.fecha);return m.estado==="pend"&&n!==null&&n<0}
/* Texto corto para la barra del hub. */
function short(m,dflt){var n=days(m.fecha);
  if(m.estado==="rend")return m.nota?"Rendida · "+m.nota:"Rendida";
  if(n===null)return dflt||"Sin fecha";
  return n>1?fmt(m.fecha)+" · faltan "+n+" días":n===1?fmt(m.fecha)+" · es mañana":n===0?"Hoy rendís":"¿Cómo te fue?"}
/* Por rendir primero (con fecha, la más cercana antes; sin fecha después), luego las rendidas (la más reciente primero; sin fecha al final). */
function order(st){return ORD.slice().sort(function(a,b){var x=st[a],y=st[b],r=function(m){return(m.estado==="rend"?2:0)+(m.fecha?0:1)};
  if(r(x)!==r(y))return r(x)-r(y);if(x.fecha&&y.fecha&&x.fecha!==y.fecha)return(x.estado==="rend"?-1:1)*(x.fecha<y.fecha?-1:1);return ORD.indexOf(a)-ORD.indexOf(b)})}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function summ(m){var n=days(m.fecha);
  if(m.estado==="rend")return"Rendida"+(m.fecha?" el "+fmt(m.fecha,true).toLowerCase():"")+(m.nota?" · nota "+m.nota:"");
  if(n===null)return"Por rendir · sin fecha";return"Por rendir · "+fmt(m.fecha,true).toLowerCase()+(n>1?" (faltan "+n+" días)":n===1?" (mañana)":n===0?" (hoy)":" (ya pasó)")}

var CSS='.mm{border:1px solid var(--ln);border-radius:16px;padding:0;background:var(--card,var(--bar,#fff));color:var(--fg);width:min(520px,calc(100vw - 24px));max-height:calc(100dvh - 24px);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'+
 '.mm::backdrop{background:rgba(0,0,0,.45)}.mm .in{padding:16px;display:flex;flex-direction:column;gap:12px}'+
 '.mm h2{margin:0;font-size:18px}.mm p{margin:0}.mm .mu{color:var(--mu);font-size:13px}'+
 '.mm .r{display:flex;gap:10px;align-items:center;border-left:5px solid var(--c);padding:8px 0 8px 10px;border-bottom:1px solid var(--ln)}.mm .r>div{flex:1;min-width:0}'+
 '.mm .r b{display:block}.mm .r .cm{font-size:13px;color:var(--mu);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '.mm button{font:inherit;font-weight:600;min-height:44px;padding:8px 14px;border-radius:10px;border:1px solid var(--ln);background:var(--bg);color:var(--fg);cursor:pointer}'+
 '.mm button.pri{background:var(--c,var(--fg));border-color:var(--c,var(--fg));color:var(--card,var(--bar,#fff))}'+
 '.mm button:focus-visible,.mm input:focus-visible,.mm textarea:focus-visible,.mm .seg label:focus-within{outline:3px solid var(--c,var(--fg));outline-offset:2px}'+
 '.mm .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}'+
 '.mm fieldset{border:0;margin:0;padding:0}.mm legend,.mm .lab{font-size:13px;font-weight:600;color:var(--mu);margin-bottom:4px;display:block}'+
 '.mm .seg{display:flex;gap:6px}.mm .seg label{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border:1px solid var(--ln);border-radius:10px;cursor:pointer;font-weight:600}'+
 '.mm .seg input{accent-color:var(--c)}.mm .seg label:has(input:checked){border-color:var(--c);box-shadow:0 0 0 1px var(--c) inset}'+
 '.mm input[type=date],.mm input[type=text],.mm textarea{font:inherit;font-size:16px;width:100%;box-sizing:border-box;min-height:44px;padding:8px 10px;border-radius:10px;border:1px solid var(--ln);background:var(--bg);color:var(--fg)}'+
 '.mm textarea{min-height:120px;resize:vertical}.mm .nota{max-width:9em}.mm .msg{font-size:13px;color:var(--mu);min-height:18px}';
var dlg=null;
/* open(st, save, k?, rend?): lista de materias; con k abre directo el formulario de esa materia (rend=true lo deja en «Rendida»).
   save(k, registro) devuelve una promesa; al terminar se vuelve a la lista. */
function open(st,save,k0,rend0){
  if(!document.getElementById("mm-css")){var s=document.createElement("style");s.id="mm-css";s.textContent=CSS;document.head.appendChild(s)}
  if(!dlg){dlg=document.createElement("dialog");dlg.className="mm";dlg.setAttribute("aria-labelledby","mm-h");document.body.appendChild(dlg);
    dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()})}
  var msg="";
  function list(){dlg.style.removeProperty("--c");
    dlg.innerHTML='<div class="in"><h2 id="mm-h">Fechas y resultados</h2><p class="mu">Marcá cada materia como por rendir o rendida, con la fecha del final. Cuando la rindas, anotá la nota y cómo te fue.</p><div>'+
     order(st).map(function(k){var m=st[k];return'<div class="r" style="--c:var(--'+k+')"><div><b>'+esc(N[k].l)+'</b><span class="mu">'+esc(summ(m))+'</span>'+(m.com?'<div class="cm">'+esc(m.com)+'</div>':m.estado==="rend"?'<div class="cm">Falta anotar cómo te fue</div>':ask(m)?'<div class="cm">Ya pasó la fecha: ¿cómo te fue?</div>':"")+'</div><button type="button" data-k="'+k+'" aria-label="Editar '+esc(N[k].l)+'">Editar</button></div>'}).join("")+
     '</div><div class="msg" role="status">'+esc(msg)+'</div><div class="row"><button type="button" class="pri" id="mm-x">Listo</button></div></div>';
    [].forEach.call(dlg.querySelectorAll("[data-k]"),function(b){b.onclick=function(){form(b.dataset.k)}});
    dlg.querySelector("#mm-x").onclick=function(){dlg.close()};msg=""}
  function form(k,rend){var m=st[k],es=rend?"rend":m.estado;dlg.style.setProperty("--c","var(--"+k+")");
    dlg.innerHTML='<form class="in" method="dialog"><h2 id="mm-h">'+esc(N[k].l)+'</h2>'+
     '<fieldset><legend>Estado</legend><div class="seg"><label><input type="radio" name="es" value="pend"'+(es==="pend"?" checked":"")+'> Por rendir</label><label><input type="radio" name="es" value="rend"'+(es==="rend"?" checked":"")+'> Rendida</label></div></fieldset>'+
     '<label><span class="lab" id="mm-fl">Fecha del final</span><input type="date" id="mm-f" value="'+esc(m.fecha)+'"></label><p class="mu" id="mm-fh">Si todavía no la sabés, dejala vacía.</p>'+
     '<div id="mm-res"><label><span class="lab">Nota (opcional)</span><input type="text" class="nota" id="mm-n" maxlength="12" inputmode="decimal" autocomplete="off" value="'+esc(m.nota)+'"></label>'+
     '<label style="display:block;margin-top:10px"><span class="lab">¿Cómo te fue?</span><textarea id="mm-c" maxlength="2000" placeholder="Qué tomaron, qué te costó, qué estudiarías distinto…">'+esc(m.com)+'</textarea></label></div>'+
     '<div class="msg" role="status" id="mm-m"></div><div class="row"><button type="button" id="mm-b">Volver</button><button type="submit" class="pri" id="mm-s">Guardar</button></div></form>';
    var f=dlg.querySelector("form"),res=dlg.querySelector("#mm-res");
    function sync(){var r=f.es.value==="rend";res.hidden=!r;dlg.querySelector("#mm-fh").textContent=r?"La fecha en que la rendiste (opcional).":"Si todavía no la sabés, dejala vacía."}
    [].forEach.call(f.querySelectorAll("input[name=es]"),function(i){i.onchange=sync});sync();
    dlg.querySelector("#mm-b").onclick=list;
    f.onsubmit=function(e){e.preventDefault();var fe=dlg.querySelector("#mm-f").value,r=f.es.value==="rend";
      var rec={k:k,estado:r?"rend":"pend",fecha:okDate(fe)?fe:"",nota:r?dlg.querySelector("#mm-n").value.trim().slice(0,12):m.nota,com:r?dlg.querySelector("#mm-c").value.slice(0,2000):m.com,at:Date.now()};
      var sb=dlg.querySelector("#mm-s");sb.disabled=true;
      Promise.resolve().then(function(){return save(k,rec)}).then(function(){st[k]=rec;msg="Guardado: "+N[k].c+".";list()},
        function(){sb.disabled=false;dlg.querySelector("#mm-m").textContent="No se pudo guardar. Probá de nuevo."})}}
  if(k0&&N[k0])form(k0,rend0);else list();
  if(!dlg.open){try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}}
}
return{CSS:CSS,ORD:ORD,N:N,full:full,newer:newer,days:days,fmt:fmt,ask:ask,short:short,order:order,summ:summ,open:open};
})();
