/* Happening Now: big sports news during the day. Edited by the intraday update only.
   Rules: real stories from named outlets, linked. No card prices or % moves here.
   "when" is the date/time shown by the source (Eastern). Newest first. Keep 4-8 items.
   "golf" (optional): leaderboard row for tournament weeks. One entry per event:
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
 "updated": "2026-12-03T08:21:00-05:00",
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
   "sport": "Golf",
   "title": "Tiger Woods returns at the Hero World Challenge today, teeing off at 11:57 AM ET with Justin Thomas",
   "teams": [
    "golf-tiger-woods",
    "golf-pga-tour"
   ],
   "source": "GOLF.com",
   "url": "https://golf.com/news/2026-hero-world-challenge-thursday-tee-times-round-1/",
   "cardAngle": "His first start in about 30 months, the biggest golf card storyline of the week."
  },
  {
   "when": "Dec 3",
   "sport": "Soccer",
   "title": "Lamine Yamal and Jules Kounde have medical tests today after Barcelona's win over Atlético",
   "teams": [
    "soc-barcelona"
   ],
   "source": "Sports Illustrated",
   "url": "https://www.si.com/soccer/hansi-flick-encouraging-lamine-yamal-injury-update-major-scare",
   "cardAngle": "Flick thinks Yamal is okay; the result matters for one of soccer's most collected players."
  },
  {
   "when": "Dec 3",
   "sport": "Golf",
   "title": "Australian Open: five share the lead at 5 under; McIlroy opens with an even-par 71",
   "teams": [
    "golf-rory-mcilroy",
    "golf-dp-world-tour"
   ],
   "source": "BBC Sport",
   "url": "https://www.bbc.com/sport/golf/articles/cqj3kve14k05o",
   "cardAngle": ""
  },
  {
   "when": "Dec 2",
   "sport": "College",
   "title": "Kentucky rallies from 15 down to beat No. 2 Virginia 76-73 behind Milan Momcilovic's 26",
   "teams": [
    "college-kentucky"
   ],
   "source": "ESPN (AP)",
   "url": "https://www.espn.com/mens-college-basketball/recap/_/gameId/401920430",
   "cardAngle": ""
  },
  {
   "when": "Dec 2",
   "sport": "NBA",
   "title": "Luka Doncic scores 45 with 12 rebounds and 11 assists, his first triple-double of the season, as the Lakers win at New Orleans",
   "teams": [
    "nba-los-angeles-lakers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/recap/_/gameId/401910081",
   "cardAngle": "Star stat lines like this tend to bring buyers back for a few days."
  },
  {
   "when": "Dec 2",
   "sport": "Soccer",
   "title": "Carles Gil's late free kick sends New England past Philadelphia and ends Cavan Sullivan's season",
   "teams": [
    "soc-new-england-revolution",
    "soc-philadelphia-union"
   ],
   "source": "MLSsoccer.com",
   "url": "https://www.mlssoccer.com/playoffs/2026/news/carles-gil-golazo-sends-new-england-revolution-to-conference-semifinals",
   "cardAngle": ""
  },
  {
   "when": "Dec 2",
   "sport": "WNBA",
   "title": "Liberty eye Fever coach Stephanie White after Indiana grants permission to interview",
   "teams": [
    "wnba-new-york-liberty",
    "wnba-indiana-fever"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/liberty-coach-stephanie-white-8929e10d7a4902116ccf2cf8af43914d",
   "cardAngle": "A Fever coaching change would be a new storyline around Caitlin Clark."
  }
 ],
 "golf": [
  {
   "event": "Hero World Challenge",
   "tour": "PGA Tour",
   "where": "Albany, Bahamas",
   "start": "2026-12-03",
   "end": "2026-12-06",
   "status": "upcoming",
   "round": "",
   "asOf": "2026-12-03T08:21:00-05:00",
   "notes": [
    "Round 1 today, Dec 3; 20-player field",
    "Tiger Woods tees off 11:57 AM ET with Justin Thomas",
    "Scottie Scheffler and Tom Kim at 12:08 PM ET",
    "Xander Schauffele and Matt Fitzpatrick at 12:19; defending champion Hideki Matsuyama at 12:30",
    "TV 1:30-4:30 PM ET"
   ],
   "leaders": [],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/pga-tour/news/hero-world-challenge-2026-round-1-tee-times-pairings-and-how-to-watch",
   "board": "https://www.pgatour.com/leaderboard",
   "teams": [
    "golf-pga-tour",
    "golf-tiger-woods",
    "golf-scottie-scheffler",
    "golf-xander-schauffele"
   ]
  },
  {
   "event": "Australian Open",
   "tour": "DP World Tour",
   "where": "Kingston Heath, Melbourne",
   "start": "2026-12-03",
   "end": "2026-12-06",
   "status": "live",
   "round": "Round 1",
   "asOf": "2026-12-03T05:00:00-05:00",
   "notes": [],
   "leaders": [
    {
     "pos": "T1",
     "name": "Darius van Driel",
     "toPar": "-5",
     "thru": "F"
    },
    {
     "pos": "T1",
     "name": "Richard Mansell",
     "toPar": "-5",
     "thru": "F"
    },
    {
     "pos": "T1",
     "name": "Marc Leishman",
     "toPar": "-5",
     "thru": "F"
    },
    {
     "pos": "T1",
     "name": "Ross Steelman",
     "toPar": "-5",
     "thru": "F"
    },
    {
     "pos": "T1",
     "name": "Joaquin Niemann",
     "toPar": "-5",
     "thru": "F"
    },
    {
     "pos": "T6",
     "name": "James Marchesani",
     "toPar": "-4",
     "thru": "F"
    },
    {
     "pos": "T6",
     "name": "Anthony Quayle",
     "toPar": "-4",
     "thru": "F"
    },
    {
     "pos": "T6",
     "name": "Ryan Fox",
     "toPar": "-4",
     "thru": "F"
    },
    {
     "pos": "T6",
     "name": "Harry Takis (a)",
     "toPar": "-4",
     "thru": "F"
    }
   ],
   "source": "BBC Sport",
   "url": "https://www.bbc.com/sport/golf/articles/cqj3kve14k05o",
   "board": "https://golf.com.au/australian-open-event-information",
   "teams": [
    "golf-dp-world-tour",
    "golf-rory-mcilroy"
   ]
  },
  {
   "event": "Nedbank Golf Challenge",
   "tour": "DP World Tour",
   "where": "Sun City, South Africa",
   "start": "2026-12-03",
   "end": "2026-12-06",
   "status": "upcoming",
   "round": "",
   "asOf": "2026-12-03T08:21:00-05:00",
   "notes": [
    "Round 1 under way Thursday at Gary Player Country Club",
    "Bryson DeChambeau teed off 4:12 AM ET with Casey Jarvis and defending champion Kristoffer Reitan",
    "Justin Rose and Wyndham Clark at 4:01 AM ET",
    "Scores here after the round, from a news report"
   ],
   "leaders": [],
   "source": "Golf Monthly",
   "url": "https://www.golfmonthly.com/news/nedbank-golf-challenge-2026-tee-times-round-one",
   "board": "https://www.nedbankgolfchallenge.com/",
   "teams": [
    "golf-dp-world-tour",
    "golf-bryson-dechambeau"
   ]
  }
 ]
};
