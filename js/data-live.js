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
 "updated": "2026-12-10T05:17:00-05:00",
 "scores": {
  "date": "2026-12-09",
  "asOf": "2026-12-10T05:17:00-05:00",
  "items": [
   {
    "league": "Champions League",
    "away": "Real Madrid",
    "awayScore": 4,
    "home": "Arsenal",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-real-madrid",
     "soc-arsenal"
    ],
    "note": "Kylian Mbappe scored twice, Yan Diomande and Jude Bellingham also scored, and Real Madrid are the first team into the last 16. Viktor Gyokeres scored for Arsenal.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401915367"
   },
   {
    "league": "Champions League",
    "away": "Porto",
    "awayScore": 2,
    "home": "Liverpool",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-porto",
     "soc-liverpool"
    ],
    "note": "Florian Wirtz put Liverpool ahead before Porto scored twice in the last eight minutes.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/soccer/mbappe-double-helps-real-madrid-beat-arsenal-seal-last-16-place-2026-12-09/"
   },
   {
    "league": "Champions League",
    "away": "Inter Milan",
    "awayScore": 1,
    "home": "Borussia Dortmund",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-inter-milan",
     "soc-borussia-dortmund"
    ],
    "note": "Maximilian Beier scored Dortmund's stoppage-time winner, per BBC Sport.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cw808jljdgp2t"
   },
   {
    "league": "Champions League",
    "away": "PSV",
    "awayScore": 1,
    "home": "Atletico Madrid",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-psv",
     "soc-atl-tico-madrid"
    ],
    "note": "Atletico went ahead on a first-half penalty by Alex Grimaldo and PSV equalized through Pepi late on.",
    "source": "Gazzetta dello Sport",
    "url": "https://www.gazzetta.it/en/football/champions-league/09-12-2026/champions-league-arsenal-2-4-real-madrid-psv-1-1-atletico-madrid-liverpool-1-2-porto.shtml"
   },
   {
    "league": "NHL",
    "away": "Detroit Red Wings",
    "awayScore": 1,
    "home": "New Jersey Devils",
    "homeScore": 7,
    "status": "Final",
    "teams": [
     "nhl-detroit-red-wings",
     "nhl-new-jersey-devils"
    ],
    "note": "Hischier hat trick; ninth straight Devils win.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/detroit-red-wings-new-jersey-devils-game-recap-december-9-2026"
   },
   {
    "league": "NHL",
    "away": "Toronto Maple Leafs",
    "awayScore": 0,
    "home": "Dallas Stars",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-toronto-maple-leafs",
     "nhl-dallas-stars"
    ],
    "note": "Oettinger 30 saves for his sixth shutout.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/toronto-maple-leafs-dallas-stars-game-recap-december-9-2026"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 3,
    "home": "Los Angeles Kings",
    "homeScore": 6,
    "status": "Final",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-los-angeles-kings"
    ],
    "note": "Byfield and Laferriere scored twice each.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/san-jose-sharks-los-angeles-kings-game-recap-december-9-2026"
   },
   {
    "league": "NCAAB",
    "away": "Michigan State",
    "awayScore": 76,
    "home": "Maryland",
    "homeScore": 66,
    "status": "Final",
    "teams": [
     "college-michigan-state"
    ],
    "note": "Jeremy Fears Jr. scored 23.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/college-basketball/gametracker/recap/NCAAB_20261209_MICHST@MD/"
   },
   {
    "league": "NCAAB",
    "away": "Utah State",
    "awayScore": 95,
    "home": "BYU",
    "homeScore": 82,
    "status": "Final",
    "teams": [
     "college-byu"
    ],
    "note": "Mason Falslev had 25, 13 and 8.",
    "source": "ESPN",
    "url": "https://www.espn.com/mens-college-basketball/recap/_/gameId/401921743"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 9",
   "sport": "NHL",
   "title": "Nico Hischier scores a hat trick as the Devils beat Detroit 7-1 for their ninth straight win",
   "teams": [
    "nhl-new-jersey-devils",
    "nhl-detroit-red-wings"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/detroit-red-wings-new-jersey-devils-game-recap-december-9-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 9",
   "sport": "NHL",
   "title": "Jake Oettinger makes 30 saves for his NHL-leading sixth shutout as Dallas blanks Toronto 3-0",
   "teams": [
    "nhl-dallas-stars",
    "nhl-toronto-maple-leafs"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/toronto-maple-leafs-dallas-stars-game-recap-december-9-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 9",
   "sport": "NHL",
   "title": "Kings beat the Sharks 6-3; Celebrini and Ivar Stenberg extend point streaks to eight games",
   "teams": [
    "nhl-los-angeles-kings",
    "nhl-san-jose-sharks"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/san-jose-sharks-los-angeles-kings-game-recap-december-9-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 9",
   "sport": "College",
   "title": "Jeremy Fears Jr. scores 23 as No. 4 Michigan State wins 76-66 at Maryland",
   "teams": [
    "college-michigan-state"
   ],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/college-basketball/gametracker/recap/NCAAB_20261209_MICHST@MD/",
   "cardAngle": ""
  },
  {
   "when": "Dec 9",
   "sport": "College",
   "title": "No. 25 Utah State makes 16 straight shots and beats No. 19 BYU 95-82 for its first win in Provo since 2004",
   "teams": [
    "college-byu"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/mens-college-basketball/recap/_/gameId/401921743",
   "cardAngle": ""
  },
  {
   "when": "Dec 9",
   "sport": "Soccer",
   "title": "Mbappe scores twice as Real Madrid win 4-2 at Arsenal and clinch a Champions League last-16 bye",
   "teams": [
    "soc-real-madrid",
    "soc-arsenal"
   ],
   "source": "NBC Sports",
   "url": "https://www.nbcsports.com/soccer/live/arsenal-vs-real-madrid-live-updates-score-goals-highlights-stats-champions-league-2026-27-december-9",
   "cardAngle": ""
  },
  {
   "when": "Dec 9",
   "sport": "Soccer",
   "title": "Porto score twice late to stun Liverpool 2-1 at Anfield; Beier wins it for Dortmund in stoppage time",
   "teams": [
    "soc-liverpool",
    "soc-porto",
    "soc-borussia-dortmund"
   ],
   "source": "AFP",
   "url": "https://www.afp.com/en/porto-fight-back-stun-liverpool-champions-league",
   "cardAngle": ""
  },
  {
   "when": "Dec 9",
   "sport": "NFL",
   "title": "Patriots rule out Drake Maye again; Tommy DeVito starts Thursday night against the Vikings",
   "teams": [
    "nfl-new-england-patriots"
   ],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/fantasy/football/news/patriots-drake-maye-return-to-game-action-not-imminent/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
