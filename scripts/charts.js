"use strict";

// Render a scalable SVG with native hover labels. All coordinates use the same viewBox.
function chartFrame(xMin, xMax, yMin, yMax, xTicks, yTicks, logarithmic = false) {
  const x = n => 90 + 880 * (n-xMin)/(xMax-xMin || 1);
  const y = n => 402 - 380 * (n-yMin)/(yMax-yMin || 1);
  const tick = n => Number(n.toPrecision(6));
  const grid = xTicks.map(n =>
    `<path d="M${x(n)},22V402"/><text x="${x(n)}" y="426">${tick(n)}</text>`
  ).join("") + yTicks.map(n =>
    `<path d="M90,${y(n)}H970"/><text x="82" y="${y(n)+5}" text-anchor="end">${logarithmic ? "1e"+n : tick(n)}</text>`
  ).join("");
  return {x, y, draw: content =>
    `<svg viewBox="0 0 1000 445" role="group"><g class="grid" text-anchor="middle">${grid}</g>${content}</svg>`};
}

function ticks(start, stop, count) {
  return Array.from({length:count+1}, (_,i) => start + (stop-start)*i/count);
}

// Prefer about eight intervals and avoid excess empty space at either end.
function linearTicks(low, high) {
  if (low === high) {
    const pad = Math.abs(low) * 0.05 || 1;
    low -= pad;
    high += pad;
  }
  const span = high - low;
  const decade = 10 ** Math.floor(Math.log10(span / 8));
  let best;
  for (const factor of [1, 2, 2.5, 5, 10]) {
    const step = factor * decade;
    // Drop floating-point noise before rounding an endpoint outwards.
    const first = Math.floor(Number((low / step).toPrecision(14)));
    const last = Math.ceil(Number((high / step).toPrecision(14)));
    const count = last - first;
    const padding = count * step / span - 1;
    const score = Math.abs(count - 8) + 4 * padding;
    if (!best || score < best.score) best = {first, count, step, score};
  }
  // Integer multiples avoid cumulative drift and give an exact zero tick.
  return Array.from({length: best.count + 1}, (_, i) =>
    Number(((best.first + i) * best.step).toPrecision(14)));
}

function tipAttributes(text) {
  const safe = text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  return `data-tip="" tabindex="0" role="img" aria-label="${safe}"`;
}

function lineChart(selected, rescale, log) {
  const series = selected.map((key,i) => {
    const {min,max} = ranges.get(key);
    const peak = Math.max(Math.abs(min),Math.abs(max));
    const power = rescale && peak ? -Math.floor(Math.log10(peak)) : 0;
    const points = symbols.map(s => {
      const value = raw(key,s);
      if (!Number.isFinite(value)) return null;
      const scaled = value * 10**power;
      return {s, value, height:log ? Math.log10(scaled) : scaled};
    });
    const ink = `hsl(${(i*137.5)%360},80%,38%)`;
    return {key, points, ink, title:label(key) + (power ? ` ×10<sup>${power}</sup>` : "")};
  });
  const heights = series.flatMap(line => line.points.filter(Boolean).map(p => p.height));
  let low = Math.min(...heights), high = Math.max(...heights);
  let yTicks;
  if (log) {
    low = Math.floor(low);
    high = Math.ceil(high);
    if (low === high) high++;
    const stride = Math.ceil((high-low)/12);
    yTicks = ticks(low,high,high-low).filter((_,i) => i % stride === 0);
  } else {
    yTicks = linearTicks(low, high);
    low = yTicks[0];
    high = yTicks[yTicks.length - 1];
  }
  const last = atomicNumbers[symbols[symbols.length-1]];
  const {x,y,draw} = chartFrame(1,last,low,high,[1,...Array.from({length:Math.floor(last/10)},(_,i) => 10*(i+1))],yTicks,log);
  const lines = series.map(({key,points,ink}) => {
    const unit = (properties[key].unit ?? "").replace(/<sup>(.*?)<\/sup>/g, "^$1");
    let path = "", dots = "", command = "M";
    for (const point of points) {
      if (!point) { command = "M"; continue; }
      const {s,value,height} = point;
      const cx = x(atomicNumbers[s]), cy = y(height);
      path += `${command}${cx},${cy}`;
      command = "L";
      const tip = `${s} (${t[s]}) · ${value} ${unit}`.trim();
      dots += `<circle cx="${cx}" cy="${cy}" r="3" ${tipAttributes(tip)}/>`;
    }
    return `<path d="${path}" stroke="${ink}" fill="none"/><g fill="${ink}">${dots}</g>`;
  }).join("");
  const legend = series.map(line => `<span style="color:${line.ink}">● ${line.title}</span>`).join(" ");
  return `<div class="chart">${legend}${draw(lines)}${t.atomicnumber}</div>`;
}

function histogram(key,start,stop,step,count) {
  const bins = Array(count).fill(0);
  // Half-open intervals except for the inclusive final endpoint.
  for (const s of symbols) {
    const v = raw(key,s);
    if (!Number.isFinite(v) || v < start || v > stop) continue;
    const ratio = (v-start)/step;
    const index = Math.floor(ratio + 8*Number.EPSILON*Math.max(1,ratio));
    bins[Math.min(index,count-1)]++;
  }
  const top = Math.max(1,...bins);
  const stride = Math.ceil(top/10);
  const edges = Array.from({length:count},(_,i) => start+i*step);
  const marks = edges.filter((_,i) => i % Math.ceil(count/9) === 0 && stop-edges[i] >= (stop-start)*.08);
  const {x,y,draw} = chartFrame(start,stop,0,top,[...marks,stop],
    Array.from({length:Math.floor(top/stride)+1},(_,i) => i*stride));
  const bars = bins.map((n,i) => {
    const left = edges[i], right = edges[i+1] ?? stop;
    const width = x(right)-x(left);
    const tip = `${+left.toPrecision(12)} – ${+right.toPrecision(12)} · ${t.count} ${n}`;
    return `<rect x="${x(left)+width*.08}" y="${y(n)}" width="${width*.84}" height="${y(0)-y(n)}" fill="#2056bc" ${tipAttributes(tip)}/>`;
  }).join("");
  return `<div class="chart">${t.count}${draw(bars)}${label(key)}</div>`;
}
