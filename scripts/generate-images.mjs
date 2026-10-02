import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "images");
mkdirSync(out, { recursive: true });

const font = "Segoe UI, Arial, sans-serif";

function label(name) {
  return `
    <g>
      <rect x="28" y="428" width="${46 + name.length * 8.4}" height="44" rx="22" fill="rgba(8,53,30,0.62)"/>
      <text x="50" y="456" font-family="${font}" font-size="19" font-weight="600" fill="#ffffff">Teak Resort &#183; ${name}</text>
    </g>`;
}

function sky(id, top, bottom) {
  return `<linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>
    </linearGradient>`;
}

function landscape({ id, name, skyTop, skyBottom, hillFar, hillNear, pool = true, sun = "#fdf6c9" }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>${sky(id, skyTop, skyBottom)}</defs>
  <rect width="800" height="500" fill="url(#sky${id})"/>
  <circle cx="655" cy="95" r="42" fill="${sun}" opacity="0.95"/>
  <path d="M0 260 Q140 170 300 235 T620 215 T800 250 V500 H0 Z" fill="${hillFar}"/>
  <path d="M0 330 Q180 255 380 315 T800 300 V500 H0 Z" fill="${hillNear}"/>
  <!-- teak trees -->
  <g fill="#0f5c2f">
    <rect x="96" y="288" width="10" height="52" rx="4"/>
    <ellipse cx="101" cy="278" rx="46" ry="34"/>
    <rect x="700" y="300" width="10" height="48" rx="4"/>
    <ellipse cx="705" cy="288" rx="40" ry="30"/>
  </g>
  <g fill="#16a34a">
    <ellipse cx="101" cy="266" rx="34" ry="24"/>
    <ellipse cx="705" cy="278" rx="30" ry="21"/>
  </g>
  <!-- cottage -->
  <g>
    <rect x="330" y="252" width="150" height="86" rx="8" fill="#f7f3e8"/>
    <path d="M318 256 L405 200 L492 256 Z" fill="#14532d"/>
    <rect x="356" y="278" width="34" height="34" rx="4" fill="#86efac"/>
    <rect x="424" y="278" width="34" height="50" rx="4" fill="#166534"/>
    <rect x="392" y="316" width="26" height="22" rx="3" fill="#a16207"/>
  </g>
  <rect x="0" y="334" width="800" height="166" fill="#2e9e54"/>
  <path d="M0 334 Q200 316 420 336 T800 330 V360 H0 Z" fill="#24914a" opacity="0.7"/>
  ${
    pool
      ? `<g>
    <rect x="150" y="392" width="250" height="74" rx="24" fill="#dbeafe"/>
    <rect x="158" y="400" width="234" height="58" rx="19" fill="#38bdf8"/>
    <path d="M175 424 q20 -9 40 0 t40 0 t40 0 t40 0 t40 0" stroke="#e0f2fe" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="430" y="404" width="66" height="14" rx="7" fill="#f8fafc"/>
    <rect x="436" y="418" width="8" height="24" rx="4" fill="#94a3b8"/>
    <rect x="482" y="418" width="8" height="24" rx="4" fill="#94a3b8"/>
  </g>`
      : ""
  }
  ${label(name)}
</svg>`;
}

function interior({ id, name, accent = "#16a34a", headboard = "#14532d", beds = "single" }) {
  const bedsMarkup =
    beds === "double"
      ? `<rect x="240" y="270" width="330" height="26" rx="13" fill="${headboard}"/>
         <rect x="262" y="300" width="286" height="130" rx="16" fill="#ffffff"/>
         <rect x="262" y="330" width="286" height="46" fill="#d1fae5"/>
         <rect x="288" y="296" width="92" height="46" rx="10" fill="#ecfdf5"/>
         <rect x="392" y="296" width="92" height="46" rx="10" fill="#ecfdf5"/>`
      : `<rect x="210" y="270" width="200" height="26" rx="13" fill="${headboard}"/>
         <rect x="226" y="300" width="170" height="130" rx="16" fill="#ffffff"/>
         <rect x="226" y="330" width="170" height="46" fill="#d1fae5"/>
         <rect x="244" y="296" width="66" height="44" rx="10" fill="#ecfdf5"/>
         <rect x="430" y="270" width="200" height="26" rx="13" fill="${headboard}"/>
         <rect x="446" y="300" width="170" height="130" rx="16" fill="#ffffff"/>
         <rect x="446" y="330" width="170" height="46" fill="#d1fae5"/>
         <rect x="464" y="296" width="66" height="44" rx="10" fill="#ecfdf5"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>
    <linearGradient id="w${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6faf6"/><stop offset="1" stop-color="#e7f0e8"/>
    </linearGradient>
    <linearGradient id="v${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bfe7f7"/><stop offset="1" stop-color="#d7f2dd"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#w${id})"/>
  <rect x="0" y="430" width="800" height="70" fill="#e2d6bd"/>
  <!-- window with view -->
  <g>
    <rect x="66" y="90" width="176" height="188" rx="16" fill="#ffffff"/>
    <rect x="80" y="104" width="148" height="160" rx="10" fill="url(#v${id})"/>
    <path d="M80 220 Q120 190 160 214 T228 210 V264 H80 Z" fill="#2e9e54"/>
    <rect x="148" y="104" width="6" height="160" fill="#ffffff"/>
  </g>
  <!-- curtain -->
  <path d="M52 78 q30 160 8 214 l-34 0 V78 Z" fill="${accent}" opacity="0.75"/>
  <path d="M256 78 q-30 160 -8 214 l34 0 V78 Z" fill="${accent}" opacity="0.75"/>
  ${bedsMarkup}
  <!-- side table + lamp -->
  <rect x="672" y="330" width="70" height="64" rx="8" fill="#c8b48a"/>
  <rect x="700" y="272" width="10" height="58" fill="#94a3b8"/>
  <ellipse cx="705" cy="266" rx="34" ry="20" fill="${accent}"/>
  ${label(name)}
</svg>`;
}

function poolScene({ id, name }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>${sky(id, "#d6f3e0", "#eaf7ee")}</defs>
  <rect width="800" height="500" fill="url(#sky${id})"/>
  <path d="M0 240 Q200 175 430 230 T800 220 V500 H0 Z" fill="#3fb96a"/>
  <g fill="#0f5c2f">
    <rect x="84" y="214" width="10" height="54" rx="4"/><ellipse cx="89" cy="204" rx="44" ry="32"/>
    <rect x="706" y="226" width="10" height="50" rx="4"/><ellipse cx="711" cy="216" rx="38" ry="28"/>
  </g>
  <rect x="0" y="268" width="800" height="232" fill="#e6e0cd"/>
  <rect x="70" y="300" width="660" height="168" rx="34" fill="#bae6fd"/>
  <rect x="84" y="314" width="632" height="140" rx="26" fill="#38bdf8"/>
  <g stroke="#e0f2fe" stroke-width="5" fill="none" stroke-linecap="round">
    <path d="M130 356 q24 -12 48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0"/>
    <path d="M170 408 q24 -12 48 0 t48 0 t48 0 t48 0 t48 0 t48 0"/>
  </g>
  <!-- loungers -->
  <g>
    <rect x="112" y="474" width="120" height="16" rx="8" fill="#ffffff" transform="rotate(-6 172 482)"/>
    <rect x="580" y="474" width="120" height="16" rx="8" fill="#ffffff" transform="rotate(5 640 482)"/>
  </g>
  <circle cx="400" cy="120" r="36" fill="#fdf6c9"/>
  ${label(name)}
</svg>`;
}

function foodScene({ name }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <rect width="800" height="500" fill="#f3efe4"/>
  <rect x="0" y="330" width="800" height="170" fill="#c9a26b"/>
  <rect x="0" y="330" width="800" height="14" fill="#b58e56"/>
  <g>
    <ellipse cx="400" cy="400" rx="190" ry="76" fill="#ffffff"/>
    <ellipse cx="400" cy="400" rx="158" ry="60" fill="#f8fafc"/>
    <ellipse cx="360" cy="392" rx="58" ry="34" fill="#16a34a"/>
    <ellipse cx="444" cy="388" rx="46" ry="30" fill="#22c55e"/>
    <ellipse cx="404" cy="416" rx="52" ry="24" fill="#a16207"/>
    <circle cx="470" cy="414" r="16" fill="#ef4444"/>
    <circle cx="330" cy="418" r="13" fill="#f59e0b"/>
  </g>
  <g>
    <ellipse cx="180" cy="392" rx="52" ry="22" fill="#ffffff"/>
    <ellipse cx="180" cy="386" rx="40" ry="15" fill="#d1fae5"/>
    <rect x="614" y="352" width="12" height="86" rx="6" fill="#94a3b8"/>
    <ellipse cx="620" cy="344" rx="30" ry="16" fill="${"#16a34a"}"/>
  </g>
  <g stroke="#cbd5e1" stroke-width="6" fill="none" stroke-linecap="round">
    <path d="M368 250 q10 -20 0 -40"/><path d="M400 242 q10 -22 0 -44"/><path d="M432 250 q10 -20 0 -40"/>
  </g>
  ${label(name)}
</svg>`;
}

function eventScene({ id, name }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs><linearGradient id="e${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#08351e"/><stop offset="1" stop-color="#0f5c2f"/>
  </linearGradient></defs>
  <rect width="800" height="500" fill="url(#e${id})"/>
  <g stroke="#22c55e" stroke-width="3" fill="none" opacity="0.8">
    <path d="M0 90 Q200 150 400 96 T800 104"/>
    <path d="M0 150 Q200 210 400 156 T800 164"/>
  </g>
  <g fill="#fde68a">
    <circle cx="120" cy="120" r="7"/><circle cx="260" cy="130" r="7"/><circle cx="400" cy="118" r="7"/>
    <circle cx="540" cy="130" r="7"/><circle cx="680" cy="124" r="7"/>
    <circle cx="190" cy="176" r="6"/><circle cx="330" cy="184" r="6"/><circle cx="470" cy="178" r="6"/><circle cx="610" cy="184" r="6"/>
  </g>
  <!-- stage arch -->
  <g>
    <rect x="250" y="230" width="300" height="200" rx="16" fill="#0a3d24" stroke="#22c55e" stroke-width="4"/>
    <path d="M250 300 a150 110 0 0 1 300 0" fill="none" stroke="#4ade80" stroke-width="6"/>
    <circle cx="400" cy="278" r="30" fill="#22c55e" opacity="0.35"/>
    <rect x="330" y="360" width="140" height="14" rx="7" fill="#4ade80"/>
    <rect x="352" y="386" width="96" height="10" rx="5" fill="#86efac" opacity="0.7"/>
  </g>
  <g fill="#22c55e">
    <circle cx="130" cy="330" r="26"/><circle cx="168" cy="370" r="20"/><circle cx="106" cy="384" r="17"/>
    <circle cx="668" cy="336" r="26"/><circle cx="632" cy="376" r="20"/><circle cx="694" cy="390" r="17"/>
  </g>
  <g fill="#fde68a">
    <circle cx="92" cy="252" r="5"/><circle cx="720" cy="240" r="5"/><circle cx="580" cy="452" r="5"/><circle cx="210" cy="456" r="5"/>
  </g>
  ${label(name)}
</svg>`;
}

function natureScene({ id, name }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>${sky(id, "#cfeedd", "#eefaf1")}</defs>
  <rect width="800" height="500" fill="url(#sky${id})"/>
  <circle cx="620" cy="108" r="38" fill="#fdf6c9"/>
  <path d="M0 250 L180 140 L340 240 L500 160 L660 250 L800 190 V500 H0 Z" fill="#2e9e54" opacity="0.85"/>
  <path d="M0 320 L220 230 L420 320 L620 250 L800 330 V500 H0 Z" fill="#1a7a40"/>
  <path d="M0 400 Q240 350 520 400 T800 386 V500 H0 Z" fill="#14532d"/>
  <g fill="#0a3d24">
    <rect x="120" y="330" width="12" height="70" rx="5"/><ellipse cx="126" cy="316" rx="52" ry="38"/>
    <rect x="356" y="356" width="10" height="56" rx="4"/><ellipse cx="361" cy="344" rx="42" ry="30"/>
    <rect x="600" y="338" width="12" height="64" rx="5"/><ellipse cx="606" cy="324" rx="48" ry="34"/>
  </g>
  <g fill="#16a34a">
    <ellipse cx="126" cy="304" rx="38" ry="26"/><ellipse cx="361" cy="334" rx="30" ry="21"/><ellipse cx="606" cy="312" rx="35" ry="24"/>
  </g>
  <path d="M60 500 Q180 440 300 470 T560 460 T800 480" stroke="#d1fae5" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.8"/>
  ${label(name)}
</svg>`;
}

const images = {
  "hero.svg": landscape({ id: "h", name: "Karjat", skyTop: "#d3f3e0", skyBottom: "#f0faf3", hillFar: "#7fd8a0", hillNear: "#3fb96a" }),
  "about.svg": natureScene({ id: "a", name: "Our Gardens" }),
  "room-deluxe.svg": interior({ id: "d", name: "Deluxe Cottage", beds: "single" }),
  "room-family.svg": interior({ id: "f", name: "Family Room", beds: "double", accent: "#15803d", headboard: "#166534" }),
  "room-suite.svg": interior({ id: "s", name: "Couple Suite", beds: "single", accent: "#4ade80", headboard: "#166534" }),
  "room-villa.svg": landscape({ id: "v", name: "Group Villa", skyTop: "#dcf5e6", skyBottom: "#f2fbf5", hillFar: "#8fe0ae", hillNear: "#35a95c" }),
  "gal-resort.svg": landscape({ id: "g1", name: "Resort", skyTop: "#d3f3e0", skyBottom: "#eefaf1", hillFar: "#7fd8a0", hillNear: "#3fb96a" }),
  "gal-rooms.svg": interior({ id: "g2", name: "Rooms" }),
  "gal-pool.svg": poolScene({ id: "g3", name: "Pool" }),
  "gal-food.svg": foodScene({ id: "g4", name: "Food" }),
  "gal-activities.svg": natureScene({ id: "g5", name: "Activities" }),
  "gal-events.svg": eventScene({ id: "g6", name: "Events" }),
  "gal-surroundings.svg": natureScene({ id: "g7", name: "Surroundings" }),
  "vid-resort.svg": landscape({ id: "r1", name: "Resort Tour", skyTop: "#cff4de", skyBottom: "#f0faf3", hillFar: "#79d59b", hillNear: "#37ae61" }),
  "vid-food.svg": foodScene({ id: "r2", name: "Cuisine" }),
  "vid-activities.svg": poolScene({ id: "r3", name: "Activities" }),
};

for (const [file, svg] of Object.entries(images)) {
  writeFileSync(join(out, file), svg.trim(), "utf8");
  console.log("generated", file);
}
console.log("done:", Object.keys(images).length, "images ->", out);