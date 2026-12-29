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
 "updated": "2026-12-29T05:17:00-05:00",
 "scores": {
  "date": "2026-12-28",
  "asOf": "2026-12-29T05:17:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "New York Giants",
    "awayScore": 10,
    "home": "Detroit Lions",
    "homeScore": 17,
    "status": "Final",
    "teams": [
     "nfl-new-york-giants",
     "nfl-detroit-lions"
    ],
    "note": "Gibbs 94 yards, 2 TDs.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873155"
   },
   {
    "league": "NBA",
    "away": "Cleveland Cavaliers",
    "awayScore": 120,
    "home": "Boston Celtics",
    "homeScore": 134,
    "status": "Final",
    "teams": [
     "nba-cleveland-cavaliers",
     "nba-boston-celtics"
    ],
    "note": "Pritchard 28; 12 straight wins.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910208"
   },
   {
    "league": "NBA",
    "away": "Golden State Warriors",
    "awayScore": 107,
    "home": "Phoenix Suns",
    "homeScore": 110,
    "status": "Final",
    "teams": [
     "nba-golden-state-warriors",
     "nba-phoenix-suns"
    ],
    "note": "Booker 32; Williams 34 off the bench.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910209"
   },
   {
    "league": "NBA",
    "away": "Minnesota Timberwolves",
    "awayScore": 113,
    "home": "Denver Nuggets",
    "homeScore": 101,
    "status": "Final",
    "teams": [
     "nba-minnesota-timberwolves",
     "nba-denver-nuggets"
    ],
    "note": "McDaniels 25; Gobert 17 and 20.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910210"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 5,
    "home": "Winnipeg Jets",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-winnipeg-jets"
    ],
    "note": "Celebrini streak hits 15.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/san-jose-sharks-winnipeg-jets-game-recap-december-28-2026"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 2,
    "home": "Washington Capitals",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-washington-capitals"
    ],
    "note": "Ovechkin 1,700th point.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/edmonton-oilers-washington-capitals-game-recap-december-28-2026"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 28",
   "sport": "NFL",
   "title": "Gibbs scores twice as the Lions beat the Giants 17-10 to set up a title game at Chicago",
   "teams": [
    "nfl-new-york-giants",
    "nfl-detroit-lions"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap/_/gameId/401873155",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NFL",
   "title": "McCarthy hurts his right throwing thumb and has an MRI today",
   "teams": [
    "nfl-new-york-giants"
   ],
   "source": "ESPN",
   "url": "https://global.espn.com/nfl/story/_/id/50907648/giants-qb-jj-mccarthy-injures-right-thumb-loss-lions",
   "cardAngle": ""
  },
  {
   "when": "Dec 28",
   "sport": "NHL",
   "title": "Celebrini sets the Sharks record with a 15-game point streak in a 5-0 win",
   "teams": [
    "nhl-san-jose-sharks",
    "nhl-winnipeg-jets"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/san-jose-sharks-winnipeg-jets-game-recap-december-28-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 28",
   "sport": "NHL",
   "title": "Ovechkin gets his 1,700th point as the Capitals beat McDavid and the Oilers",
   "teams": [
    "nhl-edmonton-oilers",
    "nhl-washington-capitals"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/edmonton-oilers-washington-capitals-game-recap-december-28-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 28",
   "sport": "NBA",
   "title": "Celtics win their 12th straight, 134-120 over the Cavaliers",
   "teams": [
    "nba-cleveland-cavaliers",
    "nba-boston-celtics"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910208",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NBA",
   "title": "Curry’s MRI shows a bone bruise; he is day to day",
   "teams": [
    "nba-golden-state-warriors"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/story/_/id/50905088/warriors-stephen-curry-day-day-right-knee-bone-bruise",
   "cardAngle": ""
  },
  {
   "when": "Dec 28",
   "sport": "NBA",
   "title": "Gobert has 17 and 20 as the Timberwolves end Denver’s win streak",
   "teams": [
    "nba-minnesota-timberwolves",
    "nba-denver-nuggets"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910210",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NBA",
   "title": "Wembanyama is questionable for tonight at Memphis with a sprained ankle",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-memphis-grizzlies"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/basketball/stingy-spurs-chase-sixth-straight-win-visit-grizzlies--flm-2026-12-29/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
