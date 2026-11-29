# Prueba de estrés + recorrido de modos para Desafíos FOS (Chromium real, sin "document" falso).
import os,json,sys
from playwright.sync_api import sync_playwright
HTML=sys.argv[1] if len(sys.argv)>1 else "desafios-fos.html"
URL="file://"+os.path.abspath(HTML);errs=[]
HIST=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"historial-game.json")))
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
        if n<len(HIST):errs.append(f"{w} historial no cargó ({n}/{len(HIST)})")
        pg.click("#tab-play")
        for m in pg.eval_on_selector_all(".mode","e=>e.map(x=>x.dataset.m)"):
            pg.click(f'.mode[data-m="{m}"]');pg.wait_for_timeout(150)
            sw=pg.evaluate("document.documentElement.scrollWidth")
            if sw>w:errs.append(f"{w} {m} scroll horizontal {sw}")
            if not pg.inner_text("#card").strip():errs.append(f"{w} {m} tarjeta vacía")
        pg.click("#tab-learn");pg.wait_for_timeout(100)
        if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} learn scroll horizontal")
        ctx.close()
    b.close()
print("ERRS",errs)
