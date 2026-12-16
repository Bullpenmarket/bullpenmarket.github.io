/* Happening Now: big sports news during the day. Edited by the intraday update only.
   Rules: real stories from named outlets, linked. No card prices or % moves here.
   "when" is the date/time shown by the source (Eastern). Newest first. Keep 4-8 items.
   "golf": REMOVED from the home page Dec 3, 2026 (owner decision). Keep it []. Old schema, for reference:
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
 "updated": "2026-12-16T05:18:00-05:00",
 "scores": {
  "date": "2026-12-15",
  "asOf": "2026-12-16T05:18:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 117,
    "home": "Cleveland Cavaliers",
    "homeScore": 113,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-cleveland-cavaliers"
    ],
    "note": "Wembanyama 39 and 12; Castle 23 and 14.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910115"
   },
   {
    "league": "NBA",
    "away": "Denver Nuggets",
    "awayScore": 120,
    "home": "Portland Trail Blazers",
    "homeScore": 111,
    "status": "Final",
    "teams": [
     "nba-denver-nuggets",
     "nba-portland-trail-blazers"
    ],
    "note": "Jokic 30, ejected late with Morant.",
    "source": "AP",
    "url": "https://apnews.com/article/nuggets-trail-blazers-score-jokic-morant-d81cb567a15a2d48d89b95d5821fd4e2"
   },
   {
    "league": "NHL",
    "away": "New York Rangers",
    "awayScore": 3,
    "home": "New Jersey Devils",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-new-york-rangers",
     "nhl-new-jersey-devils"
    ],
    "note": "Zibanejad with 12.5 seconds left.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Florida Panthers",
    "awayScore": 3,
    "home": "Boston Bruins",
    "homeScore": 4,
    "status": "Final/OT",
    "teams": [
     "nhl-florida-panthers",
     "nhl-boston-bruins"
    ],
    "note": "Peterka with 3 seconds left in OT.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Washington Capitals",
    "awayScore": 3,
    "home": "Dallas Stars",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-washington-capitals",
     "nhl-dallas-stars"
    ],
    "note": "Hutson 10-game point streak; Ovechkin scores.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl/cole-hutson-pushes-point-streak-10-games-caps-stop-stars--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Carolina Hurricanes",
    "awayScore": 8,
    "home": "Columbus Blue Jackets",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-carolina-hurricanes",
     "nhl-columbus-blue-jackets"
    ],
    "note": "Blake 2 goals, 2 assists.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Buffalo Sabres",
    "awayScore": 4,
    "home": "Calgary Flames",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-buffalo-sabres",
     "nhl-calgary-flames"
    ],
    "note": "Tage Thompson in OT.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Minnesota Wild",
    "awayScore": 3,
    "home": "Toronto Maple Leafs",
    "homeScore": 2,
    "status": "Final/OT",
    "teams": [
     "nhl-minnesota-wild",
     "nhl-toronto-maple-leafs"
    ],
    "note": "Coleman in OT.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "New York Islanders",
    "awayScore": 3,
    "home": "Utah Mammoth",
    "homeScore": 2,
    "status": "Final/OT",
    "teams": [
     "nhl-new-york-islanders",
     "nhl-utah-mammoth"
    ],
    "note": "Horvat twice; Schaefer 2 assists.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Winnipeg Jets",
    "awayScore": 2,
    "home": "St. Louis Blues",
    "homeScore": 1,
    "status": "Final/SO",
    "teams": [
     "nhl-winnipeg-jets",
     "nhl-st-louis-blues"
    ],
    "note": "Decided in a shootout.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Seattle Kraken",
    "awayScore": 8,
    "home": "Nashville Predators",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-seattle-kraken",
     "nhl-nashville-predators"
    ],
    "note": "Eight goals for Seattle.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Pittsburgh Penguins",
    "awayScore": 6,
    "home": "Tampa Bay Lightning",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-pittsburgh-penguins",
     "nhl-tampa-bay-lightning"
    ],
    "note": "Crosby and Malkin 2 assists each.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "NHL",
    "away": "Detroit Red Wings",
    "awayScore": 3,
    "home": "Los Angeles Kings",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "nhl-detroit-red-wings",
     "nhl-los-angeles-kings"
    ],
    "note": "Postava's first career shutout.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/"
   },
   {
    "league": "Soccer",
    "away": "Bradford City",
    "awayScore": 0,
    "home": "Manchester City",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "soc-manchester-city"
    ],
    "note": "Cherki 1 goal, 3 assists. Carabao Cup QF.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401932185/bradford-city-manchester-city"
   },
   {
    "league": "Soccer",
    "away": "Barcelona",
    "awayScore": 3,
    "home": "Real Zaragoza",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-barcelona"
    ],
    "note": "Jesus twice; Cancelo 3 assists, then sent off.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401938080/barcelona-real-zaragoza"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 15",
   "sport": "NBA",
   "title": "Wembanyama scores 39, with 19 in the fourth, as the Spurs rally past Cleveland",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-cleveland-cavaliers"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/basketball/victor-wembanyama-dominates-spurs-comeback-win-against-cavaliers--flm-2026-12-16/?outputType=chromeless",
   "cardAngle": ""
  },
  {
   "when": "Dec 15",
   "sport": "NBA",
   "title": "Jokic and Ja Morant ejected after a late scuffle in Denver's win at Portland",
   "teams": [
    "nba-denver-nuggets",
    "nba-portland-trail-blazers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/nuggets-trail-blazers-score-jokic-morant-d81cb567a15a2d48d89b95d5821fd4e2",
   "cardAngle": ""
  },
  {
   "when": "Dec 15",
   "sport": "NHL",
   "title": "Rookie Cole Hutson extends his point streak to 10 games as Washington wins again",
   "teams": [
    "nhl-washington-capitals",
    "nhl-dallas-stars"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/nhl/cole-hutson-pushes-point-streak-10-games-caps-stop-stars--flm-2026-12-16/",
   "cardAngle": ""
  },
  {
   "when": "Dec 15",
   "sport": "NHL",
   "title": "Zibanejad scores with 12.5 seconds left to end the Devils' 10-game win streak",
   "teams": [
    "nhl-new-york-rangers",
    "nhl-new-jersey-devils"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/nhl-roundup-mika-zibanejad-scores-late-rangers-snap-devils-win-streak--flm-2026-12-16/",
   "cardAngle": ""
  },
  {
   "when": "Dec 15",
   "sport": "Soccer",
   "title": "Cherki scores and assists three as Man City rout Bradford 5-0",
   "teams": [
    "soc-manchester-city"
   ],
   "source": "BBC",
   "url": "https://www.bbc.com/sport/football/live/cr2kly8xeg2vt",
   "cardAngle": ""
  },
  {
   "when": "Dec 15",
   "sport": "Soccer",
   "title": "Messi wins MLS MVP for a record third straight year",
   "teams": [
    "soc-inter-miami"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/soccer/messi-wins-major-league-soccer-mvp-third-time-2026-12-15/",
   "cardAngle": ""
  },
  {
   "when": "Dec 15",
   "sport": "Market",
   "title": "Heritage's trading card game auction sets an all-time record",
   "teams": [],
   "source": "Heritage Auctions",
   "url": "https://www.ha.com/heritage-auctions-press-releases-and-news/heritage-trading-card-games-auction-draws-all-time-high-of-15.32-million.s?releaseId=5609",
   "cardAngle": ""
  }
 ],
 "golf": []
};
