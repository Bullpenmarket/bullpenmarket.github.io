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
 "updated": "2026-12-02T12:10:00-05:00",
 "items": [
  {
   "when": "Dec 1",
   "sport": "Market",
   "fee": true,
   "title": "PSA reopens Bulk grading at $31.99 a card, up from $24.99, for Collectors Club members, with a 15-card minimum and a 50-card monthly limit",
   "teams": [],
   "source": "PSA",
   "url": "https://www.psacard.com/articles/articleview/15785/bulk-grading-returns",
   "cardAngle": "At $31.99, Bulk is $8 a card cheaper than Value ($39.99), so more raw modern cards may get slabbed. Over time that can add PSA 10 supply, though the 50-card cap and 90-110 business day wait slow it."
  },
  {
   "when": "Dec 2",
   "sport": "MLB",
   "title": "MLB locks out players early Wednesday, the sport's 10th work stoppage, as the salary cap fight stalls talks and threatens 2027",
   "teams": [],
   "source": "AP",
   "url": "https://apnews.com/article/mlb-lockout-220b246da55c482cba2f517a3cf3e371",
   "cardAngle": "Signings and trades are frozen during the lockout, so team-change storylines for baseball collectors may go on hold."
  },
  {
   "when": "Dec 1",
   "sport": "MLB",
   "title": "Padres acquire outfielder Jarren Duran from the Red Sox for three prospects hours before the lockout freeze",
   "teams": [
    "mlb-san-diego-padres",
    "mlb-boston-red-sox"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/jarren-duran-padres-red-sox-41a2e7c996988d0e1db3b4b14bde9dd8",
   "cardAngle": "A new uniform can bring fresh attention to a player's cards, though how much is hard to say."
  },
  {
   "when": "Dec 1",
   "sport": "NFL",
   "title": "Haloti Ngata, two-time All-Pro defensive tackle and Ravens Super Bowl champion, has died at 42",
   "teams": [
    "nfl-baltimore-ravens"
   ],
   "source": "AP",
   "url": "https://apnews.com/article/haloti-ngata-dead-baltimore-ravens-12d395b0a0ba11eda9eb3c219cee77e8",
   "cardAngle": ""
  },
  {
   "when": "Today",
   "sport": "Golf",
   "title": "Rory McIlroy plays the Australian Open opening round at Kingston Heath, with the first tee time at 2:45 p.m. ET and his group at 3:05",
   "teams": [
    "golf-rory-mcilroy",
    "golf-dp-world-tour"
   ],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/dp-world-tour/news/capital-com-australian-open-rory-mcilroy-headlines-dpwt-field-in-melbourne",
   "cardAngle": "McIlroy is one of golf's most collected modern names."
  },
  {
   "when": "Dec 1",
   "sport": "Golf",
   "title": "Tiger Woods returns Thursday at the Hero World Challenge, teeing off at 11:57 a.m. ET with Justin Thomas, just ahead of Scottie Scheffler",
   "teams": [
    "golf-tiger-woods",
    "golf-pga-tour",
    "golf-scottie-scheffler"
   ],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/pga-tour/news/hero-world-challenge-2026-round-1-tee-times-pairings-and-how-to-watch",
   "cardAngle": "Tiger is one of the biggest names in golf collecting, so his return may draw extra attention."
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
   "asOf": "2026-12-02T12:10:00-05:00",
   "notes": [
    "Round 1 Thu, Dec 3",
    "20-player field",
    "Tiger Woods tees off 11:57 AM ET with Justin Thomas",
    "Scottie Scheffler follows at 12:08 PM ET with Tom Kim",
    "Hideki Matsuyama is the defending champion"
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
   "status": "upcoming",
   "round": "",
   "asOf": "2026-12-02T12:10:00-05:00",
   "notes": [
    "Round 1 starts 2:45 PM ET Wednesday",
    "Rory McIlroy tees off 3:05 PM ET with Ryan Fox and Min Woo Lee"
   ],
   "leaders": [],
   "source": "Golf Channel",
   "url": "https://www.golfchannel.com/dp-world-tour/news/capital-com-australian-open-rory-mcilroy-headlines-dpwt-field-in-melbourne",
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
   "asOf": "2026-12-02T12:10:00-05:00",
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
