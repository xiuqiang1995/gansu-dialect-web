#!/bin/zsh
set -euo pipefail
cd /Users/aqiang/Documents/vibe/gansu-dialect-web
exec codex exec --yolo "$(cat CODEX_PROMPT.md)"
