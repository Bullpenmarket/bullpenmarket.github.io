/* Happening Now: big sports news during the day. Edited by the intraday update only.
   Rules: real stories from named outlets, linked. No card prices or % moves here.
   "when" is the date/time shown by the source (Eastern). Newest first. Keep 4-8 items.
   "golf" (optional): leaderboard row for tournament weeks. One entry per event:
   {event, tour, where, start, end (YYYY-MM-DD, local tournament dates), status: upcoming|live|final,
    round ("Round 2"), asOf (ISO ET), notes[] (upcoming only), leaders[{pos,name,toPar,thru}] (top 10 max),
    source, url (the news article the scores came from), board (official leaderboard link), teams[]}.
   Scores come from news coverage (AP, Golf Channel, GOLF.com, ESPN articles), never from
   PGATour.com scoring pages or any scoring API. Not live: it is a snapshot with its "as of" time. */
window.BPM_LIVE = {
 "updated": "2026-12-02T05:15:00-05:00",
 "items": [
  {
   "when": "Since Dec 1",
   "sport": "Market",
   "fee": true,
   "title": "PSA reopens Bulk grading at $31.99 a card, up from $24.99, for Collectors Club members, with a 15-card minimum and a 50-card monthly limit",
   "teams": [],
   "source": "PSA",
   "url": "https://www.psacard.com/articles/articleview/15785/bulk-grading-returns",
   "cardAngle": "At $31.99, Bulk is $8 a card cheaper than Value ($39.99), so more raw modern cards may get slabbed. Over time that can add PSA 10 supply, though the 50-card cap and 90-110 business day wait slow it."
  },
  {
   "when": "12:01 AM ET",
   "sport": "MLB",
   "title": "The MLB lockout began at 12:01 a.m. ET Wednesday; free-agent deals and trades are frozen and no new talks are scheduled",
   "teams": [],
   "source": "MLB.com",
   "url": "https://www.mlb.com/news/mlb-lockout-begins-december-2-2026",
   "cardAngle": "With no signings or trades, team-change storylines for baseball collectors are on hold."
  },
  {
   "when": "Dec 1",
   "sport": "NFL",
   "title": "Haloti Ngata, five-time Pro Bowler and Ravens Super Bowl champion, has died at 42",
   "teams": [
    "nfl-baltimore-ravens"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/haloti-ngata-dead-baltimore-ravens-12d395b0a0ba11eda9eb3c219cee77e8",
   "cardAngle": "Not a market story. Our thoughts are with his family."
  },
  {
   "when": "Dec 1",
   "sport": "NFL",
   "title": "Brock Purdy's ankle sprain is a one-to-three-week injury and he could play Sunday, per NFL Network",
   "teams": [
    "nfl-san-francisco-49ers"
   ],
   "source": "Sacramento Bee",
   "url": "https://www.sacbee.com/sports/article318346258.html",
   "cardAngle": "Starter availability tends to drive short-term quarterback card interest."
  },
  {
   "when": "Dec 1",
   "sport": "NHL",
   "title": "Capitals rookie Cole Hutson's nine goals in 25 games are tied for the second-most by a rookie defenseman in the modern era",
   "teams": [
    "nhl-washington-capitals"
   ],
   "source": "NHL.com",
   "url": "https://media.nhl.com/public/news/20238",
   "cardAngle": "Calder talk can lift rookie-card interest, though it's early in the season."
  },
  {
   "when": "Today",
   "sport": "Soccer",
   "title": "Leaders Barcelona host Atlético at 3:30 p.m. ET after Real Madrid visit Real Sociedad at 1 p.m.",
   "teams": [
    "soc-barcelona",
    "soc-atl-tico-madrid",
    "soc-real-madrid"
   ],
   "source": "Yahoo Sports",
   "url": "https://sports.yahoo.com/soccer/articles/barcelona-vs-atl-tico-madrid-040000488.html",
   "cardAngle": "Big La Liga nights put stars like Lamine Yamal in front of collectors."
  },
  {
   "when": "Today",
   "sport": "Golf",
   "title": "Rory McIlroy tees off in the Australian Open first round at 3:05 p.m. ET",
   "teams": [
    "golf-rory-mcilroy",
    "golf-dp-world-tour"
   ],
   "source": "Golf Monthly",
   "url": "https://www.golfmonthly.com/news/australian-open-2026-tee-times-rounds-one-and-two",
   "cardAngle": "McIlroy is one of golf's most collected modern names."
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
   "asOf": "2026-12-02T05:15:00-05:00",
   "notes": [
    "Pro-am Wednesday; Round 1 Thu, Dec 3",
    "20-player field",
    "Tiger Woods tees off 11:57 AM ET Thursday with Justin Thomas",
    "Scottie Scheffler's first start since the Presidents Cup",
    "Hideki Matsuyama is the defending champion"
   ],
   "leaders": [],
   "source": "GOLF.com",
   "url": "https://golf.com/news/tiger-woods-speaks-live-updates-hero-press-conference/",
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
   "status": "upcoming",
   "round": "",
   "asOf": "2026-12-02T05:15:00-05:00",
   "notes": [
    "Round 1 starts 2:45 PM ET Wednesday",
    "Rory McIlroy and Min Woo Lee tee off 3:05 PM ET",
    "Rasmus Neergaard-Petersen is the defending champion"
   ],
   "leaders": [],
   "source": "Golf Monthly",
   "url": "https://www.golfmonthly.com/news/australian-open-2026-tee-times-rounds-one-and-two",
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
   "asOf": "2026-12-02T05:15:00-05:00",
   "notes": [
    "Starts Thu, Dec 3",
    "Bryson DeChambeau tees off 4:12 AM ET Thursday",
    "Wyndham Clark and Justin Rose also in the field"
   ],
   "leaders": [],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/dp-world-tour/news/how-to-watch-bryson-dechambeau-wyndham-clark-in-nedbank-golf-challenge",
   "board": "https://www.nedbankgolfchallenge.com/",
   "teams": [
    "golf-dp-world-tour",
    "golf-bryson-dechambeau"
   ]
  }
 ]
};
