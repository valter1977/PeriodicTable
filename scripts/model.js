"use strict";

const symbols = Object.keys(atomicNumbers).sort((a,b) => atomicNumbers[a] - atomicNumbers[b]);
const keys = Object.keys(properties);
const numeric = keys.filter(k => properties[k].numeric !== false);
const languages = {english, eesti};
let t = english;

function raw(key, symbol) {
  if (key === "atomicnumber") return atomicNumbers[symbol];
  if (key === "symbol") return symbol;
  if (key === "name") return t[symbol];
  const entry = properties[key].values[symbol];
  return entry?.value ?? entry;
}

const ranges = new Map(numeric.map(key => {
  const valid = symbols.filter(s => Number.isFinite(raw(key,s)));
  valid.sort((a,b) => raw(key,a) - raw(key,b));
  const low = valid[0], high = valid[valid.length - 1];
  return [key, {low, high, min: raw(key, low), max: raw(key, high)}];
}));

const temperatures = {solids:293.15, liquids:293.15, gases:293.15};
const groups = {
  solids: s => raw("meltingpoint",s) > temperatures.solids,
  liquids: s => raw("meltingpoint",s) < temperatures.liquids && raw("boilingpoint",s) > temperatures.liquids,
  gases: s => raw("boilingpoint",s) < temperatures.gases,
  metals: s => !groups.metalloids(s) && !groups.nonmetals(s),
  ...Object.fromEntries(Object.entries(members).map(([key,list]) => {
    const set = new Set(list);
    return [key, s => set.has(s)];
  })),
  selements: s => s === "H" || s === "He" || groups.alkali(s) || groups.alkaliearth(s),
  rareearths: s => groups.lanthanides(s) || groups.actinides(s)
};

function preference(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; }
  catch { return fallback; }
}

const settings = {
  precision: preference("PRECISION","4") === "15" ? "15" : "4",
  format: preference("USE_SCIENTIFIC_FORMAT","") ? "plain" : "rich"
};

function formatNumber(x) {
  if (!x) return "0";
  const rounded = settings.precision === "4" ? Number(x.toPrecision(4)) : x;
  const scientific = Math.abs(rounded) < .01 || Math.abs(rounded) >= 1e6;
  const text = scientific ? rounded.toExponential().replace("e+", "e") : String(rounded);
  if (settings.format === "plain") return text;
  return text.replaceAll("-", "−").replace(/e(.+)/, "×10<sup>$1</sup>");
}

function label(key) {
  const unit = properties[key]?.unit;
  return unit ? `${t[key]} [${unit}]` : t[key];
}

function wiki(name, language = "en") {
  return `https://${language}.wikipedia.org/wiki/${encodeURIComponent(name.replaceAll(" ","_"))}`;
}

// Only the bundled catalog and translations supply markup.
function display(key, s, withUnit = false) {
  const p = properties[key];
  const x = raw(key,s);
  if (x == null) return t[p.missing] ?? "—";
  let text = x;
  switch (key) {
    case "crystalstruct":
      return `<button class="bare" data-crystal="${x}" title="${t[x]}"><img src="crystal/${x}-small.png" alt="${t[x]}"></button>`;
    case "discoverer":
      return x.split("|").map(person =>
        `<a target="_blank" rel="noopener" href="${wiki(person)}" title="${person}">${person.split(" ").pop()}</a>`
      ).join("<br>");
    case "electronconf": return x.replace(/\^(\d+) ?/g,"<sup>$1</sup>");
    case "oxidation": return x.replaceAll("-", "−");
    case "discovery": return String(x);
    default: if (typeof x === "number") text = formatNumber(x);
  }
  const note = p?.values?.[s]?.note;
  if (note) text = `<span title="${t[note]}">${text}*</span>`;
  return withUnit && p?.unit ? `${text} ${p.unit}` : text;
}

function color(map, fraction) {
  const x = Math.max(0, Math.min(1, fraction));
  let channels;
  if (map === "red") channels = [1,1-x,1-x];
  else if (map === "yellow") channels = [Math.sqrt(x+.2),Math.sqrt(1.1-x),0];
  else if (x < .5) channels = [0,Math.sqrt(2*x),Math.sqrt(1-2*x)];
  else channels = [Math.sqrt(2*x-1),Math.sqrt(2-2*x),0];
  const peak = Math.max(...channels);
  return `rgb(${channels.map(c => Math.round(255*c/peak)).join(",")})`;
}
