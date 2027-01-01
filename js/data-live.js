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
 "updated": "2027-01-01T12:39:00-05:00",
 "scores": {
  "date": "2026-12-31",
  "asOf": "2027-01-01T12:39:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Baltimore Ravens",
    "awayScore": 30,
    "home": "Cincinnati Bengals",
    "homeScore": 37,
    "status": "Final/OT",
    "teams": [
     "nfl-baltimore-ravens",
     "nfl-cincinnati-bengals"
    ],
    "note": "Burrow 410 yds, 4 TD; clinches AFC North.",
    "source": "AP",
    "url": "https://apnews.com/article/ravens-bengals-score-647be4be9ee8ce5595f255007611f1ae"
   },
   {
    "league": "NHL",
    "away": "Colorado Avalanche",
    "awayScore": 1,
    "home": "Utah Mammoth",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-colorado-avalanche",
     "nhl-utah-mammoth"
    ],
    "note": "Winter Classic; Trocheck with 44 seconds left.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/colorado-avalanche-utah-mammoth-nhl-winter-classic-game-recap-december-31-2026"
   },
   {
    "league": "NHL",
    "away": "Montreal Canadiens",
    "awayScore": 4,
    "home": "Tampa Bay Lightning",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-montreal-canadiens",
     "nhl-tampa-bay-lightning"
    ],
    "note": "Reinbacher’s first NHL goal.",
    "source": "AP",
    "url": "https://apnews.com/article/canadiens-lightning-score-44db5d67dd16379e8d857d5b5af9b6f6"
   },
   {
    "league": "NHL",
    "away": "New York Rangers",
    "awayScore": 5,
    "home": "Dallas Stars",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-new-york-rangers",
     "nhl-dallas-stars"
    ],
    "note": "Lafreniere and Kartye 2 goals each.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/new-york-rangers-dallas-stars-game-recap-december-31-2026"
   },
   {
    "league": "NHL",
    "away": "Washington Capitals",
    "awayScore": 8,
    "home": "Columbus Blue Jackets",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-washington-capitals",
     "nhl-columbus-blue-jackets"
    ],
    "note": "Eighth straight road win.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/washington-capitals-columbus-blue-jackets-game-recap-december-31-2026"
   },
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 115,
    "home": "Charlotte Hornets",
    "homeScore": 93,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-charlotte-hornets"
    ],
    "note": "Wembanyama 31; 19 straight 25-point games.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910226"
   },
   {
    "league": "NBA",
    "away": "Miami Heat",
    "awayScore": 109,
    "home": "Oklahoma City Thunder",
    "homeScore": 114,
    "status": "Final",
    "teams": [
     "nba-miami-heat",
     "nba-oklahoma-city-thunder"
    ],
    "note": "SGA 40 again.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910233"
   },
   {
    "league": "NBA",
    "away": "Los Angeles Lakers",
    "awayScore": 116,
    "home": "New Orleans Pelicans",
    "homeScore": 111,
    "status": "Final",
    "teams": [
     "nba-los-angeles-lakers",
     "nba-new-orleans-pelicans"
    ],
    "note": "Doncic 36 and 11.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910232"
   },
   {
    "league": "NBA",
    "away": "New York Knicks",
    "awayScore": 102,
    "home": "Phoenix Suns",
    "homeScore": 121,
    "status": "Final",
    "teams": [
     "nba-new-york-knicks",
     "nba-phoenix-suns"
    ],
    "note": "Booker 37; Towns 24 and 20.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910234"
   },
   {
    "league": "NBA",
    "away": "Denver Nuggets",
    "awayScore": 123,
    "home": "Minnesota Timberwolves",
    "homeScore": 114,
    "status": "Final",
    "teams": [
     "nba-denver-nuggets",
     "nba-minnesota-timberwolves"
    ],
    "note": "Murray 32.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910230"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 31",
   "sport": "NFL",
   "title": "Bengals beat the Ravens 37-30 in overtime to win the AFC North",
   "teams": [
    "nfl-baltimore-ravens",
    "nfl-cincinnati-bengals"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/ravens-bengals-score-647be4be9ee8ce5595f255007611f1ae",
   "cardAngle": ""
  },
  {
   "when": "Dec 31",
   "sport": "NHL",
   "title": "Trocheck scores late as the Mammoth win the Winter Classic 2-1 over Colorado",
   "teams": [
    "nhl-colorado-avalanche",
    "nhl-utah-mammoth"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/colorado-avalanche-utah-mammoth-nhl-winter-classic-game-recap-december-31-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 31",
   "sport": "NBA",
   "title": "The Anthony Davis trade to Golden State is official",
   "teams": [
    "nba-golden-state-warriors",
    "nba-washington-wizards"
   ],
   "source": "Warriors.com",
   "url": "https://warriors.com/news/warriors-acquire-anthony-davis",
   "cardAngle": ""
  },
  {
   "when": "Dec 31",
   "sport": "NHL",
   "title": "Lightning lose 4-1 to Montreal in their first game since suspending Kucherov",
   "teams": [
    "nhl-montreal-canadiens",
    "nhl-tampa-bay-lightning"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/canadiens-lightning-score-44db5d67dd16379e8d857d5b5af9b6f6",
   "cardAngle": ""
  },
  {
   "when": "Dec 31",
   "sport": "NBA",
   "title": "Gilgeous-Alexander scores 40 again as the Thunder beat the Heat",
   "teams": [
    "nba-miami-heat",
    "nba-oklahoma-city-thunder"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401910233",
   "cardAngle": ""
  },
  {
   "when": "Dec 31",
   "sport": "NBA",
   "title": "Booker scores 37 as the Suns beat the Knicks",
   "teams": [
    "nba-new-york-knicks",
    "nba-phoenix-suns"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910234",
   "cardAngle": ""
  },
  {
   "when": "Dec 31",
   "sport": "NHL",
   "title": "U.S. beats Sweden 6-2 to win its World Juniors group",
   "teams": [],
   "source": "USA Hockey",
   "url": "https://teamusa.usahockey.com/news_article/show/1372987",
   "cardAngle": ""
  },
  {
   "when": "Dec 31",
   "sport": "College",
   "title": "Ole Miss beats USC 35-24 in the Las Vegas Bowl",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/article/usc-ole-miss-football-score-las-vegas-bowl-e28cf6dfe8bbeb22e91c1a6242a8c29d",
   "cardAngle": ""
  }
 ],
 "golf": []
};
