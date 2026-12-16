# Hub: fechas y resultados por materia (estado, fecha, nota, «cómo te fue»), orden de la barra, aviso cuando pasa la fecha, persistencia en la base. 390/1000 px.
import os,sys,re,datetime
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"pwh.py"),encoding="utf-8").read()
exec(src[:src.index("URL=")])  # SK, tmp, MOCK (misma base simulada que pwh.py)
import threading,functools,http.server
# Por HTTP y no file://: con file:// Chromium a veces pierde el localStorage de la base simulada al recargar (falla del entorno de prueba, no de la app).
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Q,directory=os.path.dirname(tmp)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f"http://127.0.0.1:{srv.server_address[1]}/"+os.path.basename(tmp);errs=[];ok=0;SHOT=sys.argv[1] if len(sys.argv)>1 else None
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x)[:300])
today=datetime.date.today();fut=today+datetime.timedelta(days=40);past=today-datetime.timedelta(days=3)
DS=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        ctx=b.new_context(viewport={'width':w,'height':820});pg=ctx.new_page();pg.add_init_script(MOCK)
        pg.on("pageerror",lambda x:errs.append(f"JS {w} {x}"));pg.on("console",lambda m:errs.append(f"console {w} {m.text}") if m.type=="error" and "favicon" not in (m.location or {}).get("url","") else None)
        pg.on("dialog",lambda d:(errs.append(f"alert {w} {d.message}"),d.dismiss()))
        pg.goto(URL);pg.wait_for_timeout(1000)
        order=pg.eval_on_selector_all('#subj button:not([data-s="rep"])',"bs=>bs.map(b=>b.dataset.s)")
        chk(f"{w} orden: por rendir primero",order==["pye","imc","fos","val","fc","cf","tfi"],order)
        lab=lambda k:pg.inner_text(f'#subj [data-s="{k}"] small')
        chk(f"{w} etiquetas FC y CF",(lab("fc"),lab("cf"))==("Rendida","Rendida"))
        chk(f"{w} etiquetas iniciales",(lab("pye"),lab("imc"),lab("tfi"),lab("fos"),lab("val"))==("Sin fecha","Recursada","Rendida","Rendida","Rendida"),(lab("pye"),lab("imc"),lab("tfi"),lab("fos"),lab("val")))
        chk(f"{w} arranca en PyE",pg.get_attribute('[data-s="pye"]',"aria-pressed")=="true")
        chk(f"{w} sin aviso",pg.locator("#ask").is_hidden())
        chk(f"{w} barra sin desborde",pg.evaluate("document.getElementById('bar').scrollWidth<=innerWidth"),pg.evaluate("document.getElementById('bar').scrollWidth"))
        chk(f"{w} Valuación visible completa o con elipsis",pg.evaluate("(()=>{const n=document.getElementById('subj'),b=document.querySelector('[data-s=val]').getBoundingClientRect();return b.width>=44&&(b.right<=innerWidth||n.scrollWidth>n.clientWidth&&getComputedStyle(n).overflowX==='auto')})()"))
        # abrir el editor
        pg.click("#cfg");pg.wait_for_timeout(100)
        chk(f"{w} diálogo abierto",pg.evaluate("document.querySelector('dialog.mm').open"))
        chk(f"{w} 7 materias en la lista",pg.locator("dialog.mm .r").count()==7)
        chk(f"{w} TFI: falta anotar","Falta anotar cómo te fue" in pg.inner_text("dialog.mm"))
        box=pg.evaluate("(()=>{const r=document.querySelector('dialog.mm').getBoundingClientRect();return[r.left,r.right]})()")
        chk(f"{w} diálogo dentro de la pantalla",box[0]>=0 and box[1]<=w,box)
        if SHOT and w==390:pg.screenshot(path=os.path.join(SHOT,"m390-lista.png"))
        # IMC: fecha futura
        pg.click('dialog.mm [data-k="imc"]');pg.wait_for_timeout(50)
        chk(f"{w} IMC por rendir marcado",pg.is_checked('dialog.mm input[value="pend"]'))
        chk(f"{w} sin campos de resultado si por rendir",pg.locator("#mm-res").is_hidden())
        pg.fill("#mm-f",fut.isoformat());pg.click("#mm-s");pg.wait_for_timeout(250)
        chk(f"{w} vuelve a la lista con aviso","Guardado: IMC." in pg.inner_text("dialog.mm"),pg.inner_text("dialog.mm")[:200])
        exp=f"{DS[fut.weekday()]} {fut.day}/{fut.month} · faltan 40 días"
        chk(f"{w} etiqueta IMC con fecha",lab("imc")==exp,(lab("imc"),exp))
        # FOS: nota y comentario (con marcado que no debe interpretarse)
        pg.click('dialog.mm [data-k="fos"]');pg.wait_for_timeout(50)
        chk(f"{w} FOS rendida marcado y campos visibles",pg.is_checked('dialog.mm input[value="rend"]') and pg.locator("#mm-res").is_visible())
        pg.fill("#mm-n","8");pg.fill("#mm-c",'Salió bien <img src=x onerror="alert(1)"> el swap');pg.click("#mm-s");pg.wait_for_timeout(250)
        chk(f"{w} etiqueta FOS con nota",lab("fos")=="Rendida · 8",lab("fos"))
        chk(f"{w} comentario como texto",'<img src=x onerror="alert(1)">' in pg.inner_text("dialog.mm") and pg.locator("dialog.mm img").count()==0)
        if SHOT and w==390:
            pg.click('dialog.mm [data-k="fos"]');pg.wait_for_timeout(50);pg.screenshot(path=os.path.join(SHOT,"m390-form.png"));pg.click("#mm-b");pg.wait_for_timeout(50)
        pg.click("#mm-x");pg.wait_for_timeout(50)
        chk(f"{w} diálogo cerrado",not pg.evaluate("document.querySelector('dialog.mm').open"))
        # IMC con fecha pasada → aviso «¿Cómo te fue?»
        pg.click("#cfg");pg.click('dialog.mm [data-k="imc"]');pg.fill("#mm-f",past.isoformat());pg.click("#mm-s");pg.wait_for_timeout(250);pg.click("#mm-x")
        chk(f"{w} etiqueta pasada",lab("imc")=="¿Cómo te fue?",lab("imc"))
        chk(f"{w} aviso visible","¿Cómo te fue en IMC? Anotalo" in pg.inner_text("#ask"),pg.inner_text("#ask"))
        if SHOT and w==390:pg.screenshot(path=os.path.join(SHOT,"m390-aviso.png"))
        pg.click("#ask button");pg.wait_for_timeout(80)
        chk(f"{w} el aviso abre IMC en «Rendida»",pg.is_checked('dialog.mm input[value="rend"]') and "Instrumentos" in pg.inner_text("#mm-h"))
        pg.fill("#mm-n","7");pg.fill("#mm-c","Mucho de bonos");pg.click("#mm-s");pg.wait_for_timeout(250);pg.click("#mm-x")
        chk(f"{w} aviso desaparece",pg.locator("#ask").is_hidden())
        order=pg.eval_on_selector_all('#subj button:not([data-s="rep"])',"bs=>bs.map(b=>b.dataset.s)")
        chk(f"{w} todo rendido: la más reciente primero",order==["pye"]+[k for k,_ in sorted({"imc":past.isoformat(),"val":"2026-12-11","fos":"2026-12-12"}.items(),key=lambda x:x[1],reverse=True)]+["fc","cf","tfi"],order)
        meta=pg.evaluate("JSON.parse(localStorage.getItem('mk_meta')||'[]')")
        chk(f"{w} base: un doc por materia editada",sorted(r["__id"] for r in meta)==["fos","imc"] and all(r["__id"]==r["k"] for r in meta),meta)
        im=[r for r in meta if r["k"]=="imc"][0]
        chk(f"{w} registro IMC",im["estado"]=="rend" and im["nota"]=="7" and im["fecha"]==past.isoformat() and isinstance(im["at"],(int,float)),im)
        # las colecciones de las materias no se tocaron
        chk(f"{w} colecciones de materias intactas",pg.evaluate("localStorage.getItem('mk_imc')")is None,pg.evaluate("localStorage.getItem('mk_imc')"))
        pg.reload()
        try:pg.wait_for_function("document.querySelector('[data-s=imc] small').textContent.startsWith('Rendida')",timeout=6000)
        except Exception:pass
        chk(f"{w} persiste tras recargar",(lab("imc"),lab("fos"))==("Rendida · 7","Rendida · 8"),(lab("imc"),lab("fos"),pg.evaluate("Object.keys(localStorage)")))
        # volver a «por rendir» sin fecha
        pg.click("#cfg");pg.click('dialog.mm [data-k="imc"]');pg.check('dialog.mm input[value="pend"]');pg.fill("#mm-f","");pg.click("#mm-s");pg.wait_for_timeout(250);pg.click("#mm-x")
        chk(f"{w} vuelve a por rendir sin fecha",lab("imc")=="Recursada" and pg.eval_on_selector_all('#subj button:not([data-s="rep"])',"bs=>bs.slice(0,2).map(b=>b.dataset.s).join()")=="pye,imc",lab("imc"))
        chk(f"{w} sin scroll horizontal",pg.evaluate("document.documentElement.scrollWidth<=innerWidth"))
        # la app de la materia sigue funcionando dentro del marco
        fr=pg.frame_locator("#frames iframe:not([hidden])")
        chk(f"{w} marco PyE funciona",fr.locator("#v-learn .les").count()==26,fr.locator("#v-learn .les").count())
        ctx.close()
    b.close()
os.remove(tmp)
print(ok,"ok");print("ERRS",errs)
