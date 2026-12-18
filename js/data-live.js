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
 "updated": "2026-12-18T05:17:00-05:00",
 "scores": {
  "date": "2026-12-17",
  "asOf": "2026-12-18T05:17:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "San Francisco 49ers",
    "awayScore": 31,
    "home": "Los Angeles Chargers",
    "homeScore": 21,
    "status": "Final",
    "teams": [
     "nfl-san-francisco-49ers",
     "nfl-los-angeles-chargers"
    ],
    "note": "Purdy 3 TD passes; 49ers 13-1.",
    "source": "AP",
    "url": "https://apnews.com/article/49ers-chargers-score-597c099a9f71ecc859075f88662e8f6a"
   },
   {
    "league": "NBA",
    "away": "Dallas Mavericks",
    "awayScore": 108,
    "home": "Philadelphia 76ers",
    "homeScore": 111,
    "status": "Final",
    "teams": [
     "nba-dallas-mavericks",
     "nba-philadelphia-76ers"
    ],
    "note": "Flagg 19, 13 and 13; Maxey 31, Embiid 30.",
    "source": "NBA.com",
    "url": "https://www.nba.com/mavs/game/0022600382-mavericks-vs-sixers-philadelphia-pa-12-17-2026"
   },
   {
    "league": "NBA",
    "away": "Portland Trail Blazers",
    "awayScore": 108,
    "home": "Indiana Pacers",
    "homeScore": 100,
    "status": "Final",
    "teams": [
     "nba-portland-trail-blazers",
     "nba-indiana-pacers"
    ],
    "note": "Morant 21 and 13.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401910130/trail-blazers-pacers"
   },
   {
    "league": "NBA",
    "away": "Atlanta Hawks",
    "awayScore": 122,
    "home": "Denver Nuggets",
    "homeScore": 115,
    "status": "Final",
    "teams": [
     "nba-atlanta-hawks",
     "nba-denver-nuggets"
    ],
    "note": "Alexander-Walker 32; Hawks rally from 19 down.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910132"
   },
   {
    "league": "NHL",
    "away": "Dallas Stars",
    "awayScore": 1,
    "home": "Edmonton Oilers",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-dallas-stars",
     "nhl-edmonton-oilers"
    ],
    "note": "McDavid 2G 1A, 13-game point streak.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/dallas-stars-edmonton-oilers-game-recap-december-17-2026"
   },
   {
    "league": "NHL",
    "away": "Detroit Red Wings",
    "awayScore": 4,
    "home": "Washington Capitals",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-detroit-red-wings",
     "nhl-washington-capitals"
    ],
    "note": "Postava 23 saves; Hutson streak ends.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/detroit-red-wings-washington-capitals-game-recap-december-17-2026"
   },
   {
    "league": "NHL",
    "away": "Toronto Maple Leafs",
    "awayScore": 1,
    "home": "New Jersey Devils",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-toronto-maple-leafs",
     "nhl-new-jersey-devils"
    ],
    "note": "Hellebuyck 20 saves.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/toronto-maple-leafs-new-jersey-devils-game-recap-december-17-2026"
   },
   {
    "league": "NHL",
    "away": "St. Louis Blues",
    "awayScore": 5,
    "home": "Boston Bruins",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-st-louis-blues",
     "nhl-boston-bruins"
    ],
    "note": "McTavish twice.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap/_/gameId/401892946"
   },
   {
    "league": "NHL",
    "away": "Carolina Hurricanes",
    "awayScore": 0,
    "home": "Utah Mammoth",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-carolina-hurricanes",
     "nhl-utah-mammoth"
    ],
    "note": "Vejmelka 29 saves.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/carolina-hurricanes-utah-mammoth-game-recap-december-17-2026"
   },
   {
    "league": "NHL",
    "away": "Los Angeles Kings",
    "awayScore": 3,
    "home": "Pittsburgh Penguins",
    "homeScore": 2,
    "status": "Final/OT",
    "teams": [
     "nhl-los-angeles-kings",
     "nhl-pittsburgh-penguins"
    ],
    "note": "Haula in OT.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/los-angeles-kings-pittsburgh-penguins-game-recap-december-17-2026"
   },
   {
    "league": "NHL",
    "away": "Calgary Flames",
    "awayScore": 3,
    "home": "Tampa Bay Lightning",
    "homeScore": 4,
    "status": "Final/OT",
    "teams": [
     "nhl-calgary-flames",
     "nhl-tampa-bay-lightning"
    ],
    "note": "Girgensons in OT.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/calgary-flames-tampa-bay-lightning-game-recap-december-17-2026"
   },
   {
    "league": "NHL",
    "away": "Seattle Kraken",
    "awayScore": 3,
    "home": "Columbus Blue Jackets",
    "homeScore": 4,
    "status": "Final/OT",
    "teams": [
     "nhl-seattle-kraken",
     "nhl-columbus-blue-jackets"
    ],
    "note": "Knies in OT.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/game/_/gameId/401892951"
   },
   {
    "league": "Soccer",
    "away": "Everton",
    "awayScore": 4,
    "home": "Fleetwood Town",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-everton"
    ],
    "note": "Barry twice. Carabao Cup QF.",
    "source": "The Guardian",
    "url": "https://www.theguardian.com/football/2026/dec/17/fleetwood-everton-carabao-cup-quarter-final-match-report"
   },
   {
    "league": "Soccer",
    "away": "Real Madrid",
    "awayScore": 3,
    "home": "Real Avila",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-real-madrid"
    ],
    "note": "Dumfries, Espi, Vinicius. Copa del Rey.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401938083/real-madrid-real-avila"
   },
   {
    "league": "Soccer",
    "away": "Brighton",
    "awayScore": 1,
    "home": "Panathinaikos",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-brighton"
    ],
    "note": "Brighton reach the Conference League last 16.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401915616/brighton-hove-albion-panathinaikos"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 17",
   "sport": "NFL",
   "title": "Purdy throws 3 touchdowns as the 49ers beat the Chargers 31-21 to go 13-1",
   "teams": [
    "nfl-san-francisco-49ers",
    "nfl-los-angeles-chargers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/49ers-chargers-score-597c099a9f71ecc859075f88662e8f6a",
   "cardAngle": ""
  },
  {
   "when": "Dec 17",
   "sport": "NBA",
   "title": "Flagg gets his first career triple-double, but the 76ers win 111-108",
   "teams": [
    "nba-dallas-mavericks",
    "nba-philadelphia-76ers"
   ],
   "source": "AP",
   "url": "https://apnews.com/d251be6ca0938853866a8c4b727542a3",
   "cardAngle": ""
  },
  {
   "when": "Dec 17",
   "sport": "NHL",
   "title": "McDavid extends his point streak to 13 as the Oilers beat Dallas 5-1",
   "teams": [
    "nhl-edmonton-oilers",
    "nhl-dallas-stars"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/dallas-stars-edmonton-oilers-game-recap-december-17-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 17",
   "sport": "NHL",
   "title": "Hutson's 10-game point streak ends as Detroit beats Washington",
   "teams": [
    "nhl-washington-capitals",
    "nhl-detroit-red-wings"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/detroit-red-wings-washington-capitals-game-recap-december-17-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 17",
   "sport": "Soccer",
   "title": "Everton reach the Carabao Cup semifinals and draw Manchester City; Liverpool get Palace",
   "teams": [
    "soc-everton",
    "soc-manchester-city",
    "soc-liverpool",
    "soc-crystal-palace"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/football/story/_/id/50812205/carabao-cup-semifinal-draw-2026-2027-liverpool-man-city-everton",
   "cardAngle": ""
  },
  {
   "when": "Dec 17",
   "sport": "Soccer",
   "title": "Vinicius scores as Real Madrid win 3-1 at Real Avila in the Copa del Rey",
   "teams": [
    "soc-real-madrid"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/soccer/match/_/gameId/401938083/real-madrid-real-avila",
   "cardAngle": ""
  },
  {
   "when": "Dec 17",
   "sport": "MLB",
   "title": "MLB and the union meet with no movement on the salary cap; talks resume after New Year's",
   "teams": [],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/mlb/news/mlb-mlbpa-cba-negotiations-salary-cap-transactions-sports-betting/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
