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
 "updated": "2026-12-14T05:18:00-05:00",
 "scores": {
  "date": "2026-12-13",
  "asOf": "2026-12-14T05:18:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Buffalo Bills",
    "awayScore": 40,
    "home": "Green Bay Packers",
    "homeScore": 37,
    "status": "Final",
    "teams": [
     "nfl-buffalo-bills",
     "nfl-green-bay-packers"
    ],
    "note": "Allen 5 total TDs; rallied from 17 down.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap/_/gameId/401873122"
   },
   {
    "league": "NFL",
    "away": "Cleveland Browns",
    "awayScore": 27,
    "home": "Atlanta Falcons",
    "homeScore": 13,
    "status": "Final",
    "teams": [
     "nfl-cleveland-browns",
     "nfl-atlanta-falcons"
    ],
    "note": "Sanders 30 of 33.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-14-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "New York Giants",
    "awayScore": 10,
    "home": "Seattle Seahawks",
    "homeScore": 38,
    "status": "Final",
    "teams": [
     "nfl-new-york-giants",
     "nfl-seattle-seahawks"
    ],
    "note": "Smith-Njigba 3 TDs.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-14-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "Los Angeles Rams",
    "awayScore": 12,
    "home": "San Francisco 49ers",
    "homeScore": 27,
    "status": "Final",
    "teams": [
     "nfl-los-angeles-rams",
     "nfl-san-francisco-49ers"
    ],
    "note": "49ers clinch the NFC West.",
    "source": "theScore",
    "url": "https://beta.thescore.com/nfl/news/3682982/sunday-rundown-key-takeaways-from-week-14-s-biggest-games"
   },
   {
    "league": "NFL",
    "away": "Tampa Bay Buccaneers",
    "awayScore": 33,
    "home": "Baltimore Ravens",
    "homeScore": 32,
    "status": "Final",
    "teams": [
     "nfl-tampa-bay-buccaneers",
     "nfl-baltimore-ravens"
    ],
    "note": "Mayfield to Otton as time expired.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-14-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NFL",
    "away": "Kansas City Chiefs",
    "awayScore": 20,
    "home": "Cincinnati Bengals",
    "homeScore": 30,
    "status": "Final",
    "teams": [
     "nfl-kansas-city-chiefs",
     "nfl-cincinnati-bengals"
    ],
    "note": "Mahomes 2 INTs.",
    "source": "NFL.com",
    "url": "https://www.nfl.com/news/2026-nfl-season-week-14-what-we-learned-from-sunday-s-games"
   },
   {
    "league": "NBA",
    "away": "Los Angeles Clippers",
    "awayScore": 106,
    "home": "San Antonio Spurs",
    "homeScore": 111,
    "status": "Final/OT",
    "teams": [
     "nba-la-clippers",
     "nba-san-antonio-spurs"
    ],
    "note": "Wembanyama 46, 15 and 8.",
    "source": "AP",
    "url": "https://apnews.com/article/clippers-spurs-score-8b3bb818b8e7794ee010b50d215aec11"
   },
   {
    "league": "NBA",
    "away": "Boston Celtics",
    "awayScore": 115,
    "home": "Brooklyn Nets",
    "homeScore": 105,
    "status": "Final",
    "teams": [
     "nba-boston-celtics",
     "nba-brooklyn-nets"
    ],
    "note": "Tatum 36 and 11 assists.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910098"
   },
   {
    "league": "NBA",
    "away": "Toronto Raptors",
    "awayScore": 110,
    "home": "Oklahoma City Thunder",
    "homeScore": 116,
    "status": "Final",
    "teams": [
     "nba-toronto-raptors",
     "nba-oklahoma-city-thunder"
    ],
    "note": "Gilgeous-Alexander 32.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401910099/raptors-thunder"
   },
   {
    "league": "NBA",
    "away": "Houston Rockets",
    "awayScore": 107,
    "home": "Chicago Bulls",
    "homeScore": 115,
    "status": "Final",
    "teams": [
     "nba-houston-rockets",
     "nba-chicago-bulls"
    ],
    "note": "Ends Houston's 7-game win streak.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910101"
   },
   {
    "league": "NHL",
    "away": "Anaheim Ducks",
    "awayScore": 4,
    "home": "Toronto Maple Leafs",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-anaheim-ducks",
     "nhl-toronto-maple-leafs"
    ],
    "note": "Carlsson twice, including the winner.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/anaheim-ducks-toronto-maple-leafs-game-recap-december-13-2026"
   },
   {
    "league": "Soccer",
    "away": "Arsenal",
    "awayScore": 4,
    "home": "Bournemouth",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-arsenal",
     "soc-bournemouth"
    ],
    "note": "Odegaard twice. Six points clear.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401878746/afc-bournemouth-arsenal"
   },
   {
    "league": "Soccer",
    "away": "Manchester United",
    "awayScore": 1,
    "home": "Crystal Palace",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-manchester-united",
     "soc-crystal-palace"
    ],
    "note": "Mateta twice.",
    "source": "ESPN",
    "url": "https://global.espn.com/football/match/_/gameId/401879207/manchester-united-crystal-palace"
   },
   {
    "league": "Soccer",
    "away": "AC Milan",
    "awayScore": 1,
    "home": "Napoli",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-ac-milan",
     "soc-napoli"
    ],
    "note": "Pulisic and McTominay.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401875028"
   },
   {
    "league": "Soccer",
    "away": "Osasuna",
    "awayScore": 0,
    "home": "Real Madrid",
    "homeScore": 5,
    "status": "Final",
    "teams": [
     "soc-real-madrid"
    ],
    "note": "Five different scorers.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401882769/osasuna-real-madrid"
   },
   {
    "league": "Soccer",
    "away": "Bayern Munich",
    "awayScore": 1,
    "home": "Hoffenheim",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-bayern-munich"
    ],
    "note": "Bayern's first league loss.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401884707/bayern-munich-tsg-hoffenheim"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 13",
   "sport": "NFL",
   "title": "Josh Allen accounts for five touchdowns as Buffalo rallies from 17 down to win 40-37 at Green Bay",
   "teams": [
    "nfl-buffalo-bills",
    "nfl-green-bay-packers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/recap/_/gameId/401873122",
   "cardAngle": ""
  },
  {
   "when": "Dec 13",
   "sport": "NFL",
   "title": "Allen passes Jim Kelly for the most regular-season touchdown passes in Bills history",
   "teams": [
    "nfl-buffalo-bills"
   ],
   "source": "Yahoo Sports",
   "url": "https://sports.yahoo.com/nfl/articles/bills-vs-packers-updates-weather-223025890.html",
   "cardAngle": ""
  },
  {
   "when": "Dec 13",
   "sport": "NBA",
   "title": "Wembanyama scores 46 as the Spurs erase a 24-point deficit and win in overtime",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-la-clippers"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/clippers-spurs-score-8b3bb818b8e7794ee010b50d215aec11",
   "cardAngle": ""
  },
  {
   "when": "Dec 13",
   "sport": "NHL",
   "title": "Carlsson scores twice as the Ducks beat Toronto; McKenna scores again",
   "teams": [
    "nhl-anaheim-ducks",
    "nhl-toronto-maple-leafs"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/anaheim-ducks-toronto-maple-leafs-game-recap-december-13-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 13",
   "sport": "NBA",
   "title": "The Bulls snap Houston's seven-game win streak",
   "teams": [
    "nba-chicago-bulls",
    "nba-houston-rockets"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910101",
   "cardAngle": ""
  }
 ],
 "golf": []
};
