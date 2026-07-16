#!/usr/bin/env bash
# start a simple HTTP server and open the dashboard (macOS)
python3 -m http.server 8000 >/dev/null 2>&1 &
sleep 0.5
open http://localhost:8000
