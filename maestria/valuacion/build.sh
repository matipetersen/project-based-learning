#!/bin/sh
# Genera out.html (artefacto de un solo archivo) a partir de las fuentes.
cd "$(dirname "$0")"
python3 ../shared/build-amano.py >/dev/null
python3 ../shared/build-bancos.py >/dev/null
cat banco-clases.js gens.js ../shared/viz.js viz-lecciones.js ../shared/amano-host.js amano-data.js app.js > all.js
{ cat shell.html all.js; printf '\n</script></body></html>\n'; } > out.html
node --check all.js && echo "build OK: out.html"
