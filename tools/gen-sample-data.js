// Generates js/data-cards.js — the Bullpen 50 watchlist.
// PRICES ARE SAMPLE VALUES for design preview only. At launch, the daily
// update job replaces `value`, `series`, and `lastSale` with real Card Ladder /
// auction-house data. Card identities (player, set, grade) are the real watchlist.
const fs = require('fs');
const path = require('path');

// [id, era, sport, player, year, set, number, grade, sampleBase, bias30d, team, q]
const V = 'vintage', M = 'modern';
const cards = [
  // ---------- VINTAGE (25) ----------
  ['mantle-52t', V, 'Baseball', 'Mickey Mantle', '1952', 'Topps', '311', 'PSA 5', 465000, 0.05, 'Yankees'],
  ['mantle-51b', V, 'Baseball', 'Mickey Mantle', '1951', 'Bowman', '253', 'PSA 5', 61000, 0.03, 'Yankees'],
  ['ruth-33g', V, 'Baseball', 'Babe Ruth', '1933', 'Goudey', '144', 'PSA 4', 72000, 0.01, 'Yankees'],
  ['gehrig-33g', V, 'Baseball', 'Lou Gehrig', '1933', 'Goudey', '92', 'PSA 5', 31000, 0.0, 'Yankees'],
  ['aaron-54t', V, 'Baseball', 'Hank Aaron', '1954', 'Topps', '128', 'PSA 6', 12400, 0.01, 'Braves'],
  ['clemente-55t', V, 'Baseball', 'Roberto Clemente', '1955', 'Topps', '164', 'PSA 6', 14100, -0.01, 'Pirates'],
  ['mays-51b', V, 'Baseball', 'Willie Mays', '1951', 'Bowman', '305', 'PSA 5', 30500, 0.02, 'Giants'],
  ['mays-52t', V, 'Baseball', 'Willie Mays', '1952', 'Topps', '261', 'PSA 5', 15200, 0.0, 'Giants'],
  ['williams-54t', V, 'Baseball', 'Ted Williams', '1954', 'Topps', '1', 'PSA 6', 3550, -0.02, 'Red Sox'],
  ['robinson-48l', V, 'Baseball', 'Jackie Robinson', '1948', 'Leaf', '79', 'PSA 5', 40500, 0.01, 'Dodgers'],
  ['rose-63t', V, 'Baseball', 'Pete Rose', '1963', 'Topps', '537', 'PSA 7', 3600, -0.03, 'Reds'],
  ['seaver-67t', V, 'Baseball', 'Tom Seaver', '1967', 'Topps', '581', 'PSA 8', 3050, -0.01, 'Mets'],
  ['ryan-68t', V, 'Baseball', 'Nolan Ryan', '1968', 'Topps', '177', 'PSA 8', 18200, 0.06, 'Mets'],
  ['reggie-69t', V, 'Baseball', 'Reggie Jackson', '1969', 'Topps', '260', 'PSA 8', 2480, -0.02, 'Athletics'],
  ['brown-58t', V, 'Football', 'Jim Brown', '1958', 'Topps', '62', 'PSA 7', 4550, 0.02, 'Browns'],
  ['unitas-57t', V, 'Football', 'Johnny Unitas', '1957', 'Topps', '138', 'PSA 8', 6050, -0.01, 'Colts'],
  ['namath-65t', V, 'Football', 'Joe Namath', '1965', 'Topps', '122', 'PSA 7', 8100, -0.02, 'Jets'],
  ['payton-76t', V, 'Football', 'Walter Payton', '1976', 'Topps', '148', 'PSA 9', 4600, 0.01, 'Bears'],
  ['russell-57t', V, 'Basketball', 'Bill Russell', '1957', 'Topps', '77', 'PSA 7', 8050, 0.0, 'Celtics'],
  ['wilt-61f', V, 'Basketball', 'Wilt Chamberlain', '1961', 'Fleer', '8', 'PSA 7', 7050, -0.01, 'Warriors'],
  ['alcindor-69t', V, 'Basketball', 'Lew Alcindor', '1969', 'Topps', '25', 'PSA 7', 4500, 0.0, 'Bucks'],
  ['gretzky-79opc', V, 'Hockey', 'Wayne Gretzky', '1979', 'O-Pee-Chee', '18', 'PSA 8', 22300, 0.02, 'Oilers'],
  ['orr-66t', V, 'Hockey', 'Bobby Orr', '1966', 'Topps', '35', 'PSA 7', 15100, -0.01, 'Bruins'],
  ['jordan-86f', V, 'Basketball', 'Michael Jordan', '1986', 'Fleer', '57', 'PSA 9', 9050, -0.03, 'Bulls'],
  ['birdmagic-80t', V, 'Basketball', 'Bird / Magic / Erving', '1980', 'Topps', '', 'PSA 9', 3200, -0.02, 'Celtics/Lakers/76ers', 'Bird Magic Erving 1980 Topps'],
  // ---------- MODERN (25) ----------
  ['ohtani-18tu', M, 'Baseball', 'Shohei Ohtani', '2018', 'Topps Update', 'US1', 'PSA 10', 1800, 0.06, 'Dodgers'],
  ['skenes-24tcu', M, 'Baseball', 'Paul Skenes', '2024', 'Topps Chrome Update', '', 'PSA 10', 250, -0.08, 'Pirates'],
  ['anthony-25tc', M, 'Baseball', 'Roman Anthony', '2025', 'Topps Chrome', '', 'PSA 10', 180, -0.06, 'Red Sox'],
  ['soto-18tcu', M, 'Baseball', 'Juan Soto', '2018', 'Topps Chrome Update', '', 'PSA 10', 350, -0.03, 'Mets'],
  ['acuna-18tc', M, 'Baseball', 'Ronald Acuña Jr.', '2018', 'Topps Chrome', '193', 'PSA 10', 300, -0.04, 'Braves'],
  ['edlc-23tcu', M, 'Baseball', 'Elly De La Cruz', '2023', 'Topps Chrome Update', '', 'PSA 10', 150, -0.07, 'Reds'],
  ['wemby-23p', M, 'Basketball', 'Victor Wembanyama', '2023-24', 'Panini Prizm', '136', 'PSA 10', 900, 0.03, 'Spurs'],
  ['flagg-25tc', M, 'Basketball', 'Cooper Flagg', '2025-26', 'Topps Chrome', '', 'PSA 10', 400, -0.09, 'Mavericks'],
  ['luka-18p', M, 'Basketball', 'Luka Dončić', '2018-19', 'Panini Prizm', '280', 'PSA 10', 1400, -0.02, 'Lakers', 'Luka Doncic 2018 Prizm 280'],
  ['ant-20p', M, 'Basketball', 'Anthony Edwards', '2020-21', 'Panini Prizm', '258', 'PSA 10', 450, -0.04, 'Timberwolves'],
  ['sga-18p', M, 'Basketball', 'Shai Gilgeous-Alexander', '2018-19', 'Panini Prizm', '170', 'PSA 10', 1100, 0.02, 'Thunder'],
  ['harper-25tc', M, 'Basketball', 'Dylan Harper', '2025-26', 'Topps Chrome', '', 'PSA 10', 120, -0.10, 'Spurs'],
  ['clark-24p', M, 'Basketball', 'Caitlin Clark', '2024', 'Panini Prizm WNBA', '', 'PSA 10', 500, -0.05, 'Fever'],
  ['mahomes-17p', M, 'Football', 'Patrick Mahomes', '2017', 'Panini Prizm', '269', 'PSA 10', 2500, -0.03, 'Chiefs'],
  ['daniels-24p', M, 'Football', 'Jayden Daniels', '2024', 'Panini Prizm', '', 'PSA 10', 300, -0.06, 'Commanders'],
  ['caleb-24p', M, 'Football', 'Caleb Williams', '2024', 'Panini Prizm', '', 'PSA 10', 120, -0.05, 'Bears'],
  ['burrow-20p', M, 'Football', 'Joe Burrow', '2020', 'Panini Prizm', '307', 'PSA 10', 600, -0.04, 'Bengals'],
  ['allen-18p', M, 'Football', 'Josh Allen', '2018', 'Panini Prizm', '205', 'PSA 10', 900, 0.02, 'Bills'],
  ['hunter-25p', M, 'Football', 'Travis Hunter', '2025', 'Panini Prizm', '', 'PSA 10', 200, -0.07, 'Jaguars'],
  ['dart-25p', M, 'Football', 'Jaxson Dart', '2025', 'Panini Prizm', '', 'PSA 10', 180, -0.08, 'Giants'],
  ['maye-24p', M, 'Football', 'Drake Maye', '2024', 'Panini Prizm', '', 'PSA 10', 250, 0.04, 'Patriots'],
  ['purdy-22p', M, 'Football', 'Brock Purdy', '2022', 'Panini Prizm', '', 'PSA 10', 150, -0.02, '49ers'],
  ['mendoza-26', M, 'Football', 'Fernando Mendoza', '2026', 'Rookie (flagship RC set at launch)', '', 'PSA 10', 250, 0.14, 'NFL rookie', 'Fernando Mendoza rookie card'],
  ['bedard-23yg', M, 'Hockey', 'Connor Bedard', '2023-24', 'Upper Deck Young Guns', '201', 'PSA 10', 700, -0.03, 'Blackhawks'],
  ['yamal-24tcucl', M, 'Soccer', 'Lamine Yamal', '2024-25', 'Topps Chrome UCL', '', 'PSA 10', 600, -0.06, 'Barcelona'],
];

// Seeded RNG so the sample data is stable between runs
let seed = 20261130;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

const venues = ['eBay', 'Goldin', 'Fanatics Collect', 'Heritage', 'Pristine'];
const DAYS = 90;
const END = new Date('2026-11-29T00:00:00Z');

const out = cards.map(([id, era, sport, player, year, set, number, grade, base, bias, team, q]) => {
  const vol = era === V ? 0.006 : 0.022; // daily volatility
  // random walk backwards from the base value; bias applied over last 30 days
  const series = new Array(DAYS);
  series[DAYS - 1] = base;
  for (let i = DAYS - 2; i >= 0; i--) {
    const drift = i >= DAYS - 31 ? bias / 30 : (rnd() - 0.5) * 0.002;
    series[i] = series[i + 1] / (1 + drift + gauss() * vol);
  }
  const round = (n) => (n >= 10000 ? Math.round(n / 50) * 50 : n >= 1000 ? Math.round(n / 5) * 5 : Math.round(n));
  const s = series.map(round);
  const value = s[DAYS - 1];
  const pct = (a, b) => +(((a - b) / b) * 100).toFixed(1);
  const d = new Date(END); d.setUTCDate(d.getUTCDate() - Math.floor(rnd() * (era === V ? 12 : 3)));
  const query = q || `${year.slice(0, 4)} ${set} ${player} ${number ? '#' + number : ''} ${grade}`.replace(/\s+/g, ' ').trim();
  return {
    id, era, sport, player, year, set, number, grade, team,
    title: `${year} ${set}${number ? ' #' + number : ''}`,
    query,
    value,
    change: { d1: pct(s[DAYS - 1], s[DAYS - 2]), d7: pct(s[DAYS - 1], s[DAYS - 8]), d30: pct(s[DAYS - 1], s[DAYS - 31]), d90: pct(s[DAYS - 1], s[0]) },
    series: s,
    lastSale: { price: round(value * (1 + gauss() * 0.03)), venue: venues[Math.floor(rnd() * venues.length)], date: d.toISOString().slice(0, 10) },
    sample: true,
  };
});

const header = `// Bullpen 50 watchlist. Generated by tools/gen-sample-data.js\n// NOTE: value/series/lastSale are SAMPLE numbers for the design preview.\n`;
fs.writeFileSync(path.join(__dirname, '..', 'js', 'data-cards.js'), header + 'window.BPM_CARDS = ' + JSON.stringify({ asOf: '2026-11-29', sample: true, seriesEnd: '2026-11-29', cards: out }) + ';\n');
console.log('cards', out.length, out.filter(c => c.era === V).length, 'vintage');
