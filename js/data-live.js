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
 "updated": "2026-12-15T05:17:00-05:00",
 "scores": {
  "date": "2026-12-14",
  "asOf": "2026-12-15T05:17:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Pittsburgh Steelers",
    "awayScore": 9,
    "home": "Jacksonville Jaguars",
    "homeScore": 27,
    "status": "Final",
    "teams": [
     "nfl-pittsburgh-steelers",
     "nfl-jacksonville-jaguars"
    ],
    "note": "Tuten and Dobbins TDs. Jaguars 9-4.",
    "source": "AP",
    "url": "https://apnews.com/8ca651296c01484289d4bc68b15f26da"
   },
   {
    "league": "NBA",
    "away": "Milwaukee Bucks",
    "awayScore": 104,
    "home": "Dallas Mavericks",
    "homeScore": 119,
    "status": "Final",
    "teams": [
     "nba-milwaukee-bucks",
     "nba-dallas-mavericks"
    ],
    "note": "Flagg 35, 7 and 11.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910109"
   },
   {
    "league": "NBA",
    "away": "Golden State Warriors",
    "awayScore": 129,
    "home": "Memphis Grizzlies",
    "homeScore": 135,
    "status": "Final",
    "teams": [
     "nba-golden-state-warriors",
     "nba-memphis-grizzlies"
    ],
    "note": "Coward career-high 44; Curry 40.",
    "source": "NBA.com",
    "url": "https://www.nba.com/news/cedric-coward-stephen-curry-40-point-games"
   },
   {
    "league": "NBA",
    "away": "New York Knicks",
    "awayScore": 113,
    "home": "Houston Rockets",
    "homeScore": 107,
    "status": "Final",
    "teams": [
     "nba-new-york-knicks",
     "nba-houston-rockets"
    ],
    "note": "Bridges season-high 30.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401910111/knicks-rockets"
   },
   {
    "league": "NBA",
    "away": "New Orleans Pelicans",
    "awayScore": 103,
    "home": "Los Angeles Lakers",
    "homeScore": 111,
    "status": "Final",
    "teams": [
     "nba-new-orleans-pelicans",
     "nba-los-angeles-lakers"
    ],
    "note": "Reaves 31 and 10; Doncic out.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910114"
   },
   {
    "league": "NBA",
    "away": "Philadelphia 76ers",
    "awayScore": 101,
    "home": "Orlando Magic",
    "homeScore": 133,
    "status": "Final",
    "teams": [
     "nba-philadelphia-76ers",
     "nba-orlando-magic"
    ],
    "note": "Suggs 26.",
    "source": "NBAScope",
    "url": "https://nbascope.com/news/nba-results-2026-12-14"
   },
   {
    "league": "NBA",
    "away": "Washington Wizards",
    "awayScore": 103,
    "home": "Boston Celtics",
    "homeScore": 134,
    "status": "Final",
    "teams": [
     "nba-washington-wizards",
     "nba-boston-celtics"
    ],
    "note": "Scheierman 25.",
    "source": "NBAScope",
    "url": "https://nbascope.com/news/nba-results-2026-12-14"
   },
   {
    "league": "NBA",
    "away": "Chicago Bulls",
    "awayScore": 120,
    "home": "Miami Heat",
    "homeScore": 125,
    "status": "Final",
    "teams": [
     "nba-chicago-bulls",
     "nba-miami-heat"
    ],
    "note": "Adebayo 30.",
    "source": "NBAScope",
    "url": "https://nbascope.com/news/nba-results-2026-12-14"
   },
   {
    "league": "NBA",
    "away": "Atlanta Hawks",
    "awayScore": 106,
    "home": "Phoenix Suns",
    "homeScore": 124,
    "status": "Final",
    "teams": [
     "nba-atlanta-hawks",
     "nba-phoenix-suns"
    ],
    "note": "Booker 33.",
    "source": "NBAScope",
    "url": "https://nbascope.com/news/nba-results-2026-12-14"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 1,
    "home": "Montreal Canadiens",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-montreal-canadiens"
    ],
    "note": "Ends Edmonton's 7-game streak.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/edmonton-oilers-montreal-canadiens-game-recap-december-14-2026"
   },
   {
    "league": "NHL",
    "away": "Utah Mammoth",
    "awayScore": 3,
    "home": "Colorado Avalanche",
    "homeScore": 2,
    "status": "Final/OT",
    "teams": [
     "nhl-utah-mammoth",
     "nhl-colorado-avalanche"
    ],
    "note": "Guenther in OT; Utah's 100th win.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/utah-mammoth-colorado-avalanche-game-recap-december-14-2026"
   },
   {
    "league": "NHL",
    "away": "Florida Panthers",
    "awayScore": 3,
    "home": "Philadelphia Flyers",
    "homeScore": 4,
    "status": "Final/SO",
    "teams": [
     "nhl-florida-panthers",
     "nhl-philadelphia-flyers"
    ],
    "note": "Couturier in the 8th round.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/florida-panthers-philadelphia-flyers-game-recap-december-14-2026"
   },
   {
    "league": "NHL",
    "away": "Buffalo Sabres",
    "awayScore": 4,
    "home": "Ottawa Senators",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-buffalo-sabres",
     "nhl-ottawa-senators"
    ],
    "note": "Helenius in OT.",
    "source": "CFJC Today",
    "url": "https://cfjctoday.com/2026/12/14/nhl-roundup-helenius-scores-in-overtime-as-sabres-rally-for-4-3-win-over-senators/"
   },
   {
    "league": "Soccer",
    "away": "Hull City",
    "awayScore": 2,
    "home": "Tottenham Hotspur",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-hull-city",
     "soc-tottenham-hotspur"
    ],
    "note": "Hull up to sixth.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401879205/tottenham-hotspur-hull-city"
   },
   {
    "league": "Soccer",
    "away": "Monza",
    "awayScore": 2,
    "home": "Juventus",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-juventus"
    ],
    "note": "Two late Monza goals.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401874783/monza-juventus"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 14",
   "sport": "NFL",
   "title": "Jaguars beat the Steelers 27-9 in the rain; Tuten and Dobbins both score",
   "teams": [
    "nfl-jacksonville-jaguars",
    "nfl-pittsburgh-steelers"
   ],
   "source": "AP",
   "url": "https://apnews.com/8ca651296c01484289d4bc68b15f26da",
   "cardAngle": ""
  },
  {
   "when": "Dec 14",
   "sport": "NBA",
   "title": "Cedric Coward scores a career-high 44 as Memphis outlasts Curry's 40",
   "teams": [
    "nba-memphis-grizzlies",
    "nba-golden-state-warriors"
   ],
   "source": "NBA.com",
   "url": "https://www.nba.com/news/cedric-coward-stephen-curry-40-point-games",
   "cardAngle": ""
  },
  {
   "when": "Dec 14",
   "sport": "NBA",
   "title": "Cooper Flagg has 35 points and 11 assists in a Dallas win over Milwaukee",
   "teams": [
    "nba-dallas-mavericks",
    "nba-milwaukee-bucks"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910109",
   "cardAngle": ""
  },
  {
   "when": "Dec 14",
   "sport": "NHL",
   "title": "Canadiens end the Oilers' seven-game win streak",
   "teams": [
    "nhl-montreal-canadiens",
    "nhl-edmonton-oilers"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/edmonton-oilers-montreal-canadiens-game-recap-december-14-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 14",
   "sport": "NBA",
   "title": "Reaves scores 31 as the Lakers win without Doncic",
   "teams": [
    "nba-los-angeles-lakers",
    "nba-new-orleans-pelicans"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910114",
   "cardAngle": ""
  },
  {
   "when": "Dec 14",
   "sport": "NHL",
   "title": "Utah wins its 100th franchise game in overtime at Colorado",
   "teams": [
    "nhl-utah-mammoth",
    "nhl-colorado-avalanche"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/utah-mammoth-colorado-avalanche-game-recap-december-14-2026",
   "cardAngle": ""
  }
 ],
 "golf": []
};
