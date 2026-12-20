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
 "updated": "2026-12-20T05:17:00-05:00",
 "scores": {
  "date": "2026-12-19",
  "asOf": "2026-12-20T05:17:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Chicago Bears",
    "awayScore": 28,
    "home": "Buffalo Bills",
    "homeScore": 34,
    "status": "Final",
    "teams": [
     "nfl-chicago-bears",
     "nfl-buffalo-bills"
    ],
    "note": "Allen 4 TD; Bills clinch AFC East.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap?gameId=401873126"
   },
   {
    "league": "NFL",
    "away": "Seattle Seahawks",
    "awayScore": 25,
    "home": "Philadelphia Eagles",
    "homeScore": 17,
    "status": "Final",
    "teams": [
     "nfl-seattle-seahawks",
     "nfl-philadelphia-eagles"
    ],
    "note": "Darnold 2 TD; Milton hurt.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873125"
   },
   {
    "league": "College",
    "away": "Iowa",
    "awayScore": 25,
    "home": "Tennessee",
    "homeScore": 24,
    "status": "Final",
    "teams": [],
    "note": "CFP first round.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/game/_/gameId/401874296/iowa-tennessee"
   },
   {
    "league": "College",
    "away": "Boise State",
    "awayScore": 18,
    "home": "Texas",
    "homeScore": 44,
    "status": "Final",
    "teams": [],
    "note": "Manning 3 TD to Wingo.",
    "source": "AP",
    "url": "https://apnews.com/article/boise-state-texas-football-score-25c2bb38336acdc2bcd573ca5bbee86f"
   },
   {
    "league": "College",
    "away": "Texas Tech",
    "awayScore": 33,
    "home": "Miami",
    "homeScore": 35,
    "status": "Final/2OT",
    "teams": [],
    "note": "Mensah wins it in 2OT.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/recap/_/gameId/401874298"
   },
   {
    "league": "NBA",
    "away": "Chicago Bulls",
    "awayScore": 107,
    "home": "Dallas Mavericks",
    "homeScore": 128,
    "status": "Final",
    "teams": [
     "nba-chicago-bulls",
     "nba-dallas-mavericks"
    ],
    "note": "Flagg 48.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910147"
   },
   {
    "league": "NBA",
    "away": "Los Angeles Lakers",
    "awayScore": 114,
    "home": "Denver Nuggets",
    "homeScore": 106,
    "status": "Final",
    "teams": [
     "nba-los-angeles-lakers",
     "nba-denver-nuggets"
    ],
    "note": "Reaves 27; Doncic out.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910148"
   },
   {
    "league": "NBA",
    "away": "Orlando Magic",
    "awayScore": 91,
    "home": "Atlanta Hawks",
    "homeScore": 99,
    "status": "Final",
    "teams": [
     "nba-orlando-magic",
     "nba-atlanta-hawks"
    ],
    "note": "Alexander-Walker 24.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910146"
   },
   {
    "league": "NBA",
    "away": "Portland Trail Blazers",
    "awayScore": 119,
    "home": "Charlotte Hornets",
    "homeScore": 108,
    "status": "Final/OT",
    "teams": [
     "nba-portland-trail-blazers",
     "nba-charlotte-hornets"
    ],
    "note": "Overtime.",
    "source": "ESPN",
    "url": "https://www.espn.com.co/basquetbol/nba/resultados/_/fecha/20261219"
   },
   {
    "league": "NHL",
    "away": "Utah Mammoth",
    "awayScore": 2,
    "home": "Edmonton Oilers",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-utah-mammoth",
     "nhl-edmonton-oilers"
    ],
    "note": "McDavid OT winner, point 1,300.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/utah-mammoth-edmonton-oilers-game-recap-december-19-2026"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 2,
    "home": "Vancouver Canucks",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-vancouver-canucks"
    ],
    "note": "Celebrini streak at 12.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/san-jose-sharks-vancouver-canucks-game-recap-december-19-2026"
   },
   {
    "league": "NHL",
    "away": "Tampa Bay Lightning",
    "awayScore": 5,
    "home": "Toronto Maple Leafs",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-tampa-bay-lightning",
     "nhl-toronto-maple-leafs"
    ],
    "note": "Hedman 2G.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/tampa-bay-lightning-toronto-maple-leafs-game-recap-december-19-2026"
   },
   {
    "league": "NHL",
    "away": "Boston Bruins",
    "awayScore": 2,
    "home": "New Jersey Devils",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-boston-bruins",
     "nhl-new-jersey-devils"
    ],
    "note": "Gritsyuk 1G 2A.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/boston-bruins-new-jersey-devils-game-recap-december-19-2026"
   },
   {
    "league": "NHL",
    "away": "Dallas Stars",
    "awayScore": 2,
    "home": "Winnipeg Jets",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-dallas-stars",
     "nhl-winnipeg-jets"
    ],
    "note": "Rantanen hurt.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/dallas-stars-winnipeg-jets-game-recap-december-19-2026"
   },
   {
    "league": "NHL",
    "away": "St. Louis Blues",
    "awayScore": 5,
    "home": "Washington Capitals",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-st-louis-blues",
     "nhl-washington-capitals"
    ],
    "note": "Holloway go-ahead goal.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/st-louis-blues-washington-capitals-game-recap-december-19-2026"
   },
   {
    "league": "NHL",
    "away": "Calgary Flames",
    "awayScore": 1,
    "home": "Florida Panthers",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-calgary-flames",
     "nhl-florida-panthers"
    ],
    "note": "Tkachuk 1G 1A in return.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/calgary-flames-florida-panthers-game-recap-december-19-2026"
   },
   {
    "league": "NHL",
    "away": "Los Angeles Kings",
    "awayScore": 5,
    "home": "Columbus Blue Jackets",
    "homeScore": 6,
    "status": "Final/SO",
    "teams": [
     "nhl-los-angeles-kings",
     "nhl-columbus-blue-jackets"
    ],
    "note": "Nichushkin 4A; Laferriere hat trick.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/los-angeles-kings-columbus-blue-jackets-game-recap-december-19-2026"
   },
   {
    "league": "NHL",
    "away": "Montreal Canadiens",
    "awayScore": 4,
    "home": "Minnesota Wild",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-montreal-canadiens",
     "nhl-minnesota-wild"
    ],
    "note": "Larkin in OT.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/montreal-canadiens-minnesota-wild-game-recap-december-19-2026"
   },
   {
    "league": "Soccer",
    "away": "Tottenham",
    "awayScore": 1,
    "home": "Liverpool",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-tottenham-hotspur",
     "soc-liverpool"
    ],
    "note": "Gakpo twice.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401879200/tottenham-hotspur-liverpool"
   },
   {
    "league": "Soccer",
    "away": "Hull City",
    "awayScore": 1,
    "home": "Manchester City",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-hull-city",
     "soc-manchester-city"
    ],
    "note": "Haaland twice.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401879199/hull-city-manchester-city"
   },
   {
    "league": "Soccer",
    "away": "Borussia Dortmund",
    "awayScore": 0,
    "home": "RB Leipzig",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-borussia-dortmund",
     "soc-rb-leipzig"
    ],
    "note": "Leverkusen top at the break.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401884699"
   },
   {
    "league": "Soccer",
    "away": "Juventus",
    "awayScore": 3,
    "home": "Roma",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-juventus",
     "soc-roma"
    ],
    "note": "Kolo Muani, Woltemade, Conceicao.",
    "source": "BBC",
    "url": "https://www.bbc.com/sport/football/live/cv62pkpkyw9zt"
   },
   {
    "league": "Soccer",
    "away": "Como",
    "awayScore": 1,
    "home": "AC Milan",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-como",
     "soc-ac-milan"
    ],
    "note": "Pulisic; Nico Paz.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401875044/como-ac-milan"
   },
   {
    "league": "Soccer",
    "away": "Real Sociedad",
    "awayScore": 0,
    "home": "Barcelona",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-barcelona"
    ],
    "note": "Raphinha twice; Cancelo.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401882762"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 19",
   "sport": "NBA",
   "title": "Cooper Flagg scores a season-high 48 as Dallas beats Chicago",
   "teams": [
    "nba-dallas-mavericks",
    "nba-chicago-bulls"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401910147",
   "cardAngle": ""
  },
  {
   "when": "Dec 19",
   "sport": "NHL",
   "title": "McDavid wins it in OT for his 1,300th career point",
   "teams": [
    "nhl-edmonton-oilers",
    "nhl-utah-mammoth"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/utah-mammoth-edmonton-oilers-game-recap-december-19-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 19",
   "sport": "NFL",
   "title": "Bills beat the Bears 34-28 and clinch the AFC East",
   "teams": [
    "nfl-buffalo-bills",
    "nfl-chicago-bears"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap?gameId=401873126",
   "cardAngle": ""
  },
  {
   "when": "Dec 19",
   "sport": "College",
   "title": "Miami rallies past Texas Tech in double overtime",
   "teams": [],
   "source": "ESPN",
   "url": "https://www.espn.com/college-football/story/_/id/50835070/mensah-miami-complete-comeback-stun-texas-tech-2ot",
   "cardAngle": ""
  },
  {
   "when": "Dec 19",
   "sport": "Soccer",
   "title": "Raphinha double sends 10-man Barcelona 11 points clear",
   "teams": [
    "soc-barcelona"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/soccer/raphinha-double-helps-10-man-barca-beat-sociedad-go-11-points-clear-2026-12-19/",
   "cardAngle": ""
  },
  {
   "when": "Dec 19",
   "sport": "NHL",
   "title": "Rantanen doubtful for today after leaving with a hand injury",
   "teams": [
    "nhl-dallas-stars"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/nhl-status-report-news-and-notes-december-19-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 20",
   "sport": "Golf",
   "title": "Final-round tee times for the PNC Championship",
   "teams": [
    "golf-pga-tour"
   ],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/pga-tour/news/pnc-championship-2026-final-round-tee-times-how-to-watch-sunday-scramble",
   "cardAngle": ""
  }
 ],
 "golf": []
};
