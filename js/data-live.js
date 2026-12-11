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
 "updated": "2026-12-11T05:17:00-05:00",
 "scores": {
  "date": "2026-12-10",
  "asOf": "2026-12-11T05:17:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Minnesota Vikings",
    "awayScore": 10,
    "home": "New England Patriots",
    "homeScore": 9,
    "status": "Final",
    "teams": [
     "nfl-minnesota-vikings",
     "nfl-new-england-patriots"
    ],
    "note": "Jacob Thomas interception with 47 seconds left.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873109"
   },
   {
    "league": "NBA",
    "away": "Denver Nuggets",
    "awayScore": 117,
    "home": "Golden State Warriors",
    "homeScore": 142,
    "status": "Final",
    "teams": [
     "nba-denver-nuggets",
     "nba-golden-state-warriors"
    ],
    "note": "Lendeborg 25; Curry 23 with six 3s.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401937114"
   },
   {
    "league": "NBA",
    "away": "Oklahoma City Thunder",
    "awayScore": 123,
    "home": "Phoenix Suns",
    "homeScore": 104,
    "status": "Final",
    "teams": [
     "nba-oklahoma-city-thunder",
     "nba-phoenix-suns"
    ],
    "note": "SGA and Ajay Mitchell 25 each.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401937113"
   },
   {
    "league": "NBA",
    "away": "Detroit Pistons",
    "awayScore": 110,
    "home": "Philadelphia 76ers",
    "homeScore": 93,
    "status": "Final",
    "teams": [
     "nba-detroit-pistons",
     "nba-philadelphia-76ers"
    ],
    "note": "Daniss Jenkins 20.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401938680"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 3,
    "home": "Buffalo Sabres",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-buffalo-sabres"
    ],
    "note": "McDavid two goals and an assist.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/edmonton-oilers-buffalo-sabres-game-recap-december-10-2026"
   },
   {
    "league": "NHL",
    "away": "Pittsburgh Penguins",
    "awayScore": 0,
    "home": "Florida Panthers",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-pittsburgh-penguins",
     "nhl-florida-panthers"
    ],
    "note": "Markstrom 25 saves.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/pittsburgh-penguins-florida-panthers-game-recap-december-10-2026"
   },
   {
    "league": "NHL",
    "away": "Washington Capitals",
    "awayScore": 6,
    "home": "Seattle Kraken",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-washington-capitals",
     "nhl-seattle-kraken"
    ],
    "note": "Hutson and Jenner two goals each.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/washington-capitals-seattle-kraken-game-recap-december-10-2026"
   },
   {
    "league": "NHL",
    "away": "Vegas Golden Knights",
    "awayScore": 2,
    "home": "Ottawa Senators",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-vegas-golden-knights",
     "nhl-ottawa-senators"
    ],
    "note": "Burakovsky scored the winner.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/vegas-golden-knights-ottawa-senators-game-recap-december-10-2026"
   },
   {
    "league": "Soccer",
    "away": "Sunderland",
    "awayScore": 0,
    "home": "AC Milan",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-sunderland",
     "soc-ac-milan"
    ],
    "note": "Europa League Matchday 6.",
    "source": "UEFA",
    "url": "https://www.uefa.com/uefaeuropaleague/news/02ac-2246bd430f71-2699961b9122-1000--europa-league-matchday-6-highlights-and-round-up-milan-ou/"
   },
   {
    "league": "Soccer",
    "away": "Celtic",
    "awayScore": 3,
    "home": "Omonia",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-celtic"
    ],
    "note": "Hogh penalty in the 89th minute.",
    "source": "Sky Sports",
    "url": "https://www.skysports.com/football/news/13622428/omonia-nicosia-2-3-celtic-kasper-hogh-is-hoops-hero-as-he-ends-goal-drought-to-keep-europa-league-hopes-alive"
   },
   {
    "league": "Soccer",
    "away": "Crystal Palace",
    "awayScore": 2,
    "home": "Jagiellonia",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-crystal-palace"
    ],
    "note": "Europa League Matchday 6.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401915496/crystal-palace-jagiellonia-bialystok"
   },
   {
    "league": "Soccer",
    "away": "Viktoria Plzen",
    "awayScore": 3,
    "home": "Bournemouth",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-bournemouth"
    ],
    "note": "First Bournemouth defeat in the league phase.",
    "source": "UEFA",
    "url": "https://www.uefa.com/uefaeuropaleague/news/02ac-2246bd430f71-2699961b9122-1000--europa-league-matchday-6-highlights-and-round-up-milan-ou/"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 11",
   "sport": "NBA",
   "title": "Nets send Michael Porter Jr. to New Orleans for Trey Murphy III and Jordan Poole in a deal with four picks",
   "teams": [
    "nba-brooklyn-nets",
    "nba-new-orleans-pelicans"
   ],
   "source": "NBA.com",
   "url": "https://www.nba.com/news/nets-pelicans-michael-porter-jr-trey-murphy-trade",
   "cardAngle": ""
  },
  {
   "when": "Dec 10",
   "sport": "NBA",
   "title": "Wembanyama and Dylan Harper listed questionable for the NBA Cup final against Boston",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-boston-celtics"
   ],
   "source": "Yahoo Sports",
   "url": "https://sports.yahoo.com/nba/articles/spurs-stars-wembanyama-harper-questionable-184609490.html",
   "cardAngle": ""
  },
  {
   "when": "Dec 10",
   "sport": "NFL",
   "title": "Vikings beat the Patriots 10-9 after Jacob Thomas intercepts Tommy DeVito with 47 seconds left",
   "teams": [
    "nfl-minnesota-vikings",
    "nfl-new-england-patriots"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap/_/gameId/401873109",
   "cardAngle": ""
  },
  {
   "when": "Dec 10",
   "sport": "NHL",
   "title": "McDavid scores twice as Edmonton wins a sixth straight; he has 20 goals for an 11th straight season",
   "teams": [
    "nhl-edmonton-oilers",
    "nhl-buffalo-sabres"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/edmonton-oilers-buffalo-sabres-game-recap-december-10-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 10",
   "sport": "NHL",
   "title": "Rookie Cole Hutson scores twice and extends his point streak to eight as Washington beats Seattle 6-3",
   "teams": [
    "nhl-washington-capitals",
    "nhl-seattle-kraken"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/washington-capitals-seattle-kraken-game-recap-december-10-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 10",
   "sport": "NBA",
   "title": "Rookie Yaxel Lendeborg scores 25 as the Warriors rout Denver 142-117",
   "teams": [
    "nba-golden-state-warriors",
    "nba-denver-nuggets"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401937114",
   "cardAngle": ""
  },
  {
   "when": "Dec 10",
   "sport": "WNBA",
   "title": "The Liberty hire James Wade as head coach; Stephanie White appears set to stay in Indiana",
   "teams": [
    "wnba-new-york-liberty",
    "wnba-indiana-fever"
   ],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/wnba/news/liberty-james-wade-new-head-coach/",
   "cardAngle": ""
  },
  {
   "when": "Dec 10",
   "sport": "Soccer",
   "title": "Juventus go top of the Europa League; Kasper Hogh wins it late for Celtic in Cyprus",
   "teams": [
    "soc-juventus",
    "soc-celtic"
   ],
   "source": "UEFA",
   "url": "https://www.uefa.com/uefaeuropaleague/news/02ac-2246bd430f71-2699961b9122-1000--europa-league-matchday-6-highlights-and-round-up-milan-ou/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
