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
 "updated": "2026-12-27T05:17:00-05:00",
 "scores": {
  "date": "2026-12-26",
  "asOf": "2026-12-27T05:17:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Cincinnati Bengals",
    "awayScore": 41,
    "home": "Indianapolis Colts",
    "homeScore": 23,
    "status": "Final",
    "teams": [
     "nfl-cincinnati-bengals",
     "nfl-indianapolis-colts"
    ],
    "note": "Burrow 4 TD passes; Perine 137 yards.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap?gameId=401873145"
   },
   {
    "league": "NFL",
    "away": "Washington Commanders",
    "awayScore": 17,
    "home": "Minnesota Vikings",
    "homeScore": 10,
    "status": "Final",
    "teams": [
     "nfl-washington-commanders",
     "nfl-minnesota-vikings"
    ],
    "note": "Daniels go-ahead TD with 6:25 left.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873147"
   },
   {
    "league": "NBA",
    "away": "Phoenix Suns",
    "awayScore": 109,
    "home": "Dallas Mavericks",
    "homeScore": 117,
    "status": "Final",
    "teams": [
     "nba-phoenix-suns",
     "nba-dallas-mavericks"
    ],
    "note": "Flagg 41 points, 15 assists.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910193"
   },
   {
    "league": "NBA",
    "away": "Detroit Pistons",
    "awayScore": 115,
    "home": "Chicago Bulls",
    "homeScore": 106,
    "status": "Final",
    "teams": [
     "nba-detroit-pistons",
     "nba-chicago-bulls"
    ],
    "note": "Detroit wins in Chicago.",
    "source": "Sacramento Bee",
    "url": "https://www.sacbee.com/sports/nba/article318744029.html"
   },
   {
    "league": "NHL",
    "away": "Tampa Bay Lightning",
    "awayScore": 1,
    "home": "Florida Panthers",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-tampa-bay-lightning",
     "nhl-florida-panthers"
    ],
    "note": "Florida four points clear.",
    "source": "AP",
    "url": "https://infonews.ca/news/8019000/panthers-beat-lightning-4-1-moving-4-points-clear-in-the-atlantic-division/"
   },
   {
    "league": "NHL",
    "away": "Vegas Golden Knights",
    "awayScore": 3,
    "home": "San Jose Sharks",
    "homeScore": 4,
    "status": "Final/SO",
    "teams": [
     "nhl-vegas-golden-knights",
     "nhl-san-jose-sharks"
    ],
    "note": "Celebrini shootout winner.",
    "source": "AP",
    "url": "https://infonews.ca/news/8018991/celebrini-scores-lone-shootout-goal-sharks-beat-golden-knights-4-3-for-6th-straight-win/"
   },
   {
    "league": "NHL",
    "away": "Toronto Maple Leafs",
    "awayScore": 2,
    "home": "Montreal Canadiens",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-toronto-maple-leafs",
     "nhl-montreal-canadiens"
    ],
    "note": "Bolduc in overtime.",
    "source": "AP",
    "url": "https://fraservalleytoday.ca/2026/12/26/nhl-roundup-panthers-beat-lightning-4-1-moving-4-points-clear-in-atlantic-division/"
   },
   {
    "league": "NHL",
    "away": "Columbus Blue Jackets",
    "awayScore": 4,
    "home": "Washington Capitals",
    "homeScore": 6,
    "status": "Final",
    "teams": [
     "nhl-columbus-blue-jackets",
     "nhl-washington-capitals"
    ],
    "note": "Tuch hat trick.",
    "source": "Hockey.com",
    "url": "https://www.hockey.com/news/nhl-daily-recap-2026-12-26"
   },
   {
    "league": "Soccer",
    "away": "Manchester City",
    "awayScore": 2,
    "home": "Newcastle United",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-manchester-city",
     "soc-newcastle-united"
    ],
    "note": "Haaland and Doku score.",
    "source": "AFP",
    "url": "https://www.afp.com/en/man-city-beat-newcastle-close-arsenal-liverpool-held-hull"
   },
   {
    "league": "Soccer",
    "away": "Liverpool",
    "awayScore": 1,
    "home": "Hull City",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-liverpool",
     "soc-hull-city"
    ],
    "note": "Disputed Hull equaliser.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cmqjjrlk0p87t"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 26",
   "sport": "NBA",
   "title": "Flagg scores 41 with 15 assists as Dallas rallies past Phoenix",
   "teams": [
    "nba-phoenix-suns",
    "nba-dallas-mavericks"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910193",
   "cardAngle": ""
  },
  {
   "when": "Dec 26",
   "sport": "NFL",
   "title": "Daniels throws the late go-ahead TD as Washington beats Minnesota",
   "teams": [
    "nfl-washington-commanders",
    "nfl-minnesota-vikings"
   ],
   "source": "AP",
   "url": "https://apnews.com/c0e78802b78f3ff02cc0cc63ef2257ae",
   "cardAngle": ""
  },
  {
   "when": "Dec 26",
   "sport": "NFL",
   "title": "Burrow throws four TDs as the Bengals beat the Colts 41-23",
   "teams": [
    "nfl-cincinnati-bengals",
    "nfl-indianapolis-colts"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/cincinnati-bengals-indianapolis-colts-score-8e724be9a60c3de54bf2d2df540d5f67",
   "cardAngle": ""
  },
  {
   "when": "Dec 26",
   "sport": "NHL",
   "title": "Celebrini wins it in the shootout; Sharks win their sixth straight",
   "teams": [
    "nhl-vegas-golden-knights",
    "nhl-san-jose-sharks"
   ],
   "source": "AP",
   "url": "https://infonews.ca/news/8018991/celebrini-scores-lone-shootout-goal-sharks-beat-golden-knights-4-3-for-6th-straight-win/",
   "cardAngle": ""
  },
  {
   "when": "Dec 26",
   "sport": "NHL",
   "title": "Cootes hat trick, DuPont goal as Canada opens the World Juniors with a win",
   "teams": [],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/topic/world-junior-championship/2027-iihf-wjc-roundup-day-1-december-26-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 26",
   "sport": "NHL",
   "title": "Wyttenbach has four points as the U.S. beats Germany 6-3",
   "teams": [],
   "source": "AP via Baltimore Sun",
   "url": "https://www.baltimoresun.com/2026/12/26/us-opens-world-junior-hockey-championship-with-6-3-victory-over-germany/",
   "cardAngle": ""
  },
  {
   "when": "Dec 26",
   "sport": "NHL",
   "title": "Tuch hat trick leads Washington past Columbus",
   "teams": [
    "nhl-columbus-blue-jackets",
    "nhl-washington-capitals"
   ],
   "source": "AP via KP Sports",
   "url": "https://keithparnell.com/hockey/nhl/scores/?date=2026-12-26",
   "cardAngle": ""
  },
  {
   "when": "Dec 26",
   "sport": "College",
   "title": "UCF beats Minnesota 24-3 to close a five-bowl Saturday",
   "teams": [],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/college-football/news/college-football-bowl-games-2026-scores-schedule-live-updates/live/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
