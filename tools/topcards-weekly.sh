#!/bin/bash
# Weekly (Mondays): rebuild Top cards from Card Hedge, then publish. Run detached from site/:
#   (set -m; nohup bash tools/topcards-weekly.sh > /tmp/topcards.log 2>&1 &)
cd "$(dirname "$0")/.." || exit 1
node tools/build-topcards.mjs "$@" || exit 1
git add data/topcards
git diff --cached --quiet && exit 0
git commit -m "Top cards: weekly Card Hedge refresh $(date +%F)

Co-authored-by: Perplexity <noreply@perplexity.ai>"
git pull --rebase && git push
