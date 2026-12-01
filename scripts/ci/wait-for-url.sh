#!/usr/bin/env bash
# Usage: wait-for-url.sh <url> [timeout-seconds] [pid-file]
# Polls until the URL answers with a non-5xx status. Fails early (with a clear message) if the server process has already exited,
# instead of waiting out the whole timeout. No fixed sleeps beyond the 1s poll interval.
set -u
url="$1"; timeout="${2:-120}"; pidfile="${3:-}"
deadline=$(( $(date +%s) + timeout ))
while :; do
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$url" || true)"
  if [ -n "$code" ] && [ "$code" != "000" ] && [ "$code" -lt 500 ]; then echo "ready: $url ($code)"; exit 0; fi
  if [ -n "$pidfile" ] && [ -f "$pidfile" ] && ! kill -0 "$(cat "$pidfile")" 2>/dev/null; then echo "server process exited before $url became ready"; exit 1; fi
  if [ "$(date +%s)" -ge "$deadline" ]; then echo "timed out after ${timeout}s waiting for $url (last status: ${code:-none})"; exit 1; fi
  sleep 1
done
