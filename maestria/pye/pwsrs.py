# PyE: repaso espaciado (cajas, vencimientos, olvido), niveles de dominio, «Repaso de hoy» y subida de nivel.
# Siembra historiales sintéticos en la base falsa y verifica la lógica y la interfaz a 390 y 1000 px.
from playwright.sync_api import sync_playwright
import os,json,time
import sys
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
D=864e5;IV=[0,1,3,7,16,35,75,150]
def hist(qk,mod,box,due_off,now):
    """Respuestas correctas, cada una justo al vencer la anterior, hasta llegar a la caja `box` con vencimiento now+due_off."""
    out=[];t=now+due_off-IV[box]*D
    for k in range(box,0,-1):
        out.append({"cid":"q:"+qk,"kind":"q","qk":qk,"src":"practice","mod":mod,"topic":"x","correct":True,"conf":"seguro","xp":10,"at":int(t)});t-=IV[k-1]*D
    return out[::-1]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        ctx=b.new_context(viewport={'width':w,'height':860});ctx.add_init_script(FAKE);pg=ctx.new_page()
        pg.on("pageerror",lambda e:errs.append(f"JS {w} {e}"));pg.on("console",lambda m:errs.append(f"console {w} {m.text}") if m.type=="error" else None)
        pg.goto("file://"+H+"/out.html");pg.wait_for_timeout(300)
        # ── lógica pura ──
        r=pg.evaluate("""()=>{const D=PYE.DAY,t0=Date.UTC(2027,0,10),q=(at,c,conf)=>({kind:'q',qk:'b:x',correct:c,conf:conf||'seguro',at,cid:'q:b:x'});
          const run=rs=>{PYE.log=rs;return PYE.srsState()['b:x']};const o={};
          o.a=run([q(t0,true)]);o.b=run([q(t0,true),q(t0+36e5,true)]);o.c=run([q(t0,true),q(t0+D,true)]);
          o.d=run([q(t0,true),q(t0+D,true),q(t0+4*D,false)]);o.e=run([q(t0,true,'adivino')]);o.f=run([q(t0,true),q(t0+D,true,'dudo')]);
          o.g=run([q(t0,true),q(t0+D,true),q(t0+4*D,true),q(t0+11*D,true)]);
          o.eb0=PYE.effBox(o.g,o.g.due-1);o.eb1=PYE.effBox(o.g,o.g.due+16*D);o.eb2=PYE.effBox(o.g,o.g.due+60*D);PYE.log=[];return o}""")
        chk(f"{w} 1er acierto → caja 1, vence en 1 día",r["a"]["box"]==1 and r["a"]["due"]-1799539200000==D,r["a"])
        chk(f"{w} acertar antes de tiempo no sube",r["b"]["box"]==1 and r["b"]["due"]==r["a"]["due"],r["b"])
        chk(f"{w} acertar al vencer → caja 2, 3 días",r["c"]["box"]==2 and abs(r["c"]["due"]-(1799539200000+D+3*D))<2,r["c"])
        chk(f"{w} error → caja 0, vence ya",r["d"]["box"]==0 and r["d"]["due"]==1799539200000+4*D,r["d"])
        chk(f"{w} acierto «Adivino» no sube",r["e"]["box"]==0 and r["e"]["due"]==1799539200000+D,r["e"])
        chk(f"{w} acierto «Dudo» espacia menos",r["f"]["box"]==2 and abs(r["f"]["due"]-(1799539200000+D+.6*3*D))<2,r["f"])
        chk(f"{w} caja 4 tras 4 aciertos espaciados",r["g"]["box"]==4,r["g"])
        chk(f"{w} olvido: a tiempo 4, un intervalo tarde 3, 60 días tarde 2",(r["eb0"],r["eb1"],r["eb2"])==(4,3,2),(r["eb0"],r["eb1"],r["eb2"]))
        # ── interfaz con historial sembrado: módulo 1 a un acierto de «Dominado» ──
        now=int(time.time()*1000)
        items=pg.evaluate("PYE.ITEMS.filter(q=>q.mod===1).map(q=>q.qk)");chk(f"{w} ítems módulo 1",len(items)>=10,len(items))
        n=len(items);recs=[]
        # 10 o más en caja 4 sin vencer; el resto menos uno en caja 2 sin vencer; uno en caja 1 vencido hace 1 hora
        # elegir k4 (ítems en caja 4) para que el módulo quede justo debajo de «Dominado» y suba con un acierto
        k4=next(k for k in range(n) if (.8*k+.4*(n-1-k)+.2)/n<.7<=(.8*k+.4*(n-1-k)+.4)/n)
        bx=[4]*k4+[2]*(n-1-k4)
        for qk,bxi in zip(items[:-1],bx):recs+=hist(qk,1,bxi,5*D,now)
        recs+=hist(items[-1],1,1,-36e5,now)
        # otro módulo con un error pendiente
        o2=pg.evaluate("PYE.ITEMS.find(q=>q.mod===2).qk")
        recs.append({"cid":"q:"+o2,"kind":"q","qk":o2,"src":"practice","mod":2,"topic":"x","correct":False,"conf":"dudo","xp":2,"at":now-2*D})
        pg.evaluate("rs=>{localStorage.setItem('fakedb',JSON.stringify(rs));localStorage.removeItem('pye-ui:tab');localStorage.removeItem('pye-ui:pk');localStorage.removeItem('pye-ui:pm')}",recs)
        pg.reload();pg.wait_for_timeout(400)
        pre=pg.evaluate("(()=>{const st=PYE.srsState(),now=Date.now(),m=PYE.mastery(PYE.modItems(1),st,now);return{lv:m.lv,ret:m.ret,due:PYE.dueCount(st,now)}})()")
        exp_ret=(k4*.8+(n-1-k4)*.4+.2)/n
        chk(f"{w} retención módulo 1 antes",abs(pre["ret"]-exp_ret)<1e-9,(pre,exp_ret))
        exp_lv=3
        chk(f"{w} nivel módulo 1 antes",pre["lv"]==exp_lv,(pre,exp_ret))
        chk(f"{w} vencidas = 2",pre["due"]==2,pre)
        txt=pg.inner_text("#v-learn")
        chk(f"{w} botón repaso de hoy","Repaso de hoy: 2 preguntas" in txt,txt[:300])
        chk(f"{w} badge de nivel en módulo",pg.locator("#v-learn .lv").count()==8,pg.locator("#v-learn .lv").count())
        chk(f"{w} 'para repasar' en módulos","1 para repasar" in txt)
        chk(f"{w} sin scroll horizontal (aprender)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        if SHOT and w==390:pg.screenshot(path=os.path.join(SHOT,"i390-learn0.png"),full_page=True)
        pg.click("#go-rev");pg.wait_for_timeout(150)
        chk(f"{w} va a Practicar con Repaso",pg.get_attribute("#t-play","aria-selected")=="true" and pg.get_attribute('#v-play .chip[data-k="rev"]',"aria-pressed")=="true")
        it=pg.evaluate("document.getElementById('play-card').__it.qk")
        chk(f"{w} primero el error (más atrasado)",it==o2,it)
        # error del módulo 2: lo acierto → sale del repaso
        pg.click('#play-card .chip[data-c="seguro"]')
        k=pg.evaluate("document.getElementById('play-card').__it.key");pg.locator("#play-card .opt").nth(k).click();pg.wait_for_timeout(30)
        pg.click("#p-next");pg.wait_for_timeout(100)
        it2=pg.evaluate("document.getElementById('play-card').__it.qk")
        chk(f"{w} después, el vencido del módulo 1",it2==items[-1],(it2,items[-1]))
        lv_before=pg.evaluate("PYE.modLevels(PYE.srsState(),Date.now())[1]")
        pg.click('#play-card .chip[data-c="seguro"]')
        cur=pg.evaluate("document.getElementById('play-card').__it")
        pg.locator("#play-card .opt").nth(cur["key"]).click();pg.wait_for_timeout(60)
        lv_after=pg.evaluate("PYE.modLevels(PYE.srsState(),Date.now())[1]")
        post_ret=pg.evaluate("PYE.mastery(PYE.modItems(1),PYE.srsState(),Date.now()).ret")
        chk(f"{w} retención sube 0,2/n",abs(post_ret-(exp_ret+.2/n))<1e-9,(post_ret,exp_ret))
        lvl=pg.evaluate("PYE.log.filter(r=>r.kind==='lvl')")
        if lv_after>lv_before:
            chk(f"{w} registro de nivel",len(lvl)==1 and lvl[0]["lv"]==lv_after and lvl[0]["xp"]==[0,0,20,40,80][lv_after],lvl)
            chk(f"{w} aviso de nivel","sube a" in pg.inner_text("#toast"),pg.inner_text("#toast"))
        else:chk(f"{w} sin subida, sin registro",len(lvl)==0,lvl)
        chk(f"{w} el escenario produce subida",lv_after>lv_before,(lv_before,lv_after,exp_ret,n))
        pg.click("#p-next");pg.wait_for_timeout(100)
        t=pg.inner_text("#play-card")
        chk(f"{w} repaso vacío con próxima fecha","Nada para repasar ahora" in t and "Lo próximo vence" in t,t)
        # el registro persistió en la base
        db=pg.evaluate("JSON.parse(localStorage.getItem('fakedb'))")
        chk(f"{w} nivel guardado en la base",any(r.get("kind")=="lvl" for r in db))
        pg.click("#t-prog");pg.wait_for_timeout(100);tp=pg.inner_text("#v-prog")
        chk(f"{w} progreso: dominio","Dominio" in tp and "Para repasar hoy: 0" in tp and pg.locator("#v-prog details.dom").count()==8,tp[:400])
        pg.locator("#v-prog details.dom summary").first.click();pg.wait_for_timeout(50)
        chk(f"{w} detalle por tema",pg.locator("#v-prog details.dom").first.locator(".bar").count()>=3)
        chk(f"{w} sin scroll horizontal (progreso)",pg.evaluate("document.documentElement.scrollWidth")<=w)
        if SHOT and w==390:
            pg.screenshot(path=os.path.join(SHOT,"i390-prog.png"),full_page=False)
            pg.click("#t-learn");pg.wait_for_timeout(80);pg.screenshot(path=os.path.join(SHOT,"i390-learn.png"),full_page=False)
        ctx.close()
    b.close()
print("OK",ok,"ERRS",errs)
