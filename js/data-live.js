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
 "updated": "2026-12-21T05:18:00-05:00",
 "scores": {
  "date": "2026-12-20",
  "asOf": "2026-12-21T05:18:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Detroit Lions",
    "awayScore": 27,
    "home": "Minnesota Vikings",
    "homeScore": 24,
    "status": "Final",
    "teams": [
     "nfl-detroit-lions",
     "nfl-minnesota-vikings"
    ],
    "note": "Reed pick-six; 7 sacks.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873138"
   },
   {
    "league": "NFL",
    "away": "Cincinnati Bengals",
    "awayScore": 20,
    "home": "Carolina Panthers",
    "homeScore": 45,
    "status": "Final",
    "teams": [
     "nfl-cincinnati-bengals",
     "nfl-carolina-panthers"
    ],
    "note": "Young 4 TD; NFC South clinched.",
    "source": "AP",
    "url": "https://apnews.com/article/bengals-panthers-score-b4527e25dd24966ac96e44641d1d4adb"
   },
   {
    "league": "NFL",
    "away": "Jacksonville Jaguars",
    "awayScore": 16,
    "home": "Houston Texans",
    "homeScore": 10,
    "status": "Final",
    "teams": [
     "nfl-jacksonville-jaguars",
     "nfl-houston-texans"
    ],
    "note": "AFC South clinched.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "Miami Dolphins",
    "awayScore": 7,
    "home": "Green Bay Packers",
    "homeScore": 28,
    "status": "Final",
    "teams": [
     "nfl-miami-dolphins",
     "nfl-green-bay-packers"
    ],
    "note": "Green Bay win.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "Cleveland Browns",
    "awayScore": 13,
    "home": "New York Giants",
    "homeScore": 21,
    "status": "Final",
    "teams": [
     "nfl-cleveland-browns",
     "nfl-new-york-giants"
    ],
    "note": "Sanders 3 turnovers.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/story/_/id/50842523/qb-shedeur-sanders-takes-blame-browns-loss-giants-3-turnovers"
   },
   {
    "league": "NFL",
    "away": "Baltimore Ravens",
    "awayScore": 13,
    "home": "Pittsburgh Steelers",
    "homeScore": 13,
    "status": "Final/OT",
    "teams": [
     "nfl-baltimore-ravens",
     "nfl-pittsburgh-steelers"
    ],
    "note": "Tie; Watt 3 sacks.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "New Orleans Saints",
    "awayScore": 32,
    "home": "Tampa Bay Buccaneers",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-new-orleans-saints",
     "nfl-tampa-bay-buccaneers"
    ],
    "note": "Chase Young INT, sack, FF, FR.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "Indianapolis Colts",
    "awayScore": 14,
    "home": "Tennessee Titans",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-indianapolis-colts",
     "nfl-tennessee-titans"
    ],
    "note": "Ward 2 TD.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "Atlanta Falcons",
    "awayScore": 22,
    "home": "Washington Commanders",
    "homeScore": 21,
    "status": "Final",
    "teams": [
     "nfl-atlanta-falcons",
     "nfl-washington-commanders"
    ],
    "note": "One-point win.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "New York Jets",
    "awayScore": 35,
    "home": "Arizona Cardinals",
    "homeScore": 14,
    "status": "Final",
    "teams": [
     "nfl-new-york-jets",
     "nfl-arizona-cardinals"
    ],
    "note": "McBride 100 catches again.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "Dallas Cowboys",
    "awayScore": 23,
    "home": "Los Angeles Rams",
    "homeScore": 30,
    "status": "Final",
    "teams": [
     "nfl-dallas-cowboys",
     "nfl-los-angeles-rams"
    ],
    "note": "Cowboys eliminated.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "Denver Broncos",
    "awayScore": 31,
    "home": "Las Vegas Raiders",
    "homeScore": 30,
    "status": "Final",
    "teams": [
     "nfl-denver-broncos",
     "nfl-las-vegas-raiders"
    ],
    "note": "Nix late TD drive.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-15-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 109,
    "home": "New Orleans Pelicans",
    "homeScore": 96,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-new-orleans-pelicans"
    ],
    "note": "Wembanyama 27 and 12.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910155"
   },
   {
    "league": "NBA",
    "away": "Oklahoma City Thunder",
    "awayScore": 120,
    "home": "Atlanta Hawks",
    "homeScore": 110,
    "status": "Final",
    "teams": [
     "nba-oklahoma-city-thunder",
     "nba-atlanta-hawks"
    ],
    "note": "Gilgeous-Alexander 34.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910154"
   },
   {
    "league": "NBA",
    "away": "Golden State Warriors",
    "awayScore": 116,
    "home": "Milwaukee Bucks",
    "homeScore": 101,
    "status": "Final",
    "teams": [
     "nba-golden-state-warriors",
     "nba-milwaukee-bucks"
    ],
    "note": "Curry 31.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910157"
   },
   {
    "league": "NBA",
    "away": "Sacramento Kings",
    "awayScore": 107,
    "home": "Miami Heat",
    "homeScore": 119,
    "status": "Final",
    "teams": [
     "nba-sacramento-kings",
     "nba-miami-heat"
    ],
    "note": "Giannis 33, 10, 6 blocks.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910153"
   },
   {
    "league": "NBA",
    "away": "Detroit Pistons",
    "awayScore": 115,
    "home": "Boston Celtics",
    "homeScore": 118,
    "status": "Final",
    "teams": [
     "nba-detroit-pistons",
     "nba-boston-celtics"
    ],
    "note": "Ninth straight win.",
    "source": "Flashscore",
    "url": "https://www.flashscore.com/news/nba-recap-december-20-2026/lId5SpJi/"
   },
   {
    "league": "NBA",
    "away": "Phoenix Suns",
    "awayScore": 105,
    "home": "Memphis Grizzlies",
    "homeScore": 96,
    "status": "Final",
    "teams": [
     "nba-phoenix-suns",
     "nba-memphis-grizzlies"
    ],
    "note": "Booker 35.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910151"
   },
   {
    "league": "NBA",
    "away": "Houston Rockets",
    "awayScore": 106,
    "home": "Toronto Raptors",
    "homeScore": 108,
    "status": "Final",
    "teams": [
     "nba-houston-rockets",
     "nba-toronto-raptors"
    ],
    "note": "Murray-Boyles winning FTs.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910150"
   },
   {
    "league": "NBA",
    "away": "Indiana Pacers",
    "awayScore": 132,
    "home": "LA Clippers",
    "homeScore": 124,
    "status": "Final",
    "teams": [
     "nba-indiana-pacers",
     "nba-la-clippers"
    ],
    "note": "Pacers win in LA.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910158"
   },
   {
    "league": "NHL",
    "away": "Anaheim Ducks",
    "awayScore": 2,
    "home": "Edmonton Oilers",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-anaheim-ducks",
     "nhl-edmonton-oilers"
    ],
    "note": "McDavid 1G 1A; streak at 15.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/anaheim-ducks-edmonton-oilers-game-recap-december-20-2026"
   },
   {
    "league": "NHL",
    "away": "New York Rangers",
    "awayScore": 3,
    "home": "New York Islanders",
    "homeScore": 4,
    "status": "Final/OT",
    "teams": [
     "nhl-new-york-rangers",
     "nhl-new-york-islanders"
    ],
    "note": "Schaefer 2G, OT winner.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/new-york-rangers-new-york-islanders-game-recap-december-20-2026"
   },
   {
    "league": "NHL",
    "away": "Seattle Kraken",
    "awayScore": 4,
    "home": "Colorado Avalanche",
    "homeScore": 5,
    "status": "Final/OT",
    "teams": [
     "nhl-seattle-kraken",
     "nhl-colorado-avalanche"
    ],
    "note": "MacKinnon 2G; Kadri OT.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/seattle-kraken-colorado-avalanche-game-recap-december-20-2026"
   },
   {
    "league": "NHL",
    "away": "Ottawa Senators",
    "awayScore": 5,
    "home": "Chicago Blackhawks",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-ottawa-senators",
     "nhl-chicago-blackhawks"
    ],
    "note": "Played in Dusseldorf.",
    "source": "Webpuck",
    "url": "https://webpuck.com/en/news/nhl-recap-december-20-2026-mackinnon-schaefer-benson"
   },
   {
    "league": "NHL",
    "away": "Dallas Stars",
    "awayScore": 5,
    "home": "Winnipeg Jets",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-dallas-stars",
     "nhl-winnipeg-jets"
    ],
    "note": "Benn 2G 1A.",
    "source": "Webpuck",
    "url": "https://webpuck.com/en/news/nhl-recap-december-20-2026-mackinnon-schaefer-benson"
   },
   {
    "league": "NHL",
    "away": "Philadelphia Flyers",
    "awayScore": 4,
    "home": "Boston Bruins",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-philadelphia-flyers",
     "nhl-boston-bruins"
    ],
    "note": "Cates 2G.",
    "source": "Webpuck",
    "url": "https://webpuck.com/en/news/nhl-recap-december-20-2026-mackinnon-schaefer-benson"
   },
   {
    "league": "NHL",
    "away": "Tampa Bay Lightning",
    "awayScore": 1,
    "home": "Detroit Red Wings",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-tampa-bay-lightning",
     "nhl-detroit-red-wings"
    ],
    "note": "Detroit win.",
    "source": "Webpuck",
    "url": "https://webpuck.com/en/news/nhl-recap-december-20-2026-mackinnon-schaefer-benson"
   },
   {
    "league": "NHL",
    "away": "Los Angeles Kings",
    "awayScore": 2,
    "home": "Buffalo Sabres",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-los-angeles-kings",
     "nhl-buffalo-sabres"
    ],
    "note": "Benson 2G 1A.",
    "source": "Webpuck",
    "url": "https://webpuck.com/en/news/nhl-recap-december-20-2026-mackinnon-schaefer-benson"
   },
   {
    "league": "NHL",
    "away": "Nashville Predators",
    "awayScore": 3,
    "home": "New Jersey Devils",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-nashville-predators",
     "nhl-new-jersey-devils"
    ],
    "note": "Road win.",
    "source": "Webpuck",
    "url": "https://webpuck.com/en/news/nhl-recap-december-20-2026-mackinnon-schaefer-benson"
   },
   {
    "league": "Soccer",
    "away": "Manchester United",
    "awayScore": 2,
    "home": "Arsenal",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-manchester-united",
     "soc-arsenal"
    ],
    "note": "Havertz; Fernandes twice.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401879204/manchester-united-arsenal"
   },
   {
    "league": "Soccer",
    "away": "Real Madrid",
    "awayScore": 3,
    "home": "Deportivo",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-real-madrid",
     "soc-deportivo-la-coru-a"
    ],
    "note": "Mbappe twice, Bellingham.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401882763"
   },
   {
    "league": "Soccer",
    "away": "Napoli",
    "awayScore": 2,
    "home": "Atalanta",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-napoli",
     "soc-atalanta"
    ],
    "note": "Kessie pen, Krstovic.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401874777"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 20",
   "sport": "NFL",
   "title": "Lions beat the Vikings on a pick-six to tie the Bears for first",
   "teams": [
    "nfl-detroit-lions",
    "nfl-minnesota-vikings"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap/_/gameId/401873138",
   "cardAngle": ""
  },
  {
   "when": "Dec 20",
   "sport": "NFL",
   "title": "Bryce Young throws 4 TDs as Carolina clinches the NFC South",
   "teams": [
    "nfl-carolina-panthers",
    "nfl-cincinnati-bengals"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/bengals-panthers-score-b4527e25dd24966ac96e44641d1d4adb",
   "cardAngle": ""
  },
  {
   "when": "Dec 20",
   "sport": "NHL",
   "title": "McDavid extends his point streak to 15 games",
   "teams": [
    "nhl-edmonton-oilers",
    "nhl-anaheim-ducks"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/anaheim-ducks-edmonton-oilers-game-recap-december-20-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 20",
   "sport": "NHL",
   "title": "MacKinnon scores twice in his return as Colorado wins in OT",
   "teams": [
    "nhl-colorado-avalanche",
    "nhl-seattle-kraken"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/seattle-kraken-colorado-avalanche-game-recap-december-20-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 20",
   "sport": "Soccer",
   "title": "Mbappe scores twice on his birthday in Real Madrid win",
   "teams": [
    "soc-real-madrid"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/soccer/mbappe-double-helps-real-madrid-close-out-2026-with-win-over-deportivo-2026-12-20/",
   "cardAngle": ""
  },
  {
   "when": "Dec 20",
   "sport": "NBA",
   "title": "Wembanyama has 27 and 12 as the Spurs beat the Pelicans",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-new-orleans-pelicans"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910155",
   "cardAngle": ""
  },
  {
   "when": "Dec 20",
   "sport": "Golf",
   "title": "David and Brady Duval win the PNC Championship",
   "teams": [
    "golf-pga-tour"
   ],
   "source": "Golfweek",
   "url": "https://golfweek.usatoday.com/story/sports/golf/2026/12/20/pnc-championship-leaderboard-round-2-live-updates-tee-times-2026/93246765007/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
