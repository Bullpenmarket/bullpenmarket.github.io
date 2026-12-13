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
 "updated": "2026-12-13T05:18:00-05:00",
 "scores": {
  "date": "2026-12-12",
  "asOf": "2026-12-13T05:18:00-05:00",
  "items": [
   {
    "league": "College",
    "away": "Navy",
    "awayScore": 24,
    "home": "Army",
    "homeScore": 27,
    "status": "Final",
    "teams": [],
    "note": "127th meeting. Luter 188 rushing yards.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/recap?gameId=401862844"
   },
   {
    "league": "NBA",
    "away": "New York Knicks",
    "awayScore": 98,
    "home": "Miami Heat",
    "homeScore": 104,
    "status": "Final",
    "teams": [
     "nba-new-york-knicks",
     "nba-miami-heat"
    ],
    "note": "Giannis 23, 16 and 7.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910094"
   },
   {
    "league": "NBA",
    "away": "Golden State Warriors",
    "awayScore": 116,
    "home": "Cleveland Cavaliers",
    "homeScore": 106,
    "status": "Final",
    "teams": [
     "nba-golden-state-warriors",
     "nba-cleveland-cavaliers"
    ],
    "note": "Lendeborg 27; Curry 24.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910093"
   },
   {
    "league": "NBA",
    "away": "Atlanta Hawks",
    "awayScore": 121,
    "home": "Portland Trail Blazers",
    "homeScore": 114,
    "status": "Final",
    "teams": [
     "nba-atlanta-hawks",
     "nba-portland-trail-blazers"
    ],
    "note": "Flemings 16 points, 17 assists.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910097"
   },
   {
    "league": "NBA",
    "away": "Denver Nuggets",
    "awayScore": 137,
    "home": "Utah Jazz",
    "homeScore": 123,
    "status": "Final",
    "teams": [
     "nba-denver-nuggets",
     "nba-utah-jazz"
    ],
    "note": "Murray 31.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910096"
   },
   {
    "league": "NBA",
    "away": "Milwaukee Bucks",
    "awayScore": 103,
    "home": "Memphis Grizzlies",
    "homeScore": 136,
    "status": "Final",
    "teams": [
     "nba-milwaukee-bucks",
     "nba-memphis-grizzlies"
    ],
    "note": "Spencer and Coward 25 each.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910090"
   },
   {
    "league": "NBA",
    "away": "Minnesota Timberwolves",
    "awayScore": 131,
    "home": "Phoenix Suns",
    "homeScore": 119,
    "status": "Final",
    "teams": [
     "nba-minnesota-timberwolves",
     "nba-phoenix-suns"
    ],
    "note": "Hyland 28.",
    "source": "ESPN",
    "url": "https://africa.espn.com/nba/game/_/gameId/401910095"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 1,
    "home": "Ottawa Senators",
    "homeScore": 0,
    "status": "Final/OT",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-ottawa-senators"
    ],
    "note": "Nugent-Hopkins at 1:07 of OT.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/edmonton-oilers-ottawa-senators-game-recap-december-12-2026"
   },
   {
    "league": "NHL",
    "away": "Vegas Golden Knights",
    "awayScore": 3,
    "home": "Toronto Maple Leafs",
    "homeScore": 4,
    "status": "Final/OT",
    "teams": [
     "nhl-vegas-golden-knights",
     "nhl-toronto-maple-leafs"
    ],
    "note": "Tavares OT winner.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/vegas-golden-knights-toronto-maple-leafs-game-recap-december-12-2026"
   },
   {
    "league": "NHL",
    "away": "New Jersey Devils",
    "awayScore": 5,
    "home": "Boston Bruins",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-new-jersey-devils",
     "nhl-boston-bruins"
    ],
    "note": "Tenth straight win. Meier twice.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/new-jersey-devils-boston-bruins-game-recap-december-12-2026"
   },
   {
    "league": "NHL",
    "away": "Washington Capitals",
    "awayScore": 2,
    "home": "Colorado Avalanche",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "nhl-washington-capitals",
     "nhl-colorado-avalanche"
    ],
    "note": "Thompson 24 saves.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/washington-capitals-colorado-avalance-game-recap-december-12-2026"
   },
   {
    "league": "NHL",
    "away": "Florida Panthers",
    "awayScore": 5,
    "home": "Detroit Red Wings",
    "homeScore": 4,
    "status": "Final/SO",
    "teams": [
     "nhl-florida-panthers",
     "nhl-detroit-red-wings"
    ],
    "note": "Lundell scored in the shootout.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/florida-panthers-detroit-red-wings-game-recap-december-12-2026"
   },
   {
    "league": "Soccer",
    "away": "Chelsea",
    "awayScore": 3,
    "home": "Manchester City",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-chelsea",
     "soc-manchester-city"
    ],
    "note": "Three goals in the last 15 minutes.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401878742/chelsea-manchester-city"
   },
   {
    "league": "Soccer",
    "away": "Leeds United",
    "awayScore": 0,
    "home": "Liverpool",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-leeds-united",
     "soc-liverpool"
    ],
    "note": "Boos at Anfield.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401878743/leeds-united-liverpool"
   },
   {
    "league": "Soccer",
    "away": "Barcelona",
    "awayScore": 6,
    "home": "Malaga",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-barcelona"
    ],
    "note": "Tenth straight win.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401882770/barcelona-malaga"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 12",
   "sport": "College",
   "title": "Jeremiah Smith wins the Heisman Trophy, the first Ohio State wide receiver to do it",
   "teams": [
    "college-ohio-state"
   ],
   "source": "Heisman.com",
   "url": "https://www.heisman.com/articles/ohio-state-wide-receiver-jeremiah-smith-wins-2026-heisman-trophy/",
   "cardAngle": ""
  },
  {
   "when": "Dec 12",
   "sport": "NBA",
   "title": "Giannis has 23, 16 and 7 as the Heat beat the Knicks on ABC",
   "teams": [
    "nba-miami-heat",
    "nba-new-york-knicks"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910094",
   "cardAngle": ""
  },
  {
   "when": "Dec 12",
   "sport": "NBA",
   "title": "Rookie Yaxel Lendeborg scores 27 as the Warriors win at Cleveland",
   "teams": [
    "nba-golden-state-warriors",
    "nba-cleveland-cavaliers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910093",
   "cardAngle": ""
  },
  {
   "when": "Dec 12",
   "sport": "NBA",
   "title": "Rookie Kingston Flemings has 17 assists as the Hawks rally past Portland",
   "teams": [
    "nba-atlanta-hawks",
    "nba-portland-trail-blazers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910097",
   "cardAngle": ""
  },
  {
   "when": "Dec 12",
   "sport": "NHL",
   "title": "Oilers win a seventh straight in overtime at Ottawa; McDavid point streak hits 11",
   "teams": [
    "nhl-edmonton-oilers",
    "nhl-ottawa-senators"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/edmonton-oilers-ottawa-senators-game-recap-december-12-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 12",
   "sport": "NHL",
   "title": "Tavares wins it in overtime as the Leafs beat Vegas 4-3",
   "teams": [
    "nhl-toronto-maple-leafs",
    "nhl-vegas-golden-knights"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/vegas-golden-knights-toronto-maple-leafs-game-recap-december-12-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 12",
   "sport": "NHL",
   "title": "Matthew Tkachuk leaves in the second period as Florida wins a shootout in Detroit",
   "teams": [
    "nhl-florida-panthers",
    "nhl-detroit-red-wings"
   ],
   "source": "Panthers",
   "url": "https://www.nhl.com/panthers/news/recap-panthers-top-red-wings-in-shootout",
   "cardAngle": ""
  }
 ],
 "golf": []
};
