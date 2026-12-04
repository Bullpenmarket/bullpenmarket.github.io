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
 "updated": "2026-12-04T05:20:00-05:00",
 "scores": {
  "date": "2026-12-03",
  "asOf": "2026-12-04T05:20:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Kansas City Chiefs",
    "awayScore": 17,
    "home": "Los Angeles Rams",
    "homeScore": 10,
    "status": "Final",
    "teams": [
     "nfl-kansas-city-chiefs",
     "nfl-los-angeles-rams"
    ],
    "note": "Kenneth Walker III scored the go-ahead touchdown in his return, and Mahomes threw for 315 yards. Myles Garrett left with a hamstring injury.",
    "source": "AP",
    "url": "https://apnews.com/18af0112b61463f8fd7ecb4023a2318b"
   },
   {
    "league": "NBA",
    "away": "Portland Trail Blazers",
    "awayScore": 118,
    "home": "Utah Jazz",
    "homeScore": 109,
    "status": "Final",
    "teams": [
     "nba-portland-trail-blazers",
     "nba-utah-jazz"
    ],
    "note": "Deni Avdija scored 27 for Portland.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910089"
   },
   {
    "league": "NHL",
    "away": "Minnesota Wild",
    "awayScore": 5,
    "home": "Los Angeles Kings",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-minnesota-wild",
     "nhl-los-angeles-kings"
    ],
    "note": "Goalie Jesper Wallstedt scored a goal for Minnesota.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/minnesota-wild-los-angeles-kings-game-recap-december-3-2026"
   },
   {
    "league": "NHL",
    "away": "Vegas Golden Knights",
    "awayScore": 6,
    "home": "Utah Mammoth",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "nhl-vegas-golden-knights",
     "nhl-utah-mammoth"
    ],
    "note": "Shea Theodore scored twice.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/utah-mammoth-vegas-golden-knights-game-recap-december-3-2026"
   },
   {
    "league": "NHL",
    "away": "Edmonton Oilers",
    "awayScore": 4,
    "home": "Washington Capitals",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-edmonton-oilers",
     "nhl-washington-capitals"
    ],
    "note": "Connor McDavid had a goal and two assists, extending his goal streak to five games.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/washington-capitals-edmonton-oilers-game-recap-december-3-2026"
   },
   {
    "league": "NHL",
    "away": "San Jose Sharks",
    "awayScore": 3,
    "home": "New York Rangers",
    "homeScore": 10,
    "status": "Final",
    "teams": [
     "nhl-san-jose-sharks",
     "nhl-new-york-rangers"
    ],
    "note": "J.T. Miller and Alexis Lafreniere had five points each; Macklin Celebrini scored for San Jose.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap/_/gameId/401892846"
   },
   {
    "league": "NBA",
    "away": "Cleveland Cavaliers",
    "awayScore": 116,
    "home": "Chicago Bulls",
    "homeScore": 104,
    "status": "Final",
    "teams": [
     "nba-cleveland-cavaliers",
     "nba-chicago-bulls"
    ],
    "note": "Jarrett Allen had 22 and 12 and Donovan Mitchell 22 as Cleveland ended a four-game skid.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910087"
   },
   {
    "league": "NBA",
    "away": "Washington Wizards",
    "awayScore": 121,
    "home": "Miami Heat",
    "homeScore": 125,
    "status": "Final",
    "teams": [
     "nba-washington-wizards",
     "nba-miami-heat"
    ],
    "note": "Giannis Antetokounmpo had 29 and 13, and Klay Thompson passed Ray Allen for third on the career 3-point list.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910086"
   },
   {
    "league": "Coppa Italia",
    "away": "Sassuolo",
    "awayScore": 1,
    "home": "Juventus",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-juventus"
    ],
    "note": "Juventus reach the quarterfinals; Kolo Muani did enough up front.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/match/_/gameId/401912261"
   },
   {
    "league": "Premier League",
    "away": "Fulham",
    "awayScore": 1,
    "home": "Tottenham Hotspur",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-fulham",
     "soc-tottenham-hotspur"
    ],
    "note": "Rodrigo Muniz put Fulham ahead in the first half and Tottenham pulled level after the break; ESPN reports a Spurs goal was ruled out. Fulham move up to 16th in the table.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cmkgkq10klqlt?post=asset:16f58a92-7dfe-43c6-925e-2500efd9479c"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 3",
   "sport": "NFL",
   "title": "Chiefs 17, Rams 10: Kenneth Walker III scores the go-ahead touchdown in his return and Kansas City snaps the Rams' five-game win streak",
   "teams": [
    "nfl-kansas-city-chiefs",
    "nfl-los-angeles-rams"
   ],
   "source": "AP",
   "url": "https://apnews.com/18af0112b61463f8fd7ecb4023a2318b",
   "cardAngle": "Mahomes threw for 315 yards in prime time, though with two interceptions."
  },
  {
   "when": "Dec 3",
   "sport": "Golf",
   "title": "Tiger Woods shoots 77 in his first round since 2024 and is last at the Hero World Challenge; Round 2 tees off at 10:46 AM ET",
   "teams": [
    "golf-tiger-woods"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/golf/story/_/id/50678962/tiger-woods-shoots-77-return-hero-world-challenge",
   "cardAngle": "Woods said he wants to play both the PGA Tour and PGA Tour Champions in 2027."
  },
  {
   "when": "Dec 3",
   "sport": "NBA",
   "title": "Kings fire Doug Christie after a 2-19 start; Mike Woodson named interim coach",
   "teams": [
    "nba-sacramento-kings"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/sacramento-kings-doug-christie-fired-06026b705da92c1ac916adee208afbcd",
   "cardAngle": "ESPN says the choice was partly about continuity for rookie Darius Acuff Jr."
  },
  {
   "when": "Dec 3",
   "sport": "NBA",
   "title": "Pelicans-Suns trade official: Jalen Green to New Orleans, Dejounte Murray to Phoenix",
   "teams": [
    "nba-new-orleans-pelicans",
    "nba-phoenix-suns"
   ],
   "source": "NBA.com",
   "url": "https://www.nba.com/news/suns-pelicans-jalen-green-dejounte-murray-trade",
   "cardAngle": "Both guards get a fresh start with a new team."
  },
  {
   "when": "Dec 3",
   "sport": "Soccer",
   "title": "Lamine Yamal will miss the rest of 2026 with a hamstring injury, including Barcelona vs. Manchester City on Dec. 8",
   "teams": [
    "soc-barcelona"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/soccer/lamine-miss-man-city-clash-rest-2026-with-hamstring-injury-2026-12-03/",
   "cardAngle": "One of soccer's most collected young names is out until after Christmas."
  },
  {
   "when": "Dec 3",
   "sport": "NHL",
   "title": "Rangers score 10 on the Sharks, their first double-digit game since 1998; Miller and Lafreniere five points each",
   "teams": [
    "nhl-new-york-rangers",
    "nhl-san-jose-sharks"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nhl/recap/_/gameId/401892846",
   "cardAngle": "Macklin Celebrini scored again for San Jose."
  },
  {
   "when": "Dec 3",
   "sport": "NFL",
   "title": "Seahawks say Drew Lock is unlikely to return this season; Patriots QB Drake Maye misses practice with a fibula injury",
   "teams": [
    "nfl-seattle-seahawks",
    "nfl-new-england-patriots"
   ],
   "source": "NFL.com",
   "url": "https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-thursday-dec-3",
   "cardAngle": ""
  }
 ],
 "golf": []
};
