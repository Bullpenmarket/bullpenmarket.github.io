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
 "updated": "2026-12-19T05:16:00-05:00",
 "scores": {
  "date": "2026-12-18",
  "asOf": "2026-12-19T05:16:00-05:00",
  "items": [
   {
    "league": "College",
    "away": "Indiana",
    "awayScore": 21,
    "home": "BYU",
    "homeScore": 31,
    "status": "Final",
    "teams": [],
    "note": "Bachmeier 3 TD; 100-yard pick-six. CFP first round.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/game/_/gameId/401874295"
   },
   {
    "league": "NBA",
    "away": "Los Angeles Lakers",
    "awayScore": 131,
    "home": "Minnesota Timberwolves",
    "homeScore": 116,
    "status": "Final",
    "teams": [
     "nba-los-angeles-lakers",
     "nba-minnesota-timberwolves"
    ],
    "note": "Doncic 42, Reaves 35.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910142"
   },
   {
    "league": "NBA",
    "away": "Chicago Bulls",
    "awayScore": 111,
    "home": "San Antonio Spurs",
    "homeScore": 107,
    "status": "Final",
    "teams": [
     "nba-chicago-bulls",
     "nba-san-antonio-spurs"
    ],
    "note": "Powell 24; Wembanyama 28, 13 and 5 blocks.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910144"
   },
   {
    "league": "NBA",
    "away": "Utah Jazz",
    "awayScore": 129,
    "home": "Boston Celtics",
    "homeScore": 144,
    "status": "Final",
    "teams": [
     "nba-utah-jazz",
     "nba-boston-celtics"
    ],
    "note": "Tatum 35 and 11; 28 threes.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910136"
   },
   {
    "league": "NBA",
    "away": "New York Knicks",
    "awayScore": 105,
    "home": "Washington Wizards",
    "homeScore": 108,
    "status": "Final",
    "teams": [
     "nba-new-york-knicks",
     "nba-washington-wizards"
    ],
    "note": "Dybantsa 18.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910135"
   },
   {
    "league": "NBA",
    "away": "Oklahoma City Thunder",
    "awayScore": 109,
    "home": "Charlotte Hornets",
    "homeScore": 121,
    "status": "Final",
    "teams": [
     "nba-oklahoma-city-thunder",
     "nba-charlotte-hornets"
    ],
    "note": "Allen 28; 23 threes.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910133"
   },
   {
    "league": "NBA",
    "away": "Golden State Warriors",
    "awayScore": 112,
    "home": "Toronto Raptors",
    "homeScore": 115,
    "status": "Final",
    "teams": [
     "nba-golden-state-warriors",
     "nba-toronto-raptors"
    ],
    "note": "Quickley 30.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910139"
   },
   {
    "league": "NHL",
    "away": "Carolina Hurricanes",
    "awayScore": 4,
    "home": "Colorado Avalanche",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-carolina-hurricanes",
     "nhl-colorado-avalanche"
    ],
    "note": "Gostisbehere in OT.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/carolina-hurricanes-colorado-avalanche-game-recap-december-18-2026"
   },
   {
    "league": "NHL",
    "away": "New York Islanders",
    "awayScore": 3,
    "home": "Vegas Golden Knights",
    "homeScore": 2,
    "status": "Final/OT",
    "teams": [
     "nhl-new-york-islanders",
     "nhl-vegas-golden-knights"
    ],
    "note": "Barzal in OT.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/new-york-islanders-vegas-golden-knights-game-recap-december-18-2026"
   },
   {
    "league": "NHL",
    "away": "Chicago Blackhawks",
    "awayScore": 5,
    "home": "Ottawa Senators",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-chicago-blackhawks",
     "nhl-ottawa-senators"
    ],
    "note": "Moore twice. In Dusseldorf.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/chicago-blackhawks-ottawa-senators-nhl-global-series-game-recap-december-18-2026"
   },
   {
    "league": "NHL",
    "away": "Montreal Canadiens",
    "awayScore": 3,
    "home": "Buffalo Sabres",
    "homeScore": 4,
    "status": "Final/OT",
    "teams": [
     "nhl-montreal-canadiens",
     "nhl-buffalo-sabres"
    ],
    "note": "Benson 13 seconds into OT.",
    "source": "AP",
    "url": "https://apnews.com/article/canadiens-sabres-score-d7597e6374d32c7d3821bab71da1a5b3"
   },
   {
    "league": "NHL",
    "away": "Seattle Kraken",
    "awayScore": 4,
    "home": "Pittsburgh Penguins",
    "homeScore": 5,
    "status": "Final/OT",
    "teams": [
     "nhl-seattle-kraken",
     "nhl-pittsburgh-penguins"
    ],
    "note": "Karlsson twice, including OT.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/seattle-kraken-pittsburgh-penguins-game-recap-december-18-2026"
   },
   {
    "league": "NHL",
    "away": "Detroit Red Wings",
    "awayScore": 2,
    "home": "Philadelphia Flyers",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-detroit-red-wings",
     "nhl-philadelphia-flyers"
    ],
    "note": "Barkey 2G 1A.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/detroit-red-wings-philadelphia-flyers-game-recap-december-18-2026"
   },
   {
    "league": "NHL",
    "away": "Nashville Predators",
    "awayScore": 5,
    "home": "New York Rangers",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-nashville-predators",
     "nhl-new-york-rangers"
    ],
    "note": "Forsberg, Bourque 1G 1A.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/nashville-predators-new-york-rangers-game-recap-december-18-2026"
   },
   {
    "league": "NHL",
    "away": "Anaheim Ducks",
    "awayScore": 2,
    "home": "Minnesota Wild",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-anaheim-ducks",
     "nhl-minnesota-wild"
    ],
    "note": "Eriksson Ek go-ahead goal.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/anaheim-ducks-minnesota-wild-game-recap-december-18-2026"
   },
   {
    "league": "Soccer",
    "away": "Werder Bremen",
    "awayScore": 0,
    "home": "Bayern Munich",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-bayern-munich"
    ],
    "note": "Diaz, Upamecano.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401884700/werder-bremen-bayern-munich"
   },
   {
    "league": "Soccer",
    "away": "Lazio",
    "awayScore": 6,
    "home": "Frosinone",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-lazio"
    ],
    "note": "Rovella twice.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401875016/lazio-frosinone"
   },
   {
    "league": "Soccer",
    "away": "Inter",
    "awayScore": 5,
    "home": "Lecce",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-inter-milan"
    ],
    "note": "Barella twice.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401874996/internazionale-lecce"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 18",
   "sport": "College",
   "title": "BYU knocks defending champion Indiana out of the Playoff, 31-21",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/17e5ebedd1fcde209b1bab7397bddee1",
   "cardAngle": ""
  },
  {
   "when": "Dec 18",
   "sport": "College",
   "title": "Texas Tech QB Castellanos cleared to play at Miami after the NCAA is denied a stay",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/article/thomas-castellanos-eligibility-ncaa-cfp-1cf544426a09f33434d47bfc041747bc",
   "cardAngle": ""
  },
  {
   "when": "Dec 18",
   "sport": "NBA",
   "title": "Doncic scores 42 and Reaves 35 as the Lakers beat Minnesota 131-116",
   "teams": [
    "nba-los-angeles-lakers",
    "nba-minnesota-timberwolves"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910142",
   "cardAngle": ""
  },
  {
   "when": "Dec 18",
   "sport": "NBA",
   "title": "Bulls end the Spurs' six-game win streak despite 28 from Wembanyama",
   "teams": [
    "nba-chicago-bulls",
    "nba-san-antonio-spurs"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910144",
   "cardAngle": ""
  },
  {
   "when": "Dec 18",
   "sport": "NHL",
   "title": "Blackhawks beat the Senators 5-1 in Germany to open the Global Series",
   "teams": [
    "nhl-chicago-blackhawks",
    "nhl-ottawa-senators"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/chicago-blackhawks-ottawa-senators-nhl-global-series-game-recap-december-18-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 18",
   "sport": "NFL",
   "title": "Trevor Lawrence ruled out at Houston; Quinn Ewers will start",
   "teams": [
    "nfl-jacksonville-jaguars",
    "nfl-houston-texans"
   ],
   "source": "NFL.com",
   "url": "https://www.nfl.com/news/trevor-lawrence-concussion-out-vs-texans-quinn-ewers-to-start-for-jaguars",
   "cardAngle": ""
  },
  {
   "when": "Dec 18",
   "sport": "Soccer",
   "title": "Lazio win 6-2 at Frosinone and Inter win 5-1 at Lecce",
   "teams": [
    "soc-lazio",
    "soc-inter-milan"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/soccer/match/_/gameId/401875016/lazio-frosinone",
   "cardAngle": ""
  }
 ],
 "golf": []
};
