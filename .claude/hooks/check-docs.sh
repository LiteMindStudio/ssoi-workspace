#!/usr/bin/env bash
# Stop hook: runs the doc check (docs/check-docs.mjs) when Claude ends a turn.
# On failure it sends the FIX list back to Claude once (exit 2); a second stop goes through, so it can't loop.
input=$(cat)
case "$input" in
  *'"stop_hook_active":true'* | *'"stop_hook_active": true'*) exit 0 ;;
esac
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
out=$(node docs/check-docs.mjs 2>&1) && exit 0
{
  echo "Doc check failed (node docs/check-docs.mjs). Fix before finishing:"
  printf '%s\n' "$out" | sed -n '/^FIX:/,$p'
} >&2
exit 2
