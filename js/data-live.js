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
 "updated": "2027-01-02T05:17:00-05:00",
 "scores": {
  "date": "2027-01-01",
  "asOf": "2027-01-02T05:17:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "San Antonio Spurs",
    "awayScore": 120,
    "home": "Washington Wizards",
    "homeScore": 101,
    "status": "Final",
    "teams": [
     "nba-san-antonio-spurs",
     "nba-washington-wizards"
    ],
    "note": "Harper 21 and 12 assists; eighth straight win.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910235"
   },
   {
    "league": "NBA",
    "away": "Boston Celtics",
    "awayScore": 121,
    "home": "Utah Jazz",
    "homeScore": 107,
    "status": "Final",
    "teams": [
     "nba-boston-celtics",
     "nba-utah-jazz"
    ],
    "note": "George 33; 14th straight win.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910240"
   },
   {
    "league": "NBA",
    "away": "Philadelphia 76ers",
    "awayScore": 113,
    "home": "Milwaukee Bucks",
    "homeScore": 101,
    "status": "Final",
    "teams": [
     "nba-philadelphia-76ers",
     "nba-milwaukee-bucks"
    ],
    "note": "Brown 30; LeBron 17-11-11.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910238"
   },
   {
    "league": "NBA",
    "away": "Dallas Mavericks",
    "awayScore": 114,
    "home": "Houston Rockets",
    "homeScore": 104,
    "status": "Final",
    "teams": [
     "nba-dallas-mavericks",
     "nba-houston-rockets"
    ],
    "note": "Aldama 23; sixth straight win.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910239"
   },
   {
    "league": "NBA",
    "away": "Los Angeles Clippers",
    "awayScore": 95,
    "home": "Toronto Raptors",
    "homeScore": 130,
    "status": "Final",
    "teams": [
     "nba-la-clippers",
     "nba-toronto-raptors"
    ],
    "note": "Murray-Boyles 28 and 9 steals.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910237"
   },
   {
    "league": "NHL",
    "away": "Philadelphia Flyers",
    "awayScore": 2,
    "home": "San Jose Sharks",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-philadelphia-flyers",
     "nhl-san-jose-sharks"
    ],
    "note": "Celebrini’s streak ends at 16.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/philadelphia-flyers-san-jose-sharks-game-recap-january-1-2027"
   },
   {
    "league": "NHL",
    "away": "New Jersey Devils",
    "awayScore": 1,
    "home": "Anaheim Ducks",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-new-jersey-devils",
     "nhl-anaheim-ducks"
    ],
    "note": "Luneau winner; Devils lose six straight.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/game/_/gameId/401893044"
   },
   {
    "league": "NHL",
    "away": "Florida Panthers",
    "awayScore": 3,
    "home": "Nashville Predators",
    "homeScore": 4,
    "status": "Final/SO",
    "teams": [
     "nhl-florida-panthers",
     "nhl-nashville-predators"
    ],
    "note": "Annunen 35 saves.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/gamecenter/fla-vs-nsh/2027/01/01/2026020650/summary"
   },
   {
    "league": "NHL",
    "away": "Boston Bruins",
    "awayScore": 2,
    "home": "Chicago Blackhawks",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-boston-bruins",
     "nhl-chicago-blackhawks"
    ],
    "note": "Oliver Moore 2 goals.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/gamecenter/bos-vs-chi/2027/01/01/2026020651/summary"
   },
   {
    "league": "Soccer",
    "away": "Everton",
    "awayScore": 1,
    "home": "Leeds United",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-everton",
     "soc-leeds-united"
    ],
    "note": "Calvert-Lewin scores his 12th.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401879182"
   }
  ]
 },
 "items": [
  {
   "when": "Jan 1",
   "sport": "College",
   "title": "The Rose Bowl is postponed to Saturday at 4 PM ET on ABC because of a persistent storm",
   "teams": [],
   "source": "ESPN",
   "url": "https://www.espn.com/college-football/story/_/id/50939406/persistent-storm-forces-rose-bowl-move-saturday",
   "cardAngle": ""
  },
  {
   "when": "Jan 1",
   "sport": "College",
   "title": "Georgia beats BYU 31-15 in the Peach Bowl",
   "teams": [],
   "source": "ESPN",
   "url": "https://www.espn.com/college-football/game?gameId=401874342",
   "cardAngle": ""
  },
  {
   "when": "Jan 1",
   "sport": "College",
   "title": "CJ Carr throws three TDs as Notre Dame beats Iowa 34-21 in the Cotton Bowl",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/article/notre-dame-iowa-score-cfp-cotton-bowl-1dab4396caedbc4cdf3e19fa20e18b80",
   "cardAngle": ""
  },
  {
   "when": "Jan 1",
   "sport": "NBA",
   "title": "Celtics win 14 straight as Paul George scores 33 in Utah",
   "teams": [
    "nba-boston-celtics",
    "nba-utah-jazz"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401910240",
   "cardAngle": ""
  },
  {
   "when": "Jan 1",
   "sport": "NBA",
   "title": "LeBron James posts a second straight triple-double as the 76ers beat the Bucks",
   "teams": [
    "nba-philadelphia-76ers",
    "nba-milwaukee-bucks"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap?gameId=401910238",
   "cardAngle": ""
  },
  {
   "when": "Jan 1",
   "sport": "NBA",
   "title": "Mavericks beat the Rockets without all five usual starters, including Cooper Flagg",
   "teams": [
    "nba-dallas-mavericks",
    "nba-houston-rockets"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910239",
   "cardAngle": ""
  },
  {
   "when": "Jan 1",
   "sport": "NHL",
   "title": "Celebrini’s franchise-record point streak ends at 16 in a 2-1 loss to the Flyers",
   "teams": [
    "nhl-philadelphia-flyers",
    "nhl-san-jose-sharks"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/philadelphia-flyers-san-jose-sharks-game-recap-january-1-2027",
   "cardAngle": ""
  },
  {
   "when": "Jan 1",
   "sport": "NBA",
   "title": "Collin Murray-Boyles scores 28 with nine steals as Toronto routs the Clippers",
   "teams": [
    "nba-la-clippers",
    "nba-toronto-raptors"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910237",
   "cardAngle": ""
  }
 ],
 "golf": []
};
