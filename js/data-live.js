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
 "updated": "2026-12-05T18:10:00-05:00",
 "scores": {
  "date": "2026-12-05",
  "asOf": "2026-12-05T18:10:00-05:00",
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
   }
  ]
 },
 "items": [
  {
   "when": "Dec 5",
   "sport": "Soccer",
   "title": "Manchester United beat Coventry 3-1 for Mauricio Pochettino's first win, after a fan protest at their training ground delayed kickoff by 95 minutes",
   "teams": [
    "soc-manchester-united",
    "soc-coventry-city"
   ],
   "source": "BBC Sport",
   "url": "https://www.bbc.com/sport/football/live/cwvg2mj2n88yt?page=2",
   "cardAngle": "Matheus Cunha's two early goals may keep a Premier League name in the conversation for collectors."
  },
  {
   "when": "Dec 5",
   "sport": "College",
   "title": "Wake Forest rallies past Miami 34-31 to win the ACC title and a College Football Playoff berth",
   "teams": [
    "college-miami-fl"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/college-football/story/_/id/50694783/wake-forest-battles-back-upset-miami-acc-title",
   "cardAngle": ""
  },
  {
   "when": "Dec 5",
   "sport": "College",
   "title": "No. 15 St. John's beats No. 6 Arizona 64-62 on Keyshawn Hall's late free throws at Madison Square Garden",
   "teams": [],
   "source": "AP via NBC Sports",
   "url": "https://www.nbcsports.com/mens-college-basketball/news/halls-big-2nd-second-half-and-clutch-free-throws-lift-no-15-st-johns-over-no-6-arizona-64-62",
   "cardAngle": ""
  },
  {
   "when": "Dec 5",
   "sport": "NBA",
   "title": "Spurs beat Mavericks 129-122 to reach the NBA Cup semifinals; Celtics at Pistons and Grizzlies at Trail Blazers decide the other spots tonight",
   "teams": [
    "nba-san-antonio-spurs",
    "nba-dallas-mavericks"
   ],
   "source": "CBS Sports",
   "url": "https://www.cbssports.com/nba/news/nba-cup-quarterfinals-winner-and-losers-76ers-hawks/",
   "cardAngle": "The Wembanyama-Flagg matchup keeps both young stars in the spotlight."
  }
 ],
 "golf": []
};
