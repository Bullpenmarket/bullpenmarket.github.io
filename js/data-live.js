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
 "updated": "2026-12-25T05:16:00-05:00",
 "scores": {
  "date": "2026-12-24",
  "asOf": "2026-12-25T05:16:00-05:00",
  "items": [
   {
    "league": "NFL",
    "away": "Houston Texans",
    "awayScore": 17,
    "home": "Philadelphia Eagles",
    "homeScore": 13,
    "status": "Final",
    "teams": [
     "nfl-houston-texans",
     "nfl-philadelphia-eagles"
    ],
    "note": "Stroud to Harrison late.",
    "source": "ESPN",
    "url": "https://www.espn.com/nfl/recap?gameId=401873140"
   },
   {
    "league": "College",
    "away": "Wyoming",
    "awayScore": 34,
    "home": "Tulane",
    "homeScore": 26,
    "status": "Final",
    "teams": [],
    "note": "New Mexico Bowl.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/recap/_/gameId/401874415"
   },
   {
    "league": "College",
    "away": "San Diego State",
    "awayScore": 25,
    "home": "UNLV",
    "homeScore": 47,
    "status": "Final",
    "teams": [],
    "note": "Hawaii Bowl; Arnold 4 TD passes.",
    "source": "ESPN",
    "url": "https://www.espn.com/college-football/game/_/gameId/401874416/san-diego-st-unlv"
   }
  ]
 },
 "items": [
  {
   "when": "Dec 24",
   "sport": "NBA",
   "title": "Lakers rule Luka Doncic out for Christmas against the 76ers",
   "teams": [
    "nba-los-angeles-lakers",
    "nba-philadelphia-76ers"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nba/story/_/id/50876022/lakers-luka-doncic-miss-christmas-day-clash-sixers",
   "cardAngle": ""
  },
  {
   "when": "Dec 24",
   "sport": "NFL",
   "title": "Stroud finds Marvin Harrison Jr. late as Houston beats Philadelphia",
   "teams": [
    "nfl-houston-texans",
    "nfl-philadelphia-eagles"
   ],
   "source": "ESPN",
   "url": "https://www.espn.com/nfl/story/_/id/50874851/2026-nfl-philadelphia-eagles-houston-texans-christmas-eve",
   "cardAngle": ""
  },
  {
   "when": "Dec 24",
   "sport": "NFL",
   "title": "Zach Ertz is shut out, one catch shy of the Eagles record",
   "teams": [
    "nfl-philadelphia-eagles"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/philadelphia-eagles-ertz-b44a0afa3cc21fd13aa1f93126c02ddf",
   "cardAngle": ""
  },
  {
   "when": "Dec 24",
   "sport": "College",
   "title": "Jackson Arnold leads UNLV past San Diego State in the Hawaii Bowl",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/article/unlv-san-diego-state-football-score-hawaii-bowl-d18c19a137e6950baad8e5e00a56cb75",
   "cardAngle": ""
  },
  {
   "when": "Dec 24",
   "sport": "NBA",
   "title": "Anthony Edwards out for Christmas, targeting a January return",
   "teams": [
    "nba-minnesota-timberwolves"
   ],
   "source": "Yahoo Sports",
   "url": "https://sports.yahoo.com/nba/articles/anthony-edwards-play-christmas-day-191326444.html",
   "cardAngle": ""
  },
  {
   "when": "Dec 24",
   "sport": "NBA",
   "title": "Curry questionable for Christmas with a sore elbow",
   "teams": [
    "nba-golden-state-warriors"
   ],
   "source": "Mercury News",
   "url": "https://www.mercurynews.com/2026/12/24/steph-curry-injury-nuggets-warriors-christmas-game/",
   "cardAngle": ""
  },
  {
   "when": "Dec 25",
   "sport": "NBA",
   "title": "LeBron James faces his former team as the 76ers visit the Lakers",
   "teams": [
    "nba-philadelphia-76ers",
    "nba-los-angeles-lakers"
   ],
   "source": "Reuters",
   "url": "https://www.reuters.com/sports/basketball/lebron-james-faces-former-team-son-76ers-visit-lakers--flm-2026-12-25/",
   "cardAngle": ""
  }
 ],
 "golf": []
};
