# IMC: lecciones, práctica (opciones, número, errores), simulacro completo, persistencia, táctil y anchos 390/1000.
from playwright.sync_api import sync_playwright
import os,json
H=os.path.dirname(os.path.abspath(__file__));errs=[];ok=0
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x)[:300])
FAKE="""(()=>{const K='fakedb';const rd=()=>JSON.parse(localStorage.getItem(K)||'[]');const subs=[];
const snap=()=>({docs:rd().map(r=>({data:()=>r})),metadata:{fromCache:false}});
const col={add:r=>{const a=rd();a.push(r);localStorage.setItem(K,JSON.stringify(a));setTimeout(()=>subs.forEach(f=>f(snap())),0);return Promise.resolve()},
 onSnapshot:(f)=>{subs.push(f);setTimeout(()=>f(snap()),0);return()=>{}}};
window.claude={use:n=>Promise.resolve(n==='db'?{collection:()=>col}:null)}})();"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        ctx=b.new_context(viewport={'width':w,'height':860});ctx.add_init_script(FAKE);pg=ctx.new_page()
        pg.on("pageerror",lambda e:errs.append(f"JS {w} {e}"));pg.on("console",lambda m:errs.append(f"console {w} {m.text}") if m.type=="error" else None)
        pg.goto("file://"+H+"/out.html");pg.wait_for_timeout(400)
        chk(f"{w} sync",pg.inner_text("#sync").startswith("El progreso se guarda"),pg.inner_text("#sync"))
        chk(f"{w} lecciones",pg.locator("#v-learn .les").count()==24,pg.locator("#v-learn .les").count())
        chk(f"{w} sin scroll (aprender)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        pg.locator("#v-learn .les").first.click();pg.wait_for_timeout(100)
        chk(f"{w} lección abre","Sistema financiero" in pg.inner_text("#v-learn"))
        pg.click("#l-go");pg.wait_for_timeout(100);n=0
        while pg.locator("#l-quiz .card").count() and n<12:
            c=pg.locator("#l-quiz .card").last
            if "Lección completa" in c.inner_text():break
            k=c.evaluate("e=>e.__it.key");c.locator(".opt").nth(k).click();pg.wait_for_timeout(40)
            c.get_by_role("button",name="Siguiente",exact=True).or_(c.get_by_role("button",name="Terminar",exact=True)).click();pg.wait_for_timeout(60);n+=1
        chk(f"{w} lección completa","Lección completa: 4/4" in pg.inner_text("#l-quiz"),pg.inner_text("#l-quiz")[-200:])
        log=pg.evaluate("IMC.log")
        chk(f"{w} registro lección",any(r["kind"]=="lesson" and r["les"]=="m1a" and r["xp"]==20 for r in log))
        chk(f"{w} preguntas con lección",sum(1 for r in log if r["kind"]=="q" and r.get("les")=="m1a")==4)
        chk(f"{w} XP marcador",pg.inner_text("#s-xp")==str(sum(r["xp"] for r in log)),pg.inner_text("#s-xp"))
        # práctica: acierto y error
        pg.click("#t-play");pg.wait_for_timeout(100)
        it=pg.evaluate("document.getElementById('play-card').__it");pg.click('#play-card .chip[data-c="seguro"]')
        pg.locator("#play-card .opt").nth(it["key"]).click();pg.wait_for_timeout(50)
        chk(f"{w} práctica bien",pg.locator("#play-card .fb.ok").count()==1)
        chk(f"{w} confianza registrada",pg.evaluate("IMC.log.slice(-1)[0].conf")=="seguro")
        pg.click("#p-next");pg.wait_for_timeout(50)
        it=pg.evaluate("document.getElementById('play-card').__it");wq=it["qk"]
        pg.locator("#play-card .opt").nth((it["key"]+1)%4).click();pg.wait_for_timeout(50)
        chk(f"{w} práctica mal",pg.locator("#play-card .fb.no").count()==1 and "Correcta:" in pg.inner_text("#play-card"))
        pg.click('#v-play .chip[data-k="err"]');pg.wait_for_timeout(60)
        chk(f"{w} repaso de errores",pg.evaluate("document.getElementById('play-card').__it.qk")==wq)
        # cálculo escribiendo el número
        pg.click('#v-play .chip[data-k="calc"]');pg.check("#f-num");pg.wait_for_timeout(60)
        it=pg.evaluate("document.getElementById('play-card').__it")
        while not it.get("num"):
            pg.locator("#play-card .opt").nth(it["key"]).click();pg.click("#p-next");pg.wait_for_timeout(30);it=pg.evaluate("document.getElementById('play-card').__it")
        v=it["num"]["v"];pg.fill("#numin",(f"{v:.4f}").replace(".",","));pg.click("#numgo");pg.wait_for_timeout(50)
        chk(f"{w} número bien",pg.locator("#play-card .fb.ok").count()==1,(it["q"],v,pg.inner_text("#play-card")[-200:]))
        pg.uncheck("#f-num");pg.click('#v-play .chip[data-k="mix"]')
        chk(f"{w} sin scroll (practicar)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        # simulacro del 04/09/2024: 40 bien, 5 mal, 5 en blanco; Parte B perfecta
        pg.click("#t-exam");pg.wait_for_timeout(60);pg.click("#e-f24");pg.wait_for_timeout(80)
        chk(f"{w} parte A",pg.locator("#v-exam .cell").count()==50)
        EX=pg.evaluate("IMC.EX");chk(f"{w} P3 es BEY","BEY" in EX["A"][2]["q"] or "Bond Equivalent" in EX["A"][2]["q"])
        chk(f"{w} P29 continúa P28",EX["A"][27]["q"].split(" Usando")[0]==EX["A"][28]["q"].split(" Usando")[0])
        for i in range(50):
            if i>=45:pg.click("#a-next");pg.wait_for_timeout(15);continue
            k=EX["A"][i]["key"];k=k if i<40 else (k+1)%4
            pg.locator("#v-exam .opt").nth(k).click();pg.wait_for_timeout(15);pg.click("#a-next");pg.wait_for_timeout(15)
        chk(f"{w} parte B",pg.locator("#v-exam .datos").count()==2)
        pg.reload();pg.wait_for_timeout(300);pg.click("#t-exam");pg.wait_for_timeout(60)
        chk(f"{w} simulacro persiste",pg.locator("#v-exam .datos").count()==2 and pg.evaluate("IMC.EX.ansA.filter(x=>x!=null).length")==45)
        EX=pg.evaluate("IMC.EX")
        for e,ex in enumerate(EX["B"]):
            for j,pt in enumerate(ex["parts"]):
                if pt["type"]=="num":pg.fill(f'input[data-e="{e}"][data-j="{j}"]',(f"{pt['v']:.3f}").replace(".",","))
                else:pg.locator(f'.opt[data-e="{e}"][data-j="{j}"]').nth(pt["key"]).click()
        pg.on("dialog",lambda d:d.accept());pg.click("#b-done");pg.wait_for_timeout(150)
        t=pg.inner_text("#v-exam")
        chk(f"{w} puntaje",("79,0 / 100" in t) and "Aprobado" in t,t[:300])
        r=[x for x in pg.evaluate("IMC.log") if x["kind"]=="exam"]
        chk(f"{w} registro simulacro",len(r)==1 and abs(r[0]["a"]-49)<1e-6 and abs(r[0]["b"]-30)<1e-6 and r[0]["pass"],r)
        chk(f"{w} revisión",pg.locator("#r-one .opt").count()==4)
        chk(f"{w} sin scroll (resultado)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        pg.screenshot(path=f"/tmp/claude-0/-home-user-project-based-learning/6d50c62c-8a47-5fa2-8187-9dc4873479dc/scratchpad/imc_res_{w}.png",full_page=False)
        pg.click("#t-prog");pg.wait_for_timeout(60)
        chk(f"{w} progreso","Acierto por módulo" in pg.inner_text("#v-prog") and "79,0" in pg.inner_text("#v-prog"))
        # persistencia del log tras recargar
        n0=len(pg.evaluate("IMC.log"));pg.reload();pg.wait_for_timeout(400)
        chk(f"{w} log persiste",len(pg.evaluate("IMC.log"))==n0,(n0,len(pg.evaluate("IMC.log"))))
        ctx.close()
    # táctil: doble toque
    ctx=b.new_context(**p.devices["iPhone 13"]);pg=ctx.new_page();pg.on("pageerror",lambda e:errs.append(f"JS touch {e}"))
    pg.goto("file://"+H+"/out.html");pg.wait_for_timeout(300);pg.tap("#t-play");pg.wait_for_timeout(80)
    o=pg.locator("#play-card .opt").first;o.tap();pg.wait_for_timeout(50)
    chk("touch arma",pg.locator("#play-card .opt.arm").count()==1 and pg.locator("#play-card .fb").count()==0)
    o.tap();pg.wait_for_timeout(50);chk("touch confirma",pg.locator("#play-card .fb").count()==1)
    pg.screenshot(path="/tmp/claude-0/-home-user-project-based-learning/6d50c62c-8a47-5fa2-8187-9dc4873479dc/scratchpad/imc_touch.png")
    pg.tap("#t-exam");pg.wait_for_timeout(50);pg.tap("#e-mix");pg.wait_for_timeout(80);pg.locator("#v-exam .opt").first.tap();pg.wait_for_timeout(50)
    chk("touch simulacro un toque",pg.evaluate("IMC.EX.ansA[0]")==0)
    chk("mezclado 50",len(pg.evaluate("IMC.EX.A"))==50)
    # versión exigente
    ctx=b.new_context(viewport={"width":390,"height":800});pg=ctx.new_page();pg.on("pageerror",lambda e:errs.append(f"JS hard {e}"))
    pg.goto("file://"+H+"/out.html");pg.wait_for_timeout(300)
    pg.click("#t-exam");pg.wait_for_timeout(60);pg.click("#e-f24h");pg.wait_for_timeout(80)
    EX=pg.evaluate("IMC.EX");nh=sum(1 for x in EX["A"] if x.get("hard"))
    chk("exigente 50 y con detalles",len(EX["A"])==50 and nh>=10 and EX["mode"]=="f24h",nh)
    chk("exigente P29 sigue a P28",EX["A"][27]["q"].split(" Usando")[0]==EX["A"][28]["q"].split(" Usando")[0])
    chk("exigente B1 Macaulay","Macaulay" in EX["B"][0]["intro"])
    chk("exigente tag",pg.locator("#v-exam .tag.hd").count()==(1 if EX["A"][0].get("hard") else 0))
    pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_timeout(300);pg.click("#t-exam");pg.wait_for_timeout(60)
    if pg.locator("#e-f24").count()==0:pg.evaluate("IMC.EX=null")
    pg.click("#t-play");pg.wait_for_timeout(60);pg.click('#v-play .chip[data-k="hard"]');pg.wait_for_timeout(60)
    hs=[]
    for _ in range(6):
        it=pg.evaluate("document.getElementById('play-card').__it");hs.append(bool(it.get("hard")))
        pg.locator("#play-card .opt").nth(it["key"]).click();pg.wait_for_timeout(30)
        chk("exigente práctica acierta",pg.locator("#play-card .fb.ok").count()==1);pg.click("#p-next");pg.wait_for_timeout(30)
    chk("práctica exigente siempre hard",all(hs),hs)
    ctx.close()
print("OK",ok,"ERRS",json.dumps(errs,ensure_ascii=False,indent=1))
