# Web app (PWA) servida por HTTP, con emulación de iPhone: lanzador, guardado local, respaldo, sin conexión.
import os,sys,json,threading,functools,http.server
from playwright.sync_api import sync_playwright
DOCS=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),"docs")
BACKUP=sys.argv[1] if len(sys.argv)>1 else None
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=DOCS))
srv.RequestHandlerClass.log_message=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f"http://127.0.0.1:{srv.server_address[1]}/";errs=[];ok=0
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x))
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,kw in (("iPhone",dict(**p.devices["iPhone 13"])),("desktop",dict(viewport={'width':1000,'height':850}))):
        ctx=b.new_context(timezone_id="America/Argentina/Buenos_Aires",accept_downloads=True,**kw);pg=ctx.new_page()
        pg.on("pageerror",lambda x:errs.append(f"JS {name} {x}"));pg.on("requestfailed",lambda r:print("FAILED",name,r.url[:90],r.failure));pg.on("console",lambda m:errs.append(f"console {name} {m.text}") if m.type=="error" else None)
        W=pg.viewport_size["width"]
        pg.goto(URL);pg.wait_for_timeout(600)
        chk(f"{name} lanzador",pg.locator("a.subj").count()==4)
        chk(f"{name} cuenta regresiva",pg.inner_text("#c-val .n strong").strip().isdigit() or pg.inner_text("#c-val .n strong").strip() in ("Hoy","✓"),pg.inner_text("#c-val .n strong"))
        chk(f"{name} manifest",pg.evaluate("fetch('manifest.webmanifest').then(r=>r.json()).then(j=>j.display)")=="standalone")
        pg.wait_for_function("navigator.serviceWorker&&navigator.serviceWorker.controller!==undefined",timeout=5000)
        chk(f"{name} sw registrado",pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>!!r)"))
        chk(f"{name} sin scroll horizontal (inicio)",pg.evaluate("document.documentElement.scrollWidth")<=W)
        if name=="iPhone":pg.screenshot(path=os.path.join(DOCS,"..","maestria","out","p_home.png"))
        chk(f"{name} IMC lecciones 0/24",pg.inner_text("#c-imc .n strong")=="0/24",pg.inner_text("#c-imc .n strong"))
        # IMC
        pg.click("#c-imc");pg.wait_for_timeout(800)
        chk(f"{name} IMC conectada",pg.inner_text("#sync").startswith("El progreso se guarda en este dispositivo"),pg.inner_text("#sync"))
        pg.evaluate("IMC.save({cid:'lesson:m1a',kind:'lesson',les:'m1a',mod:1,title:'t',xp:20})")
        chk(f"{name} IMC guarda local",pg.evaluate("Object.values(JSON.parse(localStorage.getItem('mfin:imc'))).some(r=>r.les==='m1a')"))
        chk(f"{name} sin scroll horizontal (imc)",pg.evaluate("document.documentElement.scrollWidth")<=W)
        if name=="iPhone":pg.screenshot(path=os.path.join(DOCS,"..","maestria","out","p_imc.png"))
        pg.reload();pg.wait_for_timeout(600);chk(f"{name} IMC persiste",pg.evaluate("IMC.log.some(r=>r.les==='m1a')"))
        pg.click(".mfin-top");pg.wait_for_timeout(500)
        chk(f"{name} IMC lecciones 1/24",pg.inner_text("#c-imc .n strong")=="1/24",pg.inner_text("#c-imc .n strong"))
        # TFI
        chk(f"{name} TFI rendida",pg.inner_text("#c-tfi .n strong")=="✓" and pg.inner_text("#c-tfi .n small")=="rendida",pg.inner_text("#c-tfi .n"))
        pg.click("#c-tfi");pg.wait_for_timeout(800)
        chk(f"{name} TFI conectada",pg.inner_text("#sync").startswith("El progreso se guarda en este dispositivo"),pg.inner_text("#sync"))
        pg.evaluate("TFI.save({cid:'lesson:m1a',kind:'lesson',les:'m1a',mod:1,title:'t',xp:20})")
        chk(f"{name} TFI guarda local",pg.evaluate("Object.values(JSON.parse(localStorage.getItem('mfin:tfi'))).some(r=>r.les==='m1a')"))
        chk(f"{name} TFI no toca IMC",pg.evaluate("Object.values(JSON.parse(localStorage.getItem('mfin:imc'))).length")==1)
        chk(f"{name} sin scroll horizontal (tfi)",pg.evaluate("document.documentElement.scrollWidth")<=W)
        if name=="iPhone":pg.screenshot(path=os.path.join(DOCS,"..","maestria","out","p_tfi.png"))
        pg.reload();pg.wait_for_timeout(600);chk(f"{name} TFI persiste",pg.evaluate("TFI.log.some(r=>r.les==='m1a')"))
        pg.click(".mfin-top");pg.wait_for_timeout(500)
        chk(f"{name} TFI rendida, guarda registros","1 registro" in pg.inner_text("#c-tfi .s") or "registros guardados" in pg.inner_text("#c-tfi .s"),pg.inner_text("#c-tfi .s"))
        # Valuación
        pg.click("#c-val");pg.wait_for_timeout(800)
        chk(f"{name} Valuación conectada",pg.evaluate("dbOk")==True)
        pg.evaluate("save({cid:'pwa1',kind:'train',topic:'Costo de capital',title:'t',correct:true,firstTry:true,answer:'',xp:45,at:Date.now()})")
        chk(f"{name} Valuación guarda local",pg.evaluate("'pwa1' in JSON.parse(localStorage.getItem('mfin:val'))"))
        chk(f"{name} meta cumplida",pg.inner_text("#day").find("Meta")>=0,pg.inner_text("#day"))
        chk(f"{name} botón Materias",pg.locator(".mfin-top").is_visible() and pg.locator(".mfin-back").count()==1)
        chk(f"{name} sin scroll horizontal (val)",pg.evaluate("document.documentElement.scrollWidth")<=W)
        if name=="iPhone":pg.screenshot(path=os.path.join(DOCS,"..","maestria","out","p_val.png"))
        pg.reload();pg.wait_for_timeout(800);chk(f"{name} Valuación persiste",pg.evaluate("logs.some(r=>r.cid==='pwa1')"))
        # FOS
        pg.click(".mfin-top");pg.wait_for_timeout(500);pg.click("#c-fos");pg.wait_for_timeout(900)
        chk(f"{name} FOS conectada",pg.evaluate("col!==null"))
        pg.evaluate("setTab('play')");chk(f"{name} sin lecciones: aviso",("ninguna lección" in pg.inner_text("#card")),pg.inner_text("#card")[:80]);pg.uncheck("#f-learned");pg.wait_for_timeout(100);pg.evaluate("award(cur,true,true,'pwa')");pg.wait_for_timeout(100)
        chk(f"{name} FOS guarda local",pg.evaluate("Object.values(JSON.parse(localStorage.getItem('mfin:fos'))).some(r=>r.answer==='pwa')"))
        pg.reload();pg.wait_for_timeout(900);chk(f"{name} FOS persiste",pg.evaluate("log.some(r=>r.answer==='pwa')"))
        chk(f"{name} FOS sin duplicados",pg.evaluate("log.filter(r=>r.answer==='pwa').length")==1,pg.evaluate("log.filter(r=>r.answer==='pwa').length"))
        chk(f"{name} sin scroll horizontal (fos)",pg.evaluate("document.documentElement.scrollWidth")<=W)
        if name=="iPhone":pg.screenshot(path=os.path.join(DOCS,"..","maestria","out","p_fos.png"))
        pg.click(".mfin-top");pg.wait_for_timeout(500)
        chk(f"{name} lanzador ve progreso",pg.inner_text("#c-val .s").startswith("Hoy: 45"),pg.inner_text("#c-val .s"))
        # importar respaldo real (dos veces: la segunda no debe sumar nada)
        if BACKUP:
            pg.set_input_files("#imp",BACKUP);pg.wait_for_timeout(400);m1=pg.inner_text("#msg")
            pg.set_input_files("#imp",BACKUP);pg.wait_for_timeout(400);m2=pg.inner_text("#msg")
            ids=json.load(open(BACKUP));have=pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('mfin:val')))")
            chk(f"{name} importa todo Valuación",all(r["cid"] in have for r in ids["val"]),m1)
            chk(f"{name} importa todo FOS","189 de FOS" in m1,m1)
            import re;chk(f"{name} reimportar no duplica",re.findall(r"(\d+) (?:registros nuevos )?de",m2) and all(x=="0" for x in re.findall(r"(\d+) (?:registros nuevos )?de",m2)),m2)
            pg.click("#c-fos");pg.wait_for_timeout(900)
            chk(f"{name} FOS con historial importado",pg.evaluate("log.length")>=190,pg.evaluate("log.length"))
            RV="(()=>{const t=%d+2*864e5,st=revState(log,t);return Object.keys(st).filter(k=>st[k].ready).length})()"%max(r["at"] for r in ids["fos"])  # fijo a la fecha del respaldo (la ventana de repaso vence)
            chk(f"{name} repaso con historial",pg.evaluate(RV)>=30,pg.evaluate(RV))
            pg.click(".mfin-top");pg.wait_for_timeout(400);pg.click("#c-val");pg.wait_for_timeout(800)
            chk(f"{name} Valuación lecciones importadas",pg.evaluate("LES.filter(l=>starsOf(l.id)>0).length")>=5,pg.evaluate("LES.filter(l=>starsOf(l.id)>0).length"))
            pg.click(".mfin-top");pg.wait_for_timeout(400)
        # exportar
        with pg.expect_download() as d:pg.click("#exp")
        j=json.load(open(d.value.path()));chk(f"{name} exporta",len(j["val"])>=1 and len(j["fos"])>=1 and len(j["imc"])>=1 and len(j["tfi"])>=1,(len(j["val"]),len(j["fos"]),len(j.get("imc",[])),len(j.get("tfi",[]))))
        # sin conexión
        pg.wait_for_timeout(500);ctx.set_offline(True)
        try:
            pg.reload();pg.wait_for_timeout(500);chk(f"{name} inicio sin conexión",pg.locator("a.subj").count()==4)
            pg.click("#c-fos");pg.wait_for_timeout(900);chk(f"{name} FOS sin conexión",pg.evaluate("typeof revState")=="function")
            pg.click(".mfin-top");pg.wait_for_timeout(400);pg.click("#c-imc");pg.wait_for_timeout(900);chk(f"{name} IMC sin conexión",pg.evaluate("typeof IMC")=="object")
            pg.click(".mfin-top");pg.wait_for_timeout(400);pg.click("#c-tfi");pg.wait_for_timeout(900);chk(f"{name} TFI sin conexión",pg.evaluate("typeof TFI")=="object")
        except Exception as e:errs.append(f"{name} offline {e}")
        ctx.set_offline(False);ctx.close()
    b.close()
srv.shutdown();print(ok,"ok");print("ERRS",[e for e in errs if "net::ERR_INTERNET_DISCONNECTED" not in e and "fonts.g" not in e])
