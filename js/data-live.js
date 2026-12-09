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
 "updated": "2026-12-09T05:11:00-05:00",
 "scores": {
  "date": "2026-12-08",
  "asOf": "2026-12-09T05:11:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 109,
    "home": "Memphis Grizzlies",
    "homeScore": 91,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-memphis-grizzlies"
    ],
    "note": "NBA Cup semifinal. Wembanyama had 35 and 14.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401937080"
   },
   {
    "league": "NBA",
    "away": "Boston Celtics",
    "awayScore": 111,
    "home": "Atlanta Hawks",
    "homeScore": 97,
    "status": "Final",
    "teams": [
     "nba-boston-celtics",
     "nba-atlanta-hawks"
    ],
    "note": "NBA Cup semifinal. Tatum scored 33 with seven 3s.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401937079/celtics-hawks"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 5,
    "home": "Minnesota Wild",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-minnesota-wild"
    ],
    "note": "McDavid reached 70 points in 33 games; fifth straight Oilers win.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/edmonton-oilers-minnesota-wild-game-recap-december-8-2026"
   },
   {
    "league": "NHL",
    "away": "Seattle Kraken",
    "awayScore": 4,
    "home": "San Jose Sharks",
    "homeScore": 5,
    "status": "Final/OT",
    "teams": [
     "nhl-seattle-kraken",
     "nhl-san-jose-sharks"
    ],
    "note": "Will Smith won it in OT; Celebrini had three assists.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/seattle-kraken-san-jose-sharks-game-recap-december-8-2026"
   },
   {
    "league": "NHL",
    "away": "Colorado Avalanche",
    "awayScore": 2,
    "home": "St. Louis Blues",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-colorado-avalanche",
     "nhl-st-louis-blues"
    ],
    "note": "Snuggerud scored twice; Colorado's eight-game streak ended.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/colorado-avalanche-st-louis-blues-game-recap-december-8-2026"
   },
   {
    "league": "NHL",
    "away": "Chicago Blackhawks",
    "awayScore": 3,
    "home": "Pittsburgh Penguins",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-chicago-blackhawks",
     "nhl-pittsburgh-penguins"
    ],
    "note": "Rookie Atley Calvert scored his first two NHL goals.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/chicago-blackhawks-pittsburgh-penguins-game-recap-december-8-2026"
   },
   {
    "league": "NCAAB",
    "away": "Alabama",
    "awayScore": 78,
    "home": "Houston",
    "homeScore": 84,
    "status": "Final",
    "teams": [
     "college-alabama"
    ],
    "note": "Jimmy V Classic. Dedan Thomas Jr. scored all 26 after halftime; Houston is 11-0.",
    "source": "AP",
    "url": "https://apnews.com/article/houston-alabama-basketball-score-jimmy-v-classic-d6352ce11e39d4b6c76a9d6cf42a8208"
   },
   {
    "league": "NCAAB",
    "away": "Georgia",
    "awayScore": 63,
    "home": "Duke",
    "homeScore": 74,
    "status": "Final",
    "teams": [
     "college-georgia",
     "college-duke"
    ],
    "note": "Jimmy V Classic. Freshman Joaquim Boumtje Boumtje had 21 and 11.",
    "source": "AP",
    "url": "https://apnews.com/article/duke-georgia-basketball-score-jimmy-v-classic-389ced05347bb2101616ea79e820583f"
   },
   {
    "league": "Champions League",
    "away": "Club Brugge",
    "awayScore": 1,
    "home": "Napoli",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-napoli"
    ],
    "note": "Hojlund scored, and De Bruyne won it from the spot.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/soccer/news/champions-league-matchday-6-tuesday-scores-barca-down-man-city-bayern-munich-upset-man-united-draw-more/live/"
   },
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
   "sport": "NBA",
   "title": "Wembanyama scores 35, with 20 in the first quarter, as the Spurs beat Memphis 109-91 to reach the NBA Cup final",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-memphis-grizzlies"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401937080",
   "cardAngle": "Dylan Harper left with a rolled ankle."
  },
  {
   "when": "Dec 8",
   "sport": "NBA",
   "title": "Jayson Tatum scores 33 as the Celtics beat the Hawks 111-97 and set up a Friday final against San Antonio",
   "teams": [
    "nba-boston-celtics",
    "nba-atlanta-hawks"
   ],
   "source": "NBC Boston",
   "url": "https://www.nbcboston.com/nba/boston-celtics/live-updates-hawks-highlights-score-nba-cup/4061288/",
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
  },
  {
   "when": "Dec 8",
   "sport": "NHL",
   "title": "Celebrini has three assists as the Sharks rally from 3-0 down to beat the Kraken 5-4 in overtime",
   "teams": [
    "nhl-san-jose-sharks",
    "nhl-seattle-kraken"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/seattle-kraken-san-jose-sharks-game-recap-december-8-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 8",
   "sport": "College",
   "title": "No. 1 Houston beats Alabama 84-78 at Madison Square Garden behind 26 second-half points from Dedan Thomas Jr.",
   "teams": [
    "college-alabama"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/houston-alabama-basketball-score-jimmy-v-classic-d6352ce11e39d4b6c76a9d6cf42a8208",
   "cardAngle": ""
  },
  {
   "when": "Dec 8",
   "sport": "NFL",
   "title": "Seahawks sign Joe Mixon to the practice squad after rookie Jadarian Price tears his ACL",
   "teams": [
    "nfl-seattle-seahawks"
   ],
   "source": "ESPN",
   "url": "https://global.espn.com/nfl/story/_/id/50727080/seahawks-signing-veteran-joe-mixon-practice-squad",
   "cardAngle": ""
  },
  {
   "when": "Dec 8",
   "sport": "WNBA",
   "title": "Indiana Fever hire Orlando Magic executive Becky Bonner as general manager",
   "teams": [
    "wnba-indiana-fever"
   ],
   "source": "USA Today",
   "url": "https://www.knoxnews.com/story/sports/wnba/2026/12/08/becky-bonner-indiana-fever-hire-gm-orlando-magic/93148495007/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
