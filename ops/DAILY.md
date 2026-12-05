# Bullpen Market: daily morning update runbook

This is the checklist the daily automation follows. A person can follow it by hand too.
Goal: a member can read the whole site in 10–15 minutes with their morning coffee. Today's
page stays short. News goes deeper. Product Drops and Sealed Wax stay current.

Repo: `github.com/Bullpenmarket/bullpenmarket.github.io` (branch `main`, served at bullpenmarket.com).
Clone it, edit only the data files below, check them, then commit and push.

## Hard rules

- Every fact needs a source URL from a page you actually read today. Never make up prices,
  odds, print runs or stats. If you can't find a number, leave it out.
- Label every price with its type: MSRP, Pre-order, eBay ask, Market, or Sold.
- Never promise an update time on the site ("every morning at 4am", etc.).
- Sealed and singles are separate markets. Product Drops and Sealed Wax (`data-drops.js`,
  `data-wax.js`) carry sealed box/pack prices only. Never put a single-card or player-card
  price there (no Mendoza rookie prices, no chase-card values, no PSA comps). Chase cards
  list only the card name, rarity, print run and odds. Single-card prices belong on The Board,
  the daily edition, News and Card of the Week.
- Use exact product names: "Skenes Topps Chrome Update", not "Skene's Chrome Update".
- Card Ladder (owner decision Dec 3, 2026): do NOT use Card Ladder data anywhere on the site
  (no % moves, values or indexes), and don't log in to it. A plain outside link for readers is fine
  where it helps. All card data comes from Card Hedge (owner's Enterprise plan); no "Card Hedge"
  credit line is needed on the site.
- Soccer and the European market count as much as US sports: Premier League, La Liga,
  Serie A, Bundesliga, Ligue 1, Champions League, plus MLS and NWSL.
- "Card angle" text is analysis. Keep it short and hedged, and don't give financial advice.
- Plain, friendly writing. Short sentences. No emojis.

## Order of work (overnight window = yesterday's games + news up to now)

1. **Player & team news** → `js/data-news.js`
   - Collect results and news from last night: NFL, NBA, MLB (offseason: signings and trades),
     NHL, college, WNBA in season, soccer (England, Spain, Italy, Germany, France,
     Champions League, MLS), and pro golf when there is a big story (majors, Ryder Cup, a Tiger
     Woods start, a Scheffler/McIlroy win, LIV-PGA Tour news, LPGA majors).
   - Good sources: AP, Reuters, ESPN, NBA.com, MLB.com, NHL.com/Hockey.com, BBC Sport, UEFA.com;
     golf: PGATour.com, Golf Channel, GOLF.com, Golf Digest, LIVGolf.com, LPGA.com.
   - Card market news: CardWire (cardwire.com/wire), SI Collectibles, The Hobby Wire, PreGrade,
     plus auction results from Goldin, Fanatics Collect, Heritage, PWCC/Fanatics Premier,
     Pristine and REA.
   - Write 16–24 items. Replace yesterday's items (don't stack them).
   - **Cover all 7 core sports every day: NFL, NBA, MLB, NHL, Soccer, Golf and WNBA.** At least one
     item each (two or more when there's real news), even in the offseason: signings, trades, coaching
     moves, injuries, labor news, awards, previews of the next big event. College and Market items are
     extra, on top of the 7. Never invent news to fill a slot; if a sport truly has nothing new,
     write a short preview of its next game or event from a cited source.
   - Each item: `{id, date, league, teams[], players[], headline, dek, body[], cardAngle, watch[{card,q}], sources[{name,url}]}`.
     - `league` must be one of: NFL, NBA, MLB, NHL, Soccer, Golf, WNBA, College, Market.
     - `teams` must be keys from `js/data-teams.js` (for example `nfl-las-vegas-raiders`, `soc-barcelona`).
       Add a club to `data-teams.js` if it's missing; keys look like `soc-<slug>`. Golf uses tours,
       majors and star players as "teams" (`golf-pga-tour`, `golf-the-masters`, `golf-tiger-woods`).
     - `watch.q` is an eBay search phrase. The page builds the eBay sold link from it.
   - Set `updated` (YYYY-MM-DD) and `window` (for example "Nov 29 games & news").

1b. **Happening Now** → `js/data-live.js` (`window.BPM_LIVE`). The strip at the top of the home page.
   - Morning run: replace it with the 4–8 biggest stories of the last 12 hours (any sport, golf
     included). The intraday update refreshes it during the day; nothing else on the site changes then.
   - Each item: `{when, sport, title, teams[], source, url, cardAngle}`. `when` is the date or time the
     source shows ("Dec 1", "2:15 PM ET"). Never invent a time. `url` is the exact article.
   - Only big news: deaths, major injuries, trades and signings, firings, labor news, record games,
     tournament starts and wins. Newest first. Set `updated` to the real current Eastern time.
   - `cardAngle` is one plain sentence or "". No card prices, % moves or "cards are up" claims here.
   - **Golf leaderboard row: removed from the home page (owner decision, Dec 3, 2026).** Leave
     `BPM_LIVE.golf` as `[]`. Golf news still goes in News, the edition and Happening Now items.
   - **Today's Scores** (`BPM_LIVE.scores`, shown with tonight's games; from 3 PM ET the whole
     section moves up under Happening Now). Noon, 4 PM and 8 PM runs:
     - `{date: today (YYYY-MM-DD ET), asOf: real current ET time, items: [...]}`. Each item:
       `{league, away, awayScore, home, homeScore, status, teams[], note, source, url}`.
     - Finals only from today's games that matter to collectors: the games on tonight's list plus
       big European soccer, NFL, NBA, MLB, NHL, WNBA and top college games. 4-12 items, newest first.
     - Every score must match in two named outlets (ESPN, AP, BBC Sport, CBS Sports, NBC Sports, The
       Athletic, league sites' recaps). `url` = a recap or box score from one of them. Never use a
       scoring API, never post a game that is still in progress, never guess.
     - `note` = one or two sentences on the player angle (big games, injuries, milestones). No card
       prices or % moves.
     - Key games in every sport in season. NBA is a priority in winter: every NBA final goes in
       (stars, rookies and big markets with notes). Also NHL, NFL,
       college football and basketball, and the European soccer leagues.
     - The scrolling scores ticker was removed from the home page (owner decision, Dec 3, 2026).
       Don't add `more`; put every final that matters in `items`.
     - Noon run: if no finals yet today, leave yesterday's `scores` alone.
     - The morning run keeps yesterday's `scores` (date stays yesterday), adds late finals the 8 PM
       run missed (West Coast NBA/NHL), and deletes `tonight`.
   - **Tonight's games refresh** (`BPM_LIVE.tonight`, optional, 4 PM run): if games were added,
     moved or postponed since the morning, put the corrected list here as `{date, label, games}` in
     the `BPM_EDITION.tonight` schema. It replaces the morning list on that date only.

2. **Today's edition (short blog)** → `js/data-edition.js` (`window.BPM_EDITION`)
   - Bump `number`; set `date` and `dateLabel`. Write a new `headline`, `dek` and 3 `quick` items,
     3 `why` items, 9–12 `news` items (at least one each for Football, Basketball, Baseball,
     Hockey, Soccer, Golf and WNBA; use those exact `sport` labels), a few `sales` and 4 `watch` items. The Market Snapshot
     was removed from the home page (owner decision Dec 3, 2026): leave `indexes`, `composite` and `volume`
     alone; don't add hobby-index numbers from other sites. The home page "Market Indexes" panel reads the
     Card Hedge category indexes from js/data-cards.js automatically.
   - What's hot: use this week's Weekly Movers (`js/data-cards.js`, Card Hedge) and the Card Hedge
     category indexes in it. Lead with the top trends in the card market and the sports world.
   - Before overwriting, move yesterday's edition into `BPM_ARCHIVE` (same file).
   - Don't leave "tonight" items about games that have already been played. Replace `tonight` every day.

2b. **Today & tonight: Games That Move Cards** → `js/data-edition.js` (`BPM_EDITION.tonight`)
   - This sits at the top of the Today page, so it matters most. Find the games being played
     today and tonight (Eastern time) that are most likely to move card prices: national-TV and
     prime-time games, rookies and young stars playing, milestone chases, injury returns,
     rivalries, playoff or cup stakes, debuts, and big soccer fixtures (Champions League,
     Europa League, Premier League, La Liga, Serie A, Bundesliga, Ligue 1, MLS/NWSL playoffs).
   - Check every game against an official schedule page you read today (NFL.com, NBA.com,
     MLB.com, NHL.com, ESPN schedule pages, the league or UEFA site). Never guess a start time.
     If a game is postponed or the time can't be confirmed, leave it out.
   - Pick 6–10 games. Mix sports, and include at least one soccer fixture whenever one is on.
   - Shape:
     `tonight: { label: 'Tuesday, Dec 1 · Today & tonight', games: [{ league, game, start, time, tv, stakes, teams[], players[], angle, cards[], links[{label,url}] }] }`
     - `league`: NFL, NBA, MLB, NHL, College, Soccer or WNBA.
     - `start`: ISO time with the Eastern offset, e.g. `2026-12-01T19:30:00-05:00`. The page hides
       a game about 4 hours after it starts, and marks it "Under way" once it starts.
     - `time`: the same time for display, e.g. `7:30 PM ET`. For European soccer, give the ET time.
     - `teams`: keys from `js/data-teams.js`, so members' favorite teams show first.
     - `players`: 1–3 names whose cards are most in play.
     - `angle`: one or two short, hedged sentences on why the game could move cards. No advice.
     - `cards`: Weekly Movers card ids (only ids that exist in js/data-cards.js) that apply (optional).
     - `links`: the schedule or preview page you used.
   - Also make the headline, `quick` items and `watch` list lead with what matters today and tonight,
     not only last night. Don't leave items about games that have already been played.

3. **Product drops** → `js/data-drops.js` (`window.BPM_DROPS.products[]`)
   - Check for new product announcements, checklists, odds and date changes from Topps,
     Panini, Upper Deck, Leaf, Bowman, the soccer lines (Topps UCC/Merlin/Premier League/
     Bundesliga/MLS, Panini World Cup/NWSL), and TCGs (Pokémon, One Piece, Magic).
   - Good sources: topps.com, launches.topps.com, paniniamerica.net, upperdeck.com,
     Cardsmiths Breaks, Checklist Insider, Beckett, The Collector Nation, Cardboard Connection.
   - Product shape: `{id, name, company, group (Topps|Panini|Upper Deck|TCG), category, date (YYYY-MM-DD), dateNote, summary,
     formats[{name, price, contents, s}], chase[{card, q, detail, s}], odds[{item, odds, s}], names[], checklist, oddsUrl, sources[{name,url}]}`.
     `s` is the index into `sources` for that fact.
   - Keep products out up to about 45 days, plus everything upcoming. Drop older ones.
   - Set `updated`.

4. **Sealed wax prices** → `js/data-wax.js` (`window.BPM_WAX.watch[]`)
   - For each hot sealed product, record a release price (MSRP, presale or suggested) and a
     current market price as published by a public source (WaxStat, TickerMint, CardWire, a
     retailer page or a news article). Cite the page.
   - Sealed products only (boxes, cases, ETBs, blasters, packs). No single cards.
   - Item: `{product, drop (product id or ""), base, baseLabel, now, nowLabel, asOf, src{name,url}}`.
   - Also refresh box `price` strings in `data-drops.js` when a public source publishes a newer price.

5. **Weekly Movers** → `js/data-cards.js` (`window.BPM_CARDS`). MONDAYS ONLY, fully automatic.
   - 10 risers + 10 fallers each for Sports, TCG and Non-sport (owner decision Dec 3, 2026), from Card Hedge:
     Sports = players ranked by the 7-day % change in their Card Hedge player index; TCG (Pokemon,
     One Piece, Magic, Yu-Gi-Oh, Lorcana, ...) and Non-sport (Disney, Marvel, Star Wars, Garbage Pail
     Kids, movie/TV cards, ...) = single cards ranked by their 7-day market-price change at the grade
     they trade most. Plus the 6 Card Hedge category indexes. Never edit this file by hand.
   - Monday: from `site/` run `bash tools/topcards-weekly.sh --monday > /tmp/topcards.log 2>&1` in the
     FOREGROUND and wait for it (poll the command until it exits). It builds the new board (about 15 min
     at the current 10 requests/min key limit), publishes it, then builds top cards / recent sales for
     every board name, then for the rest of the site, and publishes again. It refuses to publish a board
     with fewer than 30 entries.
   - FOREGROUND ONLY (owner decision Dec 5, 2026): the Card Hedge credential only resolves while the run
     is active. Detached nohup jobs fail with "credential resolution denied (401)" once the run ends.
     Never start card jobs with nohup or `&`; run them in the foreground and wait before replying.
   - Do NOT touch it on other days. The daily update is news, the morning edition, Happening Now,
     drops, wax and team following.
   Happening Now exception: a grading company's own published service fee (PSA, CGC, Beckett, SGC)
   may show dollar amounts if the item has "fee": true, sport "Market" and links to the grader's
   announcement. Never card prices.
   - Never write a card price, % move or "up/down" claim about a specific card in the edition, news
     or social copy unless it comes from a linked sold result or this week's Weekly Movers / top-cards data.
   - Card data for every name on the site: News `players[]` and `watch[].q`, tonight `players[]`
     and Card/Player of the Week all get data files automatically. EVERY DAY after the edition is
     pushed, run from `site/` ONE chained job in the FOREGROUND and wait for it to exit (never two at
     once; they share the API limit and git). Check the log for "denied" and report it:
       Mon: `bash -c 'bash tools/topcards-weekly.sh --monday; bash tools/topcards-weekly.sh --daily' > /tmp/topcards.log 2>&1`
       Tue-Sun: `bash -c 'bash tools/topcards-weekly.sh --daily; bash tools/topcards-weekly.sh --new' > /tmp/topcards-new.log 2>&1`
     `--new` = only names/cards with no file yet.
   - Daily ticker (top of every page, js/data-ticker.js, owner decision Dec 3, 2026): `--daily` rebuilds it
     from the biggest 1-day moves in Card Hedge player indexes (same pool and checks as the sports board,
     index read within 2 days), builds card data for any ticker name missing it, and publishes. Never edit
     data-ticker.js by hand. If fewer than 6 names qualify it keeps yesterday's ticker; the site falls back
     to the weekly board once the ticker is 4+ days old. Ticker 1-day % moves may be quoted in the edition. Write `watch[].q` as a precise card description, e.g.
     "2025 Topps Chrome Cooper Flagg rookie", so Card Hedge's card-match finds the exact card.
     If a watch card logs NO MATCH or matches the wrong card, find the exact card with Card Hedge search-cards-wsort (player, sort by sales_30day), write the q with the card number (e.g. "2024-25 Upper Deck Young Guns Macklin Celebrini #451") and pin that search record under the same q in tools/card-pins.json. One name only: `node tools/build-topcards.mjs <id>`. Never type in or edit a card price by hand.
     Card prices = average of the last 3 recorded sales at that grade, outliers removed (IQR rule).
   - Images: never copy, download or hotlink card photos from eBay, Card Ladder, auction houses or PSA.
     The only card photos allowed are the Card Hedge image URLs written by tools/build-topcards.mjs
     and the members' Card Search (both from the owner's Card Hedge Enterprise plan).
   - Portfolio, Vault and Bullpen 10 prices are PAUSED (`PRICES_PAUSED` in `js/auth.js`). Do not
     change that flag or write to the `card_prices` table without the owner's approval.

6. **Card & Player of the Week** → `js/data-week.js` (Mondays only)
   - Move the old picks into `past[]`. Pick one card and one player. Rotate sports, and use a
     soccer pick often.
   - Each pick: `{type, title, player, team, teamName, league, why[3], risk, stats[[label,value]x3], links[], sources[]}`.

## Check before you push

```bash
for f in js/data-*.js; do node --check "$f" || exit 1; done
node -e "global.window={};for(const f of ['data-teams','data-news','data-drops','data-wax','data-week','data-edition','data-live'])eval(require('fs').readFileSync('js/'+f+'.js','utf8'));if(!window.BPM_AUCTIONS||!window.BPM_ARCHIVE){console.error('data-edition.js lost BPM_AUCTIONS or BPM_ARCHIVE');process.exit(1)}const K=new Set(window.BPM_TEAMS.flatMap(g=>g.teams.map(t=>t.key)));const T=(window.BPM_EDITION.tonight||{}).games||[];if(!T.length){console.error('tonight.games is empty');process.exit(1)}const badT=T.filter(g=>!g.start||isNaN(Date.parse(g.start))||!g.game||!g.league);if(badT.length){console.error('tonight games missing start/game/league',badT.map(g=>g.game));process.exit(1)}const LV=(window.BPM_LIVE||{}).items||[];const badL=LV.filter(x=>!x.title||!x.source||!/^https:[/][/]/.test(x.url||'')||(/[$][0-9]/.test(x.title+(x.cardAngle||''))&&!(x.fee===true&&x.sport==='Market'&&/^https:[/][/](www[.])?(psacard|cgccards|beckett|gosgc)[.]com[/]/.test(x.url))));if(badL.length){console.error('Happening Now items need title, source, https url and no dollar prices (grading-fee exception: fee:true, sport Market, grader url)',badL.map(x=>x.title));process.exit(1)}const GF=(window.BPM_LIVE||{}).golf||[];const badG=GF.filter(e=>!e.event||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(e.start||'')||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(e.end||'')||!['upcoming','live','final'].includes(e.status)||!e.source||!/^https:[/][/]/.test(e.url||'')||/leaderboard|scoring/i.test(e.url)||(e.leaders||[]).length>10||(e.status!=='upcoming'&&!(e.leaders||[]).length)||/[$][0-9]/.test(JSON.stringify(e)));if(badG.length){console.error('golf leaderboard entries need event, dates, status, a news-article url (not a scoring page), 1-10 leaders once started, no dollar amounts',badG.map(e=>e.event));process.exit(1)}const bad=window.BPM_NEWS.items.flatMap(i=>i.teams).concat(T.flatMap(g=>g.teams||[])).concat(LV.flatMap(x=>x.teams||[])).filter(t=>!K.has(t));if(bad.length){console.error('unknown team keys',bad);process.exit(1)}const C=(()=>{eval(require('fs').readFileSync('js/data-cards.js','utf8'));return window.BPM_CARDS.cards})();const badC=C.filter(c=>(c.value!=null&&c.mode!=='players')||(c.clUrl&&!/^https:[/][/]www[.]cardladder[.]com[/]ladder[/]card[/][a-z0-9-]+$/.test(c.clUrl))||(c.img&&!c.imgCredit));if(badC.length){console.error('cards missing parallel / bad clUrl / img without credit',badC.map(c=>c.id));process.exit(1)}console.log('ok',C.length,'Weekly Movers entries,',LV.length,'Happening Now items,',GF.length,'golf events')"
node -e "global.window={};for(const f of ['data-teams','data-live'])eval(require('fs').readFileSync('js/'+f+'.js','utf8'));const K=new Set(window.BPM_TEAMS.flatMap(g=>g.teams.map(t=>t.key)));const L=window.BPM_LIVE||{};const S=L.scores;if(S){if(!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(S.date||'')||isNaN(Date.parse(S.asOf))||!Array.isArray(S.items)){console.error('scores needs date, asOf, items');process.exit(1)}const b=S.items.filter(r=>!r.league||!r.away||!r.home||!Number.isInteger(r.awayScore)||!Number.isInteger(r.homeScore)||!/^Final/.test(r.status||'')||!r.source||!/^https:[/][/]/.test(r.url||'')||/[$][0-9]|[0-9]%/.test(r.note||'')||(r.teams||[]).some(t=>!K.has(t)));if(b.length){console.error('bad score items (need league, teams, integer scores, Final status, source, https url, known team keys, no prices)',b.map(r=>r.away+' at '+r.home));process.exit(1)}}const TN=L.tonight;if(TN){const b=(TN.games||[]).filter(g=>!g.start||isNaN(Date.parse(g.start))||!g.game||!g.league||(g.teams||[]).some(t=>!K.has(t)));if(!TN.date||b.length){console.error('BPM_LIVE.tonight needs date and valid games',b.map(g=>g.game));process.exit(1)}}console.log('ok scores',S?S.items.length:0,'tonight override',TN?(TN.games||[]).length:0)"
```

Then:

```bash
git add -A && git commit -m "Daily update YYYY-MM-DD" -m "Co-authored-by: Perplexity <noreply@perplexity.ai>"
git pull --rebase && git push
```

Confirm the GitHub Pages build finished:
`gh api repos/Bullpenmarket/bullpenmarket.github.io/pages/builds/latest --jq '.status+" "+.commit'`.
Then load bullpenmarket.com/news.html and drops.html to check them.

## Limits

- No automated browsing of eBay (its User Agreement bans bots, including AI agents) and no
  Market Movers data. Plain eBay search links for readers to click are fine.
- Card Ladder: not a data source any more (see top). Outside reference links only.
- Card Hedge key limit is 10 requests/minute until Card Hedge moves the key to Enterprise limits;
  then set CH_GAP_MS (tools/ch.mjs) lower and the refresh takes minutes.
- Never invent a sale, venue or date.
- If a source is down, skip it and note the gap. Don't publish placeholder numbers.
