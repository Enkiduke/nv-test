#!/bin/sh
# Nevada Driver Trainer - run on this computer (macOS / Linux). Needs Python 3.
cd "$(dirname "$0")/site" || exit 1
PORT="${PORT:-8080}"
echo "Nevada Driver Trainer is running at http://localhost:$PORT  (Ctrl+C to stop)"
( sleep 1; (command -v xdg-open >/dev/null && xdg-open "http://localhost:$PORT") || (command -v open >/dev/null && open "http://localhost:$PORT") ) >/dev/null 2>&1 &
exec python3 -m http.server "$PORT" --bind 127.0.0.1
