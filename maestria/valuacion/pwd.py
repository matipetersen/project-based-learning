# Fase 1: racha diaria, meta, congelador, persistencia, aviso nocturno. Reloj fijo en huso Argentina.
import os
from playwright.sync_api import sync_playwright
MOCK=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"pwp.py")).read().split('MOCK="""')[1].split('"""')[0]
URL="file://"+os.path.abspath("out.html");errs=[];ok=[]
def chk(name,cond,extra=""):
    (ok if cond else errs).append(name+("" if cond else " → "+str(extra)))
INJ="""(arr)=>{arr.forEach(([dago,xp],i)=>save({cid:'t'+dago+'_'+i+'_'+Math.random().toString(36).slice(2,5),kind:'train',topic:'Costo de capital',title:'t',correct:true,firstTry:true,answer:'',xp,at:Date.now()-dago*864e5}))}"""
def page(ctx,clock):
    pg=ctx.new_page();pg.on("pageerror",lambda x:errs.append("JS "+str(x)));pg.add_init_script(MOCK)
    pg.clock.install(time=clock);pg.goto(URL);pg.wait_for_timeout(700);return pg
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        NOON="2026-11-29T12:00:00-03:00"
        # 1) 5 días seguidos hasta ayer → 🔥 5; cumplir hoy → 🔥 6 + toast; persistencia
        ctx=b.new_context(viewport={'width':w,'height':850},timezone_id="America/Argentina/Buenos_Aires");pg=page(ctx,NOON)
        pg.evaluate(INJ,[[d,45] for d in (1,2,3,4,5)]);pg.wait_for_timeout(100)
        t=pg.inner_text("#day");chk(f"{w} 5 días",t.startswith("🔥 5") and "0/40" in t,t)
        pg.evaluate(INJ,[[0,20]]);chk(f"{w} parcial",'20/40' in pg.inner_text("#day"),pg.inner_text("#day"))
        pg.evaluate(INJ,[[0,25]]);pg.wait_for_timeout(100)
        t=pg.inner_text("#day");chk(f"{w} meta cumplida",t.startswith("🔥 6") and "Meta ✓" in t,t)
        chk(f"{w} toast meta","Meta diaria cumplida" in pg.inner_text("#toasts"),pg.inner_text("#toasts"))
        chk(f"{w} logro racha 3",pg.evaluate("logs.some(r=>r.cid==='a:d1')"))
        pg2=page(ctx,NOON);chk(f"{w} persistencia racha",pg2.inner_text("#day").startswith("🔥 6"),pg2.inner_text("#day"))
        # 2) cambiar meta a 80 desde Progreso (clic en la cabecera) y persistir
        pg2.click("#day");pg2.click("text=80 XP");chk(f"{w} meta 80",'/80' in pg2.inner_text("#day") and pg2.inner_text("#day").startswith("🔥 0"),pg2.inner_text("#day"))
        chk(f"{w} un solo cfg",pg2.evaluate("logs.filter(r=>r.cid==='cfg:goal').length")==1)
        pg2.click("text=40 XP");pg3=page(ctx,NOON);chk(f"{w} cfg persistida",'Meta ✓' in pg3.inner_text("#day"),pg3.inner_text("#day"))
        chk(f"{w} cfg fuera de real()",pg3.evaluate("real().every(r=>r.kind!=='cfg'&&r.kind!=='freeze')"))
        chk(f"{w} sin scroll horizontal",pg3.evaluate("document.documentElement.scrollWidth")<=w)
        pg3.click("#day");chk(f"{w} calendario",pg3.locator(".cal .c").count()==14)
        chk(f"{w} sin scroll horizontal (progreso)",pg3.evaluate("document.documentElement.scrollWidth")<=w)
        if w==390: pg3.screenshot(path="d390.png",full_page=False)
        ctx.close()
        # 3) congelador: cumplidos hace 2..6 días, falta ayer → 🔥 5 + registro freeze único
        ctx=b.new_context(viewport={'width':w,'height':850},timezone_id="America/Argentina/Buenos_Aires");pg=page(ctx,NOON)
        pg.evaluate(INJ,[[d,45] for d in (2,3,4,5,6)]);pg.wait_for_timeout(100)
        chk(f"{w} congelador",pg.inner_text("#day").startswith("🔥 5"),pg.inner_text("#day"))
        chk(f"{w} freeze guardado",pg.evaluate("logs.filter(r=>r.kind==='freeze').map(r=>r.cid).join()")=="fz:2026-11-28",pg.evaluate("logs.filter(r=>r.kind==='freeze').map(r=>r.cid).join()"))
        pg2=page(ctx,NOON);chk(f"{w} freeze persistido sin duplicar",pg2.evaluate("logs.filter(r=>r.kind==='freeze').length")==1 and pg2.inner_text("#day").startswith("🔥 5"))
        ctx.close()
        # 4) sin congelador: 3 días, falta ayer → 🔥 0
        ctx=b.new_context(viewport={'width':w,'height':850},timezone_id="America/Argentina/Buenos_Aires");pg=page(ctx,NOON)
        pg.evaluate(INJ,[[d,45] for d in (2,3,4)]);chk(f"{w} sin congelador",pg.inner_text("#day").startswith("🔥 0"),pg.inner_text("#day"));ctx.close()
        # 5) aviso nocturno (21 h, meta sin cumplir) y nada a las 12 h
        ctx=b.new_context(viewport={'width':w,'height':850},timezone_id="America/Argentina/Buenos_Aires")
        pg=page(ctx,"2026-11-29T21:00:00-03:00");chk(f"{w} aviso 21h",pg.locator(".rb.late").count()==1)
        pg=page(ctx,NOON);chk(f"{w} sin aviso 12h",pg.locator(".rb.late").count()==0);ctx.close()
    b.close()
print(len(ok),"ok");print("ERRS",errs)
