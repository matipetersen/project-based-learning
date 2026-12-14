# CF: lecciones, práctica (opciones, número con aclaración, errores), simulacro completo, persistencia, táctil y anchos 390/1000.
from playwright.sync_api import sync_playwright
import os,json,sys
H=os.path.dirname(os.path.abspath(__file__));errs=[];ok=0;SHOT=sys.argv[1] if len(sys.argv)>1 else None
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
        chk(f"{w} 6 módulos",pg.locator("#v-learn .lv").count()==6)
        chk(f"{w} sin rastros de IMC","04/09" not in pg.content() and "IMC" not in pg.inner_text("body"))
        chk(f"{w} sin scroll (aprender)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        if SHOT and w==390:pg.screenshot(path=os.path.join(SHOT,"cf390-learn.png"))
        pg.locator("#v-learn .les").first.click();pg.wait_for_timeout(100)
        chk(f"{w} lección abre","activo = pasivo + patrimonio neto" in pg.inner_text("#v-learn").lower())
        if SHOT and w==390:pg.screenshot(path=os.path.join(SHOT,"cf390-lesson.png"),full_page=True)
        pg.click("#l-go");pg.wait_for_timeout(100);n=0
        while pg.locator("#l-quiz .card").count() and n<12:
            c=pg.locator("#l-quiz .card").last
            if "Lección completa" in c.inner_text():break
            k=c.evaluate("e=>e.__it.key");c.locator(".opt").nth(k).click();pg.wait_for_timeout(40)
            c.get_by_role("button",name="Siguiente",exact=True).or_(c.get_by_role("button",name="Terminar",exact=True)).click();pg.wait_for_timeout(60);n+=1
        chk(f"{w} lección completa","Lección completa: 6/6" in pg.inner_text("#l-quiz"),pg.inner_text("#l-quiz")[-200:])
        log=pg.evaluate("CF.log")
        chk(f"{w} registro lección",any(r["kind"]=="lesson" and r["les"]=="c1a" and r["xp"]==20 for r in log))
        chk(f"{w} preguntas con lección",sum(1 for r in log if r["kind"]=="q" and r.get("les")=="c1a")==6)
        chk(f"{w} XP marcador",pg.inner_text("#s-xp")==str(sum(r["xp"] for r in log)),pg.inner_text("#s-xp"))
        # lección con nota de corrección del material
        pg.click("#l-back") if pg.locator("#l-back").count() else None
        pg.wait_for_timeout(60);pg.locator('#v-learn .les[data-l="c2b"]').click();pg.wait_for_timeout(60)
        chk(f"{w} nota capex","EF − EI + amortizaciones: el material" in pg.inner_text("#v-learn"))
        # práctica: acierto y error
        pg.click("#t-play");pg.wait_for_timeout(100)
        chk(f"{w} sin chip del final",pg.locator('#v-play .chip[data-k="exam"]').count()==0)
        it=pg.evaluate("document.getElementById('play-card').__it");pg.click('#play-card .chip[data-c="seguro"]')
        pg.locator("#play-card .opt").nth(it["key"]).click();pg.wait_for_timeout(50)
        chk(f"{w} práctica bien",pg.locator("#play-card .fb.ok").count()==1)
        chk(f"{w} confianza registrada",pg.evaluate("CF.log.slice(-1)[0].conf")=="seguro")
        pg.click("#p-next");pg.wait_for_timeout(50)
        it=pg.evaluate("document.getElementById('play-card').__it");wq=it["qk"]
        pg.locator("#play-card .opt").nth((it["key"]+1)%4).click();pg.wait_for_timeout(50)
        chk(f"{w} práctica mal",pg.locator("#play-card .fb.no").count()==1 and "Correcta:" in pg.inner_text("#play-card"))
        pg.click('#v-play .chip[data-k="err"]');pg.wait_for_timeout(60)
        chk(f"{w} repaso de errores",pg.evaluate("document.getElementById('play-card').__it.qk")==wq)
        # cálculo escribiendo el número, módulo 7 (con aclaración de qué escribir)
        pg.select_option("#f-mod","2");pg.click('#v-play .chip[data-k="calc"]');pg.check("#f-num");pg.wait_for_timeout(60)
        seen_q=False;nn=0
        for _ in range(30):
            it=pg.evaluate("document.getElementById('play-card').__it")
            if it.get("num"):
                if it.get("numq"):
                    seen_q=True;chk(f"{w} muestra qué escribir",("Escribí "+it["numq"]) in pg.inner_text("#play-card"),pg.inner_text("#play-card")[:300])
                v=it["num"]["v"];pg.fill("#numin",(f"{v:.4f}").replace(".",","));pg.click("#numgo");pg.wait_for_timeout(40)
                chk(f"{w} número bien",pg.locator("#play-card .fb.ok").count()==1,(it["q"],v,pg.inner_text("#play-card")[-200:]));nn+=1
            else:pg.locator("#play-card .opt").nth(it["key"]).click();pg.wait_for_timeout(30)
            if seen_q and nn>=3:break
            pg.click("#p-next");pg.wait_for_timeout(30)
        chk(f"{w} hubo numq",seen_q)
        pg.uncheck("#f-num");pg.select_option("#f-mod","0");pg.click('#v-play .chip[data-k="mix"]')
        chk(f"{w} sin scroll (practicar)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        # simulacro: 20 bien, 5 mal, 5 en blanco; Parte B perfecta ⇒ 40 + 40
        pg.click("#t-exam");pg.wait_for_timeout(60)
        chk(f"{w} formato supuesto","Formato supuesto" in pg.inner_text("#v-exam"))
        pg.click("#e-mix");pg.wait_for_timeout(80)
        chk(f"{w} parte A 30",pg.locator("#v-exam .cell").count()==30)
        EX=pg.evaluate("CF.EX")
        chk(f"{w} 20 teoría + 10 cálculo",sum(1 for x in EX["A"] if x["src"]=="bank")==20 and sum(1 for x in EX["A"] if x["src"]=="gen")==10)
        chk(f"{w} 6 módulos en A",len(set(x["mod"] for x in EX["A"] if x["src"]=="bank"))==6)
        chk(f"{w} B distintos",EX["B"][0]["t"]!=EX["B"][1]["t"])
        for i in range(30):
            if i>=25:pg.click("#a-next");pg.wait_for_timeout(15);continue
            k=EX["A"][i]["key"];k=k if i<20 else (k+1)%4
            pg.locator("#v-exam .opt").nth(k).click();pg.wait_for_timeout(15);pg.click("#a-next");pg.wait_for_timeout(15)
        chk(f"{w} parte B",pg.locator("#v-exam .datos").count()==2)
        pg.reload();pg.wait_for_timeout(300);pg.click("#t-exam");pg.wait_for_timeout(60)
        chk(f"{w} simulacro persiste",pg.locator("#v-exam .datos").count()==2 and pg.evaluate("CF.EX.ansA.filter(x=>x!=null).length")==25)
        EX=pg.evaluate("CF.EX")
        for e,ex in enumerate(EX["B"]):
            for j,pt in enumerate(ex["parts"]):
                if pt["type"]=="num":pg.fill(f'input[data-e="{e}"][data-j="{j}"]',(f"{pt['v']:.4f}").replace(".",","))
                else:pg.locator(f'.opt[data-e="{e}"][data-j="{j}"]').nth(pt["key"]).click()
        if SHOT and w==390:pg.screenshot(path=os.path.join(SHOT,"cf390-partB.png"))
        pg.on("dialog",lambda d:d.accept());pg.click("#b-done");pg.wait_for_timeout(150)
        t=pg.inner_text("#v-exam")
        chk(f"{w} puntaje",("80,0 / 100" in t) and "Por encima de 60" in t,t[:300])
        r=[x for x in pg.evaluate("CF.log") if x["kind"]=="exam"]
        chk(f"{w} registro simulacro",len(r)==1 and abs(r[0]["a"]-40)<1e-6 and abs(r[0]["b"]-40)<1e-6 and r[0]["pass"],r)
        pb=[x for x in pg.evaluate("CF.log") if x["kind"]=="q" and str(x.get("qk","")).startswith("pb:")]
        chk(f"{w} incisos de B registrados",len(pb)==sum(len(e["parts"]) for e in EX["B"]) and all(x["correct"] for x in pb),len(pb))
        chk(f"{w} revisión",pg.locator("#r-one .opt").count()==4)
        chk(f"{w} sin scroll (resultado)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        if SHOT and w==390:pg.screenshot(path=os.path.join(SHOT,"cf390-result.png"))
        pg.click("#t-prog");pg.wait_for_timeout(60)
        chk(f"{w} progreso","Acierto por módulo" in pg.inner_text("#v-prog") and "80,0" in pg.inner_text("#v-prog"))
        chk(f"{w} sin scroll (progreso)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        n0=len(pg.evaluate("CF.log"));pg.reload();pg.wait_for_timeout(400)
        chk(f"{w} log persiste",len(pg.evaluate("CF.log"))==n0,(n0,len(pg.evaluate("CF.log"))))
        ctx.close()
    ctx=b.new_context(**p.devices["iPhone 13"]);pg=ctx.new_page();pg.on("pageerror",lambda e:errs.append(f"JS touch {e}"))
    pg.goto("file://"+H+"/out.html");pg.wait_for_timeout(300);pg.tap("#t-play");pg.wait_for_timeout(80)
    o=pg.locator("#play-card .opt").first;o.tap();pg.wait_for_timeout(50)
    chk("touch arma",pg.locator("#play-card .opt.arm").count()==1 and pg.locator("#play-card .fb").count()==0)
    o.tap();pg.wait_for_timeout(50);chk("touch confirma",pg.locator("#play-card .fb").count()==1)
    pg.tap("#t-exam");pg.wait_for_timeout(50);pg.tap("#e-hard");pg.wait_for_timeout(80);pg.locator("#v-exam .opt").first.tap();pg.wait_for_timeout(50)
    chk("touch simulacro un toque",pg.evaluate("CF.EX.ansA[0]")==0)
    EX=pg.evaluate("CF.EX");hh=pg.evaluate("CF.EX.A.filter(x=>x.src==='gen').every(x=>x.hard===CF_G.hasHard(x.gen))")
    chk("exigente: los cálculos con variante usan la variante",EX["mode"]=="hard" and hh)
    ctx.close()
    ctx=b.new_context(viewport={"width":390,"height":800});pg=ctx.new_page();pg.on("pageerror",lambda e:errs.append(f"JS hard {e}"))
    pg.goto("file://"+H+"/out.html");pg.wait_for_timeout(300);pg.click("#t-play");pg.wait_for_timeout(60);pg.click('#v-play .chip[data-k="hard"]');pg.wait_for_timeout(60)
    hs=[]
    for _ in range(8):
        it=pg.evaluate("document.getElementById('play-card').__it");hs.append(bool(it.get("hard")))
        pg.locator("#play-card .opt").nth(it["key"]).click();pg.wait_for_timeout(30)
        chk("exigente práctica acierta",pg.locator("#play-card .fb.ok").count()==1);pg.click("#p-next");pg.wait_for_timeout(30)
    chk("práctica exigente siempre hard",all(hs),hs)
    ctx.close()
print("OK",ok,"ERRS",json.dumps(errs,ensure_ascii=False,indent=1))
