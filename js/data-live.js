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
 "updated": "2026-12-24T05:16:00-05:00",
 "scores": {
  "date": "2026-12-23",
  "asOf": "2026-12-24T05:16:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "Detroit Pistons",
    "awayScore": 102,
    "home": "Atlanta Hawks",
    "homeScore": 129,
    "status": "Final",
    "teams": [
     "nba-detroit-pistons",
     "nba-atlanta-hawks"
    ],
    "note": "",
    "source": "Sportsnet",
    "url": "https://www.sportsnet.ca/basketball/nba/scores/2026-12-23"
   },
   {
    "league": "NBA",
    "away": "Charlotte Hornets",
    "awayScore": 129,
    "home": "Orlando Magic",
    "homeScore": 114,
    "status": "Final",
    "teams": [
     "nba-charlotte-hornets",
     "nba-orlando-magic"
    ],
    "note": "",
    "source": "Sportsnet",
    "url": "https://www.sportsnet.ca/basketball/nba/scores/2026-12-23"
   },
   {
    "league": "NBA",
    "away": "Cleveland Cavaliers",
    "awayScore": 125,
    "home": "Washington Wizards",
    "homeScore": 112,
    "status": "Final",
    "teams": [
     "nba-cleveland-cavaliers",
     "nba-washington-wizards"
    ],
    "note": "Harden 26; Dybantsa 18.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910174"
   },
   {
    "league": "NBA",
    "away": "Portland Trail Blazers",
    "awayScore": 104,
    "home": "Boston Celtics",
    "homeScore": 107,
    "status": "Final/OT",
    "teams": [
     "nba-portland-trail-blazers",
     "nba-boston-celtics"
    ],
    "note": "",
    "source": "Sportsnet",
    "url": "https://www.sportsnet.ca/basketball/nba/scores/2026-12-23"
   },
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 94,
    "home": "Brooklyn Nets",
    "homeScore": 90,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-brooklyn-nets"
    ],
    "note": "Wembanyama 25 and 16.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910176"
   },
   {
    "league": "NBA",
    "away": "Chicago Bulls",
    "awayScore": 143,
    "home": "Miami Heat",
    "homeScore": 110,
    "status": "Final",
    "teams": [
     "nba-chicago-bulls",
     "nba-miami-heat"
    ],
    "note": "Hield 25 off the bench.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910177"
   },
   {
    "league": "NBA",
    "away": "Utah Jazz",
    "awayScore": 127,
    "home": "New York Knicks",
    "homeScore": 114,
    "status": "Final",
    "teams": [
     "nba-utah-jazz",
     "nba-new-york-knicks"
    ],
    "note": "Markkanen 30; Bailey 22.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401910178/jazz-knicks"
   },
   {
    "league": "NBA",
    "away": "Houston Rockets",
    "awayScore": 124,
    "home": "Philadelphia 76ers",
    "homeScore": 97,
    "status": "Final",
    "teams": [
     "nba-houston-rockets",
     "nba-philadelphia-76ers"
    ],
    "note": "Sengun 27; Durant 26.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910179"
   },
   {
    "league": "NBA",
    "away": "Toronto Raptors",
    "awayScore": 104,
    "home": "Memphis Grizzlies",
    "homeScore": 141,
    "status": "Final",
    "teams": [
     "nba-toronto-raptors",
     "nba-memphis-grizzlies"
    ],
    "note": "",
    "source": "Sportsnet",
    "url": "https://www.sportsnet.ca/basketball/nba/scores/2026-12-23"
   },
   {
    "league": "NBA",
    "away": "Minnesota Timberwolves",
    "awayScore": 104,
    "home": "Milwaukee Bucks",
    "homeScore": 96,
    "status": "Final",
    "teams": [
     "nba-minnesota-timberwolves",
     "nba-milwaukee-bucks"
    ],
    "note": "",
    "source": "Sportsnet",
    "url": "https://www.sportsnet.ca/basketball/nba/scores/2026-12-23"
   },
   {
    "league": "NBA",
    "away": "Oklahoma City Thunder",
    "awayScore": 108,
    "home": "New Orleans Pelicans",
    "homeScore": 98,
    "status": "Final",
    "teams": [
     "nba-oklahoma-city-thunder",
     "nba-new-orleans-pelicans"
    ],
    "note": "",
    "source": "Sportsnet",
    "url": "https://www.sportsnet.ca/basketball/nba/scores/2026-12-23"
   },
   {
    "league": "NBA",
    "away": "Indiana Pacers",
    "awayScore": 111,
    "home": "Phoenix Suns",
    "homeScore": 82,
    "status": "Final",
    "teams": [
     "nba-indiana-pacers",
     "nba-phoenix-suns"
    ],
    "note": "Toppin 25.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910183"
   },
   {
    "league": "NBA",
    "away": "Denver Nuggets",
    "awayScore": 132,
    "home": "Los Angeles Lakers",
    "homeScore": 110,
    "status": "Final",
    "teams": [
     "nba-denver-nuggets",
     "nba-los-angeles-lakers"
    ],
    "note": "Murray 39; Doncic left injured.",
    "source": "AP",
    "url": "https://apnews.com/article/nuggets-lakers-score-a22c715bb5c9f3c6ae987d03168a77b6"
   },
   {
    "league": "NBA",
    "away": "Dallas Mavericks",
    "awayScore": 117,
    "home": "Sacramento Kings",
    "homeScore": 111,
    "status": "Final",
    "teams": [
     "nba-dallas-mavericks",
     "nba-sacramento-kings"
    ],
    "note": "Flagg 39 and 15 assists.",
    "source": "AP",
    "url": "https://apnews.com/article/mavericks-kings-score-f82d978140a6cf64b7d9ebffc3d70d35"
   },
   {
    "league": "NBA",
    "away": "Golden State Warriors",
    "awayScore": 109,
    "home": "LA Clippers",
    "homeScore": 114,
    "status": "Final",
    "teams": [
     "nba-golden-state-warriors",
     "nba-la-clippers"
    ],
    "note": "Curry 32; reaches 27,000.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910186"
   },
   {
    "league": "Soccer",
    "away": "Al-Ahli",
    "awayScore": 1,
    "home": "Al-Nassr",
    "homeScore": 3,
    "status": "Final",
    "teams": [],
    "note": "Saudi Super Cup final; Ronaldo scored.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/soccer/ronaldo-strikes-al-nassr-win-saudi-super-cup-2026-12-23/"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 23",
   "sport": "NBA",
   "title": "Doncic leaves with a right quad contusion; Christmas status uncertain",
   "teams": [
    "nba-los-angeles-lakers",
    "nba-denver-nuggets"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/story/_/id/50871337/lakers-luka-doncic-injures-right-quad-nuggets",
   "cardAngle": ""
  },
  {
   "when": "Dec 23",
   "sport": "NBA",
   "title": "Murray scores 39 as Denver hits 22 threes against the Lakers",
   "teams": [
    "nba-denver-nuggets",
    "nba-los-angeles-lakers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/nuggets-lakers-score-a22c715bb5c9f3c6ae987d03168a77b6",
   "cardAngle": ""
  },
  {
   "when": "Dec 23",
   "sport": "NBA",
   "title": "Flagg posts 39 points and a career-high 15 assists in Sacramento",
   "teams": [
    "nba-dallas-mavericks",
    "nba-sacramento-kings"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/mavericks-kings-score-f82d978140a6cf64b7d9ebffc3d70d35",
   "cardAngle": ""
  },
  {
   "when": "Dec 23",
   "sport": "NBA",
   "title": "Curry reaches 27,000 career points in a loss to the Clippers",
   "teams": [
    "nba-golden-state-warriors",
    "nba-la-clippers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/warriors-clippers-score-684456b4c65d59df18484005f923e3d2",
   "cardAngle": ""
  },
  {
   "when": "Dec 23",
   "sport": "NBA",
   "title": "Wembanyama has 25 and 16 as the Spurs beat the Nets",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-brooklyn-nets"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/spurs-nets-score-4096459b33a33835cb8648dd1134817e",
   "cardAngle": ""
  },
  {
   "when": "Dec 23",
   "sport": "NBA",
   "title": "Durant scores 26 as Houston routs the 76ers",
   "teams": [
    "nba-houston-rockets",
    "nba-philadelphia-76ers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910179",
   "cardAngle": ""
  },
  {
   "when": "Dec 23",
   "sport": "NBA",
   "title": "Bulls snap the Heat’s 13-game home winning streak",
   "teams": [
    "nba-chicago-bulls",
    "nba-miami-heat"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910177",
   "cardAngle": ""
  }
 ],
 "golf": []
};
