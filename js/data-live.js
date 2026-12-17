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
 "updated": "2026-12-17T05:17:00-05:00",
 "scores": {
  "date": "2026-12-16",
  "asOf": "2026-12-17T05:17:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "Los Angeles Lakers",
    "awayScore": 121,
    "home": "Minnesota Timberwolves",
    "homeScore": 118,
    "status": "Final",
    "teams": [
     "nba-los-angeles-lakers",
     "nba-minnesota-timberwolves"
    ],
    "note": "Doncic 42 (31 in the 1st); Reaves 35 and 10.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401910129/lakers-timberwolves"
   },
   {
    "league": "NBA",
    "away": "Dallas Mavericks",
    "awayScore": 124,
    "home": "Brooklyn Nets",
    "homeScore": 118,
    "status": "Final",
    "teams": [
     "nba-dallas-mavericks",
     "nba-brooklyn-nets"
    ],
    "note": "Flagg 35 and a career-high 13 assists.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910122"
   },
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 106,
    "home": "Toronto Raptors",
    "homeScore": 93,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-toronto-raptors"
    ],
    "note": "Wembanyama 26, 16 and 8 blocks.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910123"
   },
   {
    "league": "NBA",
    "away": "Washington Wizards",
    "awayScore": 114,
    "home": "Boston Celtics",
    "homeScore": 119,
    "status": "Final",
    "teams": [
     "nba-washington-wizards",
     "nba-boston-celtics"
    ],
    "note": "Tatum 36; Davis 31 and 19.",
    "source": "GMA News",
    "url": "https://www.gmanetwork.com/news/sports/basketball/1012937/nba-scores-today-lakers-vs-wolves-celtics-vs-wizards-and-other-games/story/?just_in"
   },
   {
    "league": "NBA",
    "away": "Phoenix Suns",
    "awayScore": 120,
    "home": "Detroit Pistons",
    "homeScore": 108,
    "status": "Final",
    "teams": [
     "nba-phoenix-suns",
     "nba-detroit-pistons"
    ],
    "note": "",
    "source": "Fox Sports",
    "url": "https://www.foxsports.com/nba/schedule?date=2026-12-16"
   },
   {
    "league": "NBA",
    "away": "Cleveland Cavaliers",
    "awayScore": 130,
    "home": "Orlando Magic",
    "homeScore": 112,
    "status": "Final",
    "teams": [
     "nba-cleveland-cavaliers",
     "nba-orlando-magic"
    ],
    "note": "",
    "source": "Fox Sports",
    "url": "https://www.foxsports.com/nba/schedule?date=2026-12-16"
   },
   {
    "league": "NBA",
    "away": "New York Knicks",
    "awayScore": 114,
    "home": "New Orleans Pelicans",
    "homeScore": 113,
    "status": "Final",
    "teams": [
     "nba-new-york-knicks",
     "nba-new-orleans-pelicans"
    ],
    "note": "",
    "source": "Fox Sports",
    "url": "https://www.foxsports.com/nba/schedule?date=2026-12-16"
   },
   {
    "league": "NBA",
    "away": "Sacramento Kings",
    "awayScore": 102,
    "home": "Oklahoma City Thunder",
    "homeScore": 113,
    "status": "Final",
    "teams": [
     "nba-sacramento-kings",
     "nba-oklahoma-city-thunder"
    ],
    "note": "",
    "source": "Fox Sports",
    "url": "https://www.foxsports.com/nba/schedule?date=2026-12-16"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 4,
    "home": "Vegas Golden Knights",
    "homeScore": 3,
    "status": "Final/SO",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-vegas-golden-knights"
    ],
    "note": "Celebrini and Stenberg score in the shootout.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/san-jose-sharks-vegas-golden-knights-game-recap-december-16-2026"
   },
   {
    "league": "NHL",
    "away": "New York Rangers",
    "awayScore": 2,
    "home": "Philadelphia Flyers",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-new-york-rangers",
     "nhl-philadelphia-flyers"
    ],
    "note": "Michkov scores; Lafreniere twice for NYR.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/new-york-rangers-philadelphia-flyers-game-recap-december-16-2026"
   },
   {
    "league": "NHL",
    "away": "New York Islanders",
    "awayScore": 3,
    "home": "Colorado Avalanche",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-new-york-islanders",
     "nhl-colorado-avalanche"
    ],
    "note": "Roy hat trick; Makar 3 assists in game 500.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap?gameId=401892943"
   },
   {
    "league": "NHL",
    "away": "Vancouver Canucks",
    "awayScore": 2,
    "home": "Anaheim Ducks",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-vancouver-canucks",
     "nhl-anaheim-ducks"
    ],
    "note": "Gauthier's NHL-leading 29th.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/vancouver-canucks-anaheim-ducks-game-recap-december-16-2026"
   },
   {
    "league": "Soccer",
    "away": "Bournemouth",
    "awayScore": 2,
    "home": "Liverpool",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "soc-liverpool",
     "soc-bournemouth"
    ],
    "note": "Munoz twice. Carabao Cup QF.",
    "source": "The Guardian",
    "url": "https://www.theguardian.com/football/2026/dec/16/liverpool-bournemouth-carabao-cup-quarter-final-match-report"
   },
   {
    "league": "Soccer",
    "away": "Sunderland",
    "awayScore": 0,
    "home": "Crystal Palace",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-crystal-palace",
     "soc-sunderland"
    ],
    "note": "Timber 42'. Carabao Cup QF.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401932163/sunderland-crystal-palace"
   },
   {
    "league": "Soccer",
    "away": "Paris Saint-Germain",
    "awayScore": 2,
    "home": "Mamelodi Sundowns",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-paris-saint-germain"
    ],
    "note": "Ferran Torres, Ndjantou. Intercontinental Cup final.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401931554"
   },
   {
    "league": "Soccer",
    "away": "Fiorentina",
    "awayScore": 1,
    "home": "Napoli",
    "homeScore": 1,
    "status": "Final/PK",
    "teams": [
     "soc-napoli",
     "soc-fiorentina"
    ],
    "note": "Fiorentina win on penalties. Coppa Italia.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401912251/fiorentina-napoli"
   },
   {
    "league": "Soccer",
    "away": "Atletico Madrid",
    "awayScore": 5,
    "home": "Arosa",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-atl-tico-madrid"
    ],
    "note": "Ortiz scores four. Copa del Rey.",
    "source": "BBC",
    "url": "https://www.bbc.com/sport/football/live/cqz0k5lpgn73t"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 16",
   "sport": "NBA",
   "title": "Doncic returns with 42, including 31 in the first quarter, as the Lakers win",
   "teams": [
    "nba-los-angeles-lakers",
    "nba-minnesota-timberwolves"
   ],
   "source": "AP",
   "url": "https://www.cbsnews.com/losangeles/news/lakers-hold-off-timberwolves-121-118-with-luka-doncics-42-points-and-tough-late-defense/",
   "cardAngle": ""
  },
  {
   "when": "Dec 16",
   "sport": "NBA",
   "title": "Flagg scores 35 with a career-high 13 assists in Dallas' win at Brooklyn",
   "teams": [
    "nba-dallas-mavericks",
    "nba-brooklyn-nets"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910122",
   "cardAngle": ""
  },
  {
   "when": "Dec 16",
   "sport": "NBA",
   "title": "Wembanyama has 26, 16 and 8 blocks as the Spurs win a sixth straight",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-toronto-raptors"
   ],
   "source": "AP",
   "url": "https://www.goskagit.com/sports/ap/wembanyama-scores-26-torontos-barnes-leaves-with-right-leg-injury-as-spurs-beat-raptors-106/article_bf52f935-0dae-5a6b-82be-a18c1f6de8bc.html",
   "cardAngle": ""
  },
  {
   "when": "Dec 16",
   "sport": "NHL",
   "title": "Celebrini and Stenberg set an NHL first with matching 11-game point streaks",
   "teams": [
    "nhl-san-jose-sharks",
    "nhl-vegas-golden-knights"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/san-jose-sharks-vegas-golden-knights-game-recap-december-16-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 16",
   "sport": "NHL",
   "title": "Gauthier scores his NHL-leading 29th as Anaheim beats Vancouver",
   "teams": [
    "nhl-anaheim-ducks",
    "nhl-vancouver-canucks"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/vancouver-canucks-anaheim-ducks-game-recap-december-16-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 16",
   "sport": "Golf",
   "title": "Team Scheffler beats Team McIlroy 8-2 in the Golf Channel Games",
   "teams": [
    "golf-scottie-scheffler",
    "golf-rory-mcilroy"
   ],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/pga-tour/live/2026-optum-golf-channel-games-live-updates-highlights-and-scoring-from-team-scheffler-and-team-mcilroy",
   "cardAngle": ""
  }
 ],
 "golf": []
};
