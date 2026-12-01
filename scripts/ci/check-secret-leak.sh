#!/usr/bin/env bash
# Fails if the production client bundle or any CI report contains a secret-shaped string or the value of a server-only
# environment variable. Prints only file names and the rule that matched, never the matched text.
set -u
status=0
# One pass over text files only (videos, images and zipped traces are skipped; traces are covered by the Playwright masking rules).
EXCL=(--binary-files=without-match --exclude='*.webm' --exclude='*.png' --exclude='*.zip' --exclude='*.map')
paths=(); for p in .next/static reports/junit reports/lighthouse reports/expo-web playwright-report test-results; do [ -e "$p" ] && paths+=("$p"); done
[ "${#paths[@]}" -eq 0 ] && { echo "nothing to scan"; exit 0; }
RE='gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{50,}|sk_live_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(postgres(ql)?|mysql|mongodb(\+srv)?)://[^:/@ ]+:[^@ ]{3,}@'
hits="$(grep -rlE "${EXCL[@]}" "$RE" "${paths[@]}" 2>/dev/null | head -5 || true)"
if [ -n "$hits" ]; then echo "LEAK (secret-shaped string: token, private key or credentialed connection string) in:"; echo "$hits" | sed 's/^/  /'; status=1; fi
# Values of real server-only variables present in this build's environment (names only are printed).
for name in DATABASE_URL GITHUB_TOKEN GITHUB_STATUS_TOKEN COMPANIES_HOUSE_API_KEY SESSION_SECRET ADMIN_PASSWORD SMTP_PASSWORD RESEND_API_KEY VERCEL_AUTOMATION_BYPASS_SECRET; do
  val="${!name:-}"; [ "${#val}" -ge 8 ] || continue
  hits="$(grep -rlF "${EXCL[@]}" -- "$val" "${paths[@]}" 2>/dev/null || true)"
  [ -n "$hits" ] && { echo "LEAK (value of $name) in:"; echo "$hits" | head -5 | sed 's/^/  /'; status=1; }
done
[ "$status" -eq 0 ] && echo "no secrets found in: ${paths[*]}"
exit "$status"
