// Today's edition. The daily update job rewrites this file each morning.
// Everything in here is sourced and linked. Card prices live in data-cards.js.
window.BPM_EDITION = {
  number: 1,
  date: '2026-11-30',
  dateLabel: 'Monday, November 30, 2026',
  readMinutes: 7,
  headline: 'Lockout clock hits midnight while trophy cards keep clearing seven figures',
  dek: 'Baseball’s labor deal expires tonight, modern prices cooled through November, and the very top of the market still found $1M buyers.',

  // Games That Move Cards: today and tonight. Replaced every morning.
  tonight: {
    label: 'Monday, Nov 30 · Tonight',
    games: [
      { league: 'NFL', game: 'Panthers at Buccaneers', start: '2026-11-30T20:15:00-05:00', time: '8:15 PM ET', tv: 'ESPN',
        stakes: 'Monday Night Football. Carolina (5-5) leads the NFC South; Tampa Bay (3-7) won the first meeting 43-13.',
        teams: ['nfl-carolina-panthers', 'nfl-tampa-bay-buccaneers'], players: ['Bryce Young', 'Tetairoa McMillan', 'Baker Mayfield'],
        angle: 'Both quarterbacks practiced fully and carry no game status. Tampa Bay is without three defensive backs, so a big night from Young or McMillan in prime time could bring buyers to their cards.',
        cards: [], links: [{ label: 'USA Today', url: 'https://www.usatoday.com/story/sports/football/nfl/2026/11/30/nfl-games-today-monday-night-football-nov-30-2026-schedule/93015068007/' }, { label: 'Panthers.com', url: 'https://www.panthers.com/news/5-things-to-watch-as-the-panthers-head-to-tampa-for-a-prime-time-showdown' }] },
      { league: 'NBA', game: 'Lakers at Rockets', start: '2026-11-30T19:30:00-05:00', time: '7:30 PM ET', tv: 'NBCSN',
        stakes: 'National TV. Two of the West’s top teams: Lakers 16-4, Rockets 15-5.',
        teams: ['nba-los-angeles-lakers', 'nba-houston-rockets'], players: ['Luka Dončić', 'Austin Reaves'],
        angle: 'Dončić is off the injury report on the second night of a back-to-back after scoring 38 on Sunday. He leads the league in scoring, and big national-TV games tend to keep his rookie cards in demand.',
        cards: ['luka-18p'], links: [{ label: 'Fox Sports 990', url: 'https://foxsports990.iheart.com/content/2026-11-30-lakers-vs-rockets-injury-report-nov-30/' }, { label: 'Yahoo Sports', url: 'https://sports.yahoo.com/nba/articles/lakers-significant-injury-news-big-215433617.html' }] },
      { league: 'NBA', game: 'Celtics at Mavericks', start: '2026-11-30T20:00:00-05:00', time: '8:00 PM ET', tv: 'NBC Sports Boston, KFAA',
        stakes: 'Dallas goes for a sixth straight win. Boston beat the Mavs by a wide margin on Nov. 15.',
        teams: ['nba-boston-celtics', 'nba-dallas-mavericks'], players: ['Cooper Flagg', 'Jayson Tatum'],
        angle: 'Flagg averages 24.8 points and 6.8 assists. His rookie cards cooled in November, so a strong win streak is the kind of run that can slow that slide.',
        cards: ['flagg-25tc'], links: [{ label: 'AP', url: 'https://apnews.com/article/boston-celtics-jayson-tatum-kyrie-irving-dallas-mavericks-0b0f7769c6ee491e956ccfe8539fc03d' }, { label: 'Reuters', url: 'https://www.reuters.com/sports/basketball/cooper-flagg-mavericks-ride-hot-hand-into-clash-vs-slumping-celtics--flm-2026-11-30/' }] },
      { league: 'NBA', game: 'Spurs at Bucks', start: '2026-11-30T20:00:00-05:00', time: '8:00 PM ET', tv: 'Local (MyMi, DAZN SAS)',
        stakes: 'San Antonio (17-4) is first in the West. Milwaukee is 3-18.',
        teams: ['nba-san-antonio-spurs', 'nba-milwaukee-bucks'], players: ['Victor Wembanyama', 'Dylan Harper'],
        angle: 'Wembanyama (lower back management) and Harper (hip) are both out on the second night of a back-to-back. A rest night alone rarely moves prices, but watch for any update on Wemby’s back.',
        cards: ['wemby-23p', 'harper-25tc'], links: [{ label: 'KSAT', url: 'https://www.ksat.com/sports/2026/11/30/victor-wembanyama-dylan-harper-wont-play-against-bucks/' }, { label: 'AP', url: 'https://apnews.com/article/victor-wembanyama-san-antonio-spurs-milwaukee-bucks-boston-celtics-8fb645c6592641ea9687002d743a748f' }] },
      { league: 'NBA', game: 'Thunder at Nets', start: '2026-11-30T19:30:00-05:00', time: '7:30 PM ET', tv: 'Local (YES on DAZN, KSBI)',
        stakes: 'Oklahoma City (10-10) tries to end a four-game skid with seven players out, including Holmgren and Jalen Williams.',
        teams: ['nba-oklahoma-city-thunder', 'nba-brooklyn-nets'], players: ['Shai Gilgeous-Alexander'],
        angle: 'SGA has scored 30 or more in eight straight games. Individual streaks can support his cards even while the team struggles.',
        cards: ['sga-18p'], links: [{ label: 'Reuters', url: 'https://www.reuters.com/sports/basketball/hobbled-thunder-look-snap-4-game-skid-vs-nets--flm-2026-11-30/' }, { label: 'NetsDaily', url: 'https://www.netsdaily.com/nets-game-previews/116844/brooklyn-nets-oklahoma-city-thunder-preview-shai-gilgeous-alexander-julius-randle' }] },
      { league: 'NHL', game: 'Blackhawks at Jets', start: '2026-11-30T19:30:00-05:00', time: '7:30 PM ET', tv: 'ESPN+, CHSN',
        stakes: 'Chicago has won five straight, all without Connor Bedard.',
        teams: ['nhl-chicago-blackhawks', 'nhl-winnipeg-jets'], players: ['Frank Nazar', 'Connor Bedard'],
        angle: 'Bedard had shoulder surgery and is listed out until about late March. Long absences can soften a young star’s card prices, while teammates like Nazar get more attention.',
        cards: ['bedard-23yg'], links: [{ label: 'NHL.com', url: 'https://www.nhl.com/news/chicago-blackhawks-winnipeg-jets-game-preview-november-30-2026' }, { label: 'ESPN', url: 'https://www.espn.com/nhl/game/_/gameId/401892829' }] },
    ],
  },

  // "The 60-second version" — three things to know
  quick: [
    { tag: 'Baseball', text: 'MLB’s labor deal expires at 11:59 p.m. ET tonight and a lockout is widely expected. Modern baseball rookies (Skenes, Anthony, De La Cruz) are the cards most exposed to an offseason with no headlines.', links: [{ label: 'AP', url: 'https://apnews.com/article/mlb-lockout-what-to-know-7a793856c4d78cc0e698d72c3008cb73' }] },
    { tag: 'Tonight', text: 'Wembanyama and Dylan Harper sit tonight in Milwaukee (back and hip management). Dončić plays in Houston on national TV, Flagg goes for a sixth straight win, and the Panthers visit Tampa on Monday Night Football.', links: [{ label: 'KSAT', url: 'https://www.ksat.com/sports/2026/11/30/victor-wembanyama-dylan-harper-wont-play-against-bucks/' }, { label: 'Fox Sports 990', url: 'https://foxsports990.iheart.com/content/2026-11-30-lakers-vs-rockets-injury-report-nov-30/' }, { label: 'USA Today', url: 'https://www.usatoday.com/story/sports/football/nfl/2026/11/30/nfl-games-today-monday-night-football-nov-30-2026-schedule/93015068007/' }] },
    { tag: 'Football', text: 'Fernando Mendoza won his first NFL start Sunday night, 16-13 at Cleveland, with 174 yards and a touchdown. His cards had already sold about 9,500 copies (roughly $240K) in 30 days. He is our Card of the Week.', links: [{ label: 'AP', url: 'https://apnews.com/article/raiders-browns-score-mendoza-watson-6c3e1c09033a75f6331f454fb3912f6e' }, { label: 'Collector Nation', url: 'https://thecollectornation.com/' }, { label: 'Card of the Week', url: 'week.html' }] },
  ],

  // Real market indexes (sourced). Month-to-date through Nov 28.
  indexes: [
    { name: 'Vintage', value: -0.6, window: 'Nov MTD', source: 'Collector Nation', url: 'https://thecollectornation.com/hobby-index/sports' },
    { name: 'Modern', value: -4.7, window: 'Nov MTD', source: 'Collector Nation', url: 'https://thecollectornation.com/hobby-index/sports' },
    { name: 'New Releases', value: -7.5, window: 'Nov MTD', source: 'Collector Nation', url: 'https://thecollectornation.com/hobby-index/sports' },
    { name: 'Sealed', value: 0.5, window: 'Nov MTD', source: 'Collector Nation', url: 'https://thecollectornation.com/hobby-index/sports' },
  ],
  composite: { name: 'Card Calculus Composite', level: '1,530', value: -1.7, window: '1 week', note: 'About 16% below its Sept. 7 peak, still +53% year to date.', source: 'PreGrade', url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
  volume: { label: 'November card sales tracked', value: '$462.3M', sub: '9.59M sales', source: 'HobbyCardIndex', url: 'https://hobbycardindex.com/reports/card-market-report-2026-11/' },

  // Why it moved — three explainers tied to the board
  why: [
    {
      title: 'Why modern baseball is soft heading into December',
      body: 'Baseball’s labor agreement runs out tonight. With a lockout expected, there will be no transactions, no spring training news and fewer reasons for buyers to chase young players. MLB has proposed a $258.2M cap and a $180.2M floor starting in 2028, and it filed suit against the union on Nov. 25, which points to a long fight.',
      cards: ['skenes-24tcu', 'anthony-25tc', 'edlc-23tcu', 'soto-18tcu'],
      effect: 'bearish',
      effectText: 'Prices could drift on young baseball stars while there is no baseball news. Vintage baseball usually trades on scarcity, not on the season.',
      links: [
        { label: 'AP: What to know about a lockout', url: 'https://apnews.com/article/mlb-lockout-what-to-know-7a793856c4d78cc0e698d72c3008cb73' },
        { label: 'USA Today: Cap negotiations', url: 'https://www.usatoday.com/story/sports/mlb/columnist/bob-nightengale/2026/11/29/mlb-lockout-salary-cap-negotiations-update/93011412007/' },
      ],
    },
    {
      title: 'Why the high end looks split',
      body: 'Trophy cards still found buyers. A Stephen Curry Superfractor auto 1/1 brought $1.23M at Fanatics, and a 1952 Topps Mantle SGC 7 sold for $1,006,500 at Heritage, the first SGC 7 copy over $1M. But on the same platforms, repeat sales of modern cards mostly came in lower. A Yamal Black Shimmer 1/1 PSA 8 went from $204K to $108K.',
      cards: ['mantle-52t', 'yamal-24tcucl'],
      effect: 'mixed',
      effectText: 'Blue-chip vintage and true one-of-ones are holding up. Modern cards bought near the September peak are resetting lower.',
      links: [
        { label: 'PreGrade: This week in the hobby', url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
      ],
    },
    {
      title: 'Why Ohtani is the exception in modern',
      body: 'Ohtani refractors gained about 34% over the month while most other big modern names cooled. Flagg, Dart and Skenes were among the names giving back. Resale prices also show how far some modern cards have come down: one 2018 Bowman Chrome Ohtani PSA 10 resold for $17,100 after an earlier $36,000 sale.',
      cards: ['ohtani-18tu', 'flagg-25tc', 'dart-25p', 'skenes-24tcu'],
      effect: 'mixed',
      effectText: 'Demand is concentrating in the most established superstar instead of spreading across rookies.',
      links: [
        { label: 'Big Heads: Market watch', url: 'https://bigheadsgifts.com/blogs/news/sports-card-market-watch-ohtani-flagg-daniels-prices' },
        { label: 'Investing in Sports Memorabilia', url: 'https://investing-sportsmemorabilia.com/marketplace-buying-risks/sports-card-market-correction-2026/' },
      ],
    },
  ],

  // News That Moves Cards
  news: [
    {
      sport: 'Baseball', type: 'Labor', time: 'Tonight 11:59 PM ET',
      title: 'MLB’s labor deal expires tonight; a lockout is expected',
      what: 'The collective bargaining agreement ends at 11:59 p.m. ET. Owners have proposed a salary cap of $258.2M and a floor of $180.2M starting in 2028.',
      cards: ['skenes-24tcu', 'anthony-25tc', 'edlc-23tcu', 'soto-18tcu', 'ohtani-18tu'],
      effect: 'bearish', effectText: 'A long stoppage removes the news that drives modern baseball demand.',
      links: [{ label: 'AP', url: 'https://apnews.com/article/mlb-lockout-what-to-know-7a793856c4d78cc0e698d72c3008cb73' }, { label: 'USA Today', url: 'https://www.usatoday.com/story/sports/mlb/columnist/bob-nightengale/2026/11/29/mlb-lockout-salary-cap-negotiations-update/93011412007/' }],
    },
    {
      sport: 'Football', type: 'Game result', time: 'Sunday night',
      title: 'Fernando Mendoza wins his first start, 16-13 at Cleveland',
      what: 'The No. 1 pick went 11-of-15 for 174 yards and a touchdown in his third start. His cards logged 9,548 sales worth about $240K in the 30 days before the game.',
      cards: ['mendoza-26'],
      effect: 'bullish', effectText: 'A first win on national TV usually brings new buyers to a rookie QB’s cards.',
      links: [{ label: 'AP', url: 'https://apnews.com/article/raiders-browns-score-mendoza-watson-6c3e1c09033a75f6331f454fb3912f6e' }, { label: 'Collector Nation', url: 'https://thecollectornation.com/' }],
    },
    {
      sport: 'Baseball', type: 'Free agency', time: 'This week',
      title: 'Free agents are signing before the deadline',
      what: 'Teams are rushing to sign players before the deal expires. The Padres signed Michael King (4 yrs, $108M) and Seiya Suzuki (5 yrs, $110M), the Rangers added Shota Imanaga (3 yrs, $51M), and the Yankees landed Luis Arráez.',
      cards: [],
      effect: 'watch', effectText: 'Moves to big markets can give a player’s cards a short-term bump.',
      links: [{ label: 'CBS Sports live updates', url: 'https://www.cbssports.com/mlb/news/mlb-live-updates-rumors-free-agency-trades-news-cba-negotiations-lockout/live/' }],
    },
    {
      sport: 'Baseball', type: 'Awards', time: 'Last week',
      title: 'Award winners: Alvarez and Crow-Armstrong are MVPs; McGonigle and Stewart win Rookie of the Year',
      what: 'Yordan Alvarez (AL) and Pete Crow-Armstrong (NL) won MVP. Cam Schlittler and Jacob Misiorowski won the Cy Young awards. Kevin McGonigle and Sal Stewart were named Rookies of the Year.',
      cards: [],
      effect: 'bullish', effectText: 'Award winners’ cards often rise briefly, especially rookies with fewer cards in circulation.',
      links: [{ label: 'PreGrade', url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' }],
    },
    {
      sport: 'Basketball', type: 'Injury', time: 'Nov 29',
      title: 'LeBron ruled out; his market holds steady',
      what: 'LeBron James was ruled out, and his card prices barely moved.',
      cards: [],
      effect: 'watch', effectText: 'Established veterans usually shrug off short absences.',
      links: [{ label: 'Collector Nation', url: 'https://thecollectornation.com/' }],
    },
    {
      sport: 'Hobby', type: 'Grading', time: 'Dec 1',
      title: 'PSA has a 6.1 million card backlog, with an update due tomorrow',
      what: 'PSA reported 6.1M cards waiting to be graded as of Nov 17 and will post its next update Dec 1. Grading also set a record of 3.87M cards in October.',
      cards: [],
      effect: 'watch', effectText: 'A large wave of newly graded supply can push PSA 10 prices down on popular modern cards.',
      links: [{ label: 'PreGrade', url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' }, { label: 'CardPeak (GemRate data)', url: 'https://www.getcardpeak.com/blog/sports-card-hobby-trends-november-2026' }],
    },
    {
      sport: 'Hobby', type: 'Security', time: 'Ongoing',
      title: 'PSA deactivated 6,451 certs after a roughly $1M truck theft',
      what: 'After an Oct. 13 FedEx truck theft, PSA deactivated the certificate numbers on the stolen cards.',
      cards: [],
      effect: 'watch', effectText: 'Check the cert number before buying a high-dollar slab.',
      links: [{ label: 'The Hobby Wire', url: 'https://www.thehobbywire.com/p/sports-card-news-november-2026' }],
    },
  ],

  // Big sales (real, sourced)
  sales: [
    { title: '2025-26 Topps Chrome Update Stephen Curry Superfractor Auto 1/1', grade: '', price: 1230000, venue: 'Fanatics Collect', date: 'Nov 20', url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
    { title: '1952 Topps Mickey Mantle #311', grade: 'SGC 7', price: 1006500, venue: 'Heritage', date: 'Nov 21', note: 'First SGC 7 over $1M', url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
    { title: '2020 National Treasures Joe Burrow Platinum Shield RPA 1/1', grade: 'BGS 9.5', price: 960000, venue: 'Auction', date: 'Nov', note: 'Sold privately for $1.7M in 2022', down: true, url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
    { title: '2015 Prizm Kobe Bryant Gold /10', grade: 'PSA 10', price: 204000, venue: 'Fanatics Collect', date: 'Nov', note: 'Was $264K', down: true, url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
    { title: '1968 Topps Nolan Ryan #177', grade: 'PSA 9', price: 195200, venue: 'Heritage', date: 'Nov', url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
    { title: 'Lamine Yamal Black Shimmer 1/1', grade: 'PSA 8', price: 108000, venue: 'Fanatics Collect', date: 'Nov', note: 'Was $204K', down: true, url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
    { title: '1952 Topps Mickey Mantle #311', grade: 'SGC 1', price: 103700, venue: 'Auction', date: 'Nov', url: 'https://pregradecards.com/blog/this-week-in-the-hobby-november-27-2026' },
  ],

  // What to watch today and this week
  watch: [
    { when: 'Tonight 8:15 PM ET', what: 'Panthers at Buccaneers on MNF', why: 'Prime-time games move young QB and WR cards' },
    { when: 'Tonight 11:59 PM ET', what: 'MLB labor deal expires', why: 'A lockout would freeze baseball news' },
    { when: 'Tue Dec 1', what: 'PSA backlog update', why: 'Shows how much graded supply is coming' },
    { when: 'Sun Dec 6', what: 'Goldin 100 and REA Fall Catalog close', why: 'Top-end price check for vintage' },
  ],

  releases: [
    { date: '2026-12-02', name: 'Panini Crown Royale WNBA' },
    { date: '2026-12-04', name: 'Bowman U Signature Football' },
    { date: '2026-12-07', name: 'Topps T205' },
    { date: '2026-12-09', name: 'Topps Chrome Update Baseball', hot: true },
    { date: '2026-12-09', name: 'Upper Deck The Cup' },
    { date: '2026-12-10', name: 'Topps Hoops' },
    { date: '2026-12-17', name: 'Topps Stadium Club Football' },
    { date: '2026-12-18', name: 'Panini GTA VI cards' },
  ],
  releasesSource: { label: 'Collector Nation release calendar', url: 'https://thecollectornation.com/' },
};

// Live and upcoming auctions (real events, links go to the auction house)
window.BPM_AUCTIONS = {
  events: [
    { house: 'Goldin', name: 'The Goldin 100', ends: '2026-12-06T22:00:00-05:00', endsLabel: 'Sun, Dec 6', type: 'Premium catalog', url: 'https://goldin.co/', info: 'https://www.auctionreport.com/the-goldin-100-auction-ends-december-6-2026/' },
    { house: 'REA', name: 'Fall Catalog Auction', ends: '2026-12-06T23:59:00-05:00', endsLabel: 'Sun, Dec 6', type: 'Vintage catalog', url: 'https://www.robertedwardauctions.com/' },
    { house: 'Goldin', name: 'Sports Elite Auction', ends: '2026-12-12T22:00:00-05:00', endsLabel: 'Sat, Dec 12', type: 'Elite catalog', url: 'https://goldin.co/', info: 'https://www.auctionreport.com/the-goldin-sports-elite-auction-ends-december-12-2026/' },
    { house: 'Heritage', name: 'Winter Sports Catalog #50089', ends: '2026-12-20T22:00:00-05:00', endsLabel: 'Dec 18–20', type: 'Catalog, bids ~$14.3M', url: 'https://sports.ha.com/c/auction-home.zx?saleNo=50089' },
  ],
  recurring: [
    { house: 'Fanatics Collect', name: 'Weekly Auction', schedule: 'Opens Thursdays 10 PM ET, closes the following Sunday night', url: 'https://www.fanaticscollect.com/weekly-auction', info: 'https://www.thecardcalculus.com/guides/how-fanatics-collect-works' },
    { house: 'Goldin', name: 'Weekly Auction', schedule: 'Closes Thursdays 10 PM ET', url: 'https://goldin.co/buy' },
    { house: 'Pristine', name: 'Daily & Sports Card Auctions', schedule: 'Daily closes, plus Pristine Live streams every day', url: 'https://www.pristineauction.com/auction/category/trading-cards' },
    { house: 'Heritage', name: 'Weekly Sports Auctions', schedule: 'Sunday and Thursday internet auctions', url: 'https://sports.ha.com/heritage-auctions-schedule.s' },
  ],
  lots: [
    { title: '2023 Prizm Victor Wembanyama Blue Sparkle', grade: 'PSA 10', house: 'Heritage', lot: '80929', ends: 'Dec 18–20', card: 'wemby-23p', url: 'https://sports.ha.com/c/auction-home.zx?saleNo=50089' },
    { title: '1956 Topps Sandy Koufax', grade: 'PSA 7', house: 'Heritage', lot: '80435', ends: 'Dec 18–20', url: 'https://sports.ha.com/c/auction-home.zx?saleNo=50089' },
    { title: '2020 Bowman Chrome Tarik Skubal Sapphire Auto', grade: 'PSA 10', house: 'Heritage', lot: '82290', ends: 'Dec 18–20', url: 'https://sports.ha.com/c/auction-home.zx?saleNo=50089' },
  ],
};

// Past editions (newest first). The daily job prepends today's summary.
window.BPM_ARCHIVE = [
  { number: 1, date: '2026-11-30', dateLabel: 'Mon, Nov 30, 2026', headline: 'Lockout clock hits midnight while trophy cards keep clearing seven figures', tags: ['MLB lockout', 'Mendoza MNF', '$1M Mantle'] },
];
