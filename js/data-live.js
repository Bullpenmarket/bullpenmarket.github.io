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
 "updated": "2026-12-08T05:12:00-05:00",
 "scores": {
  "date": "2026-12-07",
  "asOf": "2026-12-08T05:12:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Dallas Cowboys",
    "awayScore": 10,
    "home": "Seattle Seahawks",
    "homeScore": 36,
    "status": "Final",
    "teams": [
     "nfl-dallas-cowboys",
     "nfl-seattle-seahawks"
    ],
    "note": "Monday Night Football. Prescott had three turnovers; Charbonnet ran for 111 and two TDs.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nfl/gametracker/recap/NFL_20261207_DAL@SEA/"
   },
   {
    "league": "NBA",
    "away": "Golden State Warriors",
    "awayScore": 120,
    "home": "New Orleans Pelicans",
    "homeScore": 119,
    "status": "Final",
    "teams": [
     "nba-golden-state-warriors",
     "nba-new-orleans-pelicans"
    ],
    "note": "Curry scored 47 with nine 3s in his return.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401937106"
   },
   {
    "league": "NBA",
    "away": "Charlotte Hornets",
    "awayScore": 111,
    "home": "Toronto Raptors",
    "homeScore": 117,
    "status": "Final",
    "teams": [
     "nba-charlotte-hornets",
     "nba-toronto-raptors"
    ],
    "note": "Scottie Barnes scored a career-high 54, tying the franchise record.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401937104"
   },
   {
    "league": "NBA",
    "away": "Miami Heat",
    "awayScore": 110,
    "home": "Indiana Pacers",
    "homeScore": 138,
    "status": "Final",
    "teams": [
     "nba-miami-heat",
     "nba-indiana-pacers"
    ],
    "note": "Haliburton had a season-high 33 in 21 minutes.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401937103"
   },
   {
    "league": "NBA",
    "away": "Brooklyn Nets",
    "awayScore": 118,
    "home": "Chicago Bulls",
    "homeScore": 91,
    "status": "Final",
    "teams": [
     "nba-brooklyn-nets",
     "nba-chicago-bulls"
    ],
    "note": "Randle scored 24; Brooklyn's first back-to-back wins of the season.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401937105"
   },
   {
    "league": "NHL",
    "away": "New Jersey Devils",
    "awayScore": 9,
    "home": "New York Rangers",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-new-jersey-devils",
     "nhl-new-york-rangers"
    ],
    "note": "Eighth straight win. Evangelista six points, Hischier five.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/new-jersey-devils-new-york-rangers-game-recap-december-7-2026"
   },
   {
    "league": "NHL",
    "away": "Washington Capitals",
    "awayScore": 4,
    "home": "Vancouver Canucks",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-washington-capitals",
     "nhl-vancouver-canucks"
    ],
    "note": "Cole Hutson had a goal and an assist, extending his point streak to seven.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/washington-capitals-vancouver-canucks-game-recap-december-7-2026"
   },
   {
    "league": "NHL",
    "away": "Columbus Blue Jackets",
    "awayScore": 3,
    "home": "Tampa Bay Lightning",
    "homeScore": 2,
    "status": "Final/SO",
    "teams": [
     "nhl-columbus-blue-jackets",
     "nhl-tampa-bay-lightning"
    ],
    "note": "Kent Johnson won it in the shootout; Greaves made 35 saves.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/columbus-blue-jackets-tampa-bay-lightning-game-recap-december-7-2026"
   },
   {
    "league": "NCAAB",
    "away": "Indiana",
    "awayScore": 91,
    "home": "Iowa",
    "homeScore": 71,
    "status": "Final",
    "teams": [
     "college-indiana",
     "college-iowa"
    ],
    "note": "No. 15 Indiana moved to 10-0; Darren Harris scored 24.",
    "source": "ESPN",
    "url": "https://www.espn.com/mens-college-basketball/recap?gameId=401921882"
   },
   {
    "league": "NHL",
    "away": "Colorado Avalanche",
    "awayScore": 2,
    "home": "New York Islanders",
    "homeScore": 1,
    "status": "Final/SO",
    "teams": [
     "nhl-colorado-avalanche",
     "nhl-new-york-islanders"
    ],
    "note": "Goalie Ilya Nabokov stopped 27 shots in his NHL debut and Cale Makar scored the shootout winner as Colorado won its eighth straight.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap/_/gameId/401892877"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 7",
   "sport": "NBA",
   "title": "Stephen Curry scores 47 with nine 3-pointers in his return from a nine-game absence as the Warriors win 120-119 in New Orleans",
   "teams": [
    "nba-golden-state-warriors",
    "nba-new-orleans-pelicans"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401937106",
   "cardAngle": "He had been out with a torn oblique."
  },
  {
   "when": "Dec 7",
   "sport": "NFL",
   "title": "Seahawks force three Dak Prescott turnovers and rout the Cowboys 36-10 on Monday Night Football",
   "teams": [
    "nfl-seattle-seahawks",
    "nfl-dallas-cowboys"
   ],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/nfl/gametracker/recap/NFL_20261207_DAL@SEA/",
   "cardAngle": "Charbonnet ran for 111 yards and two TDs."
  },
  {
   "when": "Dec 7",
   "sport": "College",
   "title": "Heisman finalists: Jeremiah Smith, Devon Dampier, Gio Lopez and Darian Mensah",
   "teams": [
    "college-ohio-state",
    "college-utah",
    "college-miami-fl"
   ],
   "source": "NCAA.com",
   "url": "https://www.ncaa.com/news/football/article/2026-12-07/2026-heisman-trophy-finalists-dampier-lopez-mensah-smith-named-top-four",
   "cardAngle": "The winner is named Saturday at 7 PM ET on ABC."
  },
  {
   "when": "Dec 7",
   "sport": "NBA",
   "title": "Scottie Barnes scores a career-high 54 to tie the Raptors record in a win over Charlotte",
   "teams": [
    "nba-toronto-raptors",
    "nba-charlotte-hornets"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401937104",
   "cardAngle": ""
  },
  {
   "when": "Dec 7",
   "sport": "NHL",
   "title": "Devils score nine at the Garden for an eighth straight win; Evangelista has six points",
   "teams": [
    "nhl-new-jersey-devils",
    "nhl-new-york-rangers"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/new-jersey-devils-new-york-rangers-game-recap-december-7-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 7",
   "sport": "NHL",
   "title": "Cole Hutson runs his point streak to seven, a Capitals rookie-defenseman record, in a 4-2 win at Vancouver",
   "teams": [
    "nhl-washington-capitals",
    "nhl-vancouver-canucks"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/washington-capitals-vancouver-canucks-game-recap-december-7-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 7",
   "sport": "NFL",
   "title": "Chargers fire offensive coordinator Mike McDaniel after a 1-11 start",
   "teams": [
    "nfl-los-angeles-chargers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/mike-mcdaniel-chargers-fired-9976d3f7e3c60d2ffd28a74badc74e2d",
   "cardAngle": ""
  }
 ],
 "golf": []
};
