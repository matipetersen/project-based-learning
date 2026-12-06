#!/usr/bin/env python3
"""Empaqueta las lecciones «a mano» para cada app: fos/amano-data.js y valuacion/amano-data.js (const AMANO_PAGES).
A cada página le reescribe los enlaces entre lecciones (las URLs de claude.ai pasan a #am-<clave>) y le agrega el puente
que avisa a la app cada «Comprobar» (para registrar la práctica) y cada cambio de lección."""
import os,json,re,subprocess
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
subprocess.run(["python3",os.path.join(H,"valuacion","amano","make-pages.py")],check=True,stdout=subprocess.DEVNULL)
FOS=[("paridad","Paridad y cotas","Paridad",["L10","L11"]),("binomial","Árbol binomial","Binomial",["L13"]),("delta","Delta hedging","Binomial",["L13b"]),
     ("estrategias","Estrategias","Estrategias",["L12"]),("bs","Black-Scholes","Black-Scholes",["L14"]),("griegas","Griegas","Black-Scholes",["L14"])]
URLS={"XwZQPNHWsHqEq5CUKi92Q4":"paridad","T1XggwFCUJNRJQsq9R1Pkz":"binomial","PSCQjtYWpy1WEp1AeQB7Yy":"delta","XiuLE7vA1j93s3QJ54Nqy8":"estrategias","Lwc9dS9vupsvzYTD4nXcJQ":"bs"}
VAL=[("v-costo","Costo de capital","Costo de capital",["capm","hamada","wacc","pais"]),("v-flujo","Flujo de fondos","Flujo de fondos",["fcff","fcfe"]),
     ("v-cto","Capital de trabajo","Capital de trabajo",["cto"]),("v-vt","Valor terminal y equity","Valor terminal",["gordon","gimpl","apv","bridge"]),
     ("v-apple","Casos Apple y múltiplos","Múltiplos y equity",["mult"])]
BRIDGE='''<script>(function(){var K=%s;
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#am-"]');if(!a)return;e.preventDefault();try{parent.__amanoGo(a.getAttribute("href").slice(4))}catch(_){}});
var last=new WeakMap(),lp=new WeakMap();new MutationObserver(function(){document.querySelectorAll(".score").forEach(function(el){var m=/(\\d+) de (\\d+) bien/.exec(el.textContent||"");if(!m)return;
var lab=el.closest(".lab")||document,p=lab.querySelector(".prob"),prob=p?p.textContent:"",s=lab.querySelector(".sol"),shown=!!(s&&!s.hidden),sig=prob+"|"+m[0]+"|"+shown;
if(last.get(el)===sig)return;last.set(el,sig);try{parent.__amanoLog&&parent.__amanoLog(K,+m[1],+m[2],prob,shown)}catch(_){}});
document.querySelectorAll(".prob").forEach(function(el){var t=el.textContent||"";if(lp.get(el)!==undefined&&lp.get(el)!==t){try{parent.__amanoNew&&parent.__amanoNew(K)}catch(_){}}lp.set(el,t)})}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["hidden"]});
})()</script>'''
def pack(app,items,folder):
    out={}
    for key,title,topic,les in items:
        h=open(os.path.join(H,app,"amano",key+".html"),encoding="utf-8").read()
        h=re.sub(r'https://claude\.ai/artifact/([A-Za-z0-9]+)',lambda m:"#am-"+URLS.get(m.group(1),m.group(1)),h)
        i=h.lower().rindex("</body>");h=h[:i]+BRIDGE%json.dumps(key)+h[i:]
        out[key]={"key":key,"title":title,"topic":topic,"les":les,"html":h}
    js="/* Generado por shared/build-amano.py: no editar a mano. */\nconst AMANO_PAGES="+json.dumps(out,ensure_ascii=False).replace("<","\\u003c")+";\n"
    open(os.path.join(H,app,"amano-data.js"),"w",encoding="utf-8").write(js);return len(js)
print("a mano:",{"fos":pack("fos",FOS,"fos"),"valuacion":pack("valuacion",VAL,"valuacion")},"bytes")
