#!/usr/bin/env bash
# Turn a video link (Instagram, YouTube, podcast page, anything yt-dlp reads) or a local video into text
# Claude can read. Free and local. Used by the distiller agent.
# Usage: system/scripts/media-grab.sh <url | local-video> [out-dir]
# Output in out-dir: caption.txt, meta.txt, transcript.txt (timestamped speech), frames/*.jpg
# Env: COOKIE_BROWSER (chrome|safari|firefox|brave...) for login-walled posts, FRAME_EVERY, MAX_FRAMES, WHISPER_MODEL.
# Needs yt-dlp, ffmpeg and whisper-cli (whisper.cpp), plus the model below. `node setup/install.mjs` checks them.
set -uo pipefail

SRC="${1:-}"
[[ -z "$SRC" ]] && { echo "usage: media-grab.sh <url | local-video> [out-dir]" >&2; exit 1; }

MODEL="${WHISPER_MODEL:-$HOME/.cache/whisper/ggml-base.en.bin}"
FRAME_EVERY="${FRAME_EVERY:-3}"   # seconds between frames
MAX_FRAMES="${MAX_FRAMES:-20}"    # per video
HQ_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"

for bin in yt-dlp ffmpeg whisper-cli; do
  command -v "$bin" >/dev/null || { echo "FAILED: $bin not installed (run node setup/install.mjs for the install command)" >&2; exit 1; }
done
[[ -f "$MODEL" ]] || { echo "FAILED: whisper model missing at $MODEL" >&2; exit 1; }

if [[ "$SRC" =~ ^https?:// ]]; then
  if [[ "$SRC" == *instagram.com* ]]; then
    PREFIX=ig; ID="$(sed -nE 's#.*/(p|reel|reels|tv)/([^/?]+).*#\2#p' <<<"$SRC")"
  else
    PREFIX=vid; ID="$(sed -nE 's#.*([?&]v=|youtu\.be/|/shorts/)([A-Za-z0-9_-]+).*#\2#p' <<<"$SRC")"
  fi
  [[ -z "$ID" ]] && ID="$(date +%Y%m%d-%H%M%S)"
else
  [[ -f "$SRC" ]] || { echo "FAILED: no such file $SRC" >&2; exit 1; }
  PREFIX=vid; ID="$(basename "${SRC%.*}" | tr -c 'A-Za-z0-9_-' '-')"
fi

OUT="${2:-$HQ_ROOT/research/_raw/$PREFIX-$ID}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

if [[ "$SRC" =~ ^https?:// ]]; then
  dl() {
    yt-dlp --quiet --no-warnings --no-simulate "$@" \
      -o "$WORK/%(autonumber)02d.%(ext)s" \
      --write-description \
      --print-to-file "%(uploader)s | %(upload_date>%Y-%m-%d)s | %(webpage_url)s" "$WORK/meta.txt" \
      "$SRC" 2>"$WORK/err.log"
  }
  if ! dl; then
    # Browser cookies are read only when COOKIE_BROWSER is set, never by default.
    if [[ -n "${COOKIE_BROWSER:-}" ]] && grep -qiE "login|cookies|rate-limit|private" "$WORK/err.log"; then
      echo "note: $(tail -1 "$WORK/err.log"); retrying with $COOKIE_BROWSER cookies" >&2
      dl --cookies-from-browser "$COOKIE_BROWSER" || { echo "FAILED: $(tail -1 "$WORK/err.log")" >&2; exit 2; }
    else
      echo "FAILED: $(tail -1 "$WORK/err.log")" >&2; exit 2
    fi
  fi
  mkdir -p "$OUT/frames"; mv "$WORK/meta.txt" "$OUT/meta.txt" 2>/dev/null
  cat "$WORK"/*.description > "$OUT/caption.txt" 2>/dev/null || : > "$OUT/caption.txt"
  rm -f "$WORK"/*.description
else
  mkdir -p "$OUT/frames"
  cp "$SRC" "$WORK/01.${SRC##*.}"
  echo "local file | $(date +%Y-%m-%d) | $SRC" > "$OUT/meta.txt"
  : > "$OUT/caption.txt"
fi

: > "$OUT/transcript.txt"
n=0
for f in "$WORK"/[0-9]*.*; do
  [[ -f "$f" ]] || continue
  n=$((n + 1))
  tag="$(printf %02d "$n")"
  case "${f##*.}" in
    jpg|jpeg|png|webp|heic)
      cp "$f" "$OUT/frames/${tag}-image.${f##*.}" ;;
    *)
      ffmpeg -loglevel error -y -i "$f" -vf "fps=1/$FRAME_EVERY" -frames:v "$MAX_FRAMES" -q:v 4 \
        "$OUT/frames/${tag}-%03d.jpg"
      if ffmpeg -loglevel error -y -i "$f" -vn -ac 1 -ar 16000 "$WORK/a.wav" 2>/dev/null; then
        echo "== media $tag ==" >> "$OUT/transcript.txt"
        whisper-cli -np -m "$MODEL" -f "$WORK/a.wav" 2>/dev/null >> "$OUT/transcript.txt"
        rm -f "$WORK/a.wav"
      else
        echo "== media $tag == (no audio track)" >> "$OUT/transcript.txt"
      fi ;;
  esac
done

[[ $n -eq 0 ]] && { echo "FAILED: nothing downloaded (photo-only posts may not be supported by yt-dlp)" >&2; exit 3; }
echo "ok $OUT ($n media, $(ls "$OUT/frames" | wc -l | tr -d ' ') frames)"
