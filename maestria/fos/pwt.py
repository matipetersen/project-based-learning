# Prueba de estrés + recorrido de modos para Desafíos FOS (Chromium real, sin "document" falso).
import os,json,sys
from playwright.sync_api import sync_playwright
HTML=sys.argv[1] if len(sys.argv)>1 else "desafios-fos.html"
URL="file://"+os.path.abspath(HTML);errs=[]
_hp=os.path.join(os.path.dirname(os.path.abspath(__file__)),"historial-game.json")
HIST=json.load(open(_hp)) if os.path.exists(_hp) else []
import datetime as _dt
_t=lambda h,m,s_=30:int(_dt.datetime(2026,11,30,h,m,s_,tzinfo=_dt.timezone.utc).timestamp()*1000)
VOIDREC={"cid":"g:parArb","kind":"calc","topic":"Paridad","title":"Arbitraje por paridad","correct":False,"firstTry":False,"answer":"anulado","xp":-50,"at":_t(18,19)}
KEEPREC={"cid":"g:parArb","kind":"calc","topic":"Paridad","title":"Arbitraje por paridad","correct":False,"firstTry":False,"answer":"se mantiene","xp":-50,"at":_t(18,25)}
HIST=HIST+[VOIDREC,KEEPREC]  # historial real: local, fuera de git
# Adaptador con la forma que documenta el runtime: {docs,size,empty,docChanges()} y SIN metadata.
MOCK="""window.__H=%s;window.claude={use:async n=>{if(n!=='db')return null;const K='mkfos';const rd=()=>{try{return JSON.parse(localStorage.getItem(K)||'null')}catch(e){return null}};if(!rd())localStorage.setItem(K,JSON.stringify(window.__H));const subs=[];
 const snap=()=>{const a=rd();const docs=a.map((r,i)=>({id:'d'+i,exists:true,data:()=>r}));return{docs,size:docs.length,empty:!docs.length,docChanges:()=>[]}};
 return{collection:()=>({add:async r=>{const a=rd();a.push(r);localStorage.setItem(K,JSON.stringify(a));subs.forEach(cb=>cb(snap()))},onSnapshot:(cb,er)=>{subs.push(cb);setTimeout(()=>cb(snap()),200);return()=>{}}})}}};"""%json.dumps(HIST)
STRESS=r"""()=>{const bad=[];const F=(...a)=>{if(bad.length<30)bad.push(a.join(' '))};const txt=s=>/NaN|undefined|Infinity/.test(s);
 const one=q=>{if(!q||!q.opts)return F('mc sin opts',q&&q.title);if(q.opts.length<3)F('mc <3',q.title);if(q.opts.filter(o=>o.err===null).length!==1)F('mc ≠1 correcta',q.title);if(new Set(q.opts.map(o=>o.s)).size!==q.opts.length)F('mc dup',q.title);if(txt((q.q||'')+(q.exp||'')+q.opts.map(o=>o.s).join('|')))F('mc texto',q.title)};
 for(const [k,g] of Object.entries(G))for(let i=0;i<1500;i++){const I=g.gen();if(!I.steps||!I.steps.length)F('G vacío',k);I.steps.forEach((s,j)=>{if(s.opts){if(!(s.c>=0&&s.c<s.opts.length))F('G opt',k,j)}else if(typeof s.a!=='number'||!isFinite(s.a))F('G NaN',k,j)});if(txt(I.ctx+I.exp+I.steps.map(s=>s.l+(s.h||'')).join('')))F('G texto',k)}
 for(const k of Object.keys(MCB))for(let i=0;i<1500;i++)one(MCB[k]());
 ARB.forEach(a=>{for(let i=0;i<500;i++){const x=a.gen();if(txt(JSON.stringify(x)))F('ARB',a.id)}});
 LESSONS.forEach(L=>(L.q||[]).forEach((q,j)=>{for(let i=0;i<200;i++)one(typeof q==='function'?q():q)}));
 for(let i=0;i<200;i++){const X=buildFinal();if(X.length!==30)F('final len',X.length);if(X.filter(q=>q.kind==='p').length!==15)F('final 15p');X.forEach(one)}
 GQ.forEach(q=>one(mcGQ(q)));
 // parArb: el call y el put cotizan positivos y el diagnóstico de arbitraje es coherente (5.000 corridas)
 {let neg=0;for(let i=0;i<5000;i++){const I=G.parArb.gen(),m=I.ctx.match(/Call (\S+) y put (\S+?)\.$/);if(!m){F('parArb ctx',I.ctx);continue}
  const C=num(m[1]),Pp=num(m[2]),fair=I.steps[1].a,gap=(C-Pp)-fair;
  if(!(C>0)||!(Pp>0)){neg++;if(neg<4)F('parArb precio no positivo',I.ctx)}
  if(I.steps[2].c!==(gap>0?0:1))F('parArb lado caro',I.ctx);if(Math.abs(Math.abs(gap)-I.steps[3].a)>0.011)F('parArb ganancia',I.ctx,gap,I.steps[3].a)}
  if(neg)F('parArb: precios no positivos en',neg,'de 5000')}
 // binSys: el sistema da lo mismo que el atajo con p, y Δ está entre −1 y 1
 for(let i=0;i<3000;i++){const I=G.binSys.gen(),a=I.steps.map(x=>x.a),Rr=+I.ctx.match(/R = ([\d,]+)/)[1].replace(",",".");
  if(Math.abs(a[4]-(a[2]*100+a[3]))>1e-6)F('binSys precio ≠ Δ·S + B');if(Math.abs(a[2])>1+1e-9)F('binSys |Δ| > 1',a[2]);
  if(Math.abs(a[4]-(a[5]*a[0]+(1-a[5])*a[1])/Rr)>1e-6)F('binSys sistema ≠ atajo con p',a[4],(a[5]*a[0]+(1-a[5])*a[1])/Rr)}
 // revState: Leitner derivado del log
 {const D=864e5,t0=new Date(2026,10,20,12).getTime(),r=(c,at,ok)=>({cid:c==='a'?B[0].id:c,kind:'build',topic:'CDS',title:c,correct:ok,firstTry:ok,answer:'',xp:0,at});
  const E=(n,got,exp)=>{if(JSON.stringify(got)!==JSON.stringify(exp))F('rev',n,JSON.stringify(got),'≠',JSON.stringify(exp))};
  const st=(L,now)=>{const x=revState(L,now);return Object.keys(x).sort().map(k=>(k===B[0].id?'a':k)+':'+x[k].box+':'+(x[k].ready?1:0))};
  E('sin errores',st([r('a',t0,true)],t0+D),[]);
  E('error → listo ya',st([r('a',t0,false)],t0+60e3),['a:0:1']);
  E('acierto mismo día → espera',st([r('a',t0,false),r('a',t0+3600e3,true)],t0+7200e3),['a:1:0']);
  E('al día siguiente → listo',st([r('a',t0,false),r('a',t0+3600e3,true)],t0+D),['a:1:1']);
  E('2 aciertos mismo día no sacan',st([r('a',t0,false),r('a',t0+3600e3,true),r('a',t0+7200e3,true)],t0+8000e3),['a:1:0']);
  E('2.º acierto otro día → sale',st([r('a',t0,false),r('a',t0+3600e3,true),r('a',t0+D,true)],t0+D+60e3),[]);
  E('re-falla → vuelve a 0',st([r('a',t0,false),r('a',t0+3600e3,true),r('a',t0+D,false)],t0+D+60e3),['a:0:1']);
  E('error de hace 15 días no entra',st([r('a',t0,false)],t0+15*D),[]);
  E('rapid/lesson no entran',st([{...r('a',t0,false),kind:'rapid'},{...r('a',t0,false),kind:'lesson'}],t0+60e3),[]);
  E('ids viejos no entran',st([{...r('a',t0,false),cid:'c9'}],t0+60e3),[]);
 }
 return bad}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page();pg.on("pageerror",lambda x:errs.append("JS "+str(x)));pg.goto(URL);pg.wait_for_timeout(300)
    r=pg.evaluate(STRESS);print("estrés:", "OK" if not r else r);errs+=["estrés "+x for x in r];pg.close()
    for w in (390,1000):
        ctx=b.new_context(viewport={'width':w,'height':900});pg=ctx.new_page();pg.add_init_script(MOCK)
        pg.on("pageerror",lambda x:errs.append(f"JS {w} "+str(x)));pg.on("console",lambda m:errs.append(f"console {w} "+m.text) if m.type=="error" else None)
        pg.goto(URL);pg.wait_for_timeout(900)
        n=pg.evaluate("log.length");print(w,"historial cargado:",n)
        if pg.evaluate("log.some(r=>r.answer==='anulado')"):errs.append(f"{w} el registro anulado sigue en el historial")
        if not pg.evaluate("log.some(r=>r.answer==='se mantiene')"):errs.append(f"{w} se anuló un registro que no correspondía")
        if pg.evaluate("isVoid({cid:'g:parArb',at:Date.UTC(2026,10,30,18,20),xp:-50})||isVoid({cid:'g:parF',at:Date.UTC(2026,10,30,18,19,30),xp:-50})||isVoid({cid:'g:parArb',at:Date.UTC(2026,10,30,18,19,30),xp:-30})"):errs.append(f"{w} isVoid demasiado amplio")
        if n<len(HIST)-1:errs.append(f"{w} historial no cargó ({n}/{len(HIST)})")
        pg.click("#tab-play")
        for m in pg.eval_on_selector_all(".mode","e=>e.map(x=>x.dataset.m)"):
            pg.click(f'.mode[data-m="{m}"]');pg.wait_for_timeout(150)
            sw=pg.evaluate("document.documentElement.scrollWidth")
            if sw>w:errs.append(f"{w} {m} scroll horizontal {sw}")
            if not pg.inner_text("#card").strip():errs.append(f"{w} {m} tarjeta vacía")
        pg.click('.mode[data-m="rev"]');pg.wait_for_timeout(150);rv=pg.inner_text("#rev-btn");nt=pg.inner_text("#pool-note");print(w,"repaso:",rv,"|",nt)
        if rv.split("(")[-1].rstrip(")")!=nt.split(" ")[0]:errs.append(f"{w} contador ≠ pool: {rv} / {nt}")
        if HIST:
            n0=pg.evaluate("revDue().length");pg.evaluate("award(cur,true,true,'test')");pg.wait_for_timeout(100)
            n1=pg.evaluate("revDue().length");tt=pg.inner_text("#toast")
            if n1!=n0-1 or not ("Vuelve mañana" in tt or "Fuera del repaso" in tt):errs.append(f"{w} acierto en repaso: {n0}->{n1} toast={tt!r}")
            if "(%d)"%pg.evaluate("pool().length") not in pg.inner_text("#rev-btn"):errs.append(f"{w} etiqueta no se actualizó")
        if HIST and "(0)" in rv:errs.append(f"{w} repaso vacío con historial real")
        pg.click("#tab-learn");pg.wait_for_timeout(100)
        if HIST and pg.get_by_role("button",name="Repasar ahora").count()!=1:errs.append(f"{w} falta aviso de repaso en Aprender")
        if HIST:
            pg.get_by_role("button",name="Repasar ahora").click();pg.wait_for_timeout(150)
            if pg.get_attribute('.mode[data-m="rev"]',"aria-pressed")!="true":errs.append(f"{w} Repasar ahora no abre el modo")
            pg.click("#tab-learn");pg.wait_for_timeout(100)
        if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} learn scroll horizontal")
        # L13 con el método del sistema
        i13=pg.evaluate("LESSONS.findIndex(L=>L.id==='L13')");pg.evaluate(f"setTab('learn');renderLesson({i13})");pg.wait_for_timeout(80)
        tx=pg.inner_text("#learn")
        if "conciliación" not in tx or "Restando (B·R se cancela)" not in tx:errs.append(f"{w} L13 sin el método del sistema")
        if pg.evaluate("LESSONS[%d].g[0]"%0 if False else f"LESSONS[{i13}].g[0]")!="binSys":errs.append(f"{w} L13 no arranca con binSys")
        fig=pg.locator("figure.vz").first
        for _ in range(4):fig.locator("button").click();pg.wait_for_timeout(30)
        ft=fig.inner_text()
        if "Mismo número" not in ft or fig.locator("button").is_visible():errs.append(f"{w} árbol paso a paso: {ft[-200:]}")
        if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} L13 scroll horizontal")
        if w==390:fig.screenshot(path="l13.png")
        # Puente Aprender → Desafíos
        if HIST:
            lt=sorted(pg.evaluate("[...learnedTopics()]"));print(w,"temas aprendidos:",lt)
            if lt!=sorted(["Forwards","Futuros","ROFEX","Tasas"]):errs.append(f"{w} temas aprendidos {lt}")
            pg.click("#tab-play");pg.click('.mode[data-m="mix"]');pg.wait_for_timeout(100)
            tps=set(pg.evaluate("pool().map(x=>x.t)"))
            if not tps<=set(lt):errs.append(f"{w} el filtro deja pasar {tps-set(lt)}")
            pg.uncheck("#f-learned");pg.wait_for_timeout(100)
            if len(set(pg.evaluate("pool().map(x=>x.t)")))<=len(lt):errs.append(f"{w} destildar no amplía el pool")
            pg.check("#f-learned");pg.wait_for_timeout(100)
            pg.select_option("#f-topic","CDS");pg.wait_for_timeout(100)
            if "todavía no tiene lección" not in pg.inner_text("#card"):errs.append(f"{w} mensaje de tema sin lección")
            pg.select_option("#f-topic","");pg.wait_for_timeout(100)
            # hoja de fórmulas: abrirla quita el primer intento
            for _ in range(10):
                if pg.locator("#card .fbtn").count():break
                pg.evaluate("show(pick())")
            pg.click("#card .fbtn");pg.wait_for_timeout(50)
            if pg.locator("#card .fsheet li").count()<2:errs.append(f"{w} hoja de fórmulas vacía")
            pg.evaluate("award(cur,true,true,'peek')")
            if pg.evaluate("log[log.length-1].firstTry")!=False:errs.append(f"{w} la hoja no quitó el primer intento")
            # puente de 5 desafíos sobre Futuros
            pg.evaluate("startBridge(LESSONS[2])");pg.wait_for_timeout(100)
            nt=pg.inner_text("#pool-note")
            if not nt.startswith("Puente de Futuros: 0 de 5"):errs.append(f"{w} nota del puente: {nt}")
            if set(pg.evaluate("pool().map(x=>x.t)"))!={"Futuros"}:errs.append(f"{w} el puente no filtra el tema")
            for i in range(5):pg.evaluate("show(pick());award(cur,true,true,'puente')")
            pg.wait_for_timeout(150);tt=pg.inner_text("#toast")
            if "Puente de Futuros completo: 5 de 5" not in tt or pg.evaluate("bridge")!=None:errs.append(f"{w} cierre del puente: {tt!r}")
            if pg.input_value("#f-topic")!="":errs.append(f"{w} tras el puente no vuelve a todos los temas")
            if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} desafíos scroll horizontal")
            if w==390:pg.screenshot(path="b390.png")
        ctx.close()
    b.close()
print("ERRS",errs)
