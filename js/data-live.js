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
 "updated": "2026-12-03T20:10:00-05:00",
 "scores": {
  "date": "2026-12-03",
  "asOf": "2026-12-03T20:10:00-05:00",
  "items": [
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
