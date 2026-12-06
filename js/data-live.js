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
 "updated": "2026-12-06T18:15:00-05:00",
 "scores": {
  "date": "2026-12-06",
  "asOf": "2026-12-06T18:15:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Washington Commanders",
    "awayScore": 20,
    "home": "Tennessee Titans",
    "homeScore": 27,
    "status": "Final",
    "teams": [
     "nfl-washington-commanders",
     "nfl-tennessee-titans"
    ],
    "note": "Cam Ward hit rookie Carnell Tate for an 83-yard touchdown on the opening play, and Tennessee snapped a five-game losing streak.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap?gameId=401873102"
   },
   {
    "league": "NFL",
    "away": "Los Angeles Chargers",
    "awayScore": 12,
    "home": "Tampa Bay Buccaneers",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-los-angeles-chargers",
     "nfl-tampa-bay-buccaneers"
    ],
    "note": "Baker Mayfield threw a touchdown and ran for another as Tampa Bay ended a three-game skid; Justin Herbert threw two interceptions.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873101"
   },
   {
    "league": "NFL",
    "away": "San Francisco 49ers",
    "awayScore": 33,
    "home": "New York Giants",
    "homeScore": 23,
    "status": "Final",
    "teams": [
     "nfl-san-francisco-49ers",
     "nfl-new-york-giants"
    ],
    "note": "Brock Purdy threw four touchdown passes as the 49ers improved to 11-1.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873095"
   },
   {
    "league": "NFL",
    "away": "Green Bay Packers",
    "awayScore": 33,
    "home": "New Orleans Saints",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-green-bay-packers",
     "nfl-new-orleans-saints"
    ],
    "note": "Jordan Love threw for 344 yards and three touchdowns, including a 57-yarder to Christian Watson.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873099"
   },
   {
    "league": "NFL",
    "away": "Detroit Lions",
    "awayScore": 20,
    "home": "Atlanta Falcons",
    "homeScore": 12,
    "status": "Final",
    "teams": [
     "nfl-detroit-lions",
     "nfl-atlanta-falcons"
    ],
    "note": "Jahmyr Gibbs scored a rushing touchdown and caught five passes for 91 yards, but he and tackle Penei Sewell both left the game injured, per Reuters.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873098"
   },
   {
    "league": "NFL",
    "away": "Jacksonville Jaguars",
    "awayScore": 9,
    "home": "Chicago Bears",
    "homeScore": 27,
    "status": "Final",
    "teams": [
     "nfl-jacksonville-jaguars",
     "nfl-chicago-bears"
    ],
    "note": "Caleb Williams threw three touchdown passes in the rain for Chicago's seventh straight win; Trevor Lawrence was intercepted three times.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873100"
   },
   {
    "league": "NFL",
    "away": "Cincinnati Bengals",
    "awayScore": 10,
    "home": "Cleveland Browns",
    "homeScore": 27,
    "status": "Final",
    "teams": [
     "nfl-cincinnati-bengals",
     "nfl-cleveland-browns"
    ],
    "note": "Shedeur Sanders threw two touchdown passes and ran for 75 yards in his first start since Deshaun Watson's season-ending injury, and the Browns sacked Joe Burrow five times.",
    "source": "AP",
    "url": "https://apnews.com/article/bengals-browns-score-416c46a009d2695983938c04dbf2ebcc"
   },
   {
    "league": "Premier League",
    "away": "Arsenal",
    "awayScore": 1,
    "home": "Tottenham Hotspur",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-arsenal",
     "soc-tottenham-hotspur"
    ],
    "note": "Mohammed Kudus gave Spurs the lead with a volley before Gabriel's header equalized, leaving Arsenal four points clear at the top.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/c820qgwwkp40t"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 6",
   "sport": "NFL",
   "title": "Lions beat the Falcons 20-12 but lose running back Jahmyr Gibbs and tackle Penei Sewell to injuries, both carted to the locker room",
   "teams": [
    "nfl-detroit-lions",
    "nfl-atlanta-falcons"
   ],
   "source": "Reuters",
   "url": "https://rmb.reuters.com/rmd/rss/item/tag:reuters.com,2026:newsml_MT1USDAYNETMI93115154007?channel=vqx101",
   "cardAngle": "Gibbs is a leading MVP candidate, so his injury status may draw collector attention until the team gives an update."
  },
  {
   "when": "Dec 6",
   "sport": "NFL",
   "title": "Shedeur Sanders throws two touchdown passes and runs for 75 yards as the Browns beat the AFC North-leading Bengals 27-10",
   "teams": [
    "nfl-cleveland-browns",
    "nfl-cincinnati-bengals"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/bengals-browns-score-416c46a009d2695983938c04dbf2ebcc",
   "cardAngle": "A strong start for Sanders, with Deshaun Watson out for the year, may keep collectors watching the Browns quarterback spot."
  },
  {
   "when": "Dec 6",
   "sport": "NFL",
   "title": "Caleb Williams throws three touchdowns in the rain as the Bears beat the Jaguars 27-9 for their seventh straight win",
   "teams": [
    "nfl-chicago-bears",
    "nfl-jacksonville-jaguars"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap/_/gameId/401873100",
   "cardAngle": "A winning streak and a three-touchdown game keep Williams in the conversation among young quarterbacks."
  },
  {
   "when": "Dec 6",
   "sport": "Soccer",
   "title": "Arsenal draw 1-1 at Tottenham after Gabriel's late header answers Mohammed Kudus's volley, leaving the Gunners four points clear",
   "teams": [
    "soc-arsenal",
    "soc-tottenham-hotspur"
   ],
   "source": "BBC Sport",
   "url": "https://www.bbc.com/sport/football/live/c820qgwwkp40t",
   "cardAngle": ""
  }
 ],
 "golf": []
};
