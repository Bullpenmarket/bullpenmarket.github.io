#!/bin/bash
# Card Hedge refresh, then publish. Run detached from site/:
#   Mondays:  (set -m; nohup bash tools/topcards-weekly.sh --monday > /tmp/topcards.log 2>&1 &)
#             new Weekly Movers (10 risers + 10 fallers for Sports, TCG, Non-sport), published right away,
#             then fresh top cards for every board name first, then every other name on the site.
#   Daily:    (set -m; nohup bash tools/topcards-weekly.sh --new > /tmp/topcards-new.log 2>&1 &)
#             only names / cards that don't have card data yet.
#   Every day (morning): (set -m; nohup bash tools/topcards-weekly.sh --daily > /tmp/ticker.log 2>&1 &)
#             daily ticker (biggest 1-day player-index moves), published right away, then card data for
#             ticker names that have none or whose card data is more than 6 days old.
cd "$(dirname "$0")/.." || exit 1
publish() {
  git add js/data-cards.js js/data-ticker.js data/topcards
  git diff --cached --quiet && return 0
  git commit -q -m "$1

Co-authored-by: Perplexity <noreply@perplexity.ai>"
  git pull -q --rebase --autostash && git push -q
}
if [ "$1" = "--daily" ]; then
  node tools/build-ticker.mjs || { git checkout js/data-ticker.js 2>/dev/null; exit 1; }
  IDS=$(node -e "global.window={};eval(require('fs').readFileSync('js/data-ticker.js','utf8'));const fs=require('fs');console.log(window.BPM_TICKER.items.map(t=>t.id).filter(id=>{const f='data/topcards/'+id+'.json';return !fs.existsSync(f)||Date.now()-fs.statSync(f).mtimeMs>6*864e5}).join(' '))")
  if [ -n "$IDS" ]; then node tools/build-topcards.mjs $IDS; fi
  publish "Daily ticker: 1-day movers $(date +%F)"
  exit 0
fi
if [ "$1" = "--monday" ]; then
  node tools/build-movers.mjs || exit 1
  node -e "global.window={};eval(require('fs').readFileSync('js/data-cards.js','utf8'));const c=window.BPM_CARDS.cards;if(c.length<30)process.exit(1)" || { echo "board too small, not publishing"; git checkout js/data-cards.js; exit 1; }
  publish "Weekly Movers: Card Hedge risers and fallers $(date +%F)"
  IDS=$(node -e "global.window={};eval(require('fs').readFileSync('js/data-cards.js','utf8'));console.log(window.BPM_CARDS.cards.map(c=>c.id).join(' '))")
  node tools/build-topcards.mjs $IDS
  publish "Weekly Movers: top cards for the new board $(date +%F)"
  node tools/build-topcards.mjs --new
  publish "Top cards: new names $(date +%F)"
  exit 0
fi
node tools/build-topcards.mjs "$@" || exit 1
publish "Top cards: Card Hedge refresh $(date +%F)"
