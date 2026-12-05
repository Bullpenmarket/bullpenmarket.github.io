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
 "updated": "2026-12-05T05:15:00-05:00",
 "scores": {
  "date": "2026-12-04",
  "asOf": "2026-12-05T05:15:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 129,
    "home": "Dallas Mavericks",
    "homeScore": 122,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-dallas-mavericks"
    ],
    "note": "Wembanyama had 40 and Harper 31. Flagg scored 38 for Dallas. NBA Cup quarterfinal.",
    "source": "Reuters",
    "url": "https://www.reuters.com/sports/basketball/spurs-take-down-mavericks-advance-nba-cup-semifinals--flm-2026-12-05/"
   },
   {
    "league": "College",
    "away": "Texas Tech",
    "awayScore": 33,
    "home": "Utah",
    "homeScore": 34,
    "status": "Final",
    "teams": [
     "college-texas-tech",
     "college-utah"
    ],
    "note": "Big 12 title. Dampier threw the winning TD with 3 seconds left; Utah is 13-0.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/recap/_/gameId/401869533"
   },
   {
    "league": "NHL",
    "away": "Seattle Kraken",
    "awayScore": 4,
    "home": "Anaheim Ducks",
    "homeScore": 7,
    "status": "Final",
    "teams": [
     "nhl-seattle-kraken",
     "nhl-anaheim-ducks"
    ],
    "note": "Cutter Gauthier scored his 25th goal, two behind Draisaitl for the NHL lead.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap?gameId=401892858"
   },
   {
    "league": "NHL",
    "away": "Buffalo Sabres",
    "awayScore": 6,
    "home": "Vancouver Canucks",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-buffalo-sabres",
     "nhl-vancouver-canucks"
    ],
    "note": "Zach Benson had two goals and two assists.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/buffalo-sabres-vancouver-canucks-game-recap-december-4-2026"
   },
   {
    "league": "NBA",
    "away": "Philadelphia 76ers",
    "awayScore": 98,
    "home": "Atlanta Hawks",
    "homeScore": 107,
    "status": "Final",
    "teams": [
     "nba-philadelphia-76ers",
     "nba-atlanta-hawks"
    ],
    "note": "Aaron Wiggins scored all 18 of his points in the fourth. LeBron had a season-high 28.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401909450"
   },
   {
    "league": "College",
    "away": "No. 16 UConn",
    "awayScore": 68,
    "home": "No. 4 Illinois",
    "homeScore": 90,
    "status": "Final",
    "teams": [
     "college-uconn"
    ],
    "note": "Andrej Stojakovic and Stefan Vaaks scored 19 each.",
    "source": "ESPN",
    "url": "https://www.espn.com/mens-college-basketball/recap?gameId=401913532"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 3,
    "home": "New York Islanders",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-new-york-islanders"
    ],
    "note": "Macklin Celebrini scored in his fifth straight game.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/san-jose-sharks-new-york-islanders-game-recap-december-4-2026"
   },
   {
    "league": "NHL",
    "away": "Chicago Blackhawks",
    "awayScore": 0,
    "home": "St. Louis Blues",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-chicago-blackhawks",
     "nhl-st-louis-blues"
    ],
    "note": "Jimmy Snuggerud had two goals and an assist; Joel Hofer made 19 saves.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap/_/gameId/401892856"
   },
   {
    "league": "Serie A",
    "away": "Roma",
    "awayScore": 0,
    "home": "Bologna",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-roma",
     "soc-bologna"
    ],
    "note": "Pobega scored and Skorupski saved a penalty, ending Roma's unbeaten start.",
    "source": "Goal",
    "url": "https://www.goal.com/en/news/bologna-beat-roma-pobega-scores-winner-as-skorupski-saves-malen-penalty/blt7c88f38f9402ced4"
   },
   {
    "league": "Ligue 1",
    "away": "Toulouse",
    "awayScore": 0,
    "home": "Paris Saint-Germain",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-paris-saint-germain"
    ],
    "note": "PSG's 10th straight league win; they lead by nine points.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401876378/paris-saint-germain-toulouse"
   },
   {
    "league": "Bundesliga",
    "away": "Paderborn",
    "awayScore": 0,
    "home": "Bayern Munich",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-bayern-munich"
    ],
    "note": "Michael Olise scored early; Bayern go top for now.",
    "source": "FOX Sports",
    "url": "https://www.foxsports.com/soccer/bundesliga-bayern-munich-vs-sc-paderborn-dec-04-2026-game-boxscore-912645"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 4",
   "sport": "NBA",
   "title": "Wembanyama scores 40 and Harper 31 as the Spurs beat Flagg's Mavericks 129-122 to reach the NBA Cup semifinals",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-dallas-mavericks"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/basketball/spurs-take-down-mavericks-advance-nba-cup-semifinals--flm-2026-12-05/",
   "cardAngle": "Flagg scored 38 in the loss."
  },
  {
   "when": "Dec 4",
   "sport": "College",
   "title": "Utah wins the Big 12 on a touchdown with 3 seconds left, rallying from 19 down to beat Texas Tech 34-33 and stay unbeaten",
   "teams": [
    "college-utah",
    "college-texas-tech"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/college-football/recap/_/gameId/401869533",
   "cardAngle": "Devon Dampier set a Big 12 title game record with 495 total yards."
  },
  {
   "when": "Dec 4",
   "sport": "NBA",
   "title": "Hawks beat the 76ers 107-98 in the NBA Cup quarterfinals behind Aaron Wiggins' 18-point fourth quarter",
   "teams": [
    "nba-atlanta-hawks",
    "nba-philadelphia-76ers"
   ],
   "source": "AP",
   "url": "https://apnews.com/bedcb16920714e777e236a118dcd373e",
   "cardAngle": "LeBron James scored a season-high 28 in the loss."
  },
  {
   "when": "Dec 4",
   "sport": "NFL",
   "title": "NFL and NFLPA open an independent review of how Jalen Hurts' blood clots were handled",
   "teams": [
    "nfl-philadelphia-eagles"
   ],
   "source": "Yahoo Sports",
   "url": "https://ca.sports.yahoo.com/news/live/nfl-news-injury-updates-week-13-163138734.html",
   "cardAngle": "Hurts remains on injured reserve with no return date."
  },
  {
   "when": "Dec 4",
   "sport": "Golf",
   "title": "Scheffler leads the Hero World Challenge by one; Tiger Woods shoots 75 and is last",
   "teams": [
    "golf-scottie-scheffler",
    "golf-tiger-woods"
   ],
   "source": "PGATour.com",
   "url": "https://www.pgatour.com/article/news/daily-wrapup/2026/12/04/round-2-hero-world-challenge-albany-golf-club-tiger-woods-leaderboard-wrapup",
   "cardAngle": "Woods tees off Round 3 at 11:11 AM ET."
  },
  {
   "when": "Dec 4",
   "sport": "NHL",
   "title": "Celebrini scores in a fifth straight game as the Sharks beat the Islanders 3-2",
   "teams": [
    "nhl-san-jose-sharks",
    "nhl-new-york-islanders"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/san-jose-sharks-new-york-islanders-game-recap-december-4-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 4",
   "sport": "MLB",
   "title": "Trump says he would step into the MLB lockout \"at the right point,\" but for now the sides should \"fight\"",
   "teams": [],
   "source": "Reuters",
   "url": "https://www.newsobserver.com/sports/article318395124.html",
   "cardAngle": ""
  }
 ],
 "golf": []
};
