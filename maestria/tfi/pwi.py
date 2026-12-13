# TFI: lecciones, práctica (opciones, número, desarrollo, errores), simulacro completo, persistencia, táctil y anchos 390/1000.
from playwright.sync_api import sync_playwright
import os,json,sys
H=os.path.dirname(os.path.abspath(__file__));errs=[];ok=0
SHOT=sys.argv[1] if len(sys.argv)>1 else None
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
        pg.on("dialog",lambda d:d.accept())
        pg.goto("file://"+H+"/out.html");pg.wait_for_timeout(400)
        chk(f"{w} sync",pg.inner_text("#sync").startswith("El progreso se guarda"),pg.inner_text("#sync"))
        chk(f"{w} lecciones",pg.locator("#v-learn .les").count()==25,pg.locator("#v-learn .les").count())
        chk(f"{w} sin scroll (aprender)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        pg.locator("#v-learn .les").first.click();pg.wait_for_timeout(100)
        chk(f"{w} lección abre","Cook y Hahn" in pg.inner_text("#v-learn"))
        pg.click("#l-go");pg.wait_for_timeout(100);n=0
        while pg.locator("#l-quiz .card").count() and n<12:
            c=pg.locator("#l-quiz .card").last
            if "Lección completa" in c.inner_text():break
            k=c.evaluate("e=>e.__it.key");c.locator(".opt").nth(k).click();pg.wait_for_timeout(40)
            c.get_by_role("button",name="Siguiente",exact=True).or_(c.get_by_role("button",name="Terminar",exact=True)).click();pg.wait_for_timeout(60);n+=1
        chk(f"{w} lección completa","Lección completa: 5/5" in pg.inner_text("#l-quiz"),pg.inner_text("#l-quiz")[-200:])
        log=pg.evaluate("TFI.log")
        chk(f"{w} registro lección",any(r["kind"]=="lesson" and r["les"]=="m1a" and r["xp"]==20 for r in log))
        chk(f"{w} preguntas con lección",sum(1 for r in log if r["kind"]=="q" and r.get("les")=="m1a")==5)
        chk(f"{w} XP marcador",pg.inner_text("#s-xp")==str(sum(r["xp"] for r in log)),pg.inner_text("#s-xp"))
        # práctica: acierto y error
        pg.click("#t-play");pg.wait_for_timeout(100);pg.click('#v-play .chip[data-k="mix"]');pg.wait_for_timeout(60)
        it=pg.evaluate("document.getElementById('play-card').__it");pg.click('#play-card .chip[data-c="seguro"]')
        pg.locator("#play-card .opt").nth(it["key"]).click();pg.wait_for_timeout(50)
        chk(f"{w} práctica bien",pg.locator("#play-card .fb.ok").count()==1)
        chk(f"{w} confianza registrada",pg.evaluate("TFI.log.slice(-1)[0].conf")=="seguro")
        pg.click("#p-next");pg.wait_for_timeout(50)
        it=pg.evaluate("document.getElementById('play-card').__it");wq=it["qk"]
        pg.locator("#play-card .opt").nth((it["key"]+1)%4).click();pg.wait_for_timeout(50)
        chk(f"{w} práctica mal",pg.locator("#play-card .fb.no").count()==1 and "Correcta:" in pg.inner_text("#play-card"))
        pg.click('#v-play .chip[data-k="err"]');pg.wait_for_timeout(60)
        chk(f"{w} repaso de errores",pg.evaluate("document.getElementById('play-card').__it.qk")==wq)
        # cálculo escribiendo el número
        pg.click('#v-play .chip[data-k="calc"]');pg.check("#f-num");pg.wait_for_timeout(60)
        for _ in range(12):
            it=pg.evaluate("document.getElementById('play-card').__it")
            v=it["num"]["v"];pg.fill("#numin",(f"{v:.4f}").replace(".",","));pg.click("#numgo");pg.wait_for_timeout(40)
            chk(f"{w} número bien {it['gen']}",pg.locator("#play-card .fb.ok").count()==1,(it["q"],v,pg.inner_text("#play-card")[-200:]))
            pg.click("#p-next");pg.wait_for_timeout(30)
        pg.uncheck("#f-num")
        # desarrollo: escribir, ver puntos, marcar 3 de 4
        pg.click('#v-play .chip[data-k="dev"]');pg.wait_for_timeout(60)
        it=pg.evaluate("document.getElementById('play-card').__it");chk(f"{w} desarrollo",it.get("essay") and len(it["pts"])==4)
        pg.fill("#es-tx","Respuesta de prueba");pg.click("#es-show");pg.wait_for_timeout(40)
        for i in range(3):pg.locator("#es-chk input").nth(i).check()
        pg.click("#es-ok");pg.wait_for_timeout(50)
        r=pg.evaluate("TFI.log.slice(-1)[0]")
        chk(f"{w} desarrollo registrado",r.get("essay") and r["score"]==0.75 and r["correct"] and r["xp"]==16,r)
        chk(f"{w} sin scroll (practicar)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        pg.click('#v-play .chip[data-k="mix"]')
        # simulacro: 24 bien, 3 mal, 3 en blanco; B perfecta; C 2 de 4
        pg.click("#t-exam");pg.wait_for_timeout(60);pg.click("#e-mix");pg.wait_for_timeout(80)
        chk(f"{w} parte A",pg.locator("#v-exam .cell").count()==30)
        EX=pg.evaluate("TFI.EX")
        chk(f"{w} 10 cálculos",sum(1 for x in EX["A"] if x.get("calc"))==10)
        for i in range(30):
            if i>=27:pg.click("#a-next");pg.wait_for_timeout(15);continue
            k=EX["A"][i]["key"];k=k if i<24 else (k+1)%4
            pg.locator("#v-exam .opt").nth(k).click();pg.wait_for_timeout(15);pg.click("#a-next");pg.wait_for_timeout(15)
        chk(f"{w} parte B y C",pg.locator("#v-exam .datos").count()==1 and pg.locator("#c-tx").count()==1)
        pg.fill("#c-tx","Mi desarrollo");pg.wait_for_timeout(30)
        pg.reload();pg.wait_for_timeout(300);pg.click("#t-exam");pg.wait_for_timeout(60)
        chk(f"{w} simulacro persiste",pg.locator("#c-tx").input_value()=="Mi desarrollo" and pg.evaluate("TFI.EX.ansA.filter(x=>x!=null).length")==27)
        EX=pg.evaluate("TFI.EX")
        for j,pt in enumerate(EX["B"]["parts"]):
            if pt["type"]=="num":pg.fill(f'input[data-j="{j}"]',(f"{pt['v']:.3f}").replace(".",","))
            else:pg.locator(f'.opt[data-j="{j}"]').nth(pt["key"]).click()
        pg.click("#b-done");pg.wait_for_timeout(100)
        chk(f"{w} autoevaluación",pg.locator("#v-exam .chk input").count()==4 and "Mi desarrollo" in pg.inner_text("#v-exam"))
        pg.locator("#v-exam .chk input").nth(0).check();pg.locator("#v-exam .chk input").nth(2).check()
        pg.click("#s-done");pg.wait_for_timeout(150)
        t=pg.inner_text("#v-exam")
        chk(f"{w} puntaje",("78,0 / 100" in t) and "Aprobado" in t,t[:300])
        r=[x for x in pg.evaluate("TFI.log") if x["kind"]=="exam"]
        chk(f"{w} registro simulacro",len(r)==1 and r[0]["a"]==48 and abs(r[0]["b"]-20)<1e-6 and r[0]["c"]==10 and r[0]["pass"],r)
        chk(f"{w} revisión",pg.locator("#r-one .opt").count()==4)
        chk(f"{w} sin scroll (resultado)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        if SHOT:pg.screenshot(path=os.path.join(SHOT,f"tfi_res_{w}.png"))
        pg.click("#t-prog");pg.wait_for_timeout(60)
        chk(f"{w} progreso","Acierto por módulo" in pg.inner_text("#v-prog") and "78,0" in pg.inner_text("#v-prog"))
        n0=len(pg.evaluate("TFI.log"));pg.reload();pg.wait_for_timeout(400)
        chk(f"{w} log persiste",len(pg.evaluate("TFI.log"))==n0,(n0,len(pg.evaluate("TFI.log"))))
        # cada lección abre y su práctica arranca sin errores
        pg.click("#t-learn");pg.wait_for_timeout(60)
        for i in range(25):
            pg.locator("#v-learn .les").nth(i).click();pg.wait_for_timeout(30)
            if w==390 and SHOT and i in (12,):pg.screenshot(path=os.path.join(SHOT,"tfi_les.png"))
            chk(f"{w} lección {i} sin scroll",pg.evaluate("document.documentElement.scrollWidth")<=w)
            pg.click("#l-go");pg.wait_for_timeout(30);chk(f"{w} lección {i} quiz",pg.locator("#l-quiz .opt").count()>=4)
            pg.click("#l-back");pg.wait_for_timeout(30)
        ctx.close()
    # táctil: doble toque
    ctx=b.new_context(**p.devices["iPhone 13"]);pg=ctx.new_page();pg.on("pageerror",lambda e:errs.append(f"JS touch {e}"))
    pg.goto("file://"+H+"/out.html");pg.wait_for_timeout(300);pg.tap("#t-play");pg.wait_for_timeout(80);pg.tap('#v-play .chip[data-k="teo"]');pg.wait_for_timeout(60)
    o=pg.locator("#play-card .opt").first;o.tap();pg.wait_for_timeout(50)
    chk("touch arma",pg.locator("#play-card .opt.arm").count()==1 and pg.locator("#play-card .fb").count()==0)
    o.tap();pg.wait_for_timeout(50);chk("touch confirma",pg.locator("#play-card .fb").count()==1)
    if SHOT:pg.screenshot(path=os.path.join(SHOT,"tfi_touch.png"))
    pg.tap("#t-exam");pg.wait_for_timeout(50);pg.tap("#e-hard");pg.wait_for_timeout(80);pg.locator("#v-exam .opt").first.tap();pg.wait_for_timeout(50)
    chk("touch simulacro un toque",pg.evaluate("TFI.EX.ansA[0]")==0)
    EX=pg.evaluate("TFI.EX");nh=sum(1 for x in EX["A"] if x.get("hard"))
    chk("exigente con detalles",EX["mode"]=="hard" and nh>=6,nh)
    pg.tap("#t-play");pg.wait_for_timeout(60);pg.tap('#v-play .chip[data-k="hard"]');pg.wait_for_timeout(60)
    hs=[]
    for _ in range(6):
        it=pg.evaluate("document.getElementById('play-card').__it");hs.append(bool(it.get("hard")))
        pg.locator("#play-card .opt").nth(it["key"]).tap();pg.wait_for_timeout(30);pg.locator("#play-card .opt").nth(it["key"]).tap();pg.wait_for_timeout(30)
        chk("exigente práctica acierta",pg.locator("#play-card .fb.ok").count()==1);pg.tap("#p-next");pg.wait_for_timeout(30)
    chk("práctica exigente siempre hard",all(hs),hs)
    ctx.close()
print("OK",ok,"ERRS",json.dumps(errs,ensure_ascii=False,indent=1))
