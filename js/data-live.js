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
 "updated": "2026-12-28T05:18:00-05:00",
 "scores": {
  "date": "2026-12-27",
  "asOf": "2026-12-28T05:18:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "San Francisco 49ers",
    "awayScore": 9,
    "home": "Kansas City Chiefs",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-san-francisco-49ers",
     "nfl-kansas-city-chiefs"
    ],
    "note": "Mahomes 2 TD passes; Purdy 3 turnovers.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873153"
   },
   {
    "league": "NFL",
    "away": "Jacksonville Jaguars",
    "awayScore": 30,
    "home": "Dallas Cowboys",
    "homeScore": 24,
    "status": "Final",
    "teams": [
     "nfl-jacksonville-jaguars",
     "nfl-dallas-cowboys"
    ],
    "note": "Lawrence 2 TD passes in his return.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873154"
   },
   {
    "league": "NFL",
    "away": "Cleveland Browns",
    "awayScore": 20,
    "home": "Baltimore Ravens",
    "homeScore": 23,
    "status": "Final/OT",
    "teams": [
     "nfl-cleveland-browns",
     "nfl-baltimore-ravens"
    ],
    "note": "Loop 44-yard winner in OT.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873149"
   },
   {
    "league": "NBA",
    "away": "Memphis Grizzlies",
    "awayScore": 98,
    "home": "Los Angeles Lakers",
    "homeScore": 110,
    "status": "Final",
    "teams": [
     "nba-memphis-grizzlies",
     "nba-los-angeles-lakers"
    ],
    "note": "Reaves 40 points.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910206"
   },
   {
    "league": "NBA",
    "away": "Philadelphia 76ers",
    "awayScore": 119,
    "home": "LA Clippers",
    "homeScore": 117,
    "status": "Final",
    "teams": [
     "nba-philadelphia-76ers",
     "nba-la-clippers"
    ],
    "note": "Maxey 39 points.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401910205/76ers-clippers"
   },
   {
    "league": "NBA",
    "away": "Minnesota Timberwolves",
    "awayScore": 104,
    "home": "Golden State Warriors",
    "homeScore": 105,
    "status": "Final",
    "teams": [
     "nba-minnesota-timberwolves",
     "nba-golden-state-warriors"
    ],
    "note": "Lendeborg 28 points.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910204"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 4,
    "home": "Columbus Blue Jackets",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-columbus-blue-jackets"
    ],
    "note": "McDavid OT winner.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/oilers/news/edmonton-oilers-columbus-blue-jackets-game-recap-december-27-2026-x8858"
   },
   {
    "league": "NHL",
    "away": "Colorado Avalanche",
    "awayScore": 3,
    "home": "Anaheim Ducks",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-colorado-avalanche",
     "nhl-anaheim-ducks"
    ],
    "note": "Carlsson goal, 2 assists.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/colorado-avalanche-anaheim-ducks-game-recap-december-27-2026"
   },
   {
    "league": "Soccer",
    "away": "Arsenal",
    "awayScore": 1,
    "home": "Crystal Palace",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-arsenal",
     "soc-crystal-palace"
    ],
    "note": "Disasi equaliser.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cqgkk72m5rlnt"
   },
   {
    "league": "Soccer",
    "away": "Chelsea",
    "awayScore": 3,
    "home": "Coventry City",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-chelsea",
     "soc-coventry-city"
    ],
    "note": "Joao Pedro hat trick.",
    "source": "NBC Sports",
    "url": "https://www.nbcsports.com/soccer/live/coventry-city-vs-chelsea-live-updates-score-goals-highlights-stats-2026-december-27"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 27",
   "sport": "NHL",
   "title": "Maple Leafs fire Jim Hiller and name Gerard Gallant interim coach",
   "teams": [
    "nhl-toronto-maple-leafs"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/jim-hiller-fired-as-toronto-maple-leafs-coach-replaced-by-gerard-gallant",
   "cardAngle": ""
  },
  {
   "when": "Dec 27",
   "sport": "NFL",
   "title": "Lawrence throws two TDs in his return as the Jaguars hold off Dallas 30-24",
   "teams": [
    "nfl-jacksonville-jaguars",
    "nfl-dallas-cowboys"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap/_/gameId/401873154",
   "cardAngle": ""
  },
  {
   "when": "Dec 27",
   "sport": "NBA",
   "title": "Curry hyperextends his knee and will miss Monday at Phoenix",
   "teams": [
    "nba-golden-state-warriors"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/basketball/warriors-will-be-without-injured-stephen-curry-suns--flm-2026-12-28/",
   "cardAngle": ""
  },
  {
   "when": "Dec 27",
   "sport": "NFL",
   "title": "Chiefs shut down the 49ers 20-9 as Purdy turns it over three times",
   "teams": [
    "nfl-san-francisco-49ers",
    "nfl-kansas-city-chiefs"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap/_/gameId/401873153",
   "cardAngle": ""
  },
  {
   "when": "Dec 27",
   "sport": "NBA",
   "title": "Reaves scores 40 through illness as the Lakers beat Memphis",
   "teams": [
    "nba-memphis-grizzlies",
    "nba-los-angeles-lakers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910206",
   "cardAngle": ""
  },
  {
   "when": "Dec 27",
   "sport": "NHL",
   "title": "McDavid wins it in OT and stretches his point streak to 16",
   "teams": [
    "nhl-edmonton-oilers"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/oilers/news/edmonton-oilers-columbus-blue-jackets-game-recap-december-27-2026-x8858",
   "cardAngle": ""
  },
  {
   "when": "Dec 27",
   "sport": "NHL",
   "title": "Carlsson ties for the NHL goal lead as the Ducks beat Colorado",
   "teams": [
    "nhl-colorado-avalanche",
    "nhl-anaheim-ducks"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/colorado-avalanche-anaheim-ducks-game-recap-december-27-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 27",
   "sport": "NBA",
   "title": "Maxey scores 39 as the 76ers edge the Clippers without LeBron",
   "teams": [
    "nba-philadelphia-76ers",
    "nba-la-clippers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/game/_/gameId/401910205/76ers-clippers",
   "cardAngle": ""
  }
 ],
 "golf": []
};
