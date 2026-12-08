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
 "updated": "2026-12-08T18:15:00-05:00",
 "scores": {
  "date": "2026-12-08",
  "asOf": "2026-12-08T18:15:00-05:00",
  "items": [
   {
    "league": "Champions League",
    "away": "Manchester City",
    "awayScore": 1,
    "home": "Barcelona",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-manchester-city",
     "soc-barcelona"
    ],
    "note": "Fermin Lopez and Raphinha scored for Barcelona, and Erling Haaland equalized for City in the 73rd minute before Raphinha's winner.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cm4gn4ex71v4t"
   },
   {
    "league": "Champions League",
    "away": "Slavia Prague",
    "awayScore": 5,
    "home": "Bayern Munich",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-bayern-munich"
    ],
    "note": "Slavia won at the Allianz Arena after trailing in the fifth minute, their first Champions League win since 2007.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cm1dvkzg93vqt"
   },
   {
    "league": "Champions League",
    "away": "Paris Saint-Germain",
    "awayScore": 1,
    "home": "Aston Villa",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-paris-saint-germain",
     "soc-aston-villa"
    ],
    "note": "PSG pulled level late after Villa led at the break, in a rematch of August's Super Cup.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401915286/paris-saint-germain-aston-villa"
   },
   {
    "league": "Champions League",
    "away": "RB Leipzig",
    "awayScore": 1,
    "home": "Manchester United",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-rb-leipzig",
     "soc-manchester-united"
    ],
    "note": "Mason Mount scored first for United, but Leipzig equalized and United's knockout hopes remain in doubt, per ESPN.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401915371"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 8",
   "sport": "Soccer",
   "title": "Slavia Prague stun Bayern Munich 5-3 in Munich for their first Champions League win in 19 years",
   "teams": [
    "soc-bayern-munich"
   ],
   "source": "BBC Sport",
   "url": "https://www.bbc.com/sport/football/live/cm1dvkzg93vqt",
   "cardAngle": ""
  },
  {
   "when": "Dec 8",
   "sport": "Soccer",
   "title": "Raphinha scores his 26th goal of the season as Barcelona beat Manchester City 2-1 and top the Champions League table",
   "teams": [
    "soc-barcelona",
    "soc-manchester-city"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/soccer/report/_/gameId/401915285",
   "cardAngle": "Raphinha's form may keep collector attention on Barcelona forwards; nothing here implies a price move."
  },
  {
   "when": "Dec 7",
   "sport": "NBA",
   "title": "Stephen Curry scores 47 with nine 3-pointers in his return from a nine-game absence as the Warriors win 120-119 in New Orleans",
   "teams": [
    "nba-golden-state-warriors",
    "nba-new-orleans-pelicans"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401937106",
   "cardAngle": "He had been out with a torn oblique."
  },
  {
   "when": "Dec 7",
   "sport": "NFL",
   "title": "Seahawks force three Dak Prescott turnovers and rout the Cowboys 36-10 on Monday Night Football",
   "teams": [
    "nfl-seattle-seahawks",
    "nfl-dallas-cowboys"
   ],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/nfl/gametracker/recap/NFL_20261207_DAL@SEA/",
   "cardAngle": "Charbonnet ran for 111 yards and two TDs."
  },
  {
   "when": "Dec 7",
   "sport": "NBA",
   "title": "Scottie Barnes scores a career-high 54 to tie the Raptors record in a win over Charlotte",
   "teams": [
    "nba-toronto-raptors",
    "nba-charlotte-hornets"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401937104",
   "cardAngle": ""
  },
  {
   "when": "Dec 7",
   "sport": "NFL",
   "title": "Chargers fire offensive coordinator Mike McDaniel after a 1-11 start",
   "teams": [
    "nfl-los-angeles-chargers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/mike-mcdaniel-chargers-fired-9976d3f7e3c60d2ffd28a74badc74e2d",
   "cardAngle": ""
  }
 ],
 "golf": []
};
