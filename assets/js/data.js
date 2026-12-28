/* ==========================================================================
   NAP — Kingdom 1886 | SITE DATA
   --------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT to keep the site up to date.
   Everything below is plain data. Keep the commas and quotes where they are.
   ========================================================================== */

const SITE = {
  kingdom: "1886",
  // Shown in the footer. Set to "" to hide.
  discord: "",
  // Who maintains this page.
  maintainer: "Kingdom 1886 NAP Council",
  // Change this whenever you update the alliance list below.
  lastUpdated: "28 December 2026",
};

/* --------------------------------------------------------------------------
   ALLIANCES
   --------------------------------------------------------------------------
   One entry per alliance FAMILY (main + its farm + its academy).

   {
     tag:      "ABC",              // 3-letter in-game tag, no brackets
     name:     "Alliance Name",
     r5:       "R5 in-game name",
     bear:     ["12:00", "20:00"], // bear trap times, 24h UTC. [] if none yet.
     farm:     { tag: "ABF", name: "...", r5: "..." },   // or null
     academy:  { tag: "ABA", name: "...", r5: "..." },   // or null
     extra:    { tag: "ABK", name: "...", r5: "...",     // or null — any further
                 label: "KvK alliance" },                //   alliance in the family
     note:     "",                 // optional short line shown under the name
     decree:   [                   // optional — the in-game Alliance Decree, one
       "First line",               //   string per line; "" leaves a blank line.
       "",                         //   Shown as a full-width row on the card.
       "Second paragraph",         //   [] or leave it out to hide the row.
     ],
   }

   Every tag listed in an entry — main, farm, academy and extra — counts as
   part of that alliance family and is covered by the pact.

   >>> REPLACE THE EXAMPLE ROWS BELOW WITH YOUR REAL KINGDOM 1886 DATA. <<<
   -------------------------------------------------------------------------- */

const ALLIANCES = [
  {
    tag: "A86",
    name: "Apex Predators",
    r5: "Defiant",
    bear: ["01:10", "15:00"],
    farm:    { tag: "86a", name: "", r5: "" },
    academy: null,
    note: "",
    decree: [
      "Together we Grow, Share and Fight. APX/A86 is our alliance but 1886 is our home.",
      "",
      "To join, must be active and selfless. Tc30 and 50M power minimums. Send a private message to any R4.",
      "",
      "Bear 1 - 15:00 UTC",
      "Bear 2 - 01:10 UTC",
      "Very organized",
      "",
      "Always top Vikings",
    ],
  },
  {
    tag: "D86",
    name: "Dragons",
    r5: "VaLiBeY",
    bear: ["14:00", "18:00", "20:00"],
    farm:    { tag: "D8F", name: "", r5: "" },
    academy: { tag: "86D", name: "", r5: "" },
    note: "",
    decree: [
      "Welcome to the Dragon Family",
      "",
      "Join a loyal and battle-ready community",
      "",
      "Contact R5/R4 to join.",
      "",
      "BT: 15:00 & 18:00 & 22:00 UTC",
      "",
      "D86 - Main Alliance",
      "86D - Academy Alliance",
      "D8F - Farm Alliance",
      "Together we grow, fight, and win.",
    ],
  },
  {
    tag: "W86",
    name: "WIN",
    r5: "Gio",
    bear: ["13:00", "19:00", "23:00"],
    farm:    { tag: "86W", name: "", r5: "" },
    academy: { tag: "W8F", name: "", r5: "" },
    note: "",
    decree: [
      "At WIN we grow and succeed together. Come join us to help us in learning and growing with the freedom to enjoy the game as you wish. We always show up strong to a fight and always WIN.",
      "",
      "Please message any R4 or R5 to learn more and ask about joining.",
      "",
      "Bear Trap 1: 23:00 UTC",
      "Bear Trap 2: 13:00 UTC",
    ],
  },
  {
    tag: "FTA",
    name: "First To Ascend",
    r5: "E M B L U E",
    bear: ["14:15", "23:00"],
    farm:    { tag: "F86", name: "", r5: "" },
    academy: null,
    note: "",
    decree: [
      "FTA stands for unity, loyalty and mutual respect. We support one another, act as one team and work together to strengthen our alliance and Kingdom 1886. Every member matters, and the good of the alliance comes before individual ambitions. United, we are stronger!",
    ],
  },
  {
    tag: "TCO",
    name: "Taco",
    r5: "Lord Taco",
    bear: ["14:00", "00:00"],
    farm:    null,
    academy: null,
    note: "",
    decree: [
      "One taco to rule them all, one taco to find them, one taco to bring them all and in the cheese bind them in the Land of Taco Bell where the stomachs ache.",
    ],
  },
  {
    tag: "T86",
    name: "Gemstone Tavern",
    r5: "BearQueen Lace, JustFio & jayjewel",
    bear: ["02:00", "21:00"],
    farm:    null,
    academy: null,
    note: "",
    decree: [
      "A mama bear and her cubs\u2026 but seriously, we are a group of friends who value loyalty, kindness, and helpfulness. Experience players and new players both are welcome to help each other and grow together <3",
      "",
      "We have 3 R5 leaders: JustFio, jayjewel, and Lace",
    ],
  },
  {
    tag: "C86",
    name: "",
    r5: "CristinaPc",
    bear: ["02:00", "20:00"],
    farm:    null,
    academy: { tag: "c86", name: "", r5: "" },
    note: "",
    decree: [
      "Peace and love",
    ],
  },
  {
    tag: "KVK",
    name: "",
    r5: "Reliant (Defiant)",
    bear: [],
    farm:    null,
    academy: null,
    note: "KvK alliance",
    decree: [
      "1886 United KvK Alliance",
    ],
  },
];

/* --------------------------------------------------------------------------
   BLACKLIST
   --------------------------------------------------------------------------
   Players who have lost NAP protection. One entry per ruling.

   {
     id:       "292721357",        // in-game account ID — the thing that never changes
     name:     "CurrentName",      // name they go by now
     aka:      ["OldName"],        // other names they have used. [] if none.
     alliance: "",                 // tag at the time of the ruling, "" if none
     offence:  "",                 // "" shows as "not published" — fill in when known
     listed:   "2026-09-01",       // YYYY-MM-DD, or "" if unknown
     until:    "2026-09-15",       // YYYY-MM-DD, or null for open-ended
     status:   "active" | "lifted",// "lifted" = council ended it early
     ruling:   "",                 // optional one-line note shown under the offence
   }

   Entries whose `until` date has passed are shown as EXPIRED automatically —
   you do not need to edit them. Leave them in place as a record, or delete them.
   -------------------------------------------------------------------------- */

const BLACKLIST = [
  {
    id: "292721357",
    name: "REVENGE",
    aka: ["erenoar"],
    alliance: "",
    offence: "",
    listed: "",
    until: null,
    status: "active",
    ruling: "",
  },
  {
    id: "289608604",
    name: "Murti",
    aka: [],
    alliance: "",
    offence: "Harassment",
    listed: "",
    until: null,
    status: "active",
    ruling: "",
  },
  {
    id: "292361256",
    name: "ZlyyD",
    aka: ["Fantoo"],
    alliance: "",
    offence: "",
    listed: "",
    until: null,
    status: "active",
    ruling: "",
  },
  {
    id: "289445200",
    name: "Kato!",
    aka: [],
    alliance: "",
    offence: "Harassment",
    listed: "",
    until: null,
    status: "active",
    ruling: "Listed until they apologise.",
  },
  {
    id: "290313734",
    name: "Ashes of Hell",
    aka: ["Ruler of the Sun"],
    alliance: "",
    offence: "",
    listed: "",
    until: null,
    status: "active",
    ruling: "",
  },
  {
    id: "289952309",
    name: "T\u00fcrkbeyi",
    aka: [],
    alliance: "",
    offence: "Aggression",
    listed: "2026-09-01",
    until: null,
    status: "active",
    ruling: "",
  },
  {
    id: "308298844",
    name: "leave me",
    aka: ["Quarterstaff", "Let Me Go"],
    alliance: "",
    offence: "Harassment",
    listed: "2026-09-24",
    until: null,
    status: "active",
    ruling: "Jumped into KvK to hide.",
  },
  {
    id: "367528939",
    name: "OjOnara_오조",
    aka: [],
    alliance: "",
    offence: "",
    listed: "2026-09-24",
    until: null,
    status: "active",
    ruling: "",
  },
];

/* --------------------------------------------------------------------------
   SANCTUARY & FORTRESS ASSIGNMENTS
   --------------------------------------------------------------------------
   The public board of who holds what.

   Update `weekStart` / `weekEnd` every rotation (YYYY-MM-DD) — the site shows a
   "may be out of date" banner automatically once weekEnd has passed. Leave both
   as "" to hide the dates entirely.

   objectives: {
     type:     "sanctuary" | "fortress",
     name:     "Objective name as it appears on the map",
     alliance: "ABC",              // tag holding it, "" if not picked yet
     r5:       "Contact name",     // optional
     status:   "assigned" | "ffa", // ffa = free-for-all, open to any alliance
     note:     "",                 // optional line under the status
   }

   There are 4 Fortresses and 10 Sanctuaries.
     - Fortresses go to the top 4 NAP alliances by power.
     - Every NAP alliance is assigned a Sanctuary; with 8 alliances in the pact
       that leaves 2 Sanctuaries as free-for-all.
   Rename these slots to the objective names as they appear on the map.
   -------------------------------------------------------------------------- */

const HOLDINGS = {
  weekStart: "",
  weekEnd: "",
  rotationNote: "Picks are made in power order, highest first.",
  objectives: [
    { type: "fortress",  name: "Fortress 1",  alliance: "", r5: "", status: "assigned", note: "" },
    { type: "fortress",  name: "Fortress 2",  alliance: "", r5: "", status: "assigned", note: "" },
    { type: "fortress",  name: "Fortress 3",  alliance: "", r5: "", status: "assigned", note: "" },
    { type: "fortress",  name: "Fortress 4",  alliance: "", r5: "", status: "assigned", note: "" },
    { type: "sanctuary", name: "Sanctuary 1",   alliance: "", r5: "", status: "assigned", note: "" },
    { type: "sanctuary", name: "Sanctuary 2",   alliance: "", r5: "", status: "assigned", note: "" },
    { type: "sanctuary", name: "Sanctuary 3",   alliance: "", r5: "", status: "assigned", note: "" },
    { type: "sanctuary", name: "Sanctuary 4",   alliance: "", r5: "", status: "assigned", note: "" },
    { type: "sanctuary", name: "Sanctuary 5",   alliance: "", r5: "", status: "assigned", note: "" },
    { type: "sanctuary", name: "Sanctuary 6",   alliance: "", r5: "", status: "assigned", note: "" },
    { type: "sanctuary", name: "Sanctuary 7",   alliance: "", r5: "", status: "ffa", note: "" },
    { type: "sanctuary", name: "Sanctuary 8",   alliance: "", r5: "", status: "ffa", note: "" },
    { type: "sanctuary", name: "Sanctuary 9",   alliance: "", r5: "", status: "ffa", note: "" },
    { type: "sanctuary", name: "Sanctuary 10",  alliance: "", r5: "", status: "ffa", note: "" },
  ],
};

/* --------------------------------------------------------------------------
   CURRENT KvK RULINGS
   --------------------------------------------------------------------------
   We negotiate a fresh agreement with each new server every KvK window, so this
   block changes every matchup. Update it as soon as the R5s settle terms.

   status:  "agreed"      — terms are set, the rules below are binding
            "negotiating" — matched up, terms not settled yet
            "none"        — no KvK window active
   Set windowStart / windowEnd (YYYY-MM-DD) and the site shows an
   "out of date" warning on its own once the window has passed.
   -------------------------------------------------------------------------- */

const KVK = {
  status: "negotiating",
  opponent: "",                 // e.g. "Kingdom 2043" — "" if not matched yet
  windowStart: "",              // "2026-09-14"
  windowEnd: "",                // "2026-09-21"
  updated: "",                  // "2026-09-06" — when these terms were last changed
  summary: "",                  // one line shown under the heading
  rules: [
    // One agreed term per line, e.g.:
    // "No hits on the opposing kingdom's TCs before the gates open.",
    // "Tile hits are open for the whole window on both sides.",
  ],
  note: "",                     // anything that isn't a rule (contacts, timings)
};

/* --------------------------------------------------------------------------
   HELPFUL RESOURCES
   --------------------------------------------------------------------------
   Third-party Kingshot tools. Add a card by copying a block.

   { icon: "🛠", name: "...", url: "https://...", what: "short label",
     desc: "what it is useful for" }

   These are community sites run by other people — not by the NAP council.
   -------------------------------------------------------------------------- */

const RESOURCES = [
  {
    icon: "⚔️",
    name: "Kingshot Optimizer",
    url: "https://kingshotoptimizer.com",
    what: "Upgrade & KvK planning",
  },
  {
    icon: "🧮",
    name: "Kingshot Calculator",
    url: "https://kingshotcalculator.com",
    what: "Costs & requirements",
  },
  {
    icon: "🐻",
    name: "APX Tools",
    url: "https://apxtools.org",
    what: "Bear trap formations",
  },
];

/* --------------------------------------------------------------------------
   IN-GAME NOTICES
   --------------------------------------------------------------------------
   Ready-made messages to paste into the game. Each one has a short version for
   the 300-character alliance notice and a longer one for the 500-character
   group message.

   These tokens are filled in automatically, so the tag list and the blacklist
   never go stale:

     {KINGDOM}     1886
     {MAIN_TAGS}   the main alliance tags        A86, D86, W86, ...
     {ALL_TAGS}    each family joined by "-"     A86-86a, D86-D8F-86D, ...
     {BLACKLIST}   listed players with their account IDs
     {BL_COUNT}    how many players are currently listed
     {BEAR_TIMES}  one line per alliance with bear traps  A86 00:10 UTC 15:00 UTC

   The character counters on the page are live — edit the text there before
   copying if a token has pushed a notice over the limit.
   -------------------------------------------------------------------------- */

const NOTICES = [
  {
    key: "tags",           // also shown on the Alliances page
    title: "NAP alliance tags",
    short:
      "K{KINGDOM} NAP — do NOT attack these tags:\n" +
      "{ALL_TAGS}\n" +
      "Every tag above is covered. Never hit a NAP Town Center. NAP tiles only during All Out. Non-NAP: 2 TC hits max. Unsure? Ask your R5.",
    long:
      "K{KINGDOM} NAP alliances — these tags are off limits:\n" +
      "{ALL_TAGS}\n" +
      "Farms, academies and KvK alliances included.\n" +
      "• NAP Town Centers: never attack.\n" +
      "• NAP resource tiles: only during All Out.\n" +
      "• Non-NAP players: 2 TC hits each, max.\n" +
      "• Never hit a march going to bear, a beast or a rally.\n" +
      "Hit someone by mistake? Repay it and tell your R5. Hit yourself? Report it — never retaliate before reporting and getting approval.",
  },
  {
    key: "bears",          // also shown on the Alliances page
    title: "Bear trap times",
    // Built from each alliance's bear: times above, so it always matches the site.
    short:
      "🐻 {KINGDOM} Bear Trap Times:\n\n" +
      "{BEAR_TIMES}",
    long: "",
  },
  {
    title: "All Out rules",
    short:
      "ALL OUT — what is allowed:\n" +
      "• NAP resource tiles: OPEN, this window only.\n" +
      "• NAP Town Centers: STILL OFF LIMITS. All Out changes nothing here.\n" +
      "• Non-NAP: 2 TC hits max, as always.\n" +
      "Report violations to your R5 with a screenshot. Never retaliate before reporting and getting approval.",
    long:
      "ALL OUT is live. What changes and what does not:\n" +
      "OPEN — resource tiles of NAP members, for this window only. They go back to being a violation the moment it closes.\n" +
      "STILL BANNED — attacking a NAP member's Town Center. All Out changes nothing here.\n" +
      "UNCHANGED — non-NAP players stay capped at 2 Town Center hits each.\n" +
      "Hit by someone? Screenshot it and send it to your R5. Never retaliate before reporting and getting approval — hitting back on your own is its own violation.",
  },
  {
    title: "Blacklist",
    short:
      "NAP BLACKLIST ({BL_COUNT}) — may NOT join any NAP alliance, farm or academy:\n" +
      "{BLACKLIST}",
    // No group message for this one — the alliance notice says enough.
    long: "",
  },
  {
    title: "KvK prep guide",
    short:
      "🏆 KvK is over — amazing work!\nSave as much as you can before the next KvK:\nTrue Gold (most important)\nSpeedups (incl. Master)\nGems for hero roulette\nHero shards\nHero forges & Mithril\n👕 Governor Gear & charm materials\n💪 Hero widgets\n🐱 Pet upgrades\n💠 Master Emblem\n📖 Master Manuscripts",
    shortLabel: "Group Info",
    long:
      "👑 KvK Prep Guide 👑\n１｜２｜３｜４｜５\n✅｜⚠｜✅｜⚠｜✅｜ Intel\n✅｜🚫｜✅｜✅｜🚫｜ Gov Charms\n✅｜🆗｜🚫｜🚫｜🆗｜ Truegold\n🆗｜✅｜🚫｜🚫｜🆗｜ Truegold Dust\n✅｜🆗｜🚫｜🚫｜🆗｜ Builds\n✅｜✅｜🚫｜🚫｜✅｜ Master\n⚠｜✅｜⚠｜✅｜✅｜ Gather\n🚫｜✅｜🚫｜🚫｜🆗｜ Research\n🚫｜✅｜✅｜🚫｜🚫｜ Roulette\n🚫｜✅｜✅｜🚫｜🚫｜ Shards\n🚫｜✅｜✅｜🚫｜🚫｜ Mas. Emblem\n🚫｜✅｜✅｜🚫｜🚫｜ Manuscript\n🚫｜⚠｜⚠｜✅｜🆗｜ Troops\n🚫｜🚫｜✅｜🚫｜✅｜ Pet 🐾\n🚫｜🚫｜🚫｜✅｜✅｜ Widget\n🚫｜🚫｜🚫｜✅｜✅｜ Mithril\n🚫｜🚫｜🚫｜✅｜✅｜ Hammers\n🚫｜🚫｜🚫｜🚫｜✅｜ Gov Gear\n\n✅ Best day　🆗 Optional　⚠ Set-up for best day　🚫 Don't",
    longLabel: "Full guide",
    longLimit: 0,          // no cap — this one does not go in a 500-character box
    rows: 14,
  },
];
