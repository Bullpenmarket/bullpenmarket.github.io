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
 "updated": "2026-12-31T05:18:00-05:00",
 "scores": {
  "date": "2026-12-30",
  "asOf": "2026-12-31T05:18:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "Boston Celtics",
    "awayScore": 115,
    "home": "Chicago Bulls",
    "homeScore": 100,
    "status": "Final",
    "teams": [
     "nba-boston-celtics",
     "nba-chicago-bulls"
    ],
    "note": "Pritchard 27; 13 straight wins.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401910222"
   },
   {
    "league": "NBA",
    "away": "Houston Rockets",
    "awayScore": 105,
    "home": "Golden State Warriors",
    "homeScore": 106,
    "status": "Final",
    "teams": [
     "nba-houston-rockets",
     "nba-golden-state-warriors"
    ],
    "note": "Podziemski 26, six 3s.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910225"
   },
   {
    "league": "NBA",
    "away": "Philadelphia 76ers",
    "awayScore": 117,
    "home": "Phoenix Suns",
    "homeScore": 123,
    "status": "Final",
    "teams": [
     "nba-philadelphia-76ers",
     "nba-phoenix-suns"
    ],
    "note": "LeBron rested on his birthday.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910223"
   },
   {
    "league": "NBA",
    "away": "Washington Wizards",
    "awayScore": 100,
    "home": "Toronto Raptors",
    "homeScore": 113,
    "status": "Final",
    "teams": [
     "nba-washington-wizards",
     "nba-toronto-raptors"
    ],
    "note": "Barrett 35; Dybantsa 19.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401910221"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 4,
    "home": "Boston Bruins",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-boston-bruins"
    ],
    "note": "McDavid point streak hits 18.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/edmonton-oilers-boston-bruins-game-recap-december-30-2026"
   },
   {
    "league": "NHL",
    "away": "Washington Capitals",
    "awayScore": 4,
    "home": "New York Islanders",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-washington-capitals",
     "nhl-new-york-islanders"
    ],
    "note": "Dubois 2 goals, 1 assist.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/washington-capitals-new-york-islanders-game-recap-december-30-2026"
   },
   {
    "league": "NHL",
    "away": "Toronto Maple Leafs",
    "awayScore": 2,
    "home": "Los Angeles Kings",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-toronto-maple-leafs",
     "nhl-los-angeles-kings"
    ],
    "note": "Panarin 1,000th point.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/toronto-maple-leafs-los-angeles-kings-game-recap-december-30-2026"
   },
   {
    "league": "NHL",
    "away": "Seattle Kraken",
    "awayScore": 1,
    "home": "Vancouver Canucks",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-seattle-kraken",
     "nhl-vancouver-canucks"
    ],
    "note": "O’Connor scores 8 seconds in.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap?gameId=401893033"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 30",
   "sport": "NHL",
   "title": "McDavid stretches his point streak to 18 games as the Oilers win 4-1 in Boston",
   "teams": [
    "nhl-edmonton-oilers",
    "nhl-boston-bruins"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/edmonton-oilers-boston-bruins-game-recap-december-30-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 30",
   "sport": "NHL",
   "title": "Panarin reaches 1,000 career points as the Kings beat the Maple Leafs 3-2",
   "teams": [
    "nhl-los-angeles-kings",
    "nhl-toronto-maple-leafs"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/toronto-maple-leafs-los-angeles-kings-game-recap-december-30-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 30",
   "sport": "College",
   "title": "Utah beats Miami 35-18 in the Fiesta Bowl to reach the CFP semifinals at 14-0",
   "teams": [],
   "source": "ESPN",
   "url": "https://www.espn.com/college-football/recap/_/gameId/401874299",
   "cardAngle": ""
  },
  {
   "when": "Dec 30",
   "sport": "Soccer",
   "title": "Liverpool score five at Aston Villa after Mings is sent off",
   "teams": [
    "soc-aston-villa",
    "soc-liverpool"
   ],
   "source": "Sky Sports",
   "url": "https://www.skysports.com/football/news/13626759/aston-villa-2-5-liverpool-tyrone-mings-red-card-turns-the-game-as-reds-come-from-two-down-to-score-five-in-big-win",
   "cardAngle": ""
  },
  {
   "when": "Dec 30",
   "sport": "Soccer",
   "title": "Arsenal win at Fulham and go six points clear at the top",
   "teams": [
    "soc-fulham",
    "soc-arsenal"
   ],
   "source": "Sky Sports",
   "url": "https://www.skysports.com/football/fulham-vs-arsenal/report/7628043278470771232",
   "cardAngle": ""
  },
  {
   "when": "Dec 30",
   "sport": "NBA",
   "title": "Celtics beat the Bulls for a 13th straight win",
   "teams": [
    "nba-boston-celtics",
    "nba-chicago-bulls"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/game/_/gameId/401910222",
   "cardAngle": ""
  },
  {
   "when": "Dec 31",
   "sport": "NBA",
   "title": "Warriors expect Anthony Davis to debut Saturday against the Nets",
   "teams": [
    "nba-golden-state-warriors"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/story/_/id/50927071/warriors-expect-anthony-davis-make-debut-saturday-vs-nets",
   "cardAngle": ""
  },
  {
   "when": "Dec 30",
   "sport": "NBA",
   "title": "LeBron sits out on his 42nd birthday as the Suns beat the 76ers",
   "teams": [
    "nba-philadelphia-76ers",
    "nba-phoenix-suns"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910223",
   "cardAngle": ""
  }
 ],
 "golf": []
};
