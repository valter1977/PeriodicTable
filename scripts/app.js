"use strict";

(() => {
  const find = selector => document.querySelector(selector);
  const main = find("main");
  const tools = ["groups","data","colormap","plot","histogram","table","layout","search","settings","exit"];
  const state = {
    layout:"stdtable", property:"", scale:"linear", map:"rainbow",
    groups:new Set(), match:"inanygroup", selected:"",
    plot:new Set(), rescale:false, logscale:false,
    histogram:"", start:"", stop:"", step:"", columns:Array(9).fill("")
  };
  const panels = new Map();
  let layer = 1;

  // Each window needs its own overlay, timer, and viewport coordinates.
  function installTooltips(doc) {
    const win = doc.defaultView;
    const tooltip = doc.createElement("div");
    tooltip.className = "dialog-tooltip";
    tooltip.hidden = true;
    tooltip.setAttribute("aria-hidden", "true");
    doc.body.append(tooltip);
    let timer;

    function hide() {
      win.clearTimeout(timer);
      tooltip.hidden = true;
    }

    function show(event) {
      const anchor = event.target.closest("button.symbol, button.tool, .chart [data-tip]");
      if (!anchor) return;
      win.clearTimeout(timer);
      tooltip.textContent = anchor.dataset.element
        ? t[anchor.dataset.element] : anchor.getAttribute("aria-label");
      tooltip.hidden = false;
      const rect = anchor.getBoundingClientRect();
      const top = rect.top - tooltip.offsetHeight - 2;
      const rightLimit = doc.documentElement.clientWidth - tooltip.offsetWidth;
      tooltip.style.left = Math.max(0, Math.min(rect.left, rightLimit)) + "px";
      tooltip.style.top = (top < 0 ? rect.bottom : top) + "px";
      tooltip.style.zIndex = ++layer;
      timer = win.setTimeout(hide, 5000);
    }

    doc.addEventListener("mouseover", show);
    doc.addEventListener("focusin", show);
    doc.addEventListener("focusout", hide);
    doc.addEventListener("pointerdown", hide);
    doc.addEventListener("click", hide);
    doc.addEventListener("keydown", event => {
      if (event.key === "Escape" && !tooltip.hidden) {
        hide();
        event.preventDefault();
      }
    });
    tooltip.addEventListener("mouseenter", hide);
    win.addEventListener("scroll", hide, true);
    win.addEventListener("resize", hide);
    win.addEventListener("blur", hide);
    return hide;
  }

  const hideTooltip = installTooltips(document);

  function translate(language) {
    t = {...english, ...languages[language]};
    document.documentElement.lang = t.langid;
    document.title = find("#title").textContent = t.maintitle;
    find("nav").innerHTML = tools.map(key =>
      `<button class="tool" data-tool="${key}" data-element="${t[key+"hint"] ? key+"hint" : key}"><img src="icons/${key}.png" alt="">${t[key]}</button>`
    ).join("");
    find("#languages").innerHTML = Object.keys(languages).map(key =>
      `<button class="bare" data-language="${key}" title="${key}"><img src="lang/${key}.png" alt="${key}"></button>`
    ).join("");
    buildTable();
    for (const panel of panels.values()) render(panel);
  }

  function buildTable() {
    const byNumber = new Map(symbols.map(s => [atomicNumbers[s],s]));
    main.innerHTML = layouts[state.layout].replace(/\{(\d+)\}/g, (_,number) => {
      const s = byNumber.get(+number);
      return `<td class="cell" id="el-${s}"><button class="symbol" data-element="${s}" aria-label="${s} · ${t[s]}">${s}</button><div></div></td>`;
    });
    for (const key of ["group","period","lanthanides","actinides"]) {
      main.querySelectorAll("."+key).forEach(el => el.title = t[key+"num"] ?? t[key]);
    }
    paint();
  }

  function paint() {
    hideTooltip();
    const {property:key,map,groups:active,match} = state;
    const range = ranges.get(key);
    const mapped = !active.size && range && map !== "none";
    const chosen = Array.from(active,k => groups[k]);
    if (mapped && state.scale === "log" && range.min <= 0) {
      state.scale = "linear";
      alert(t.logerror);
      refresh("colormap");
    }
    const scale = state.scale === "log" ? Math.log : n => n;
    for (const s of symbols) {
      const cell = find("#el-"+s);
      cell.classList.toggle("selected",s === state.selected);
      cell.lastElementChild.innerHTML = key ? display(key,s) : "";
      let background = "";
      if (chosen.length) {
        const method = match === "inanygroup" ? "some" : "every";
        if (chosen[method](includes => includes(s))) background = "yellow";
      } else if (mapped && Number.isFinite(raw(key,s))) {
        const min = scale(range.min);
        background = color(map,(scale(raw(key,s))-min)/(scale(range.max)-min || 1));
      }
      cell.style.backgroundColor = background;
    }
    const info = find("#info");
    info.innerHTML = key ? `<strong>${label(key)}</strong>` : "";
    if (mapped) {
      const stops = ticks(0,1,50).map(x => color(map,x)).join(",");
      const end = s => `${display(key,s)} (${s})`;
      info.insertAdjacentHTML("beforeend",`<div class="scale">${"<span>"}${end(range.low)}${"</span>"}<i style="background:linear-gradient(to right,${stops})"></i>${end(range.high)}</div>`);
    }
  }

  function infoButton(k) {
    return t[k+"info"] || properties[k]?.source
      ? `<button class="bare" data-info="${k}" title="${t.info}"><img src="icons/info-small.png" alt="${t.info}"></button>` : "";
  }

  function explanation(k) {
    const text = (t[k+"info"] ?? "").replace(/<s ([^>]+)>/g,"<strong>$1</strong>")
      .replace(/<([^<>|]+)\|(\w+)\|\w+>/g,'<button class="link" data-info="$2">$1</button>')
      .replace(/<([^<>|]+)\|(https?:\/\/[^>]+)>/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
    const source = properties[k]?.source;
    if (!source) return text;
    const items = [source].flat().map(entry =>
      "<li>"+entry.replace(/^https?:\/\/\S+/, '<a target="_blank" rel="noopener" href="$&">$&</a>')+"</li>");
    return `${text}<p>${t.source}</p><ol>${items.join("")}</ol>`;
  }

  function details(s) {
    const rows = keys.map(k => `<tr><th>${t[k]}</th><td>${display(k,s,true)}</td><td>${infoButton(k)}</td></tr>`);
    const names = Object.keys(groups).filter(k => groups[k](s)).map(k => t[k]);
    const url = wiki(t[s],t.langid);
    return `<table>${rows.join("")}<tr><th>${t.groups}</th><td>${names.join("<br>")}</td></tr></table>
      <p>${t.wikiart} · <a target="_blank" rel="noopener" href="${url}">${t[s]}</a></p>`;
  }

  function choice(name,key,selected,caption = t[key]) {
    const multi = selected instanceof Set;
    const checked = multi ? selected.has(key) : selected === key;
    return `<label><input type="${multi ? "checkbox":"radio"}" name="${name}" value="${key}" ${checked?"checked":""}> ${caption}</label>`;
  }

  function propertyList(name) {
    const categories = new Map();
    for (const k of name === "property" ? keys : numeric) {
      const category = properties[k].category ?? "otherprop";
      if (!categories.has(category)) categories.set(category,[]);
      categories.get(category).push(`<div>${choice(name,k,state[name])}${infoButton(k)}</div>`);
    }
    return '<div class="list">'+Array.from(categories,([category,rows]) =>
      `<details open><summary>${t[category]}</summary>${rows.join("")}</details>`).join("")+"</div>";
  }

  function fields(names, type) {
    return names.map(k => `<label class="field">${t[k]}<input name="${k}" type="${type}" step="any"></label>`).join("");
  }

  const views = {
    element: details,
    info: explanation,
    crystal: k => `<img class="crystal" src="crystal/${k}.png" alt="${t[k]}">`,
    groups: () => '<div class="list">'+Object.keys(groups).map(k =>
      `<div>${choice("groups",k,state.groups)}${infoButton(k)}</div>`).join("")+"</div>"+
      ["inanygroup","ineachgroup"].map(k => choice("match",k,state.match)).join("<br>"),
    data: () => propertyList("property"),
    colormap: () => `<strong>${t.scaling}</strong>`+["linear","log"].map(k => choice("scale",k,state.scale)).join("")+
      `<strong>${t.colormap}</strong>`+["none","rainbow","yellow","red"].map(k => choice("map",k,state.map)).join(""),
    plot: () => propertyList("plot")+["rescale","logscale"].map(k =>
      `<label><input type="checkbox" name="${k}" ${state[k]?"checked":""}>${t[k]}</label>`).join(" "),
    histogram: () => propertyList("histogram")+fields(["start","stop","step"],"number"),
    table: () => state.columns.map((key,i) =>
      `<label class="field">${t.column} ${i+1}<select data-column="${i}">${["","symbol",...keys].map(k =>
        `<option value="${k}" ${key===k?"selected":""}>${t[k || "none"]}</option>`).join("")}</select></label>`).join(""),
    layout: () => Object.keys(layouts).map(k =>
      `<div><button class="bare" data-layout="${k}" title="${t[k]}"><img src="layouts/${k}.png" alt="${t[k]}"></button>${infoButton(k)}</div>`).join(""),
    search: () => fields(["name","symbol","atomicnumber"],"text"),
    settings: () => `<strong>${t.numericaccuracy}</strong>
      ${choice("precision","4",settings.precision,"1.234")} ${choice("precision","15",settings.precision,"1.2345…")}
      <strong>${t.numericformat} ${infoButton("numericformat")}</strong>
      ${choice("format","plain",settings.format,"1.2e3")} ${choice("format","rich",settings.format,"1.2×10³")}`
  };

  function render(panel) {
    const {kind,key} = panel.dataset;
    const title = kind === "element" ? `${t[key][0].toUpperCase()+t[key].slice(1)} (${key})` : t[key || kind];
    const clear = ["groups","data","plot"].includes(kind);
    const submit = ["table","plot","histogram"].includes(kind);
    panel.setAttribute("aria-label",title);
    panel.innerHTML = `<header>${title}<button data-close aria-label="${t.close}">×</button></header>
      <section>${views[kind](key)}</section>
      <footer>${clear?`<button data-clear>${t.clear}</button>`:""}
      ${submit?`<button data-submit>${t.ok}</button>`:""}
      <button data-close>${submit?t.cancel:t.close}</button></footer>`;
    if (kind === "histogram") fillBounds(panel);
  }

  function refresh(kind) {
    for (const panel of panels.values()) if (panel.dataset.kind === kind) render(panel);
  }

  function move(panel,x,y) {
    panel.style.left = Math.max(0,Math.min(x,innerWidth-panel.offsetWidth))+"px";
    panel.style.top = Math.max(0,Math.min(y,innerHeight-panel.offsetHeight))+"px";
  }

  function openPanel(kind,key="",anchor) {
    const id = kind+":"+key;
    let panel = panels.get(id);
    if (!panel) {
      panel = document.createElement("aside");
      panel.setAttribute("role","dialog");
      panel.dataset.kind = kind;
      panel.dataset.key = key;
      panel.addEventListener("pointerdown",e => {
        panel.style.zIndex = ++layer;
        if (e.target.tagName !== "HEADER" || e.button !== 0) return;
        const dx = e.clientX-panel.offsetLeft, dy = e.clientY-panel.offsetTop;
        panel.setPointerCapture(e.pointerId);
        panel.onpointermove = event => move(panel,event.clientX-dx,event.clientY-dy);
        panel.onlostpointercapture = () => panel.onpointermove = null;
      });
      panels.set(id,panel);
      render(panel);
      document.body.append(panel);
    }
    const rect = anchor?.getBoundingClientRect();
    move(panel,rect?.left ?? (innerWidth-panel.offsetWidth)/2,rect?.bottom ?? (innerHeight-panel.offsetHeight)/2);
    panel.style.zIndex = ++layer;
    if (kind === "search") panel.querySelector("input").focus();
  }

  function closePanel(panel) {
    panels.delete(panel.dataset.kind+":"+panel.dataset.key);
    panel.remove();
  }

  function fillBounds(panel) {
    for (const k of ["start","stop","step"]) panel.querySelector(`[name=${k}]`).value = state[k];
  }

  function listing(columns) {
    const header = columns.map(k => `<th>${label(k)}</th>`).join("");
    const rows = symbols.map(s => "<tr>"+columns.map(k => `<td>${display(k,s)}</td>`).join("")+"</tr>");
    return `<table class="listing"><thead><tr>${header}</tr></thead><tbody>${rows.join("")}</tbody></table>`;
  }

  function result(panel) {
    const kind = panel.dataset.kind;
    let html;
    if (kind === "table") {
      const columns = state.columns.filter(Boolean);
      if (!columns.length) return alert(t.selectdataforplot);
      html = listing(columns);
    } else if (kind === "plot") {
      if (!state.plot.size) return alert(t.selectdataforplot);
      const selected = [...state.plot];
      let log = state.logscale;
      if (log && selected.some(k => ranges.get(k).min <= 0)) {
        alert(t.plotLogError);
        log = state.logscale = false;
      }
      html = lineChart(selected,state.rescale,log);
    } else {
      if (!state.histogram) return alert(t.selectdataforhist);
      const [start,stop,step] = ["start","stop","step"].map(k => panel.querySelector(`[name=${k}]`).valueAsNumber);
      const ratio = (stop-start)/step;
      const count = Math.ceil(ratio-8*Number.EPSILON*ratio);
      if (!(stop > start && step > 0 && start+step > start && count >= 1 && count <= 1000)) {
        return alert(`${t.floaterror}\n${t.start} < ${t.stop}, ${t.step} > 0, (${t.stop} − ${t.start}) / ${t.step} ≤ 1000`);
      }
      html = histogram(state.histogram,start,stop,step,count);
    }
    const win = window.open("","_blank","width=1050,height=620,resizable=yes,scrollbars=yes");
    if (win) {
      const doc = win.document;
      doc.documentElement.lang = t.langid;
      doc.title = t[kind];
      const css = doc.createElement("link");
      css.rel = "stylesheet";
      css.href = find("link").href;
      doc.head.append(css);
      doc.body.innerHTML = html;
      if (kind !== "table") installTooltips(doc);
      doc.addEventListener("click",event => {
        const crystal = event.target.closest("[data-crystal]")?.dataset.crystal;
        if (crystal) win.open(new URL(`crystal/${crystal}.png`,location.href).href,"_blank");
      });
    } else {
      // Keep results usable when the browser blocks new windows.
      for (const old of panels.values()) {
        if (old.dataset.kind === "output") closePanel(old);
      }
      views.output = () => html;
      openPanel("output",kind);
    }
    closePanel(panel);
  }

  document.addEventListener("click",event => {
    const button = event.target.closest("button");
    if (!button) return;
    const d = button.dataset, panel = button.closest("aside");
    if (button.id === "title") {
      const tools = find("#tools");
      tools.hidden = !tools.hidden;
      button.setAttribute("aria-expanded",String(!tools.hidden));
    } else if (d.language) translate(d.language);
    else if (d.tool === "exit") window.close();
    else if (d.tool) openPanel(d.tool,"",button);
    else if (d.element) openPanel("element",d.element);
    else if (d.info) openPanel("info",d.info,button);
    else if (d.crystal) openPanel("crystal",d.crystal);
    else if (d.layout) {
      state.layout = d.layout;
      buildTable();
      closePanel(panel);
    } else if ("close" in d) closePanel(panel);
    else if ("submit" in d) result(panel);
    else if ("clear" in d) {
      const kind = panel.dataset.kind;
      if (kind === "data") state.property = "";
      else state[kind].clear();
      render(panel);
      paint();
    }
  });

  document.addEventListener("input",({target}) => {
    const panel = target.closest("aside");
    if (!panel) return;
    const {name,value} = target;
    if (panel.dataset.kind === "search") {
      const q = value.trim().toLowerCase();
      state.selected = q && symbols.find(s => {
        if (name === "atomicnumber") return atomicNumbers[s] === Number(q);
        if (name === "symbol") return s.toLowerCase() === q;
        return t[s].toLowerCase().startsWith(q);
      });
      main.querySelector(".selected")?.classList.remove("selected");
      const cell = state.selected && find("#el-"+state.selected);
      if (cell) {
        cell.classList.add("selected");
        cell.scrollIntoView({block:"nearest",inline:"nearest"});
      }
    } else if (["start","stop","step"].includes(name)) state[name] = value;
  });

  document.addEventListener("change",({target}) => {
    const panel = target.closest("aside");
    if (!panel) return;
    const {name,value,checked} = target;
    if (target.tagName === "SELECT") {
      state.columns[target.dataset.column] = value;
      return;
    }
    if (name === "groups" || name === "plot") {
      if (checked && value in temperatures) {
        const answer = prompt(t.enter_temp_K,temperatures[value]);
        if (!answer?.trim() || !Number.isFinite(+answer) || +answer < 0) {
          target.checked = false;
          return;
        }
        temperatures[value] = +answer;
        refresh("element");
      }
      if (checked) state[name].add(value);
      else state[name].delete(value);
      if (name === "plot") return;
    } else if (name === "histogram") {
      const {min,max} = ranges.get(value);
      Object.assign(state,{histogram:value,start:min,stop:max,step:(max-min)/10});
      fillBounds(panel);
      return;
    } else if (name === "rescale" || name === "logscale") {
      state[name] = checked;
      return;
    } else if (name === "precision" || name === "format") {
      settings[name] = value;
      try {
        localStorage.setItem("PRECISION",settings.precision);
        localStorage.setItem("USE_SCIENTIFIC_FORMAT",settings.format === "plain" ? "1" : "");
      } catch { /* Storage is optional for local files. */ }
      refresh("element");
    } else if (["property","scale","map","match"].includes(name)) {
      state[name] = value;
      if (name === "property" || (name !== "match" && state.map !== "none" && ranges.has(state.property))) {
        state.groups.clear();
        refresh("groups");
      } else if (name !== "match" && state.map !== "none") alert(t.selectdataforcolormap);
    } else return;
    paint();
  });

  document.addEventListener("keydown",event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "f") {
      event.preventDefault();
      openPanel("search","",find('[data-tool="search"]'));
    } else if (event.key === "Escape" && !event.defaultPrevented && panels.size) {
      const top = [...panels.values()].sort((a,b) => b.style.zIndex-a.style.zIndex)[0];
      closePanel(top);
    }
  });
  window.addEventListener("resize",() => {
    for (const panel of panels.values()) move(panel,panel.offsetLeft,panel.offsetTop);
  });
  translate(new URLSearchParams(location.search).get("lang") === "eesti" ? "eesti" : "english");
})();
