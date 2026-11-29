from playwright.sync_api import sync_playwright
errs=[]
def solve(pg):
    # resuelve ejercicios guiados con valores reales
    while pg.locator(".step .ans").count()>0 or pg.locator("text=Resuelto.").count()+pg.locator("text=Con errores.").count()==0:
        if pg.locator(".step .ans:visible").count()==0: pg.wait_for_timeout(100);continue
        v=pg.evaluate("window._last.steps[document.querySelectorAll('.step').length-1].a")
        pg.fill(".step:last-child .ans, .step .ans",str(round(v,6)).replace(".",","));pg.click(".step .chk");pg.wait_for_timeout(450)
    pg.click("text=Seguir")
def mc_ok(pg):
    pg.evaluate("""()=>{const q=window._mc;}""")
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        pg=b.new_page(viewport={'width':w,'height':900});pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        pg.goto("file://"+__import__("os").path.abspath("out.html"))
        pg.evaluate("""Object.keys(G).forEach(k=>{const g=G[k].gen;G[k].gen=function(){const r=g();window._last=r;return r}})""")
        pg.evaluate("""const _o=mcFlow;window._wrapDone=1""")
        for li in (0,1):
            if li==0: pg.click(".node:nth-child(1)")
            pg.click("text=Ver ejemplo resuelto");pg.click("text=Ahora vos: 3 ejercicios")
            for _ in range(3):
                for si in range(8):
                    if pg.locator(".step .ans").count()==0: break
                    v=pg.evaluate("window._last.steps[Number(document.querySelector('.step .sl').textContent.match(/Paso (\\d+)/)[1])-1].a")
                    pg.fill(".step .ans",str(round(v,6)).replace(".",","));pg.click(".step .chk");pg.wait_for_timeout(450)
                pg.click("text=Seguir")
            for _ in range(3):
                pg.evaluate("document.querySelectorAll('.opt')[[...document.querySelectorAll('.opt')].findIndex(()=>false)]")
                # elegir correcta: leer cur.cq
                pg.evaluate("document.querySelectorAll('.opt')[cur.cq[cur.ph-5].opts.findIndex(o=>o.err===null)].click()")
                pg.click("text=Seguir")
            print(w,"lesson",li+1,pg.inner_text("main")[-210:].replace("\n"," | "))
            if li==0: pg.click("text=Siguiente lección")
        pg.click("text=Volver al mapa")
        print(pg.inner_text("main")[:160].replace("\n"," "),"|XP",pg.inner_text("#xp"))
        # calentamiento
        pg.click("text=Calentamiento diario")
        for _ in range(5):
            pg.evaluate("document.querySelectorAll('.opt')[cur.qs[cur.i].opts.findIndex(o=>o.err===null)].click()");pg.click("text=Seguir")
        print("warm",pg.inner_text("main")[:120].replace("\n"," "),pg.inner_text("#xp"))
        pg.click("text=Volver al mapa")
        pg.click("button.btn:text-is(\"Flujo de fondos\")")
        print("gym",pg.inner_text("main")[:80].replace("\n"," "))
        pg.screenshot(path=f"l{w}.png")
        pg.close()
    b.close()
print(errs)
