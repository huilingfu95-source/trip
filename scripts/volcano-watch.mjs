// Checks the newest USGS Kīlauea notice and pushes a phone alert (ntfy) when a new
// eruption forecast appears or an eruption starts. Runs on GitHub Actions every 12 hours
// (.github/workflows/volcano.yml), whether or not anyone has the website open.
//   NTFY_TOPIC  ntfy.sh topic to publish to
//   DRY_RUN=1   print the alert instead of sending it
import fs from "node:fs";

const TOPIC = process.env.NTFY_TOPIC;
const DRY = process.env.DRY_RUN === "1";
const STATE = "data/volcano-state.json";
const BIG_ISLAND_DAYS = [18, 19, 20, 21]; // December 2026
const MON = { january: 0, february: 1, march: 2, april: 3, may: 4, june: 5, july: 6, august: 7, september: 8, october: 9, november: 10, december: 11 };
const dn = (y, m, d) => Math.round(Date.UTC(y, m, d) / 864e5);
const fmt = (x) => { const t = new Date(x * 864e5); return `${t.getUTCMonth() + 1}/${t.getUTCDate()}`; };
const fmtRange = (r) => (r[0] === r[1] ? fmt(r[0]) : `${fmt(r[0])}–${fmt(r[1])}`);

const res = await fetch("https://volcanoes.usgs.gov/hans-public/api/volcano/newestForVolcano/332010", {
  headers: { "User-Agent": "hawaii-trip-volcano-watch" },
});
if (!res.ok) throw new Error(`USGS HTTP ${res.status}`);
const j = await res.json();

const html = (j.noticeSections || []).map((s) => s.sectionHtml || "").join(" ") || j.noticeHtml || "";
const text = html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const summary = ((text.match(/Summary:\s*(.+?)(?=\s(?:Overview|Summit Observations|Rift Zone Observations|Analysis)\s?:|$)/) || [])[1] || text.slice(0, 400)).trim();
const sent = new Date((j.sent_unixtime || 0) * 1000 || Date.now());
const mk = (mon, day) => {
  const m = MON[String(mon || "").toLowerCase()];
  if (m == null) return null;
  let y = sent.getUTCFullYear();
  if (m < sent.getUTCMonth() - 6) y++;
  return dn(y, m, +day);
};
const find = (re) => summary.match(re) || text.match(re);

let ep = null, win = null, likely = null;
const w = find(/episode (\d+)[^.]{0,90}?between ([A-Z][a-z]+) (\d{1,2})(?:, \d{4})? and (?:([A-Z][a-z]+) )?(\d{1,2})/i);
if (w) { ep = +w[1]; const a = mk(w[2], w[3]), b = mk(w[4] || w[2], w[5]); if (a != null && b != null) win = [a, b]; }
const l = find(/([A-Z][a-z]+) (\d{1,2})(?:\s*(?:-|–|to|and)\s*(?:([A-Z][a-z]+) )?(\d{1,2}))? (?:being )?most likely/) ||
  find(/most likely (?:on |between |around )?([A-Z][a-z]+) (\d{1,2})(?:\s*(?:-|–|to|and)\s*(?:([A-Z][a-z]+) )?(\d{1,2}))?/);
if (l && MON[l[1].toLowerCase()] != null) { const a = mk(l[1], l[2]), b = mk(l[3] || l[1], l[4] || l[2]); if (a != null && b != null) likely = [a, b]; }
const s = summary.toLowerCase();
const paused = /paus|has ended|not erupting|has stopped|no active/.test(s);
const active = !paused && /(fountain|eruption|lava)[^.]{0,60}(ongoing|underway|continu|began|begun|started|resumed|is occurring|is active)|episode \d+ (began|is underway|is ongoing|continues|started)|is erupting/.test(s);
const epNow = active ? +((summary.match(/episode (\d+)/i) || [])[1] || 0) || null : null;

let key = null, title = "", message = "", priority = 3;
if (active) {
  key = `active-${epNow || sent.toISOString().slice(0, 10)}`;
  title = `🌋 Kīlauea is erupting${epNow ? ` (episode ${epNow})` : ""}`;
  message = "Fountaining usually lasts under 12 hours. Open the trip site: the Volcano tab puts the eruption viewpoints first.";
  priority = 5;
} else if (win) {
  const r = likely || win;
  const hits = BIG_ISLAND_DAYS.filter((d) => dn(2026, 11, d) >= r[0] && dn(2026, 11, d) <= r[1]);
  key = `forecast-${ep}-${win.join("-")}-${(likely || []).join("-")}`;
  title = `🌋 Episode ${ep ?? "next"} forecast: ${fmtRange(win)}${likely ? `, most likely ${fmtRange(likely)}` : ""}`;
  message = hits.length
    ? `That's during your Big Island days (12/${hits.join(", 12/")})! The trip site moves the volcano day to match.`
    : "Not during your Big Island days (12/18–12/21); the plan stays the same.";
  priority = hits.length ? 5 : 3;
}

console.log("USGS summary:", summary.slice(0, 300));
console.log("alert:", { key, title, message });

const state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : {};
if (!key || key === state.notified) { console.log("No new alert."); process.exit(0); }
if (DRY || !TOPIC) { console.log(DRY ? "DRY_RUN: not sending." : "NTFY_TOPIC not set: not sending."); process.exit(0); }

const push = await fetch("https://ntfy.sh/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    topic: TOPIC, title, priority, tags: ["volcano"],
    message: `${message}\n\nUSGS: ${summary.slice(0, 280)}`,
    click: "https://www.usgs.gov/volcanoes/kilauea",
  }),
});
if (!push.ok) throw new Error(`ntfy HTTP ${push.status}`);
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(STATE, JSON.stringify({ notified: key, title, at: new Date().toISOString() }, null, 2) + "\n");
console.log("Alert sent.");
