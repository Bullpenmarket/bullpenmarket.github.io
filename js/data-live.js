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
 "updated": "2026-12-12T05:16:00-05:00",
 "scores": {
  "date": "2026-12-11",
  "asOf": "2026-12-12T05:16:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 84,
    "home": "Boston Celtics",
    "homeScore": 94,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-boston-celtics"
    ],
    "note": "NBA Cup final in Indianapolis. Tatum named MVP.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401909456"
   },
   {
    "league": "NHL",
    "away": "Los Angeles Kings",
    "awayScore": 2,
    "home": "San Jose Sharks",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-los-angeles-kings",
     "nhl-san-jose-sharks"
    ],
    "note": "Celebrini three assists; Misa go-ahead goal.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/los-angeles-kings-san-jose-sharks-game-recap-december-11-2026"
   },
   {
    "league": "NHL",
    "away": "New York Islanders",
    "awayScore": 2,
    "home": "Carolina Hurricanes",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-new-york-islanders",
     "nhl-carolina-hurricanes"
    ],
    "note": "Aho at 0:56 of overtime.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/new-york-islanders-carolina-hurricanes-game-recap-december-11-2026"
   },
   {
    "league": "NHL",
    "away": "New York Rangers",
    "awayScore": 5,
    "home": "Detroit Red Wings",
    "homeScore": 4,
    "status": "Final/OT",
    "teams": [
     "nhl-new-york-rangers",
     "nhl-detroit-red-wings"
    ],
    "note": "Cuylle twice, including the OT winner.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/new-york-rangers-detroit-red-wings-game-recap-december-11-2026"
   },
   {
    "league": "Soccer",
    "away": "Hamburg",
    "awayScore": 1,
    "home": "Schalke",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-hamburg"
    ],
    "note": "Bundesliga Matchday 13.",
    "source": "Bundesliga",
    "url": "https://www.bundesliga.com/en/bundesliga/news/hamburg-schalke-match-report-highlights-matchday-13-dzeko-karius-40377"
   },
   {
    "league": "Soccer",
    "away": "Elche",
    "awayScore": 0,
    "home": "Sevilla",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-sevilla"
    ],
    "note": "Elche played with 10 men.",
    "source": "Fox Sports",
    "url": "https://www.foxsports.com/soccer/la-liga-elche-vs-sevilla-dec-11-2026-game-boxscore-909104"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 11",
   "sport": "NBA",
   "title": "Celtics beat the Spurs 94-84 for their first NBA Cup title; Paul George scores 15 in the fourth",
   "teams": [
    "nba-boston-celtics",
    "nba-san-antonio-spurs"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/game/_/gameId/401909456",
   "cardAngle": ""
  },
  {
   "when": "Dec 11",
   "sport": "NBA",
   "title": "Jayson Tatum is Cup MVP; Wembanyama plays through a knee bruise and sets a Cup scoring record",
   "teams": [
    "nba-boston-celtics",
    "nba-san-antonio-spurs"
   ],
   "source": "NBA.com",
   "url": "https://www.nba.com/news/jayson-tatum-2026-emirates-nba-cup-mvp",
   "cardAngle": ""
  },
  {
   "when": "Dec 11",
   "sport": "NFL",
   "title": "Jahmyr Gibbs returns to practice and is questionable for Sunday against the Titans",
   "teams": [
    "nfl-detroit-lions"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/jahmyr-gibbs-lions-titans-157fd6ea4dd41c7f11c246686041da64",
   "cardAngle": ""
  },
  {
   "when": "Dec 11",
   "sport": "NHL",
   "title": "Celebrini and rookie Ivar Stenberg extend point streaks to nine as the Sharks beat the Kings 5-2",
   "teams": [
    "nhl-san-jose-sharks",
    "nhl-los-angeles-kings"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/los-angeles-kings-san-jose-sharks-game-recap-december-11-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 11",
   "sport": "NHL",
   "title": "Aho scores 56 seconds into overtime as Carolina beats the Islanders",
   "teams": [
    "nhl-carolina-hurricanes",
    "nhl-new-york-islanders"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/new-york-islanders-carolina-hurricanes-game-recap-december-11-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 11",
   "sport": "WNBA",
   "title": "Mark Tatum will be interim WNBA commissioner; a permanent pick is expected in early 2027",
   "teams": [],
   "source": "ESPN",
   "url": "https://www.espn.com/wnba/story/_/id/50756736/adam-silver-eyes-early-2027-name-new-wnba-commissioner",
   "cardAngle": ""
  },
  {
   "when": "Dec 11",
   "sport": "Soccer",
   "title": "Schalke win 3-1 at Hamburg for their first win since September",
   "teams": [
    "soc-hamburg"
   ],
   "source": "Bundesliga",
   "url": "https://www.bundesliga.com/en/bundesliga/news/hamburg-schalke-match-report-highlights-matchday-13-dzeko-karius-40377",
   "cardAngle": ""
  }
 ],
 "golf": []
};
