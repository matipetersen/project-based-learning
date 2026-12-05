#!/usr/bin/env python3
"""Copia shared/viz.js y fos/viz-fos.js dentro de fos/desafios-fos.html (FOS es un solo archivo publicado).
Reemplaza entre los marcadores /* <vz> */…/* </vz> */ y /* <vzl> */…/* </vzl> */; la primera vez los inserta antes de la sección Aprender."""
import os,re,subprocess
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p=os.path.join(H,"fos","desafios-fos.html");s=open(p,encoding="utf-8").read()
blk=open(os.path.join(H,"shared","viz.js"),encoding="utf-8").read().strip()+"\n"+open(os.path.join(H,"fos","viz-fos.js"),encoding="utf-8").read().strip()+"\n"
if "/* <vz> " in s:
    s=re.sub(r"/\* <vz> .*?/\* </vzl> \*/\n?",lambda m:blk,s,count=1,flags=re.S)
else:
    a="/* ======================= Aprender ======================= */"
    assert s.count(a)==1;s=s.replace(a,blk+a,1)
subprocess.run(["python3",os.path.join(H,"shared","build-amano.py")],check=True,stdout=subprocess.DEVNULL)
am="/* <am> */\n"+open(os.path.join(H,"shared","amano-host.js"),encoding="utf-8").read().strip()+"\n"+open(os.path.join(H,"fos","amano-data.js"),encoding="utf-8").read().strip()+"\n/* </am> */\n"
if "/* <am> */" in s:s=re.sub(r"/\* <am> \*/.*?/\* </am> \*/\n?",lambda m:am,s,count=1,flags=re.S)
else:s=s.replace("/* <vz> ",am+"/* <vz> ",1)
gop=open(os.path.join(H,"fos","guia-opciones.js"),encoding="utf-8").read().strip()+"\n"
if "/* <gop> " in s:s=re.sub(r"/\* <gop> .*?/\* </gop> \*/\n?",lambda m:gop,s,count=1,flags=re.S)
else:s=s.replace("const GQT=",gop+"const GQT=",1)
subprocess.run(["python3",os.path.join(H,"shared","build-bancos.py")],check=True)
bk="/* <bk> */\n"+open(os.path.join(H,"fos","banco-clases.js"),encoding="utf-8").read().strip()+"\n/* </bk> */\n"
if "/* <bk> */" in s:s=re.sub(r"/\* <bk> \*/.*?/\* </bk> \*/\n?",lambda m:bk,s,count=1,flags=re.S)
else:s=s.replace("/* <gop> ",bk+"/* <gop> ",1)
open(p,"w",encoding="utf-8").write(s);print("FOS sincronizado:",len(blk),"bytes de gráficos,",len(am),"bytes de lecciones a mano")
