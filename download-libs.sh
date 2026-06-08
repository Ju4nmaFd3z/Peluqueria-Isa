#!/usr/bin/env bash
# =============================================================
#  download-libs.sh
#  Descarga GSAP 3 (licencia gratuita para webs comerciales)
#  en la carpeta lib/ para uso sin CDN.
#
#  Uso: bash download-libs.sh
#  Requiere: curl (instalado por defecto en macOS y Linux)
# =============================================================

set -e

GSAP_VERSION="3.12.5"
LIB_DIR="$(dirname "$0")/lib"

echo "Descargando GSAP ${GSAP_VERSION}..."

curl -fSL \
  "https://cdnjs.cloudflare.com/ajax/libs/gsap/${GSAP_VERSION}/gsap.min.js" \
  -o "${LIB_DIR}/gsap.min.js"

echo "  ✓ gsap.min.js"

curl -fSL \
  "https://cdnjs.cloudflare.com/ajax/libs/gsap/${GSAP_VERSION}/ScrollTrigger.min.js" \
  -o "${LIB_DIR}/ScrollTrigger.min.js"

echo "  ✓ ScrollTrigger.min.js"
echo ""
echo "Listo. Abre index.html en el navegador para ver la web."
