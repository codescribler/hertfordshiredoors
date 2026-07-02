#!/usr/bin/env bash
# Compare live WordPress sitemap URLs against the new ROUTES manifest.
set -euo pipefail
LIVE=$(curl -sL https://hertfordshiredoors.co.uk/sitemap_index.xml || true)
if ! echo "$LIVE" | grep -q "<loc>"; then
  LIVE=$(curl -sL https://hertfordshiredoors.co.uk/sitemap.xml)
fi
echo "$LIVE" | grep -oE "<loc>[^<]+</loc>" | sed -E 's#</?loc>##g' > /tmp/live-urls.txt
# WordPress sitemap indexes nest; fetch children if needed
if grep -q "sitemap" /tmp/live-urls.txt; then
  : > /tmp/live-pages.txt
  while read -r sm; do
    curl -sL "$sm" | grep -oE "<loc>[^<]+</loc>" | sed -E 's#</?loc>##g' >> /tmp/live-pages.txt
  done < /tmp/live-urls.txt
  mv /tmp/live-pages.txt /tmp/live-urls.txt
fi
echo "--- live URLs not present in new ROUTES (should be empty or explained): ---"
grep -vE "\.(jpg|jpeg|png|pdf|xml)" /tmp/live-urls.txt | sed 's#https://hertfordshiredoors.co.uk##' | sort -u | while read -r p; do
  grep -q "\"$p\"" lib/routes.ts || echo "MISSING: $p"
done
