#!/bin/bash
# Start the Falcon V2 Revision D assembly guide in the default browser.
cd "$(dirname "$0")" || exit 1

PORT=8765
URL="http://127.0.0.1:$PORT/"

if curl -s -o /dev/null --max-time 1 "$URL"; then
  open "$URL"
  exit 0
fi

python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null' EXIT

sleep 1
open "$URL"
echo "Falcon V2 guide is running at $URL"
echo "Keep this window open while you use the guide. Press Ctrl+C to stop."
wait "$SERVER_PID"
