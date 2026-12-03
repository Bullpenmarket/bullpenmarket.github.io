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
 "updated": "2026-12-03T16:10:00-05:00",
 "scores": {
  "date": "2026-12-02",
  "asOf": "2026-12-03T08:21:00-05:00",
  "items": [
   {
    "league": "NBA",
    "away": "Minnesota Timberwolves",
    "awayScore": 124,
    "home": "LA Clippers",
    "homeScore": 122,
    "status": "Final",
    "teams": [
     "nba-minnesota-timberwolves",
     "nba-la-clippers"
    ],
    "note": "Bones Hyland scored 32, including the winner with 0.6 seconds left, as Minnesota came back from 23 down.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910084"
   },
   {
    "league": "NBA",
    "away": "Los Angeles Lakers",
    "awayScore": 129,
    "home": "New Orleans Pelicans",
    "homeScore": 123,
    "status": "Final",
    "teams": [
     "nba-los-angeles-lakers",
     "nba-new-orleans-pelicans"
    ],
    "note": "Luka Doncic: 45 points, 12 rebounds, 11 assists, his first triple-double of the season.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap/_/gameId/401910081"
   },
   {
    "league": "College",
    "away": "Kentucky",
    "awayScore": 76,
    "home": "Virginia",
    "homeScore": 73,
    "status": "Final",
    "teams": [
     "college-kentucky"
    ],
    "note": "Milan Momcilovic scored 26 as Kentucky came back from 15 down to beat No. 2 Virginia.",
    "source": "ESPN",
    "url": "https://www.espn.com/mens-college-basketball/recap/_/gameId/401920430"
   },
   {
    "league": "NBA",
    "away": "Toronto Raptors",
    "awayScore": 109,
    "home": "San Antonio Spurs",
    "homeScore": 120,
    "status": "Final",
    "teams": [
     "nba-toronto-raptors",
     "nba-san-antonio-spurs"
    ],
    "note": "Victor Wembanyama had 34 and 11; Dylan Harper scored 31.",
    "source": "ESPN",
    "url": "https://www.espn.com/nba/recap?gameId=401910088"
   },
   {
    "league": "NBA",
    "away": "Orlando Magic",
    "awayScore": 104,
    "home": "Dallas Mavericks",
    "homeScore": 96,
    "status": "Final",
    "teams": [
     "nba-orlando-magic",
     "nba-dallas-mavericks"
    ],
    "note": "Cooper Flagg had 28 points, 10 assists, 8 rebounds and 5 steals; Orlando rallied from 17 down behind Franz Wagner.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nba/gametracker/boxscore/NBA_20261202_ORL@DAL/"
   },
   {
    "league": "NBA",
    "away": "Brooklyn Nets",
    "awayScore": 119,
    "home": "Oklahoma City Thunder",
    "homeScore": 111,
    "status": "Final",
    "teams": [
     "nba-brooklyn-nets",
     "nba-oklahoma-city-thunder"
    ],
    "note": "Michael Porter Jr. scored 35 and rookie Mikel Brown Jr. had a career-high 24.",
    "source": "AP",
    "url": "https://apnews.com/article/nets-thunder-score-f09e870046685a3d85f184528ad91604"
   },
   {
    "league": "NBA",
    "away": "Denver Nuggets",
    "awayScore": 103,
    "home": "Philadelphia 76ers",
    "homeScore": 119,
    "status": "Final",
    "teams": [
     "nba-denver-nuggets",
     "nba-philadelphia-76ers"
    ],
    "note": "VJ Edgecombe and Tyrese Maxey scored 26 each; Jamal Murray had 39.",
    "source": "CBS Sports",
    "url": "https://www.cbssports.com/nba/gametracker/recap/NBA_20261202_DEN@PHI/"
   },
   {
    "league": "NHL",
    "away": "Pittsburgh Penguins",
    "awayScore": 3,
    "home": "St. Louis Blues",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "nhl-pittsburgh-penguins",
     "nhl-st-louis-blues"
    ],
    "note": "Ben Kindel scored the winner; Malkin had a goal and an assist.",
    "source": "NHL.com",
    "url": "https://www.nhl.com/news/pittsburgh-penguins-st-louis-blues-game-recap-december-2-2026"
   },
   {
    "league": "MLS",
    "away": "Philadelphia Union",
    "awayScore": 1,
    "home": "New England Revolution",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-philadelphia-union",
     "soc-new-england-revolution"
    ],
    "note": "Carles Gil's 89th-minute free kick ended 17-year-old Cavan Sullivan's season.",
    "source": "MLSsoccer.com",
    "url": "https://www.mlssoccer.com/playoffs/2026/news/carles-gil-golazo-sends-new-england-revolution-to-conference-semifinals"
   },
   {
    "league": "Premier League",
    "away": "Manchester United",
    "awayScore": 1,
    "home": "Newcastle United",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-manchester-united",
     "soc-newcastle-united"
    ],
    "note": "Harvey Barnes scored in each half for Newcastle, and Luke Shaw pulled one back late for United. Mauricio Pochettino has lost his first three league games in charge, the first United manager to do so since 1921, per ESPN.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401879217"
   },
   {
    "league": "Premier League",
    "away": "Crystal Palace",
    "awayScore": 1,
    "home": "Chelsea",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-chelsea",
     "soc-crystal-palace"
    ],
    "note": "Levi Colwill equalized in the 94th minute and Estevao won it two minutes later, ending Chelsea's losing run.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cqn0drl8yezzt"
   },
   {
    "league": "La Liga",
    "away": "Atlético Madrid",
    "awayScore": 1,
    "home": "Barcelona",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-barcelona",
     "soc-atl-tico-madrid"
    ],
    "note": "Lamine Yamal won a penalty and scored, then came off around the hour with an apparent hamstring issue. Flick said he thinks Yamal is fine; tests are Thursday. Barcelona lead La Liga by six.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/story/_/id/50668020/lamine-yamal-injured-scoring-barcelona-atletico-madrid"
   },
   {
    "league": "La Liga",
    "away": "Real Madrid",
    "awayScore": 4,
    "home": "Real Sociedad",
    "homeScore": 0,
    "status": "Final",
    "teams": [
     "soc-real-madrid",
     "soc-real-sociedad"
    ],
    "note": "Arda Güler scored once and set up two. Camavinga, Rüdiger and Vinícius Júnior also scored, and Madrid moved back into second.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401882698"
   },
   {
    "league": "Premier League",
    "away": "Sunderland",
    "awayScore": 1,
    "home": "Liverpool",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-liverpool",
     "soc-sunderland"
    ],
    "note": "Bradley Barcola won it in the fifth minute of stoppage time, his first Premier League goal. Florian Wirtz scored the opener.",
    "source": "BBC Sport",
    "url": "https://www.bbc.co.uk/sport/0/football/live/cxlyl9ndzdz9t"
   },
   {
    "league": "Premier League",
    "away": "Arsenal",
    "awayScore": 1,
    "home": "Brentford",
    "homeScore": 1,
    "status": "Final",
    "teams": [
     "soc-arsenal",
     "soc-brentford"
    ],
    "note": "Eberechi Eze scored first, but Dango Ouattara equalized in the 88th minute. Arsenal have dropped points in three straight league games and still lead by four.",
    "source": "ESPN",
    "url": "https://www.espn.com/soccer/report/_/gameId/401878750"
   },
   {
    "league": "Premier League",
    "away": "Leeds United",
    "awayScore": 0,
    "home": "Manchester City",
    "homeScore": 2,
    "status": "Final",
    "teams": [
     "soc-manchester-city",
     "soc-leeds-united"
    ],
    "note": "Enzo Fernández and Erling Haaland scored, ending City's five-game league winless run. Haaland became City's second-highest scorer.",
    "source": "BBC Sport",
    "url": "https://www.bbc.com/sport/football/live/cmlyw1l747jgt"
   }
  ],
  "more": [
   {
    "league": "NBA",
    "away": "Sacramento Kings",
    "awayScore": 101,
    "home": "Phoenix Suns",
    "homeScore": 116,
    "status": "Final",
    "url": "https://www.4basketball.com/scores/nba/2026-12-02/"
   },
   {
    "league": "NBA",
    "away": "New York Knicks",
    "awayScore": 103,
    "home": "Milwaukee Bucks",
    "homeScore": 114,
    "status": "Final",
    "url": "https://www.cbssports.com/nba/gametracker/recap/NBA_20261202_NY@MIL/"
   },
   {
    "league": "NBA",
    "away": "Memphis Grizzlies",
    "awayScore": 89,
    "home": "Detroit Pistons",
    "homeScore": 97,
    "status": "Final",
    "url": "https://www.cbssports.com/nba/gametracker/recap/NBA_20261202_MEM@DET/"
   },
   {
    "league": "NBA",
    "away": "Boston Celtics",
    "awayScore": 105,
    "home": "Charlotte Hornets",
    "homeScore": 99,
    "status": "Final",
    "url": "https://fieldlevelmedia.com/nba/pistons-grind-out-win-over-grizzlies-keep-hot-stretch-going/"
   },
   {
    "league": "NBA",
    "away": "Indiana Pacers",
    "awayScore": 127,
    "home": "Atlanta Hawks",
    "homeScore": 119,
    "status": "Final",
    "url": "https://www.foxsports.com/nba/indiana-pacers-vs-atlanta-hawks-dec-02-2026-game-boxscore-106852"
   },
   {
    "league": "NHL",
    "away": "Winnipeg Jets",
    "awayScore": 5,
    "home": "Utah Mammoth",
    "homeScore": 6,
    "status": "Final/SO",
    "url": "https://www.nhl.com/video/wpg-at-uta-recap-6409196120112"
   },
   {
    "league": "NHL",
    "away": "Tampa Bay Lightning",
    "awayScore": 2,
    "home": "Montreal Canadiens",
    "homeScore": 1,
    "status": "Final",
    "url": "https://www.espn.com/nhl/recap?gameId=401892840"
   },
   {
    "league": "MLS",
    "away": "Houston Dynamo",
    "awayScore": 1,
    "home": "San Jose Earthquakes",
    "homeScore": 3,
    "status": "Final",
    "url": "https://www.mlssoccer.com/playoffs/2026/news/san-jose-earthquakes-power-past-houston-dynamo-in-decisive-game-3"
   },
   {
    "league": "MLS",
    "away": "LAFC",
    "awayScore": 0,
    "home": "St. Louis CITY SC",
    "homeScore": 1,
    "status": "Final",
    "url": "https://www.mlssoccer.com/playoffs/2026/news/st-louis-city-sc-oust-lafc-with-game-3-triumph"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 3",
   "sport": "Soccer",
   "title": "Barcelona confirm a mild right hamstring injury for Lamine Yamal; he is out until after the Christmas break and misses the Manchester City game",
   "teams": [
    "soc-barcelona"
   ],
   "source": "BBC Sport",
   "url": "https://www.bbc.com/sport/football/articles/c5y4jg8dymdko",
   "cardAngle": "Yamal is one of the most collected young names in soccer, so his absence may keep his status in the conversation until he returns in the new year."
  },
  {
   "when": "Dec 3",
   "sport": "NBA",
   "title": "Suns agree to send Jalen Green to the Pelicans for Dejounte Murray and two second-round picks, a person familiar with the deal tells AP",
   "teams": [
    "nba-phoenix-suns",
    "nba-new-orleans-pelicans"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/pelicans-suns-trade-c05c7fb0e3ce7a51943faa415cca6c9f",
   "cardAngle": "A change of team can put a young scorer like Green in front of new fans, though the effect on collecting interest is uncertain."
  },
  {
   "when": "Dec 3",
   "sport": "Golf",
   "title": "Tiger Woods returns at the Hero World Challenge today, teeing off at 11:57 a.m. ET with Justin Thomas, his first tournament round since July 2024",
   "teams": [
    "golf-tiger-woods",
    "golf-pga-tour"
   ],
   "source": "GOLF.com",
   "url": "https://golf.com/news/2026-hero-world-challenge-thursday-tee-times-round-1/",
   "cardAngle": "His first start in about 30 months, the biggest golf card storyline of the week."
  },
  {
   "when": "Dec 2",
   "sport": "NBA",
   "title": "Luka Doncic scores 45 with 12 rebounds, 11 assists and five steals as the Lakers beat the Pelicans 129-123",
   "teams": [
    "nba-los-angeles-lakers",
    "nba-new-orleans-pelicans"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/lakers-luka-doncic-triple-double-49fe4cf27ebd808a99f1607ce595a034",
   "cardAngle": "Historic stat lines like this tend to bring collectors back to a star's cards for a few days."
  },
  {
   "when": "Dec 2",
   "sport": "MLB",
   "title": "MLB has locked out its players over the salary cap fight, putting trades and free-agent signings on hold and threatening the 2027 season",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/article/7a793856c4d78cc0e698d72c3008cb73",
   "cardAngle": "With signings and trades frozen, team-change storylines for baseball collectors may go quiet."
  },
  {
   "when": "Dec 2",
   "sport": "College",
   "title": "Kentucky rallies from 15 down to upset No. 2 Virginia 76-73 as Milan Momcilovic scores 26",
   "teams": [
    "college-kentucky"
   ],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/college-basketball/news/kentucky-upsets-virginia-mark-pope-milan-momcilovic/",
   "cardAngle": ""
  },
  {
   "when": "Dec 2",
   "sport": "WNBA",
   "title": "Liberty eye Fever coach Stephanie White for their head coaching job after Indiana allowed an interview",
   "teams": [
    "wnba-new-york-liberty",
    "wnba-indiana-fever"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/liberty-coach-stephanie-white-8929e10d7a4902116ccf2cf8af43914d",
   "cardAngle": "A Fever coaching change would be a new storyline around Caitlin Clark."
  }
 ],
 "golf": [],
 "tonight": {
  "date": "2026-12-03",
  "label": "Thursday, Dec 3 · Today & tonight",
  "games": [
   {
    "league": "Soccer",
    "game": "Tottenham Hotspur vs Fulham",
    "start": "2026-12-03T15:00:00-05:00",
    "time": "3:00 PM ET",
    "tv": "USA Network",
    "stakes": "Premier League, last match of the midweek round.",
    "teams": [
     "soc-tottenham-hotspur",
     "soc-fulham"
    ],
    "players": [],
    "angle": "A London derby with Premier League collectors watching; one result rarely moves cards by itself.",
    "cards": [],
    "links": [
     {
      "label": "Yahoo Sports preview",
      "url": "https://sports.yahoo.com/soccer/articles/tottenham-hotspur-vs-fulham-premier-120000061.html"
     },
     {
      "label": "BBC Sport",
      "url": "https://www.bbc.co.uk/sport/football/live/cmkgkq10klqlt"
     }
    ]
   },
   {
    "league": "College",
    "game": "No. 1 South Carolina at No. 9 Duke (women)",
    "start": "2026-12-03T19:00:00-05:00",
    "time": "7:00 PM ET",
    "tv": "",
    "stakes": "Top-10 women's basketball matchup.",
    "teams": [
     "college-south-carolina",
     "college-duke"
    ],
    "players": [],
    "angle": "Women's college stars are a growing corner of the hobby; big games build name recognition before the WNBA draft.",
    "cards": [],
    "links": [
     {
      "label": "AP Thursday sports schedule",
      "url": "https://apnews.com/article/general-news-952db9aac79358417e1bad5480ce43dd"
     }
    ]
   },
   {
    "league": "NHL",
    "game": "Colorado Avalanche at Detroit Red Wings",
    "start": "2026-12-03T19:00:00-05:00",
    "time": "7:00 PM ET",
    "tv": "",
    "stakes": "Part of a 12-game NHL night.",
    "teams": [
     "nhl-colorado-avalanche",
     "nhl-detroit-red-wings"
    ],
    "players": [
     "Nathan MacKinnon",
     "Cale Makar"
    ],
    "angle": "Colorado's stars are among hockey's most collected; Detroit is a big Original Six market.",
    "cards": [],
    "links": [
     {
      "label": "AP Thursday sports schedule",
      "url": "https://apnews.com/article/general-news-952db9aac79358417e1bad5480ce43dd"
     }
    ]
   },
   {
    "league": "NHL",
    "game": "Florida Panthers at Toronto Maple Leafs",
    "start": "2026-12-03T19:00:00-05:00",
    "time": "7:00 PM ET",
    "tv": "",
    "stakes": "Atlantic Division game in hockey's biggest card market.",
    "teams": [
     "nhl-florida-panthers",
     "nhl-toronto-maple-leafs"
    ],
    "players": [
     "Auston Matthews"
    ],
    "angle": "Toronto games draw the most attention from Canadian collectors.",
    "cards": [],
    "links": [
     {
      "label": "AP Thursday sports schedule",
      "url": "https://apnews.com/article/general-news-952db9aac79358417e1bad5480ce43dd"
     }
    ]
   },
   {
    "league": "NBA",
    "game": "Washington Wizards at Miami Heat",
    "start": "2026-12-03T19:30:00-05:00",
    "time": "7:30 PM ET",
    "tv": "",
    "stakes": "Miami is 13-7 and second in the East; Washington is 7-14.",
    "teams": [
     "nba-washington-wizards",
     "nba-miami-heat"
    ],
    "players": [
     "Giannis Antetokounmpo",
     "Anthony Davis",
     "Trae Young",
     "AJ Dybantsa"
    ],
    "angle": "A star-heavy NBA matchup and a look at rookie AJ Dybantsa in a prime-time slot.",
    "cards": [],
    "links": [
     {
      "label": "NBA.com game details",
      "url": "https://www.nba.com/heat/game/0022600337-wizards-vs-heat-miami-fl-12-03-2026/event-details"
     },
     {
      "label": "CBS Sports schedule",
      "url": "https://www.cbssports.com/nba/schedule/"
     }
    ]
   },
   {
    "league": "NBA",
    "game": "Cleveland Cavaliers at Chicago Bulls",
    "start": "2026-12-03T20:00:00-05:00",
    "time": "8:00 PM ET",
    "tv": "NBA TV",
    "stakes": "Central Division game on national TV.",
    "teams": [
     "nba-cleveland-cavaliers",
     "nba-chicago-bulls"
    ],
    "players": [
     "Donovan Mitchell"
    ],
    "angle": "The national-TV NBA game of the night.",
    "cards": [],
    "links": [
     {
      "label": "NBA schedule",
      "url": "https://www.nbaschedule.info/"
     },
     {
      "label": "AP Thursday sports schedule",
      "url": "https://apnews.com/article/general-news-952db9aac79358417e1bad5480ce43dd"
     }
    ]
   },
   {
    "league": "NHL",
    "game": "Washington Capitals at Edmonton Oilers",
    "start": "2026-12-03T20:00:00-05:00",
    "time": "8:00 PM ET",
    "tv": "",
    "stakes": "Cross-conference game.",
    "teams": [
     "nhl-washington-capitals",
     "nhl-edmonton-oilers"
    ],
    "players": [
     "Connor McDavid"
    ],
    "angle": "McDavid games are the steadiest driver of hockey card interest.",
    "cards": [],
    "links": [
     {
      "label": "AP Thursday sports schedule",
      "url": "https://apnews.com/article/general-news-952db9aac79358417e1bad5480ce43dd"
     }
    ]
   },
   {
    "league": "NFL",
    "game": "Kansas City Chiefs at Los Angeles Rams",
    "start": "2026-12-03T20:15:00-05:00",
    "time": "8:15 PM ET",
    "tv": "Prime Video",
    "stakes": "Thursday Night Football, Week 13. Chiefs 8-3, Rams 7-4.",
    "teams": [
     "nfl-kansas-city-chiefs",
     "nfl-los-angeles-rams"
    ],
    "players": [
     "Patrick Mahomes",
     "Kenneth Walker III"
    ],
    "angle": "Mahomes is a full go with no designation. Prime-time games are where football cards get the most attention.",
    "cards": [],
    "links": [
     {
      "label": "Chiefs.com",
      "url": "https://www.chiefs.com/news/five-things-to-watch-on-thursday-chiefs-vs-rams"
     },
     {
      "label": "NFL.com",
      "url": "https://www.nfl.com/news/chiefs-vs-rams-three-must-know-storylines-for-thursday-s-week-13-prime-time-game"
     }
    ]
   },
   {
    "league": "NBA",
    "game": "Utah Jazz at Portland Trail Blazers",
    "start": "2026-12-03T22:00:00-05:00",
    "time": "10:00 PM ET",
    "tv": "",
    "stakes": "Two young rosters.",
    "teams": [
     "nba-utah-jazz",
     "nba-portland-trail-blazers"
    ],
    "players": [
     "Ace Bailey",
     "Darryn Peterson"
    ],
    "angle": "Young players get the minutes here, and rookie and second-year cards react most to big nights.",
    "cards": [],
    "links": [
     {
      "label": "NBA schedule",
      "url": "https://www.nbaschedule.info/"
     },
     {
      "label": "AP Thursday sports schedule",
      "url": "https://apnews.com/article/general-news-952db9aac79358417e1bad5480ce43dd"
     }
    ]
   }
  ]
 }
};
