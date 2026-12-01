# Gráficos de las lecciones: se dibujan todos, los controles responden, sin NaN, sin desborde, claro y oscuro.
import os,re
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));errs=[];ok=0;SHOT=os.path.join(H,"out")
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x)[:200])
BAD=re.compile(r"NaN|undefined|Infinity|\[object")
def exercise(pg,tag,w):
    figs=pg.locator("figure.vz");n=figs.count();chk(f"{tag} hay gráfico",n>=1,n)
    for i in range(n):
        f=figs.nth(i);chk(f"{tag}#{i} svg",f.locator("svg").count()>=1)
        t0=f.inner_text();chk(f"{tag}#{i} sin NaN",not BAD.search(t0),BAD.search(t0) and t0[:160])
        for r in range(f.locator("input[type=range]").count()):
            inp=f.locator("input[type=range]").nth(r);mx=inp.get_attribute("max");mn=inp.get_attribute("min")
            for val in (mn,mx):
                inp.evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))}",val)
                t=f.inner_text();chk(f"{tag}#{i} rango {r}={val} sin NaN",not BAD.search(t),t[:160])
        for s in range(f.locator("select").count()):
            sel=f.locator("select").nth(s)
            for o in sel.locator("option").all():
                sel.select_option(o.get_attribute("value"));t=f.inner_text();chk(f"{tag}#{i} opción {o.get_attribute('value')} sin NaN",not BAD.search(t),t[:160])
        box=f.locator("svg").first.bounding_box();chk(f"{tag}#{i} svg dentro de la figura",box and box["width"]<=w,box)
    sw=pg.evaluate("document.documentElement.scrollWidth");chk(f"{tag} sin scroll horizontal",sw<=w,sw)
with sync_playwright() as p:
    b=p.chromium.launch()
    for scheme in ("light","dark"):
        for w in (390,1000):
            ctx=b.new_context(viewport={'width':w,'height':900},color_scheme=scheme);pg=ctx.new_page()
            pg.on("pageerror",lambda x:errs.append(f"JS {x}"))
            # FOS
            pg.goto("file://"+os.path.join(H,"fos","desafios-fos.html"));pg.wait_for_timeout(400)
            ids=pg.evaluate("LESSONS.map((L,i)=>[i,L.id,!!LVIZ[L.id]])")
            for i,lid,has in ids:
                if not has:continue
                pg.evaluate(f"setTab('learn');renderLesson({i})");pg.wait_for_timeout(60);exercise(pg,f"FOS {scheme} {w} {lid}",w)
                if w==390 and scheme=="light" and lid in("L12","L9","L3"):pg.locator("figure.vz").first.screenshot(path=os.path.join(SHOT,f"v_{lid}.png"))
                if w==390 and scheme=="dark" and lid=="L12":pg.locator("figure.vz").first.screenshot(path=os.path.join(SHOT,"v_L12_dark.png"))
            # números del explorador de estrategias contra las fórmulas de clase
            if scheme=="light" and w==390:
                pg.evaluate("renderLesson(LESSONS.findIndex(L=>L.id==='L12'))")
                c90,c110=pg.evaluate("[VZ.bs(100,90,0.05,0.25,0.5).c,VZ.bs(100,110,0.05,0.25,0.5).c]");cost=c90-c110
                t=pg.locator("figure.vz .vzread").first.inner_text().replace(".","").replace(",",".")
                nums=[float(x) for x in re.findall(r"-?\d+\.\d+",t)]
                chk("bull spread: costo",abs(nums[0]-cost)<0.01,(nums,cost));chk("bull spread: ganancia máx = (K₂ − K₁) − costo",abs(nums[1]-(20-cost))<0.02,(nums,20-cost))
                chk("bull spread: pérdida máx = costo",abs(nums[2]-cost)<0.02,nums);chk("bull spread: equilibrio = K₁ + costo",abs(nums[3]-(90+cost))<0.02,(nums,90+cost))
                pg.locator("figure.vz select").first.select_option("cc");t=pg.locator("figure.vz .vzread").first.inner_text()
                chk("call cubierto: pérdida acotada","Pérdida máxima: ilimitada" not in t and "Ganancia máxima: ilimitada" not in t,t)
                pg.locator("figure.vz select").first.select_option("sstr");t=pg.locator("figure.vz .vzread").first.inner_text()
                chk("straddle vendido: pérdida ilimitada","Pérdida máxima: ilimitada" in t,t)
            # Valuación
            pg.goto("file://"+os.path.join(H,"valuacion","out.html"));pg.wait_for_timeout(400)
            ids=pg.evaluate("LES.map((L,i)=>[i,L.id,!!VVIZ[L.id]])")
            for i,lid,has in ids:
                if not has:continue
                pg.evaluate(f"tab='learn';cur=startLesson({i});render()");pg.wait_for_timeout(60);exercise(pg,f"VAL {scheme} {w} {lid}",w)
                if w==390 and scheme=="light" and lid in("fcff","cto"):pg.locator("figure.vz").first.screenshot(path=os.path.join(SHOT,f"v_{lid}.png"))
            ctx.close()
    b.close()
print(ok,"ok");print("ERRS",errs[:25],len(errs))
