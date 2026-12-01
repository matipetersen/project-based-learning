#!/bin/sh
# Genera out.html (artefacto de un solo archivo) a partir de las fuentes.
cd "$(dirname "$0")"
cat gens.js ../shared/viz.js viz-lecciones.js app.js > all.js
{ cat shell.html all.js; printf '\n</script></body></html>\n'; } > out.html
node --check all.js && echo "build OK: out.html"
