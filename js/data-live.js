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
 "updated": "2026-12-26T05:19:00-05:00",
 "scores": {
  "date": "2026-12-25",
  "asOf": "2026-12-26T05:19:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 93,
    "home": "New York Knicks",
    "homeScore": 91,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-new-york-knicks"
    ],
    "note": "Wembanyama 41 and 13.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401909097"
   },
   {
    "league": "NFL",
    "away": "Green Bay Packers",
    "awayScore": 19,
    "home": "Chicago Bears",
    "homeScore": 21,
    "status": "Final",
    "teams": [
     "nfl-green-bay-packers",
     "nfl-chicago-bears"
    ],
    "note": "Bears clinch a playoff spot.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873141"
   },
   {
    "league": "NBA",
    "away": "Miami Heat",
    "awayScore": 85,
    "home": "Boston Celtics",
    "homeScore": 131,
    "status": "Final",
    "teams": [
     "nba-miami-heat",
     "nba-boston-celtics"
    ],
    "note": "Tatum 30; 11 straight wins.",
    "source": "AP",
    "url": "https://apnews.com/ebf603924aed352529d5e9efadeb6aba"
   },
   {
    "league": "NFL",
    "away": "Buffalo Bills",
    "awayScore": 24,
    "home": "Denver Broncos",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-buffalo-bills",
     "nfl-denver-broncos"
    ],
    "note": "Allen to Moore with 1:10 left.",
    "source": "AP",
    "url": "https://apnews.com/article/buffalo-bills-denver-broncos-score-b1c35f58c7a9efa6b0b2327a8fa4a297"
   },
   {
    "league": "NBA",
    "away": "Philadelphia 76ers",
    "awayScore": 126,
    "home": "Los Angeles Lakers",
    "homeScore": 104,
    "status": "Final",
    "teams": [
     "nba-philadelphia-76ers",
     "nba-los-angeles-lakers"
    ],
    "note": "Maxey 29; LeBron 24-12-6.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401909099"
   },
   {
    "league": "NBA",
    "away": "Oklahoma City Thunder",
    "awayScore": 114,
    "home": "Minnesota Timberwolves",
    "homeScore": 107,
    "status": "Final",
    "teams": [
     "nba-oklahoma-city-thunder",
     "nba-minnesota-timberwolves"
    ],
    "note": "Gilgeous-Alexander 38.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nba/news/nba-christmas-2026-winners-losers/"
   },
   {
    "league": "NFL",
    "away": "Los Angeles Rams",
    "awayScore": 13,
    "home": "Seattle Seahawks",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-los-angeles-rams",
     "nfl-seattle-seahawks"
    ],
    "note": "Smith-Njigba go-ahead TD.",
    "source": "AP",
    "url": "https://apnews.com/4609291faa975be4907bc0f8c0cdbd82"
   },
   {
    "league": "NBA",
    "away": "Denver Nuggets",
    "awayScore": 116,
    "home": "Golden State Warriors",
    "homeScore": 108,
    "status": "Final",
    "teams": [
     "nba-denver-nuggets",
     "nba-golden-state-warriors"
    ],
    "note": "Jokic triple-double.",
    "source": "AP",
    "url": "https://apnews.com/ebf603924aed352529d5e9efadeb6aba"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 25",
   "sport": "NFL",
   "title": "Smith-Njigba scores late as Seattle beats the Rams 20-13",
   "teams": [
    "nfl-los-angeles-rams",
    "nfl-seattle-seahawks"
   ],
   "source": "AP",
   "url": "https://apnews.com/4609291faa975be4907bc0f8c0cdbd82",
   "cardAngle": ""
  },
  {
   "when": "Dec 25",
   "sport": "NBA",
   "title": "Jokic posts his 205th triple-double as Denver beats Golden State",
   "teams": [
    "nba-denver-nuggets",
    "nba-golden-state-warriors"
   ],
   "source": "AP",
   "url": "https://apnews.com/ebf603924aed352529d5e9efadeb6aba",
   "cardAngle": ""
  },
  {
   "when": "Dec 25",
   "sport": "NBA",
   "title": "Gilgeous-Alexander scores 38 as the Thunder beat Minnesota",
   "teams": [
    "nba-oklahoma-city-thunder",
    "nba-minnesota-timberwolves"
   ],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/nba/news/nba-christmas-2026-winners-losers/",
   "cardAngle": ""
  },
  {
   "when": "Dec 25",
   "sport": "NBA",
   "title": "76ers beat the Lakers in LeBron James’ record 21st Christmas game",
   "teams": [
    "nba-philadelphia-76ers",
    "nba-los-angeles-lakers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/lakers-76ers-score-lebron-21b5033c34b21c0cd7becf3d64a2c93a",
   "cardAngle": ""
  },
  {
   "when": "Dec 25",
   "sport": "NBA",
   "title": "Doncic quad has no structural damage; he also has the flu",
   "teams": [
    "nba-los-angeles-lakers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401909099",
   "cardAngle": ""
  },
  {
   "when": "Dec 25",
   "sport": "NFL",
   "title": "Allen to DJ Moore late ends Denver’s record one-score streak",
   "teams": [
    "nfl-buffalo-bills",
    "nfl-denver-broncos"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/buffalo-bills-denver-broncos-score-b1c35f58c7a9efa6b0b2327a8fa4a297",
   "cardAngle": ""
  }
 ],
 "golf": []
};
