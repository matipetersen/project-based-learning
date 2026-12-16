#!/bin/sh
# Genera out.html (artefacto de un solo archivo): junta el contenido de las siete materias, cada una en su propio
# espacio de nombres (REP_SRC.k), y le agrega la app de repaso.
cd "$(dirname "$0")"
{
  echo "/* Generado por repaso/build.sh: no editar a mano. */"
  echo "const REP_SRC={};"
  for k in pye fc cf imc tfi; do
    U=$(echo $k | tr a-z A-Z)
    echo "REP_SRC.$k=(()=>{"; cat ../$k/content.js ../$k/gens.js
    echo "return{mods:${U}_MODS,bank:${U}_BANK,gens:${U}_G}})();"
  done
  echo "REP_SRC.val=(()=>{"; cat ../valuacion/banco-clases.js; echo "return{bank:BANKV}})();"
  echo "REP_SRC.fos=(()=>{"; cat ../fos/banco-clases.js; echo "return{bank:BANK}})();"
} > pool.js
cat pool.js app.js > all.js
{ cat shell.html all.js; printf '\n</script>\n'; } > out.html
node --check all.js && echo "build OK: repaso/out.html"
