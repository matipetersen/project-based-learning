#!/bin/sh
# Genera out.html (artefacto de un solo archivo) a partir de las fuentes.
cd "$(dirname "$0")"
cat content.js gens.js app.js > all.js
{ cat shell.html all.js; printf '\n</script>\n'; } > out.html
node --check all.js && echo "build OK: imc/out.html"
