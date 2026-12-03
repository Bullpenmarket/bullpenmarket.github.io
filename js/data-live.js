/* Happening Now: big sports news during the day. Edited by the intraday update only.
   Rules: real stories from named outlets, linked. No card prices or % moves here.
   "when" is the date/time shown by the source (Eastern). Newest first. Keep 4-8 items.
   "golf" (optional): leaderboard row for tournament weeks. One entry per event:
   {event, tour, where, start, end (YYYY-MM-DD, local tournament dates), status: upcoming|live|final,
    round ("Round 2"), asOf (ISO ET), notes[] (upcoming only), leaders[{pos,name,toPar,thru}] (top 10 max),
    source, url (the news article the scores came from), board (official leaderboard link), teams[]}.
   Scores come from news coverage (AP, Golf Channel, GOLF.com, ESPN articles), never from
   PGATour.com scoring pages or any scoring API. Not live: it is a snapshot with its "as of" time.
   "scores" (optional): today's final results, shown on the home page with tonight's games.
   {date (YYYY-MM-DD, ET; hidden on other days), asOf (ISO ET), items[{league, away, awayScore, home, homeScore,
    status ("Final", "Final/OT", "Final/SO"), teams[], note (one or two sentences: the card-relevant player angle), source, url}]}.
   Finals only, each confirmed by two outlets, linked to a news recap or box score from a named outlet.
   "scores.more" (optional): extra finals for the scrolling scores ticker only, no note needed:
   [{league, away, awayScore, home, homeScore, status, url}]. The ticker shows items + more.
   The morning run keeps yesterday's scores (date = yesterday) and adds late finals, so the ticker reads
   "LAST NIGHT" until 3 PM ET or until the first run with today's finals replaces it.
   "tonight" (optional): {date, label, games[...]} same schema as BPM_EDITION.tonight; replaces it on that date. */
window.BPM_LIVE = {
 "updated": "2026-12-02T20:20:00-05:00",
 "scores": {
  "date": "2026-12-02",
  "asOf": "2026-12-02T20:20:00-05:00",
  "items": [
   {
    "league": "Premier League",
    "away": "Manchester United",
    "awayScore": 1,
    "home": "Newcastle United",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-manchester-united",
     "soc-newcastle-united"
    ],
    "note": "Harvey Barnes scored in each half for Newcastle, and Luke Shaw pulled one back late for United. Mauricio Pochettino has lost his first three league games in charge, the first United manager to do so since 1921, per ESPN.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401879217"
   },
   {
    "league": "Premier League",
    "away": "Crystal Palace",
    "awayScore": 1,
    "home": "Chelsea",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-chelsea",
     "soc-crystal-palace"
    ],
    "note": "Levi Colwill equalized in the 94th minute and Estevao won it two minutes later, ending Chelsea's losing run.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cqn0drl8yezzt"
   },
   {
    "league": "La Liga",
    "away": "Atlético Madrid",
    "awayScore": 1,
    "home": "Barcelona",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-barcelona",
     "soc-atl-tico-madrid"
    ],
    "note": "Lamine Yamal won a penalty and scored, then came off around the hour with an apparent hamstring issue. Flick said he thinks Yamal is fine; tests are Thursday. Barcelona lead La Liga by six.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/story/_/id/50668020/lamine-yamal-injured-scoring-barcelona-atletico-madrid"
   },
   {
    "league": "La Liga",
    "away": "Real Madrid",
    "awayScore": 4,
    "home": "Real Sociedad",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-real-madrid",
     "soc-real-sociedad"
    ],
    "note": "Arda Güler scored once and set up two. Camavinga, Rüdiger and Vinícius Júnior also scored, and Madrid moved back into second.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401882698"
   },
   {
    "league": "Premier League",
    "away": "Sunderland",
    "awayScore": 1,
    "home": "Liverpool",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-liverpool",
     "soc-sunderland"
    ],
    "note": "Bradley Barcola won it in the fifth minute of stoppage time, his first Premier League goal. Florian Wirtz scored the opener.",
    "source": "BBC Sport",
    "url": "https://www.bbc.co.uk/sport/0/football/live/cxlyl9ndzdz9t"
   },
   {
    "league": "Premier League",
    "away": "Arsenal",
    "awayScore": 1,
    "home": "Brentford",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-arsenal",
     "soc-brentford"
    ],
    "note": "Eberechi Eze scored first, but Dango Ouattara equalized in the 88th minute. Arsenal have dropped points in three straight league games and still lead by four.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401878750"
   },
   {
    "league": "Premier League",
    "away": "Leeds United",
    "awayScore": 0,
    "home": "Manchester City",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-manchester-city",
     "soc-leeds-united"
    ],
    "note": "Enzo Fernández and Erling Haaland scored, ending City's five-game league winless run. Haaland became City's second-highest scorer.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cmlyw1l747jgt"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 2",
   "sport": "MLB",
   "title": "MLB locks out players early Wednesday, the sport's 10th work stoppage, as the salary cap fight stalls talks and threatens 2027",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/article/mlb-lockout-220b246da55c482cba2f517a3cf3e371",
   "cardAngle": "Signings and trades are frozen during the lockout, so team-change storylines for baseball collectors may go on hold."
  },
  {
   "when": "Dec 2",
   "sport": "Golf",
   "title": "Rory McIlroy is playing the Australian Open opening round at Kingston Heath alongside Ryan Fox and Min Woo Lee",
   "teams": [
    "golf-rory-mcilroy",
    "golf-dp-world-tour"
   ],
   "source": "Fox Sports Australia",
   "url": "https://www.foxsports.com.au/en-AU/news/golf/australian-open-golf-2026-first-round-leaderboard-live-blog-scores-how-to-watch-tee-times-rory-mcilroy-dedicated-channel/w1rlur91f1ed1iziv1ba8ozsu",
   "cardAngle": "McIlroy is one of golf's most collected modern names."
  },
  {
   "when": "Dec 1",
   "sport": "College",
   "title": "Colorado State fires football coach Jim Mora for cause, citing a pattern of intimidating and demeaning conduct",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/article/jim-mora-fired-colorado-state-coach-f4824bbdbe64947f37c1fc5efb20e0ce",
   "cardAngle": ""
  },
  {
   "when": "Dec 1",
   "sport": "NHL",
   "title": "Kraken sign Red Wings defenseman Simon Edvinsson to a two-year offer sheet; Detroit has seven days to match",
   "teams": [
    "nhl-seattle-kraken",
    "nhl-detroit-red-wings"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/kraken-simon-edvinsson-offer-sheet-ff223d61f1ccee6c45a1ee93e59fc921",
   "cardAngle": "Where a young defenseman ends up can shape interest in his cards, though the outcome is not settled."
  },
  {
   "when": "Dec 1",
   "sport": "MLB",
   "title": "Padres acquire outfielder Jarren Duran from the Red Sox for three prospects hours before the lockout freeze",
   "teams": [
    "mlb-san-diego-padres",
    "mlb-boston-red-sox"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/jarren-duran-padres-red-sox-41a2e7c996988d0e1db3b4b14bde9dd8",
   "cardAngle": "A new uniform can bring fresh attention to a player's cards, though how much is hard to say."
  },
  {
   "when": "Dec 1",
   "sport": "NFL",
   "title": "Haloti Ngata, two-time All-Pro defensive tackle and Ravens Super Bowl champion, has died at 42",
   "teams": [
    "nfl-baltimore-ravens"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/haloti-ngata-dead-baltimore-ravens-12d395b0a0ba11eda9eb3c219cee77e8",
   "cardAngle": ""
  },
  {
   "when": "Dec 1",
   "sport": "Golf",
   "title": "Tiger Woods returns Thursday at the Hero World Challenge, teeing off at 11:57 a.m. ET with Justin Thomas, just ahead of Scottie Scheffler",
   "teams": [
    "golf-tiger-woods",
    "golf-pga-tour",
    "golf-scottie-scheffler"
   ],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/pga-tour/news/hero-world-challenge-2026-round-1-tee-times-pairings-and-how-to-watch",
   "cardAngle": "Tiger is one of the biggest names in golf collecting, so his return may draw extra attention."
  },
  {
   "when": "Dec 1",
   "sport": "Market",
   "fee": true,
   "title": "PSA reopens Bulk grading at $31.99 a card, up from $24.99, for Collectors Club members, with a 15-card minimum and a 50-card monthly limit",
   "teams": [],
   "source": "PSA",
   "url": "https://www.psacard.com/articles/articleview/15785/bulk-grading-returns",
   "cardAngle": "At $31.99, Bulk is $8 a card cheaper than Value ($39.99), so more raw modern cards may get slabbed. Over time that can add PSA 10 supply, though the 50-card cap and 90-110 business day wait slow it."
  }
 ],
 "golf": [
  {
   "event": "Hero World Challenge",
   "tour": "PGA Tour",
   "where": "Albany, Bahamas",
   "start": "2026-12-03",
   "end": "2026-12-06",
   "status": "upcoming",
   "round": "",
   "asOf": "2026-12-02T16:15:00-05:00",
   "notes": [
    "Round 1 Thu, Dec 3",
    "20-player field",
    "Tiger Woods tees off 11:57 AM ET with Justin Thomas",
    "Scottie Scheffler follows at 12:08 PM ET with Tom Kim",
    "Hideki Matsuyama is the defending champion"
   ],
   "leaders": [],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/pga-tour/news/hero-world-challenge-2026-round-1-tee-times-pairings-and-how-to-watch",
   "board": "https://www.pgatour.com/leaderboard",
   "teams": [
    "golf-pga-tour",
    "golf-tiger-woods",
    "golf-scottie-scheffler",
    "golf-xander-schauffele"
   ]
  },
  {
   "event": "Australian Open",
   "tour": "DP World Tour",
   "where": "Kingston Heath, Melbourne",
   "start": "2026-12-03",
   "end": "2026-12-06",
   "status": "upcoming",
   "round": "",
   "asOf": "2026-12-02T16:15:00-05:00",
   "notes": [
    "Round 1 starts 2:45 PM ET Wednesday",
    "Rory McIlroy tees off 3:05 PM ET with Ryan Fox and Min Woo Lee"
   ],
   "leaders": [],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/dp-world-tour/news/capital-com-australian-open-rory-mcilroy-headlines-dpwt-field-in-melbourne",
   "board": "https://golf.com.au/australian-open-event-information",
   "teams": [
    "golf-dp-world-tour",
    "golf-rory-mcilroy"
   ]
  },
  {
   "event": "Nedbank Golf Challenge",
   "tour": "DP World Tour",
   "where": "Sun City, South Africa",
   "start": "2026-12-03",
   "end": "2026-12-06",
   "status": "upcoming",
   "round": "",
   "asOf": "2026-12-02T16:15:00-05:00",
   "notes": [
    "Starts Thu, Dec 3",
    "Bryson DeChambeau tees off 4:12 AM ET Thursday",
    "Wyndham Clark and Justin Rose also in the field"
   ],
   "leaders": [],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/dp-world-tour/news/how-to-watch-bryson-dechambeau-wyndham-clark-in-nedbank-golf-challenge",
   "board": "https://www.nedbankgolfchallenge.com/",
   "teams": [
    "golf-dp-world-tour",
    "golf-bryson-dechambeau"
   ]
  }
 ]
};
