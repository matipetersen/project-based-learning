#!/usr/bin/env python3
"""Arma la web app instalable (PWA) en <repo>/docs/ para GitHub Pages:
index.html (materias + respaldo), fc.html, cf.html, pye.html, imc.html, tfi.html, valuacion.html, fos.html, manifest, service worker e íconos.
El progreso queda en el dispositivo (localStorage) vía pwa/shim.js; nada personal va al repo."""
import os,re,json,hashlib,subprocess
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(os.path.dirname(H),"docs")
subprocess.run(["sh",os.path.join(H,"valuacion","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"imc","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"tfi","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"pye","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"fc","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"cf","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"repaso","build.sh")],check=True)
os.makedirs(OUT,exist_ok=True)
rd=lambda p:open(os.path.join(H,p),encoding="utf-8").read()
def wr(n,s,b=False):
    with open(os.path.join(OUT,n),"wb" if b else "w",**({} if b else {"encoding":"utf-8"})) as f:f.write(s)
# íconos: fondo tinta, "MF" y siete franjas (cian FC, magenta CF, naranja PyE, verde IMC, violeta TFI, azul Valuación, bordó FOS)
def icon(n):
    im=Image.new("RGB",(n,n),"#16191d");d=ImageDraw.Draw(im)
    y=int(n*.80)
    for i,c in enumerate(("#0e7490","#a3326e","#b5530f","#0f7a64","#6a3fb5","#2f6fed","#8e1f2f")):d.rectangle([i*n//7,y,(i+1)*n//7,n],fill=c)
    f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",int(n*.40))
    w=d.textlength("MF",font=f);d.text(((n-w)/2,n*.18),"MF",font=f,fill="#ffffff");return im
for n in (180,192,512):icon(n).save(os.path.join(OUT,f"icon-{n}.png"))
HEAD=('<link rel="icon" type="image/png" href="icon-192.png"><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png">'
      '<meta name="theme-color" content="#16191d"><meta name="apple-mobile-web-app-capable" content="yes">'
      '<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="MFIN">'
      '<meta name="apple-mobile-web-app-status-bar-style" content="default">')
SK=('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}'
    'body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>')
BACK=('<a href="index.html" class="mfin-back" aria-label="Volver a las materias">‹ Materias</a><style>:root{--mfin-sab:env(safe-area-inset-bottom,0px)}'
      '.mfin-back{position:fixed;z-index:50;left:calc(10px + env(safe-area-inset-left,0px));bottom:calc(10px + var(--mfin-sab));display:inline-flex;align-items:center;'
      'min-height:44px;padding:0 14px;border-radius:22px;background:#16191d;color:#fff;font:600 14px system-ui,sans-serif;text-decoration:none;'
      'box-shadow:0 4px 14px rgba(0,0,0,.25);transition:opacity .15s}.mfin-back:focus-visible{outline:3px solid #6b9bff;outline-offset:2px}'
      '.mfin-back.mfin-hide{opacity:0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){.mfin-back{transition:none}}</style>'
      # «Materias» se oculta mientras taparía un botón, campo o enlace de la página (p. ej. «Siguiente desafío» al pie de la pantalla)
      '<script>(function(){var b=document.querySelector(".mfin-back");if(!b)return;var q=0;'
      'function cover(){var r=b.getBoundingClientRect(),m=6,L=r.left-m,R=r.right+m,T=r.top-m,B=r.bottom+m;'
      'var els=document.querySelectorAll("button,a[href],input,select,textarea,summary,[role=button],[tabindex]");'
      'for(var i=0;i<els.length;i++){var e=els[i];if(e===b||b.contains(e))continue;var x=e.getBoundingClientRect();'
      'if(!x.width||!x.height||x.bottom<T||x.top>B||x.right<L||x.left>R)continue;var s=getComputedStyle(e);if(s.visibility==="hidden"||s.display==="none")continue;return true}return false}'
      'function upd(){q=0;b.classList.toggle("mfin-hide",cover())}function ask(){if(!q)q=requestAnimationFrame(upd)}'
      'addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);new MutationObserver(ask).observe(document.body,{subtree:true,childList:true,attributes:true});ask()})();'
      'if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){})</script>')
SHIM=rd("pwa/shim.js")
def app(src,subj,fixes):
    h=rd(src)
    if not h.lstrip()[:15].lower().startswith("<!doctype"):h=SK+h+"</body></html>"
    for a,b in fixes:
        assert h.count(a)==1,(src,a,h.count(a));h=h.replace(a,b)
    pre=HEAD+f'<script>window.__SUBJ="{subj}";\n{SHIM}</script>'
    h=re.sub(r"<head>",lambda m:"<head>"+pre,h,count=1,flags=re.I)
    # enlace fijo al principio de la página: siempre alcanzable aunque el flotante esté oculto
    TOP=('<a href="index.html" class="mfin-top">‹ Materias</a><style>.mfin-top{display:inline-flex;align-items:center;min-height:44px;padding:0 4px;'
         'margin:calc(4px + env(safe-area-inset-top,0px)) 0 2px;font:600 15px system-ui,sans-serif;color:inherit;text-decoration:none;opacity:.85}'
         '.mfin-top:focus-visible{outline:3px solid #6b9bff;outline-offset:2px}</style>')
    if subj=="val":TOP=TOP.replace("padding:0 4px;","padding:0 4px 0 max(12px,env(safe-area-inset-left,0px));")  # Valuación no tiene margen lateral propio
    h=re.sub(r"<body([^>]*)>",lambda m:m.group(0)+TOP,h,count=1,flags=re.I)
    i=h.lower().rindex("</body>");return h[:i]+BACK+h[i:]
val=app("valuacion/out.html","val",[("Datos: ${dbOk?\"guardados en la base\":\"solo en esta sesión\"}","Datos: ${dbOk?\"guardados en este dispositivo (exportá un respaldo desde Materias)\":\"solo en esta sesión\"}")])
fos=app("fos/desafios-fos.html","fos",[("El progreso se guarda en tu cuenta. En el chat, pedile a Claude que revise tus desafíos.","El progreso se guarda en este dispositivo. Exportá un respaldo desde «Materias».")])
imc=app("imc/out.html","imc",[("El progreso se guarda en tu cuenta.","El progreso se guarda en este dispositivo. Exportá un respaldo desde «Materias».")])
tfi=app("tfi/out.html","tfi",[("El progreso se guarda en tu cuenta.","El progreso se guarda en este dispositivo. Exportá un respaldo desde «Materias».")])
pye=app("pye/out.html","pye",[("El progreso se guarda en tu cuenta.","El progreso se guarda en este dispositivo. Exportá un respaldo desde «Materias».")])
fc=app("fc/out.html","fc",[("El progreso se guarda en tu cuenta.","El progreso se guarda en este dispositivo. Exportá un respaldo desde «Materias».")])
cf=app("cf/out.html","cf",[("El progreso se guarda en tu cuenta.","El progreso se guarda en este dispositivo. Exportá un respaldo desde «Materias».")])
rep=app("repaso/out.html","rep",[("El progreso se guarda en tu cuenta.","El progreso se guarda en este dispositivo. Exportá un respaldo desde «Materias».")])
wr("rep.html",rep);wr("fc.html",fc);wr("cf.html",cf);wr("valuacion.html",val);wr("fos.html",fos);wr("imc.html",imc);wr("tfi.html",tfi);wr("pye.html",pye)
MAT=(rd("hub/materias.js")+"\n"+rd("hub/biblio.js")).replace("</","<\\/")
wr("index.html",rd("pwa/launcher.html").replace("__PWAHEAD__",HEAD).replace("__MATERIAS__",MAT))
wr("manifest.webmanifest",json.dumps({"name":"Finales MFIN","short_name":"MFIN","lang":"es","start_url":"./index.html","scope":"./",
   "display":"standalone","background_color":"#16191d","theme_color":"#16191d",
   "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"}]},ensure_ascii=False,indent=1))
ver=hashlib.sha1((rep+val+fos+imc+tfi+pye+fc+cf+rd("pwa/launcher.html")+MAT).encode()).hexdigest()[:10]
wr("sw.js",rd("pwa/sw.js").replace("__VER__",ver));wr(".nojekyll","")
print("PWA OK:",OUT,"versión",ver,{f:round(os.path.getsize(os.path.join(OUT,f))/1024) for f in sorted(os.listdir(OUT))})
