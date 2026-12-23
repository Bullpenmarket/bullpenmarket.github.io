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
 "updated": "2026-12-23T05:17:00-05:00",
 "scores": {
  "date": "2026-12-22",
  "asOf": "2026-12-23T05:17:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "Dallas Mavericks",
    "awayScore": 128,
    "home": "Golden State Warriors",
    "homeScore": 118,
    "status": "Final",
    "teams": [
     "nba-dallas-mavericks",
     "nba-golden-state-warriors"
    ],
    "note": "Flagg 29; Risacher 20.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910171"
   },
   {
    "league": "NBA",
    "away": "Detroit Pistons",
    "awayScore": 127,
    "home": "Oklahoma City Thunder",
    "homeScore": 117,
    "status": "Final",
    "teams": [
     "nba-detroit-pistons",
     "nba-oklahoma-city-thunder"
    ],
    "note": "Robinson 22; SGA 31.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910170"
   },
   {
    "league": "NBA",
    "away": "Toronto Raptors",
    "awayScore": 102,
    "home": "Washington Wizards",
    "homeScore": 109,
    "status": "Final",
    "teams": [
     "nba-toronto-raptors",
     "nba-washington-wizards"
    ],
    "note": "Dybantsa and George 23 each.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910169"
   },
   {
    "league": "NHL",
    "away": "St. Louis Blues",
    "awayScore": 2,
    "home": "Tampa Bay Lightning",
    "homeScore": 1,
    "status": "Final/SO",
    "teams": [
     "nhl-st-louis-blues",
     "nhl-tampa-bay-lightning"
    ],
    "note": "Decided in a shootout.",
    "source": "OddPuck",
    "url": "https://www.oddpuck.com/scores/2026-12-22"
   },
   {
    "league": "NHL",
    "away": "Boston Bruins",
    "awayScore": 2,
    "home": "New York Islanders",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-boston-bruins",
     "nhl-new-york-islanders"
    ],
    "note": "Schaefer 2 goals.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/boston-bruins-new-york-islanders-game-recap-december-22-2026"
   },
   {
    "league": "NHL",
    "away": "New Jersey Devils",
    "awayScore": 2,
    "home": "New York Rangers",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-new-jersey-devils",
     "nhl-new-york-rangers"
    ],
    "note": "",
    "source": "OddPuck",
    "url": "https://www.oddpuck.com/scores/2026-12-22"
   },
   {
    "league": "NHL",
    "away": "Buffalo Sabres",
    "awayScore": 4,
    "home": "Pittsburgh Penguins",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-buffalo-sabres",
     "nhl-pittsburgh-penguins"
    ],
    "note": "",
    "source": "OddPuck",
    "url": "https://www.oddpuck.com/scores/2026-12-22"
   },
   {
    "league": "NHL",
    "away": "Montreal Canadiens",
    "awayScore": 3,
    "home": "Columbus Blue Jackets",
    "homeScore": 4,
    "status": "Final/OT",
    "teams": [
     "nhl-montreal-canadiens",
     "nhl-columbus-blue-jackets"
    ],
    "note": "",
    "source": "OddPuck",
    "url": "https://www.oddpuck.com/scores/2026-12-22"
   },
   {
    "league": "NHL",
    "away": "Toronto Maple Leafs",
    "awayScore": 3,
    "home": "Detroit Red Wings",
    "homeScore": 6,
    "status": "Final",
    "teams": [
     "nhl-toronto-maple-leafs",
     "nhl-detroit-red-wings"
    ],
    "note": "Leafs lose sixth straight.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/toronto-maple-leafs-detroit-red-wings-game-recap-december-22-2026"
   },
   {
    "league": "NHL",
    "away": "Winnipeg Jets",
    "awayScore": 3,
    "home": "Nashville Predators",
    "homeScore": 2,
    "status": "Final/SO",
    "teams": [
     "nhl-winnipeg-jets",
     "nhl-nashville-predators"
    ],
    "note": "Decided in a shootout.",
    "source": "OddPuck",
    "url": "https://www.oddpuck.com/scores/2026-12-22"
   },
   {
    "league": "NHL",
    "away": "Calgary Flames",
    "awayScore": 2,
    "home": "Dallas Stars",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-calgary-flames",
     "nhl-dallas-stars"
    ],
    "note": "Robertson left injured.",
    "source": "AP",
    "url": "https://apnews.com/article/stars-flames-score-jason-robertson-28bb3db427ee4e44a2d3e7a562fc84ec"
   },
   {
    "league": "NHL",
    "away": "Los Angeles Kings",
    "awayScore": 9,
    "home": "Minnesota Wild",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-los-angeles-kings",
     "nhl-minnesota-wild"
    ],
    "note": "Kempe hat trick.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/los-angeles-kings-minnesota-wild-game-recap-december-22-2026"
   },
   {
    "league": "NHL",
    "away": "Vegas Golden Knights",
    "awayScore": 1,
    "home": "Anaheim Ducks",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-vegas-golden-knights",
     "nhl-anaheim-ducks"
    ],
    "note": "Gauthier 2 goals.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/vegas-golden-knights-anaheim-ducks-game-recap-december-22-2026"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 5,
    "home": "Seattle Kraken",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-seattle-kraken"
    ],
    "note": "",
    "source": "OddPuck",
    "url": "https://www.oddpuck.com/scores/2026-12-22"
   },
   {
    "league": "Soccer",
    "away": "Lazio",
    "awayScore": 2,
    "home": "Inter",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-lazio",
     "soc-inter-milan"
    ],
    "note": "Isaksen twice; Supercoppa final.",
    "source": "Inter",
    "url": "https://www.inter.it/en/news/inter-lazio-supercoppa-italiana-2026-27"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 22",
   "sport": "NBA",
   "title": "Cooper Flagg scores 29 as Dallas beats a short-handed Golden State",
   "teams": [
    "nba-dallas-mavericks",
    "nba-golden-state-warriors"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910171",
   "cardAngle": ""
  },
  {
   "when": "Dec 22",
   "sport": "Soccer",
   "title": "Isaksen scores twice as Lazio win the Supercoppa Italiana",
   "teams": [
    "soc-lazio",
    "soc-inter-milan"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/soccer/isaksen-double-earns-lazio-victory-over-inter-italian-super-cup-final-2026-12-22/",
   "cardAngle": ""
  },
  {
   "when": "Dec 22",
   "sport": "NHL",
   "title": "Stars lose Jason Robertson to a lower-body injury",
   "teams": [
    "nhl-dallas-stars",
    "nhl-calgary-flames"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/stars-flames-score-jason-robertson-28bb3db427ee4e44a2d3e7a562fc84ec",
   "cardAngle": ""
  },
  {
   "when": "Dec 22",
   "sport": "NHL",
   "title": "Kempe hat trick as the Kings score nine against the Wild",
   "teams": [
    "nhl-los-angeles-kings",
    "nhl-minnesota-wild"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/los-angeles-kings-minnesota-wild-game-recap-december-22-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 22",
   "sport": "NBA",
   "title": "Dybantsa scores 23 as Washington beats Toronto",
   "teams": [
    "nba-washington-wizards",
    "nba-toronto-raptors"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/raptors-wizards-score-9cb013b6beb966315d6c70fa76dc91cb",
   "cardAngle": ""
  },
  {
   "when": "Dec 22",
   "sport": "Market",
   "title": "Dybantsa named the Topps Chrome Basketball cover athlete",
   "teams": [],
   "source": "Heavy",
   "url": "https://heavy.com/sports/cards/aj-dybantsa-topps-chrome-basketball/",
   "cardAngle": ""
  },
  {
   "when": "Dec 22",
   "sport": "NHL",
   "title": "Gauthier reaches 30 goals in a Ducks win over Vegas",
   "teams": [
    "nhl-anaheim-ducks",
    "nhl-vegas-golden-knights"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/ducks-golden-knights-score-572456c0f3a21001108129d4d3ae7391",
   "cardAngle": ""
  }
 ],
 "golf": []
};
