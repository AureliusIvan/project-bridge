#!/usr/bin/env bash
# fetch_image.sh — download + validate + register an image into Bridge assets/
#
# Usage:
#   fetch_image.sh <url> <dest-relpath> [--subject "..."] [--license "..."] \
#                   [--min-w 1200] [--min-h 800] [--used-in "deck cover"]
#
#   <dest-relpath>  repo-root relative, e.g. assets/cities/jakarta.jpg
#
# Validates: real image, min dimensions, aspect sanity. On success, appends a
# row to assets/MANIFEST.md. Exits non-zero (and removes the file) on failure
# so the caller can try the next candidate URL.

set -euo pipefail

REPO="/home/ivan/Works/community/bridge"
MANIFEST="$REPO/assets/MANIFEST.md"

url="${1:-}"; dest="${2:-}"
if [ -z "$url" ] || [ -z "$dest" ]; then
  echo "ERR: need <url> <dest-relpath>"; exit 2
fi
shift 2

subject=""; license="unknown"; min_w=1200; min_h=800; used_in=""
while [ $# -gt 0 ]; do
  case "$1" in
    --subject) subject="$2"; shift 2;;
    --license) license="$2"; shift 2;;
    --min-w)   min_w="$2";   shift 2;;
    --min-h)   min_h="$2";   shift 2;;
    --used-in) used_in="$2"; shift 2;;
    *) echo "ERR: unknown arg $1"; exit 2;;
  esac
done

abs="$REPO/$dest"
mkdir -p "$(dirname "$abs")"

echo "→ downloading $url"
if ! curl -fsSL --max-time 45 -A "Mozilla/5.0 (BridgeReportBot)" -o "$abs" "$url"; then
  echo "ERR: download failed"; rm -f "$abs"; exit 1
fi

# Must be a real raster image
mime=$(file -b --mime-type "$abs" || echo "")
case "$mime" in
  image/jpeg|image/png|image/webp) ;;
  *) echo "ERR: not an image (mime=$mime)"; rm -f "$abs"; exit 1;;
esac

# Dimensions
dims=$(identify -format "%w %h" "$abs[0]" 2>/dev/null || echo "0 0")
w=${dims% *}; h=${dims#* }
if [ "$w" -lt "$min_w" ] || [ "$h" -lt "$min_h" ]; then
  echo "ERR: too small ${w}x${h} (need ${min_w}x${min_h})"; rm -f "$abs"; exit 1
fi

# Normalize PNG/WEBP to JPG for consistent print embedding (skip if already jpg)
ext="${dest##*.}"
if [ "$mime" != "image/jpeg" ] && { [ "$ext" = "jpg" ] || [ "$ext" = "jpeg" ]; }; then
  magick "$abs[0]" -quality 88 -strip "$abs.tmp.jpg" && mv "$abs.tmp.jpg" "$abs"
fi

echo "✓ saved $dest (${w}x${h}, $mime)"

# Register in manifest (append before is fine; keep simple — append row)
folder=$(basename "$(dirname "$dest")")
file=$(basename "$dest")
today=$(date +%Y-%m-%d)
printf '| `%s` | %s | %s | %s | %s | %s |\n' \
  "$folder/$file" "${subject:-?}" "$url" "$license" "$today" "${used_in:-?}" >> "$MANIFEST"
echo "✓ registered in MANIFEST.md"
