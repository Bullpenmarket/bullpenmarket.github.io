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
 "updated": "2026-12-07T05:12:00-05:00",
 "scores": {
  "date": "2026-12-06",
  "asOf": "2026-12-07T05:12:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Houston Texans",
    "awayScore": 10,
    "home": "Pittsburgh Steelers",
    "homeScore": 13,
    "status": "Final",
    "teams": [
     "nfl-houston-texans",
     "nfl-pittsburgh-steelers"
    ],
    "note": "Sunday Night Football. Boswell won it as time ran out; Pittsburgh leads the AFC North.",
    "source": "The Athletic",
    "url": "https://www.nytimes.com/athletic/7842905/2026/12/06/texans-steelers-nfl-week-13-score-result-takeaways"
   },
   {
    "league": "NBA",
    "away": "Sacramento Kings",
    "awayScore": 102,
    "home": "Denver Nuggets",
    "homeScore": 115,
    "status": "Final",
    "teams": [
     "nba-sacramento-kings",
     "nba-denver-nuggets"
    ],
    "note": "Jokic had a 30-point triple-double, his 204th.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401937102"
   },
   {
    "league": "NBA",
    "away": "Los Angeles Lakers",
    "awayScore": 117,
    "home": "Oklahoma City Thunder",
    "homeScore": 113,
    "status": "Final",
    "teams": [
     "nba-los-angeles-lakers",
     "nba-oklahoma-city-thunder"
    ],
    "note": "Luka 27, Reaves 26 with 12 in the fourth.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401937101"
   },
   {
    "league": "NBA",
    "away": "LA Clippers",
    "awayScore": 104,
    "home": "Minnesota Timberwolves",
    "homeScore": 105,
    "status": "Final",
    "teams": [
     "nba-la-clippers",
     "nba-minnesota-timberwolves"
    ],
    "note": "Kuminga's dunk with 6.4 seconds left won it.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401937100"
   },
   {
    "league": "NBA",
    "away": "Phoenix Suns",
    "awayScore": 110,
    "home": "Houston Rockets",
    "homeScore": 121,
    "status": "Final",
    "teams": [
     "nba-phoenix-suns",
     "nba-houston-rockets"
    ],
    "note": "Sengun scored 35; Houston is 13-1 at home.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401937096"
   },
   {
    "league": "NBA",
    "away": "Washington Wizards",
    "awayScore": 115,
    "home": "New York Knicks",
    "homeScore": 112,
    "status": "Final",
    "teams": [
     "nba-washington-wizards",
     "nba-new-york-knicks"
    ],
    "note": "Anthony Davis had 37 and 16. The Knicks have lost five straight.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401937099"
   },
   {
    "league": "NBA",
    "away": "Milwaukee Bucks",
    "awayScore": 109,
    "home": "Utah Jazz",
    "homeScore": 136,
    "status": "Final",
    "teams": [
     "nba-milwaukee-bucks",
     "nba-utah-jazz"
    ],
    "note": "Ace Bailey 23, rookie Darryn Peterson 21.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401937097"
   },
   {
    "league": "NBA",
    "away": "Orlando Magic",
    "awayScore": 118,
    "home": "Cleveland Cavaliers",
    "homeScore": 105,
    "status": "Final",
    "teams": [
     "nba-orlando-magic",
     "nba-cleveland-cavaliers"
    ],
    "note": "Franz Wagner scored 21 of his 37 in the fourth.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401937098"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 4,
    "home": "Chicago Blackhawks",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-chicago-blackhawks"
    ],
    "note": "Draisaitl had a goal and two assists; McDavid had two assists.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/edmonton-oilers-chicago-blackhawks-game-recap-december-6-2026"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 2,
    "home": "Pittsburgh Penguins",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-pittsburgh-penguins"
    ],
    "note": "Crosby scored twice, including the OT winner. Celebrini had two assists.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/san-jose-sharks-pittsburgh-penguins-game-recap-december-6-2026"
   },
   {
    "league": "NFL",
    "away": "Buffalo Bills",
    "awayScore": 24,
    "home": "New England Patriots",
    "homeScore": 26,
    "status": "Final",
    "teams": [
     "nfl-buffalo-bills",
     "nfl-new-england-patriots"
    ],
    "note": "The Patriots stopped Josh Allen on fourth-and-goal late. DeVito threw two TDs.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873105"
   },
   {
    "league": "La Liga",
    "away": "Real Madrid",
    "awayScore": 1,
    "home": "Athletic Club",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-real-madrid",
     "soc-athletic-club"
    ],
    "note": "Ten-man Real got a Huijsen equalizer and trail Barcelona by eight.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/report/_/gameId/401882785"
   },
   {
    "league": "MLS",
    "away": "San Jose Earthquakes",
    "awayScore": 2,
    "home": "Vancouver Whitecaps",
    "homeScore": 4,
    "status": "Final",
    "teams": [],
    "note": "West semifinal. Thomas Muller scored twice.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401937447/san-jose-earthquakes-vancouver-whitecaps"
   },
   {
    "league": "NFL",
    "away": "Washington Commanders",
    "awayScore": 20,
    "home": "Tennessee Titans",
    "homeScore": 27,
    "status": "Final",
    "teams": [
     "nfl-washington-commanders",
     "nfl-tennessee-titans"
    ],
    "note": "Cam Ward hit rookie Carnell Tate for an 83-yard touchdown on the opening play, and Tennessee snapped a five-game losing streak.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap?gameId=401873102"
   },
   {
    "league": "NFL",
    "away": "Los Angeles Chargers",
    "awayScore": 12,
    "home": "Tampa Bay Buccaneers",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-los-angeles-chargers",
     "nfl-tampa-bay-buccaneers"
    ],
    "note": "Baker Mayfield threw a touchdown and ran for another as Tampa Bay ended a three-game skid; Justin Herbert threw two interceptions.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873101"
   },
   {
    "league": "NFL",
    "away": "San Francisco 49ers",
    "awayScore": 33,
    "home": "New York Giants",
    "homeScore": 23,
    "status": "Final",
    "teams": [
     "nfl-san-francisco-49ers",
     "nfl-new-york-giants"
    ],
    "note": "Brock Purdy threw four touchdown passes as the 49ers improved to 11-1.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873095"
   },
   {
    "league": "NFL",
    "away": "Green Bay Packers",
    "awayScore": 33,
    "home": "New Orleans Saints",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-green-bay-packers",
     "nfl-new-orleans-saints"
    ],
    "note": "Jordan Love threw for 344 yards and three touchdowns, including a 57-yarder to Christian Watson.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873099"
   },
   {
    "league": "NFL",
    "away": "Detroit Lions",
    "awayScore": 20,
    "home": "Atlanta Falcons",
    "homeScore": 12,
    "status": "Final",
    "teams": [
     "nfl-detroit-lions",
     "nfl-atlanta-falcons"
    ],
    "note": "Jahmyr Gibbs scored a rushing touchdown and caught five passes for 91 yards, but he and tackle Penei Sewell both left the game injured, per Reuters.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873098"
   },
   {
    "league": "NFL",
    "away": "Jacksonville Jaguars",
    "awayScore": 9,
    "home": "Chicago Bears",
    "homeScore": 27,
    "status": "Final",
    "teams": [
     "nfl-jacksonville-jaguars",
     "nfl-chicago-bears"
    ],
    "note": "Caleb Williams threw three touchdown passes in the rain for Chicago's seventh straight win; Trevor Lawrence was intercepted three times.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873100"
   },
   {
    "league": "NFL",
    "away": "Cincinnati Bengals",
    "awayScore": 10,
    "home": "Cleveland Browns",
    "homeScore": 27,
    "status": "Final",
    "teams": [
     "nfl-cincinnati-bengals",
     "nfl-cleveland-browns"
    ],
    "note": "Shedeur Sanders threw two touchdown passes and ran for 75 yards in his first start since Deshaun Watson's season-ending injury, and the Browns sacked Joe Burrow five times.",
    "source": "AP",
    "url": "https://apnews.com/article/bengals-browns-score-416c46a009d2695983938c04dbf2ebcc"
   },
   {
    "league": "Premier League",
    "away": "Arsenal",
    "awayScore": 1,
    "home": "Tottenham Hotspur",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-arsenal",
     "soc-tottenham-hotspur"
    ],
    "note": "Mohammed Kudus gave Spurs the lead with a volley before Gabriel's header equalized, leaving Arsenal four points clear at the top.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/c820qgwwkp40t"
   }
  ]
 },
 "items": [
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
  },
  {
   "when": "Dec 6",
   "sport": "NHL",
   "title": "Sidney Crosby scores twice, including the OT winner, as the Penguins beat Celebrini's Sharks 3-2",
   "teams": [
    "nhl-pittsburgh-penguins",
    "nhl-san-jose-sharks"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/san-jose-sharks-pittsburgh-penguins-game-recap-december-6-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 6",
   "sport": "Soccer",
   "title": "Ten-man Real Madrid draw 1-1 at Athletic Club and sit eight points behind Barcelona",
   "teams": [
    "soc-real-madrid",
    "soc-athletic-club",
    "soc-barcelona"
   ],
   "source": "ESPN",
   "url": "https://global.espn.com/football/report/_/gameId/401882785",
   "cardAngle": ""
  }
 ],
 "golf": []
};
