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
 "updated": "2026-12-30T05:18:00-05:00",
 "scores": {
  "date": "2026-12-29",
  "asOf": "2026-12-30T05:18:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "Miami Heat",
    "awayScore": 99,
    "home": "Dallas Mavericks",
    "homeScore": 115,
    "status": "Final",
    "teams": [
     "nba-miami-heat",
     "nba-dallas-mavericks"
    ],
    "note": "Flagg 39-11-10 triple-double.",
    "source": "AP",
    "url": "https://apnews.com/d87d2af444f38992130befa3b4eea48d"
   },
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 123,
    "home": "Memphis Grizzlies",
    "homeScore": 104,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-memphis-grizzlies"
    ],
    "note": "Wembanyama 25 points, 7 blocks.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910215"
   },
   {
    "league": "NBA",
    "away": "Milwaukee Bucks",
    "awayScore": 104,
    "home": "Oklahoma City Thunder",
    "homeScore": 116,
    "status": "Final",
    "teams": [
     "nba-milwaukee-bucks",
     "nba-oklahoma-city-thunder"
    ],
    "note": "Gilgeous-Alexander 40 in return.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910216"
   },
   {
    "league": "NBA",
    "away": "Houston Rockets",
    "awayScore": 113,
    "home": "Los Angeles Lakers",
    "homeScore": 131,
    "status": "Final",
    "teams": [
     "nba-houston-rockets",
     "nba-los-angeles-lakers"
    ],
    "note": "Doncic 40 and 10 in return.",
    "source": "AP",
    "url": "https://apnews.com/ed2bcc2d63638a6062bdde81e87f45b9"
   },
   {
    "league": "NBA",
    "away": "Philadelphia 76ers",
    "awayScore": 128,
    "home": "Sacramento Kings",
    "homeScore": 85,
    "status": "Final",
    "teams": [
     "nba-philadelphia-76ers",
     "nba-sacramento-kings"
    ],
    "note": "LeBron triple-double.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910218"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 1,
    "home": "Calgary Flames",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-calgary-flames"
    ],
    "note": "Celebrini streak hits 16.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/sharks/news/san-jose-sharks-calgary-flames-game-recap-december-29-2026-x4078"
   },
   {
    "league": "NHL",
    "away": "Toronto Maple Leafs",
    "awayScore": 5,
    "home": "Anaheim Ducks",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-toronto-maple-leafs",
     "nhl-anaheim-ducks"
    ],
    "note": "Cowan 2 goals in Gallant debut.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/toronto-maple-leafs-anaheim-ducks-game-recap-december-29-2026"
   },
   {
    "league": "NHL",
    "away": "Nashville Predators",
    "awayScore": 5,
    "home": "Tampa Bay Lightning",
    "homeScore": 4,
    "status": "Final/SO",
    "teams": [
     "nhl-nashville-predators",
     "nhl-tampa-bay-lightning"
    ],
    "note": "Forsberg 800th point, SO winner.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/nhl/filip-forsbergs-late-heroics-lift-predators-past-lightning-shootout--flm-2026-12-30/"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 29",
   "sport": "NBA",
   "title": "Warriors trade Draymond Green, Porzingis, Moody and a first-round pick to Washington for Anthony Davis",
   "teams": [
    "nba-golden-state-warriors",
    "nba-washington-wizards"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/story/_/id/50911368/sources-anthony-davis-warriors-wiz-get-draymond-green",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NFL",
   "title": "McCarthy has a fractured throwing thumb and is out a few weeks; Winston starts at Dallas",
   "teams": [
    "nfl-new-york-giants"
   ],
   "source": "Giants.com",
   "url": "https://www.giants.com/news/jj-mccarthy-thumb-injury-update-status-jameis-winston-dallas-cowboys-week-17",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NBA",
   "title": "Flagg posts 39 points in a triple-double as the Mavericks beat Giannis and the Heat",
   "teams": [
    "nba-miami-heat",
    "nba-dallas-mavericks"
   ],
   "source": "AP",
   "url": "https://apnews.com/d87d2af444f38992130befa3b4eea48d",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NBA",
   "title": "Doncic scores 40 in his return as the Lakers beat the Rockets 131-113",
   "teams": [
    "nba-houston-rockets",
    "nba-los-angeles-lakers"
   ],
   "source": "AP",
   "url": "https://apnews.com/ed2bcc2d63638a6062bdde81e87f45b9",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NBA",
   "title": "Wembanyama returns with 25 points and seven blocks; Spurs win a sixth straight",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-memphis-grizzlies"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910215",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NHL",
   "title": "Celebrini runs his point streak to 16 as the Flames end the Sharks’ win streak",
   "teams": [
    "nhl-san-jose-sharks",
    "nhl-calgary-flames"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/sharks/news/san-jose-sharks-calgary-flames-game-recap-december-29-2026-x4078",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "NHL",
   "title": "Cowan scores twice as the Maple Leafs win Gallant’s debut 5-2 at Anaheim",
   "teams": [
    "nhl-toronto-maple-leafs",
    "nhl-anaheim-ducks"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/toronto-maple-leafs-anaheim-ducks-game-recap-december-29-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 29",
   "sport": "Golf",
   "title": "DeChambeau settles his LIV Golf bankruptcy claim and is free to join any tour",
   "teams": [
    "golf-bryson-dechambeau",
    "golf-liv-golf"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/golf/story/_/id/50910924/bryson-dechambeau-reaches-bankruptcy-settlement-liv-golf",
   "cardAngle": ""
  }
 ],
 "golf": []
};
