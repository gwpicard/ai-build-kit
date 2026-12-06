#!/bin/sh
# Renders public/og.png (1200 x 630 social image) and public/hero.png (1920 x 960, README and home page) from brand/social-image.html with headless Chrome.
# Usage, from site/ after npm ci: sh scripts/render-brand-images.sh
# Set CHROME to the browser binary when it is not at the macOS default path.
set -eu

site=$(cd "$(dirname "$0")/.." && pwd)
chrome=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
font="$site/node_modules/@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2"

if [ ! -f "$font" ]; then
	echo "Host Grotesk is missing: run npm ci in site/ first." >&2
	exit 1
fi
if [ ! -x "$chrome" ]; then
	echo "Chrome not found at $chrome: set CHROME to its binary." >&2
	exit 1
fi

# render <output> <width> <height> <device scale> <query>
render() {
	"$chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
		--force-device-scale-factor="$4" --window-size="$2,$3" --virtual-time-budget=5000 \
		--screenshot="$1" "file://$site/brand/social-image.html?$5" 2>/dev/null
	echo "Wrote $1"
}

render "$site/public/og.png" 1200 630 1 'w=1200&h=630&k=1&dw=470'
render "$site/public/hero.png" 1280 640 1.5 'w=1280&h=640&k=1.04&dw=500'
