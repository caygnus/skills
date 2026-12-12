#!/bin/sh
# Screenshot a local HTML or SVG file with headless Chrome so you can look at it before claiming it works.
# Usage: render.sh <file> <out.png> [width] [height]
set -e
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
f=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
"$CHROME" --headless --disable-gpu --allow-file-access-from-files --hide-scrollbars \
  --virtual-time-budget=4000 --screenshot="$2" --window-size="${3:-1200},${4:-1600}" "file://$f" 2>/dev/null
echo "$2"
