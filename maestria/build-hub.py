#!/usr/bin/env python3
"""Arma maestria/out/finales-mfin.html: barra de materias + las siete apps embebidas (cada una en su marco)."""
import json,os,subprocess
H=os.path.dirname(os.path.abspath(__file__))
subprocess.run(["sh",os.path.join(H,"valuacion","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"imc","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"tfi","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"pye","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"fc","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"cf","build.sh")],check=True)
subprocess.run(["sh",os.path.join(H,"repaso","build.sh")],check=True)
# Las páginas publicadas como artefacto no traen esqueleto (claude.ai lo agrega al publicar). Dentro de un marco
# hay que agregarlo igual que la plataforma, o la app carga en modo quirks y sin <head> donde conectar la base.
SK=('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">'
    '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}'
    'body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>')
def page(p):
    h=open(p,encoding="utf-8").read()
    return h if h.lstrip()[:15].lower().startswith("<!doctype") else SK+h+"</body></html>"
def emb(p):return json.dumps(page(p),ensure_ascii=False).replace("<","\\u003c")
t=open(os.path.join(H,"hub","hub.html"),encoding="utf-8").read()
assert t.count("__PYE__")==1 and t.count("__VAL__")==1 and t.count("__FOS__")==1 and t.count("__IMC__")==1 and t.count("__TFI__")==1 and t.count("__FC__")==1 and t.count("__CF__")==1
assert t.count("__MATERIAS__")==1 and t.count("__REP__")==1
t=t.replace("__MATERIAS__",(open(os.path.join(H,"hub","materias.js"),encoding="utf-8").read()+"\n"+open(os.path.join(H,"hub","biblio.js"),encoding="utf-8").read()).replace("</","<\\/"))
t=t.replace("__REP__",emb(os.path.join(H,"repaso","out.html")))
t=t.replace("__VAL__",emb(os.path.join(H,"valuacion","out.html"))).replace("__FOS__",emb(os.path.join(H,"fos","desafios-fos.html"))).replace("__IMC__",emb(os.path.join(H,"imc","out.html"))).replace("__TFI__",emb(os.path.join(H,"tfi","out.html"))).replace("__PYE__",emb(os.path.join(H,"pye","out.html"))).replace("__FC__",emb(os.path.join(H,"fc","out.html"))).replace("__CF__",emb(os.path.join(H,"cf","out.html")))
os.makedirs(os.path.join(H,"out"),exist_ok=True);o=os.path.join(H,"out","finales-mfin.html");open(o,"w",encoding="utf-8").write(t)
print("hub OK:",o,round(len(t.encode())/1024),"KB")
