/* Adaptador local de window.claude para la web app (fuera de claude.ai).
   Misma interfaz que el runtime de artefactos: claude.use("db") → collection(n).doc(id).set / add / onSnapshot.
   Cada materia guarda en localStorage["mfin:"+SUBJ] un objeto {id: registro}. "sample" (corrector de Claude) no existe acá: null. */
(function(){var SUBJ=window.__SUBJ,KEY="mfin:"+SUBJ,subs=[];
function rd(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){return{}}}
function wr(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true}catch(e){return false}}
function snap(){var o=rd(),docs=Object.keys(o).map(function(id){return{id:id,exists:true,data:function(){return o[id]}}});
  return{docs:docs,size:docs.length,empty:!docs.length,docChanges:function(){return[]},metadata:{fromCache:false,hasPendingWrites:false}}}
function fire(){var s=snap();subs.forEach(function(cb){try{cb(s)}catch(e){}})}
function put(id,r){var o=rd();o[id]=r;if(!wr(o))return Promise.reject(new Error("No hay espacio para guardar"));setTimeout(fire,0);return Promise.resolve({id:id})}
var col={doc:function(id){return{set:function(r){return put(String(id),r)}}},
  add:function(r){return put(String(r&&r.cid||"x")+"|"+String(r&&r.at||Date.now()),r)},
  onSnapshot:function(cb){subs.push(cb);setTimeout(function(){cb(snap())},0);return function(){subs=subs.filter(function(x){return x!==cb})}}};
var db={collection:function(){return col},doc:function(){return null}};
window.claude={use:function(n){return Promise.resolve(n==="db"?db:null)}};
addEventListener("storage",function(e){if(e.key===KEY)fire()});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
})();
