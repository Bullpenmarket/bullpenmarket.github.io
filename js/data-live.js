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
 "updated": "2026-12-06T05:13:00-05:00",
 "scores": {
  "date": "2026-12-05",
  "asOf": "2026-12-06T05:13:00-05:00",
  "items": [
   {
    "league": "Serie A",
    "away": "Napoli",
    "awayScore": 0,
    "home": "Lecce",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-napoli"
    ],
    "note": "Wilfried Geubbels scored in the 10th minute and Lecce held on at Napoli. The loss leaves Napoli ninth in the table.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/c6qx5315z211t"
   },
   {
    "league": "College Football",
    "away": "Miami (FL)",
    "awayScore": 31,
    "home": "Wake Forest",
    "homeScore": 34,
    "status": "Final",
    "teams": [
     "college-miami-fl"
    ],
    "note": "Gio Lopez threw for 206 yards and two touchdowns and ran for 82 more as Wake Forest won the ACC title and a College Football Playoff berth, per AP.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/recap?gameId=401858318"
   },
   {
    "league": "College Basketball",
    "away": "Arizona",
    "awayScore": 62,
    "home": "St. John's",
    "homeScore": 64,
    "status": "Final",
    "teams": [],
    "note": "Keyshawn Hall scored 19 of his 20 points in the second half, including the winning free throws with 3.7 seconds left, for No. 15 St. John's over No. 6 Arizona.",
    "source": "ESPN",
    "url": "https://www.espn.com/mens-college-basketball/story/_/id/50695387/st-john-beats-no-6-arizona-elusive-nonconference-win"
   },
   {
    "league": "Premier League",
    "away": "Coventry City",
    "awayScore": 1,
    "home": "Manchester United",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-coventry-city",
     "soc-manchester-united"
    ],
    "note": "Matheus Cunha scored twice in the first 10 minutes and Bruno Fernandes added a third, giving Mauricio Pochettino his first win in charge after a fan protest delayed kickoff by 95 minutes.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cwvg2mj2n88yt?page=2"
   },
   {
    "league": "Premier League",
    "away": "Liverpool",
    "awayScore": 0,
    "home": "Chelsea",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "soc-liverpool",
     "soc-chelsea"
    ],
    "note": "Moises Caicedo, Emmanuel Emegha and Estevao scored for Chelsea after Liverpool's Bradley Barcola was sent off.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/c51k90y9wp8et"
   },
   {
    "league": "College Football",
    "away": "Texas",
    "awayScore": 17,
    "home": "Georgia",
    "homeScore": 34,
    "status": "Final",
    "teams": [
     "college-texas",
     "college-georgia"
    ],
    "note": "SEC title, Georgia's third straight. Manning threw for 194 yards and ran for a TD; Stockton threw for 255.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/game/_/gameId/401869545/texas-georgia"
   },
   {
    "league": "College Football",
    "away": "UCLA",
    "awayScore": 21,
    "home": "Indiana",
    "homeScore": 31,
    "status": "Final",
    "teams": [
     "college-ucla",
     "college-indiana"
    ],
    "note": "Big Ten title. Hoover threw two TDs and Indiana ran for 188 yards.",
    "source": "AP",
    "url": "https://apnews.com/article/indiana-hooosiers-ucla-bruins-score-big-ten-cb816f99437be8484a11a72d8d14978a"
   },
   {
    "league": "NBA",
    "away": "Boston Celtics",
    "awayScore": 117,
    "home": "Detroit Pistons",
    "homeScore": 103,
    "status": "Final",
    "teams": [
     "nba-boston-celtics",
     "nba-detroit-pistons"
    ],
    "note": "NBA Cup quarterfinal. Tatum 27, Pritchard 23. Boston plays Atlanta Tuesday.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/game/_/gameId/401909452/celtics-pistons"
   },
   {
    "league": "NBA",
    "away": "Memphis Grizzlies",
    "awayScore": 102,
    "home": "Portland Trail Blazers",
    "homeScore": 88,
    "status": "Final",
    "teams": [
     "nba-memphis-grizzlies",
     "nba-portland-trail-blazers"
    ],
    "note": "NBA Cup quarterfinal. Cam Spencer had 24 with five threes. Memphis hosts the Spurs.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401909453"
   },
   {
    "league": "NHL",
    "away": "Colorado Avalanche",
    "awayScore": 4,
    "home": "New York Rangers",
    "homeScore": 3,
    "status": "Final/OT",
    "teams": [
     "nhl-colorado-avalanche",
     "nhl-new-york-rangers"
    ],
    "note": "Kadri scored in overtime for a seventh straight Colorado win.",
    "source": "ESPN",
    "url": "https://www.espn.com/nhl/recap/_/gameId/401892865"
   },
   {
    "league": "NHL",
    "away": "Washington Capitals",
    "awayScore": 10,
    "home": "Calgary Flames",
    "homeScore": 3,
    "status": "Final",
    "teams": [
     "nhl-washington-capitals",
     "nhl-calgary-flames"
    ],
    "note": "Ovechkin scored in his 1,600th game, ending a 21-game drought.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/washington-capitals-calgary-flames-game-recap-december-5-2026"
   },
   {
    "league": "NHL",
    "away": "Detroit Red Wings",
    "awayScore": 3,
    "home": "Boston Bruins",
    "homeScore": 6,
    "status": "Final",
    "teams": [
     "nhl-detroit-red-wings",
     "nhl-boston-bruins"
    ],
    "note": "Geekie scored twice; rookie James Hagens had a goal and an assist.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/detroit-red-wings-boston-bruins-game-recap-december-5-2026"
   },
   {
    "league": "NHL",
    "away": "Dallas Stars",
    "awayScore": 5,
    "home": "Vancouver Canucks",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-dallas-stars",
     "nhl-vancouver-canucks"
    ],
    "note": "Rantanen had two goals and an assist; Oettinger got his 200th win.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/dallas-stars-vancouver-canucks-game-recap-december-5-2026"
   },
   {
    "league": "MLS",
    "away": "Columbus Crew",
    "awayScore": 1,
    "home": "New England Revolution",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-columbus-crew",
     "soc-new-england-revolution"
    ],
    "note": "East semifinal. Carles Gil scored an 89th-minute penalty.",
    "source": "ESPN",
    "url": "https://www.espn.co.uk/football/report/_/gameId/401937601"
   },
   {
    "league": "La Liga",
    "away": "Celta Vigo",
    "awayScore": 1,
    "home": "Barcelona",
    "homeScore": 4,
    "status": "Final",
    "teams": [
     "soc-celta-vigo",
     "soc-barcelona"
    ],
    "note": "Raphinha scored twice, including his 100th Barcelona goal.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cwdr1z4162p2t"
   },
   {
    "league": "Bundesliga",
    "away": "Mainz",
    "awayScore": 3,
    "home": "RB Leipzig",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-rb-leipzig"
    ],
    "note": "Leipzig's first league loss of the season.",
    "source": "Bundesliga.com",
    "url": "https://www.bundesliga.com/en/bundesliga/matchday"
   },
   {
    "league": "Premier League",
    "away": "Manchester City",
    "awayScore": 1,
    "home": "Brentford",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-manchester-city",
     "soc-brentford"
    ],
    "note": "City drop points and sit three behind Arsenal.",
    "source": "BBC Sport",
    "url": "https://www.bbc.co.uk/sport/football/live/cm20q6y5w9nnt?page=31"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 5",
   "sport": "College",
   "title": "Georgia beats Texas 34-17 for a third straight SEC title; Arch Manning finishes banged up",
   "teams": [
    "college-georgia",
    "college-texas"
   ],
   "source": "AP",
   "url": "https://www.foxsports.com/articles/cfb/no-1-georgia-beats-no-5-texas-3417-to-close-out-sec-title-game-era-with-3rd-straight-championship",
   "cardAngle": "Manning played with tape on his collarbone late."
  },
  {
   "when": "Dec 5",
   "sport": "College",
   "title": "Indiana beats UCLA 31-21 for back-to-back Big Ten titles and a playoff bid",
   "teams": [
    "college-indiana",
    "college-ucla"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/indiana-hooosiers-ucla-bruins-score-big-ten-cb816f99437be8484a11a72d8d14978a",
   "cardAngle": "The playoff bracket is revealed today at noon ET on ESPN."
  },
  {
   "when": "Dec 5",
   "sport": "NBA",
   "title": "Celtics beat the Pistons 117-103 behind Tatum's 27 to reach the NBA Cup semifinals",
   "teams": [
    "nba-boston-celtics",
    "nba-detroit-pistons"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/game/_/gameId/401909452/celtics-pistons",
   "cardAngle": "Cade Cunningham missed a sixth straight game."
  },
  {
   "when": "Dec 5",
   "sport": "NBA",
   "title": "Grizzlies beat the Trail Blazers 102-88 and will host Wembanyama's Spurs in Tuesday's semifinal",
   "teams": [
    "nba-memphis-grizzlies",
    "nba-portland-trail-blazers",
    "nba-san-antonio-spurs"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401909453",
   "cardAngle": "Cam Spencer scored 24."
  },
  {
   "when": "Dec 5",
   "sport": "NHL",
   "title": "Ovechkin ends a 21-game goal drought in his 1,600th game as the Capitals beat Calgary 10-3",
   "teams": [
    "nhl-washington-capitals",
    "nhl-calgary-flames"
   ],
   "source": "NHL.com",
   "url": "https://www.nhl.com/news/washington-capitals-calgary-flames-game-recap-december-5-2026",
   "cardAngle": ""
  },
  {
   "when": "Dec 5",
   "sport": "Soccer",
   "title": "Carles Gil's late penalty sends New England past Columbus and into the MLS East final",
   "teams": [
    "soc-new-england-revolution",
    "soc-columbus-crew"
   ],
   "source": "ESPN",
   "url": "https://www.espn.co.uk/football/report/_/gameId/401937601",
   "cardAngle": ""
  },
  {
   "when": "Dec 6",
   "sport": "Golf",
   "title": "Joaquin Niemann wins the Australian Open in a playoff; Rory McIlroy fades with a closing 73",
   "teams": [
    "golf-dp-world-tour",
    "golf-rory-mcilroy"
   ],
   "source": "AP",
   "url": "https://www.goskagit.com/sports/ap/niemann-wins-australian-open-after-tense-playoff-with-hisatsune-mcilroy-fades/article_4e1a4b10-f0a2-5696-9935-2ba1bbf03da5.html",
   "cardAngle": ""
  }
 ],
 "golf": []
};
