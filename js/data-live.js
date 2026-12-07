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
 "updated": "2026-12-07T18:15:00-05:00",
 "scores": {
  "date": "2026-12-07",
  "asOf": "2026-12-07T18:15:00-05:00",
  "items": [
   {
    "league": "NHL",
    "away": "Colorado Avalanche",
    "awayScore": 2,
    "home": "New York Islanders",
    "homeScore": 1,
    "status": "Final/SO",
    "teams": [
     "nhl-colorado-avalanche",
     "nhl-new-york-islanders"
    ],
    "note": "Goalie Ilya Nabokov stopped 27 shots in his NHL debut and Cale Makar scored the shootout winner as Colorado won its eighth straight.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap/_/gameId/401892877"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 7",
   "sport": "NFL",
   "title": "Chargers fire offensive coordinator Mike McDaniel after 12 games and a 1-11 start, with Shane Day expected to take over play-calling",
   "teams": [
    "nfl-los-angeles-chargers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/mike-mcdaniel-chargers-fired-9976d3f7e3c60d2ffd28a74badc74e2d",
   "cardAngle": "A new play-caller could change how Justin Herbert and the Chargers receivers are used the rest of the season."
  },
  {
   "when": "Dec 7",
   "sport": "NBA",
   "title": "Pelicans trade Dejounte Murray to the Suns for Jalen Green, and the Kings fire coach Doug Christie after a 2-19 start",
   "teams": [
    "nba-phoenix-suns",
    "nba-new-orleans-pelicans",
    "nba-sacramento-kings"
   ],
   "source": "NBC Sports",
   "url": "https://www.nbcsports.com/nba/news/2026-27-nba-news-injury-updates-dec-7-dejounte-murray-traded-coach-doug-christie-fired",
   "cardAngle": "Green moves to New Orleans and Murray to Phoenix, so both players get new roles worth watching."
  },
  {
   "when": "Dec 7",
   "sport": "Market",
   "title": "A 2005 Japanese Gold Star Espeon PSA 10 sells at Goldin for nearly two million, the sixth Pokemon item over a million there in about a week",
   "teams": [],
   "source": "CollectiblesNews",
   "url": "https://collectiblesnews.com/2026/12/07/rare-pokemon-gold-star-espeon-card-sells-for-1-952-million-at-goldin/",
   "cardAngle": "The top of the Pokemon market keeps setting records."
  },
  {
   "when": "Dec 6",
   "sport": "NFL",
   "title": "Boswell's walk-off field goal gives the Steelers a 13-10 win over the Texans and first place in the AFC North",
   "teams": [
    "nfl-pittsburgh-steelers",
    "nfl-houston-texans"
   ],
   "source": "The Athletic",
   "url": "https://www.nytimes.com/athletic/7842905/2026/12/06/texans-steelers-nfl-week-13-score-result-takeaways",
   "cardAngle": "Houston fell to 5-7."
  },
  {
   "when": "Dec 6",
   "sport": "NFL",
   "title": "Patriots stuff Josh Allen at the 1 late and upset the Bills 26-24 behind Tommy DeVito",
   "teams": [
    "nfl-new-england-patriots",
    "nfl-buffalo-bills"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap/_/gameId/401873105",
   "cardAngle": "New England did it without Drake Maye."
  },
  {
   "when": "Dec 6",
   "sport": "College",
   "title": "Playoff bracket set: Georgia, Utah, Notre Dame and Wake Forest get byes; Texas hosts Boise State",
   "teams": [
    "college-georgia",
    "college-utah",
    "college-notre-dame",
    "college-texas"
   ],
   "source": "The Athletic",
   "url": "https://www.nytimes.com/athletic/7840530/2026/12/06/college-football-playoff-bracket-seeds-schedule/",
   "cardAngle": "Heisman finalists are named tonight on ESPN."
  },
  {
   "when": "Dec 6",
   "sport": "NBA",
   "title": "Luka scores 27 and Reaves 26 as the Lakers win 117-113 at Oklahoma City",
   "teams": [
    "nba-los-angeles-lakers",
    "nba-oklahoma-city-thunder"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/game/_/gameId/401937101",
   "cardAngle": ""
  },
  {
   "when": "Dec 6",
   "sport": "Golf",
   "title": "Scottie Scheffler shoots 64 to win the Hero World Challenge for a third time",
   "teams": [
    "golf-scottie-scheffler",
    "golf-pga-tour"
   ],
   "source": "Hero World Challenge",
   "url": "https://heroworldchallenge.com/news/scheffler-outduels-young-for-third-victory-at-hero-world-challenge/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
