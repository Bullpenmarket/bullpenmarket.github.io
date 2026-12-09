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
 "updated": "2026-12-09T18:20:00-05:00",
 "scores": {
  "date": "2026-12-09",
  "asOf": "2026-12-09T18:20:00-05:00",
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
   }
  ]
 },
 "items": [
  {
   "when": "Dec 9",
   "sport": "NFL",
   "title": "The NFL suspends free-agent receiver Tyreek Hill for the rest of the 2026 season, playoffs included, under its personal conduct policy",
   "teams": [],
   "source": "NBC Sports",
   "url": "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/nfl-suspends-tyreek-hill-for-the-rest-of-the-2026-season?cid=nbcnews",
   "cardAngle": "Hill has not signed with a team, so collectors may watch where he lands next year."
  },
  {
   "when": "Dec 9",
   "sport": "Soccer",
   "title": "Kylian Mbappe scores twice as Real Madrid beat Arsenal 4-2 and become the first team into the Champions League last 16",
   "teams": [
    "soc-real-madrid",
    "soc-arsenal"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/soccer/mbappe-double-helps-real-madrid-beat-arsenal-seal-last-16-place-2026-12-09/",
   "cardAngle": "Mbappe, Bellingham and Yan Diomande all scored, which may keep Real Madrid names in collectors' sights."
  },
  {
   "when": "Dec 9",
   "sport": "Soccer",
   "title": "Porto score twice late to beat Liverpool 2-1 at Anfield, leaving the English champions outside the top eight",
   "teams": [
    "soc-liverpool",
    "soc-porto"
   ],
   "source": "AP via FOX Sports",
   "url": "https://www.foxsports.com/articles/soccer/champions-league-real-madrid-beats-arsenal-in-sixgoal-thriller-liverpool-shocked-by-porto",
   "cardAngle": ""
  },
  {
   "when": "Dec 9",
   "sport": "NBA",
   "title": "Celtics and Spurs reach the NBA Cup final on Friday after Tatum scores 33 and Wembanyama scores 35; Spurs guard Dylan Harper left with an ankle injury",
   "teams": [
    "nba-boston-celtics",
    "nba-san-antonio-spurs"
   ],
   "source": "NBA.com",
   "url": "https://www.nba.com/news/starting-5-december-9-2026",
   "cardAngle": "A Tatum-Wembanyama final may bring extra attention to both stars."
  },
  {
   "when": "Dec 9",
   "sport": "MLB",
   "title": "MLB and the players' union plan to resume labor talks Thursday for the first time since the lockout began",
   "teams": [],
   "source": "AP via NBC Sports",
   "url": "https://www.nbcsports.com/mlb/news/major-league-baseball-and-union-to-resume-labor-talks-on-thursday-for-first-time-since-lockout",
   "cardAngle": "Free agent signings and trades remain frozen during the lockout, so offseason moves that often draw collector attention are on hold."
  },
  {
   "when": "Dec 9",
   "sport": "NFL",
   "title": "Falcons put quarterback Michael Penix Jr. on injured reserve with a shoulder injury and the Texans place running back David Montgomery on IR",
   "teams": [
    "nfl-atlanta-falcons",
    "nfl-houston-texans"
   ],
   "source": "NFL.com",
   "url": "https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-wednesday-dec-9",
   "cardAngle": ""
  },
  {
   "when": "Dec 8",
   "sport": "NHL",
   "title": "Connor McDavid becomes the fastest to 70 points since Mario Lemieux as the Oilers win 5-1 at Minnesota",
   "teams": [
    "nhl-edmonton-oilers",
    "nhl-minnesota-wild"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/edmonton-oilers-minnesota-wild-game-recap-december-8-2026",
   "cardAngle": ""
  }
 ],
 "golf": []
};
