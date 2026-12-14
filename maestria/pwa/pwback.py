# «‹ Materias» no tapa botones: iPhone simulado (402 × 874, barra de inicio de 34 px), barrido completo de FOS y Valuación.
import os,threading,functools,http.server
from playwright.sync_api import sync_playwright
DOCS=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),"docs")
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=DOCS));srv.RequestHandlerClass.log_message=lambda *a:None
threading.Thread(target=srv.serve_forever,daemon=True).start();BASE=f"http://127.0.0.1:{srv.server_address[1]}/";errs=[];ok=0
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x)[:200])
COVER="""()=>{const b=document.querySelector('.mfin-back');if(b.classList.contains('mfin-hide'))return {visible:false,hit:[]};const r=b.getBoundingClientRect();
 const hit=[...document.querySelectorAll('button,a[href],input,select,textarea,summary,[role=button]')].filter(e=>e!==b&&!b.contains(e)).filter(e=>{const x=e.getBoundingClientRect();
  if(!x.width||!x.height)return false;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none')return false;return !(x.bottom<=r.top||x.top>=r.bottom||x.right<=r.left||x.left>=r.right)}).map(e=>(e.textContent||e.name||e.tagName).trim().slice(0,30));
 return {visible:true,hit}}"""
def sweep(pg,tag):
    H=pg.evaluate("document.documentElement.scrollHeight");vis=0
    for y in range(0,H,37):
        pg.evaluate(f"window.scrollTo(0,{y})");pg.wait_for_timeout(40);r=pg.evaluate(COVER)
        if r["visible"]:vis+=1
        chk(f"{tag} y={y} no tapa nada",not r["hit"],r["hit"])
    chk(f"{tag} «Materias» aparece cuando la esquina está libre",vis>0,vis)
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':402,'height':874},device_scale_factor=3,is_mobile=True,has_touch=True)
    pg=ctx.new_page();pg.on("pageerror",lambda x:errs.append(f"JS {x}"))
    pg.goto(BASE+"fos.html");pg.wait_for_timeout(800);pg.add_style_tag(content=":root{--mfin-sab:34px!important}");pg.wait_for_timeout(100)
    bb=pg.locator(".mfin-back").bounding_box();chk("con barra de inicio, «Materias» sube 34 px",abs((874-(bb["y"]+bb["height"]))-44)<1,bb)
    pg.evaluate("setTab('play')");pg.uncheck("#f-learned");pg.evaluate("setMode('build')");pg.wait_for_timeout(150)
    pg.evaluate("resultBox($('card'),true,25,null)");pg.wait_for_timeout(100)
    # el caso reportado: «Siguiente desafío» justo al pie de la pantalla, en la esquina de «Materias»
    pg.evaluate("(()=>{const n=[...document.querySelectorAll('#card button')].find(x=>x.textContent.includes('Siguiente desafío'));const r=n.getBoundingClientRect();window.scrollBy(0,r.bottom-(innerHeight-60))})()");pg.wait_for_timeout(120)
    n=pg.locator("#card button:has-text('Siguiente desafío')");nb=n.bounding_box()
    chk("caso reportado: el botón está en la esquina",nb["y"]+nb["height"]>874-100,nb)
    chk("caso reportado: «Materias» se oculta",pg.evaluate("document.querySelector('.mfin-back').classList.contains('mfin-hide')"))
    top=pg.evaluate(f"document.elementFromPoint({nb['x']+20},{nb['y']+nb['height']/2}).textContent.trim()")
    chk("caso reportado: el toque llega a «Siguiente desafío»",top.startswith("Siguiente desafío"),top)
    before=pg.inner_text("#card")[:80];pg.mouse.click(nb["x"]+20,nb["y"]+nb["height"]/2);pg.wait_for_timeout(150)
    chk("caso reportado: tocarlo pasa al siguiente desafío",pg.inner_text("#card")[:80]!=before or "Siguiente desafío" not in pg.inner_text("#card"))
    pg.evaluate("resultBox($('card'),true,25,null)");sweep(pg,"FOS desafíos")
    pg.evaluate("setTab('learn')");pg.wait_for_timeout(100);sweep(pg,"FOS aprender")
    pg.goto(BASE+"valuacion.html");pg.wait_for_timeout(800);pg.add_style_tag(content=":root{--mfin-sab:34px!important}");sweep(pg,"Valuación aprender")
    pg.evaluate("tab='calc';cur=null;nav();render()");pg.wait_for_timeout(100);sweep(pg,"Valuación cálculo")
    pg.goto(BASE+"imc.html");pg.wait_for_timeout(800);pg.add_style_tag(content=":root{--mfin-sab:34px!important}");sweep(pg,"IMC aprender")
    pg.evaluate("IMC.setTab('play')");pg.wait_for_timeout(100);pg.locator("#play-card .opt").first.click();pg.wait_for_timeout(80);sweep(pg,"IMC practicar")
    pg.evaluate("IMC.setTab('exam')");pg.click("#e-f24");pg.wait_for_timeout(100);sweep(pg,"IMC simulacro")
    pg.goto(BASE+"tfi.html");pg.wait_for_timeout(800);pg.add_style_tag(content=":root{--mfin-sab:34px!important}");sweep(pg,"TFI aprender")
    pg.evaluate("TFI.setTab('play')");pg.wait_for_timeout(100);pg.locator("#play-card .opt").first.click();pg.wait_for_timeout(80);sweep(pg,"TFI practicar")
    pg.evaluate("TFI.setTab('exam')");pg.click("#e-mix");pg.wait_for_timeout(100);sweep(pg,"TFI simulacro")
    pg.goto(BASE+"pye.html");pg.wait_for_timeout(800);pg.add_style_tag(content=":root{--mfin-sab:34px!important}");sweep(pg,"PyE aprender")
    pg.evaluate("PYE.setTab('play')");pg.wait_for_timeout(100);pg.locator("#play-card .opt").first.click();pg.wait_for_timeout(80);sweep(pg,"PyE practicar")
    pg.evaluate("PYE.setTab('exam')");pg.click("#e-mix");pg.wait_for_timeout(100);sweep(pg,"PyE simulacro")
    for k,G in (("fc","FC"),("cf","CF")):
        pg.goto(BASE+k+".html");pg.wait_for_timeout(800);pg.add_style_tag(content=":root{--mfin-sab:34px!important}");sweep(pg,G+" aprender")
        pg.evaluate(G+".setTab('play')");pg.wait_for_timeout(100);pg.locator("#play-card .opt").first.click();pg.wait_for_timeout(80);sweep(pg,G+" practicar")
        pg.evaluate(G+".setTab('exam')");pg.click("#e-mix");pg.wait_for_timeout(100);sweep(pg,G+" simulacro")
    for page in ("fos.html","valuacion.html","imc.html","tfi.html","pye.html","fc.html","cf.html"):
        pg.goto(BASE+page);pg.wait_for_timeout(600);pg.evaluate("window.scrollTo(0,0)")
        t=pg.locator(".mfin-top");chk(f"{page}: enlace fijo arriba visible",t.is_visible());tb=t.bounding_box();chk(f"{page}: enlace táctil ≥ 44 px",tb["height"]>=44,tb)
        pg.click(".mfin-top");pg.wait_for_timeout(300);chk(f"{page}: el enlace vuelve a Materias",pg.url.endswith("index.html"),pg.url)
    pg.screenshot(path=os.path.join(DOCS,"..","maestria","out","back.png"))
    b.close()
srv.shutdown();print(ok,"ok");print("ERRS",errs[:15],len(errs))
