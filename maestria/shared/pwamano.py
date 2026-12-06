# Lecciones a mano dentro de las apps: se abren, navegan entre sí, los tableros funcionan y la práctica se registra una vez.
import os,re
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));errs=[];ok=0
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x)[:220])
BAD=re.compile(r"NaN|undefined|Infinity|\[object")
def frame(pg,expect=None):
    for _ in range(60):
        try:
            fr=pg.locator(".amov iframe").element_handle().content_frame()
            if fr and fr.evaluate("document.readyState")=="complete" and fr.locator("h1").count():
                if expect is None or expect in fr.inner_text("h1"):return fr
        except Exception:pass
        pg.wait_for_timeout(100)
    return None
def fill_correct(fr,lab_sel):
    """Completa todos los campos con la respuesta correcta leyendo el ejercicio actual."""
    fr.evaluate("""(sel)=>{const root=document.querySelector(sel),c=root.__cur||(typeof cur!=="undefined"?cur:null);const ins=root.querySelectorAll(".cell input,.cell select");
      c.fields.forEach((f,i)=>{const el=ins[i];if(el.tagName==="SELECT"){el.value=String(f[2])}else{el.value=String(f[2]).replace(".",",")}})}""",lab_sel)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        ctx=b.new_context(viewport={'width':w,'height':860});pg=ctx.new_page()
        pg.on("pageerror",lambda x:errs.append(f"JS {w} {x}"))
        # ── FOS ──
        pg.goto("file://"+os.path.join(H,"fos","desafios-fos.html"));pg.wait_for_timeout(400);pg.evaluate("setTab('learn')")
        chk(f"{w} FOS lista a mano",pg.locator(".amw .amb").count()==6,pg.locator(".amw .amb").count())
        for key,h1 in (("paridad","Paridad put-call a mano"),("estrategias","Estrategias con opciones a mano"),("bs","Black-Scholes a mano"),("delta","Delta hedging a mano"),("binomial","Árbol binomial a mano"),("griegas","Griegas a mano")):
            pg.evaluate(f"AMANO.open('{key}')");fr=frame(pg,h1)
            chk(f"{w} FOS {key} abre",fr and fr.inner_text("h1").strip()==h1,fr and fr.inner_text("h1"))
            t=fr.inner_text("body");chk(f"{w} FOS {key} sin NaN",not BAD.search(t),BAD.search(t) and t[:100])
            chk(f"{w} FOS {key} tableros",fr.locator(".lab .prob").count()>=1)
            chk(f"{w} FOS {key} sin scroll horizontal",fr.evaluate("document.documentElement.scrollWidth<=innerWidth+1"))
        # navegar con la serie (sin salir de la app)
        fr.click(".serie a:has-text('3. Delta hedging')");fr=frame(pg,"Delta hedging")
        chk(f"{w} FOS navega a delta",fr and "Delta hedging" in fr.inner_text("h1"));chk(f"{w} barra con título",pg.inner_text(".ambar span")=="Delta hedging")
        # práctica: todo bien → se registra al pasar al siguiente ejercicio
        pg.evaluate("AMANO.open('binomial')");fr=frame(pg,"binomial");n0=pg.evaluate("log.filter(r=>r.kind==='amano').length")
        fill_correct(fr,".lab");fr.click("#chk");pg.wait_for_timeout(80);sc=fr.inner_text("#score");chk(f"{w} binomial todo bien",re.match(r"(\d+) de \1 bien",sc),sc)
        fr.click("#new");pg.wait_for_timeout(150);r=pg.evaluate("log.filter(r=>r.kind==='amano').slice(-1)[0]")
        chk(f"{w} FOS registra la práctica",pg.evaluate("log.filter(r=>r.kind==='amano').length")==n0+1 and r["correct"] and r["xp"]==3*int(sc.split()[0]),r)
        # ver la solución antes de comprobar → no suma
        fr.click("#show");fill_correct(fr,".lab");fr.click("#chk");pg.wait_for_timeout(80);fr.click("#new");pg.wait_for_timeout(150)
        chk(f"{w} ver la solución primero no suma",pg.evaluate("log.filter(r=>r.kind==='amano').length")==n0+1)
        # comprobar dos veces el mismo ejercicio cuenta una sola vez (el mejor intento)
        fr.locator(".cell input").first.fill("0");fr.click("#chk");fill_correct(fr,".lab");fr.click("#chk");pg.click(".amx");pg.wait_for_timeout(150)
        chk(f"{w} un registro por ejercicio, con el mejor intento",pg.evaluate("log.filter(r=>r.kind==='amano').length")==n0+2 and pg.evaluate("log.filter(r=>r.kind==='amano').slice(-1)[0].correct"))
        chk(f"{w} cerrar quita el visor",pg.locator(".amov").count()==0)
        i13=pg.evaluate("LESSONS.findIndex(L=>L.id==='L13')");pg.evaluate(f"renderLesson({i13})")
        chk(f"{w} L13 tiene botón a mano",pg.locator(".amb.amlead").count()==1 and "Árbol binomial" in pg.inner_text(".amb.amlead"))
        # ── Valuación ──
        pg.goto("file://"+os.path.join(H,"valuacion","out.html"));pg.wait_for_timeout(400)
        chk(f"{w} VAL lista a mano",pg.locator(".amw .amb").count()==5)
        for key in ("v-costo","v-flujo","v-cto","v-vt","v-apple"):
            pg.evaluate(f"AMANO.open('{key}')");fr=frame(pg,{"v-costo":"Costo","v-flujo":"Flujo","v-cto":"Capital","v-vt":"Valor terminal","v-apple":"Apple"}[key])
            t=fr.inner_text("body");chk(f"{w} VAL {key} abre",fr.inner_text("h1").endswith("a mano"),fr.inner_text("h1"))
            chk(f"{w} VAL {key} sin NaN",not BAD.search(t),BAD.search(t) and t[BAD.search(t).start()-80:BAD.search(t).start()+40])
            chk(f"{w} VAL {key} conectado a la app","abrí la lección desde Valuación" not in t)
            chk(f"{w} VAL {key} sin scroll horizontal",fr.evaluate("document.documentElement.scrollWidth<=innerWidth+1"))
            for li in range(fr.locator(".lab").count()):
                sel=f".lab >> nth={li}";lid=fr.evaluate(f"document.querySelectorAll('.lab')[{li}].id")
                for rep in range(6):   # varios ejercicios distintos por tablero
                    fill_correct(fr,"#"+lid);fr.locator(f"#{lid} [data-a=chk]").click();sc=fr.inner_text(f"#{lid} .score")
                    chk(f"{w} VAL {key} {lid} respuesta correcta aceptada",re.match(r"(\d+) de \1 bien",sc),(sc,fr.evaluate(f"document.querySelector('#{lid}').__cur.prob")))
                    fr.locator(f"#{lid} [data-a=show]").click();st=fr.inner_text(f"#{lid} .sol");chk(f"{w} VAL {key} {lid} solución sin NaN",not BAD.search(st),st[:160])
                    fr.locator(f"#{lid} [data-a=new]").click()
            if w==390:fr.locator("main").screenshot(path=os.path.join(H,"out",f"am_{key}.png"))
        pg.click(".amx");pg.wait_for_timeout(150)
        nv=pg.evaluate("logs.filter(r=>r.kind==='amano').length");chk(f"{w} VAL registra la práctica",nv>=10,nv)
        chk(f"{w} VAL XP de a mano",pg.evaluate("logs.filter(r=>r.kind==='amano').every(r=>r.xp>=0&&r.xp%3===0)"))
        pg.evaluate("tab='learn';cur=startLesson(LES.findIndex(L=>L.id==='fcff'));render()")
        chk(f"{w} lección FCFF con botón a mano",pg.locator(".amlead").count()==1 and "Flujo de fondos" in pg.inner_text(".amlead"))
        ctx.close()
    b.close()
print(ok,"ok");print("ERRS",errs[:20],len(errs))
