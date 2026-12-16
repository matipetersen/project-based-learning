# PWA, inicio: fechas y resultados por materia (orden de tarjetas, editor, aviso al pasar la fecha), respaldo con fechas y notas.
import os,sys,json,threading,functools,http.server,datetime,tempfile
from playwright.sync_api import sync_playwright
DOCS=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),"docs")
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Q,directory=DOCS));threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f"http://127.0.0.1:{srv.server_address[1]}/";errs=[];ok=0;SHOT=sys.argv[1] if len(sys.argv)>1 else None
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x)[:300])
today=datetime.date.today();fut=today+datetime.timedelta(days=12);past=today-datetime.timedelta(days=1)
TMP=tempfile.mkdtemp()
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,kw in (("iPhone",dict(**p.devices["iPhone 13"])),("desktop",dict(viewport={'width':1000,'height':850}))):
        ctx=b.new_context(accept_downloads=True,service_workers="block",**kw);pg=ctx.new_page()
        pg.on("pageerror",lambda x:errs.append(f"JS {name} {x}"));pg.on("console",lambda m:errs.append(f"console {name} {m.text}") if m.type=="error" else None)
        W=pg.viewport_size["width"];pg.goto(URL);pg.wait_for_timeout(400)
        cards=lambda:pg.eval_on_selector_all("a.subj:not(#c-rep)","as=>as.map(a=>a.id.slice(2))")
        chk(f"{name} orden inicial",cards()==["pye","imc","fos","val","fc","cf","tfi"],cards())
        chk(f"{name} PyE lecciones",(pg.inner_text("#c-pye .n strong"),pg.inner_text("#c-pye .n small"))==("0/26","lecciones"))
        n=lambda k:(pg.inner_text(f"#c-{k} .n strong"),pg.inner_text(f"#c-{k} .n small"))
        chk(f"{name} IMC lecciones",n("imc")==("0/24","lecciones"),n("imc"))
        chk(f"{name} FC y CF lecciones",(n("fc"),n("cf"))==(("✓","rendida"),("✓","rendida")),(n("fc"),n("cf")))
        chk(f"{name} rendidas con ✓",all(n(k)==("✓","rendida") for k in ("val","fos","tfi")),[n(k) for k in ("val","fos","tfi")])
        chk(f"{name} detalle FOS","Rendida el sábado 12/12" in pg.inner_text("#c-fos .d"),pg.inner_text("#c-fos .d"))
        chk(f"{name} sin aviso",pg.locator("#ask").is_hidden())
        # editar IMC con fecha futura
        pg.click("#mat");pg.click('dialog.mm [data-k="imc"]');pg.fill("#mm-f",fut.isoformat());pg.click("#mm-s");pg.wait_for_timeout(150);pg.click("#mm-x")
        chk(f"{name} IMC cuenta días",n("imc")==("12","días"),n("imc"))
        # TFI: nota y cómo fue
        pg.click("#mat");pg.click('dialog.mm [data-k="tfi"]');pg.fill("#mm-f","2026-12-09");pg.fill("#mm-n","9");pg.fill("#mm-c","Muy conceptual, mucho Diamond-Dybvig");pg.click("#mm-s");pg.wait_for_timeout(150);pg.click("#mm-x")
        chk(f"{name} TFI nota en tarjeta",n("tfi")==("9","nota"),n("tfi"))
        chk(f"{name} TFI cómo fue en tarjeta","Diamond-Dybvig" in pg.inner_text("#c-tfi .s"),pg.inner_text("#c-tfi .s"))
        chk(f"{name} orden con fechas",cards()==["imc","pye","fos","val","tfi","fc","cf"],cards())
        chk(f"{name} sin scroll horizontal",pg.evaluate("document.documentElement.scrollWidth")<=W)
        # IMC con fecha pasada: aviso
        pg.click("#mat");pg.click('dialog.mm [data-k="imc"]');pg.fill("#mm-f",past.isoformat());pg.click("#mm-s");pg.wait_for_timeout(150);pg.click("#mm-x")
        chk(f"{name} aviso al pasar la fecha","¿Cómo te fue en IMC? Anotalo" in pg.inner_text("#ask") and n("imc")==("?","¿cómo fue?"),(pg.inner_text("#ask"),n("imc")))
        if SHOT and name=="iPhone":pg.screenshot(path=os.path.join(SHOT,"p390-inicio.png"),full_page=True)
        pg.click("#ask button");chk(f"{name} aviso abre en Rendida",pg.is_checked('dialog.mm input[value="rend"]'))
        pg.click("#mm-s");pg.wait_for_timeout(150);pg.click("#mm-x")
        chk(f"{name} aviso se va",pg.locator("#ask").is_hidden() and n("imc")==("✓","rendida"),n("imc"))
        pg.reload();pg.wait_for_timeout(300)
        chk(f"{name} persiste",n("tfi")==("9","nota") and n("imc")==("✓","rendida"),(n("tfi"),n("imc")))
        # exportar: incluye fechas y notas
        with pg.expect_download() as d:pg.click("#exp")
        j=json.load(open(d.value.path()))
        chk(f"{name} exporta meta",j.get("meta",{}).get("tfi",{}).get("nota")=="9" and j["meta"]["imc"]["estado"]=="rend",j.get("meta"))
        # importar en un dispositivo limpio: trae las notas; un registro más viejo no pisa uno más nuevo
        f1=os.path.join(TMP,f"{name}-a.json");json.dump(j,open(f1,"w"))
        old=json.loads(json.dumps(j));old["meta"]["tfi"].update(nota="4",at=1);f2=os.path.join(TMP,f"{name}-b.json");json.dump(old,open(f2,"w"))
        pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_timeout(300)
        chk(f"{name} limpio: vuelve a lo inicial",n("tfi")==("✓","rendida") and n("imc")==("0/24","lecciones"),(n("tfi"),n("imc")))
        pg.set_input_files("#imp",f1);pg.wait_for_timeout(300);m1=pg.inner_text("#msg")
        chk(f"{name} importa fechas y notas","También 2 datos de fechas y notas." in m1 and n("tfi")==("9","nota"),(m1,n("tfi")))
        pg.set_input_files("#imp",f2);pg.wait_for_timeout(300);m2=pg.inner_text("#msg")
        chk(f"{name} más viejo no pisa","fechas y notas" not in m2 and n("tfi")==("9","nota"),(m2,n("tfi")))
        ctx.close()
    b.close()
print(ok,"ok");print("ERRS",errs)
