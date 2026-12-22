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
 "updated": "2026-12-22T05:17:00-05:00",
 "scores": {
  "date": "2026-12-21",
  "asOf": "2026-12-22T05:17:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "New England Patriots",
    "awayScore": 23,
    "home": "Kansas City Chiefs",
    "homeScore": 20,
    "status": "Final",
    "teams": [
     "nfl-new-england-patriots",
     "nfl-kansas-city-chiefs"
    ],
    "note": "DeVito TD with 8 seconds left.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap?gameId=401873139"
   },
   {
    "league": "NBA",
    "away": "Indiana Pacers",
    "awayScore": 108,
    "home": "Los Angeles Lakers",
    "homeScore": 109,
    "status": "Final",
    "teams": [
     "nba-indiana-pacers",
     "nba-los-angeles-lakers"
    ],
    "note": "Doncic 39.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nba/schedule/20261221/"
   },
   {
    "league": "NBA",
    "away": "Milwaukee Bucks",
    "awayScore": 103,
    "home": "San Antonio Spurs",
    "homeScore": 118,
    "status": "Final",
    "teams": [
     "nba-milwaukee-bucks",
     "nba-san-antonio-spurs"
    ],
    "note": "Harper 30, Castle 25.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910166"
   },
   {
    "league": "NBA",
    "away": "Denver Nuggets",
    "awayScore": 126,
    "home": "LA Clippers",
    "homeScore": 88,
    "status": "Final",
    "teams": [
     "nba-denver-nuggets",
     "nba-la-clippers"
    ],
    "note": "Hachimura 23.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910168"
   },
   {
    "league": "NBA",
    "away": "Phoenix Suns",
    "awayScore": 119,
    "home": "Minnesota Timberwolves",
    "homeScore": 113,
    "status": "Final",
    "teams": [
     "nba-phoenix-suns",
     "nba-minnesota-timberwolves"
    ],
    "note": "Booker 40.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910164"
   },
   {
    "league": "NBA",
    "away": "New York Knicks",
    "awayScore": 100,
    "home": "Cleveland Cavaliers",
    "homeScore": 107,
    "status": "Final",
    "teams": [
     "nba-new-york-knicks",
     "nba-cleveland-cavaliers"
    ],
    "note": "Merrill 26; Towns 22.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910160"
   },
   {
    "league": "NBA",
    "away": "Chicago Bulls",
    "awayScore": 122,
    "home": "Miami Heat",
    "homeScore": 128,
    "status": "Final",
    "teams": [
     "nba-chicago-bulls",
     "nba-miami-heat"
    ],
    "note": "Thompson passes 3,000 threes.",
    "source": "Fresno Bee",
    "url": "https://www.fresnobee.com/sports/nba/article318677891.html"
   },
   {
    "league": "NBA",
    "away": "Sacramento Kings",
    "awayScore": 103,
    "home": "Orlando Magic",
    "homeScore": 136,
    "status": "Final",
    "teams": [
     "nba-sacramento-kings",
     "nba-orlando-magic"
    ],
    "note": "Bane 30.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nba/schedule/20261221/"
   },
   {
    "league": "NBA",
    "away": "Philadelphia 76ers",
    "awayScore": 96,
    "home": "Charlotte Hornets",
    "homeScore": 107,
    "status": "Final",
    "teams": [
     "nba-philadelphia-76ers",
     "nba-charlotte-hornets"
    ],
    "note": "G. Allen 22.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nba/schedule/20261221/"
   },
   {
    "league": "NBA",
    "away": "Portland Trail Blazers",
    "awayScore": 95,
    "home": "Brooklyn Nets",
    "homeScore": 112,
    "status": "Final",
    "teams": [
     "nba-portland-trail-blazers",
     "nba-brooklyn-nets"
    ],
    "note": "Demin 19.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nba/schedule/20261221/"
   },
   {
    "league": "NBA",
    "away": "Memphis Grizzlies",
    "awayScore": 102,
    "home": "New Orleans Pelicans",
    "homeScore": 90,
    "status": "Final",
    "teams": [
     "nba-memphis-grizzlies",
     "nba-new-orleans-pelicans"
    ],
    "note": "Coward 18.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nba/schedule/20261221/"
   },
   {
    "league": "NHL",
    "away": "Carolina Hurricanes",
    "awayScore": 1,
    "home": "Vegas Golden Knights",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "nhl-carolina-hurricanes",
     "nhl-vegas-golden-knights"
    ],
    "note": "Marner 2G; Hill 34 saves.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/carolina-hurricanes-vegas-golden-knights-game-recap-december-21-2026"
   },
   {
    "league": "NHL",
    "away": "Washington Capitals",
    "awayScore": 3,
    "home": "Toronto Maple Leafs",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "nhl-washington-capitals",
     "nhl-toronto-maple-leafs"
    ],
    "note": "Thompson 24 saves.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/washington-capitals-toronto-maple-leafs-game-recap-december-21-2026"
   },
   {
    "league": "NHL",
    "away": "St. Louis Blues",
    "awayScore": 7,
    "home": "Florida Panthers",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-st-louis-blues",
     "nhl-florida-panthers"
    ],
    "note": "Thomas reaches 500 points.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/blues/news/topic/gameday/st-louis-blues-florida-panthers-game-recap-december-21-2026-x6769"
   },
   {
    "league": "NHL",
    "away": "Columbus Blue Jackets",
    "awayScore": 4,
    "home": "Philadelphia Flyers",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-columbus-blue-jackets",
     "nhl-philadelphia-flyers"
    ],
    "note": "Fantilli OT winner.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/schedule/2026-12-21"
   },
   {
    "league": "NHL",
    "away": "Utah Mammoth",
    "awayScore": 1,
    "home": "Vancouver Canucks",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "nhl-utah-mammoth",
     "nhl-vancouver-canucks"
    ],
    "note": "Boeser winner.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/schedule/2026-12-21"
   },
   {
    "league": "Soccer",
    "away": "Aston Villa",
    "awayScore": 2,
    "home": "Chelsea",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-aston-villa",
     "soc-chelsea"
    ],
    "note": "Alysson twice; Villa down to 10.",
    "source": "Premier League",
    "url": "https://www.premierleague.com/en/news/4803232/chelsea-0-2-aston-villa"
   },
   {
    "league": "Soccer",
    "away": "Real Betis",
    "awayScore": 1,
    "home": "Athletic Club",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-real-betis",
     "soc-athletic-club"
    ],
    "note": "Comeback win at San Mames.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401882765/real-betis-athletic-club"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 21",
   "sport": "NFL",
   "title": "Tommy DeVito rallies the Patriots past the Chiefs 23-20",
   "teams": [
    "nfl-new-england-patriots",
    "nfl-kansas-city-chiefs"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap?gameId=401873139",
   "cardAngle": ""
  },
  {
   "when": "Dec 21",
   "sport": "NBA",
   "title": "Doncic scores 39 as the Lakers edge the Pacers",
   "teams": [
    "nba-los-angeles-lakers",
    "nba-indiana-pacers"
   ],
   "source": "Orange County Register",
   "url": "https://www.ocregister.com/2026/12/21/luka-doncic-powers-lakers-past-pacers-in-competitive-stamina-showcase/",
   "cardAngle": ""
  },
  {
   "when": "Dec 21",
   "sport": "NBA",
   "title": "Dylan Harper scores 30 as the Spurs win without Wembanyama",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-milwaukee-bucks"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401910166",
   "cardAngle": ""
  },
  {
   "when": "Dec 21",
   "sport": "NHL",
   "title": "Marner scores twice as Vegas beats Carolina",
   "teams": [
    "nhl-vegas-golden-knights",
    "nhl-carolina-hurricanes"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/carolina-hurricanes-vegas-golden-knights-game-recap-december-21-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 21",
   "sport": "NBA",
   "title": "Hachimura scores 23 against his old team as Denver routs the Clippers",
   "teams": [
    "nba-denver-nuggets",
    "nba-la-clippers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910168",
   "cardAngle": ""
  },
  {
   "when": "Dec 21",
   "sport": "NBA",
   "title": "Booker scores 40 for a fifth straight Suns win",
   "teams": [
    "nba-phoenix-suns",
    "nba-minnesota-timberwolves"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910164",
   "cardAngle": ""
  },
  {
   "when": "Dec 21",
   "sport": "Soccer",
   "title": "Ten-man Aston Villa win 2-0 at Chelsea",
   "teams": [
    "soc-aston-villa",
    "soc-chelsea"
   ],
   "source": "Premier League",
   "url": "https://www.premierleague.com/en/news/4803232/chelsea-0-2-aston-villa",
   "cardAngle": ""
  }
 ],
 "golf": []
};
