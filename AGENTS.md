# Agent Instructions

## Project overview

This browser-based application implements an interactive periodic table of chemical elements. It uses plain HTML, CSS, JavaScript and SVG; there is no build, package installation or backend. Currently, the chemical elements span from **H** through **Rg** (atomic numbers 1–111).

## Project structure

| File or folder | Responsibility |
| --- | --- |
| `index.htm` | The entry page that provides general layout and loads scripts and styles |
| `style.css` | Contains all CSS styles |
| `lang/english.js`, `lang/eesti.js` | Provides English and Estonian dictionaries for UI text, names, notes, and explanations |
| `data/elements.js` | Defines element symbols and atomic numbers. |
| `data/properties.js` | Defines element property definitions, units, references, and values by symbol. Set `numeric` to false for text. Units support HTML superscripts. Keep source URLs and references in `source`. In the value listing, it is possible to include translated note by using a scheme like `"C": {"value": 10, "note": "carbonmohsnote"}`. |
| `data/groups.js` | Defines group membership by element symbol |
| `layouts/tables.js` | Defines various periodic table layout templates (standard, wide, physical, and short). Each placeholder such as `{26}` inserts one cell by atomic number. |
| `scripts/model.js` | Implements value access, ranges, group predicates, preferences, formatting, and colors. Contains also derived groups and phase comparisons. |
| `scripts/charts.js` | Provides SVG axes, series, histograms, legends, and tooltips |
| `scripts/app.js` | Manages controls and windows. Classic deferred scripts allow local loading without module requests or fetching data. |
| `icons/`, `crystal/`, `layouts/`, `lang/` | Toolbar images, crystal diagrams, layout previews, and flags |

## Run and validate

- Serve the repository with a static HTTP server from the repository root, for example `python3 -m http.server 8000`, then open `http://localhost:8000/pertable.htm`. Alternatively, try the `file://` scheme.
- For every change, reload the page and verify affected behavior in the browser. Check web console output for any runtime exceptions, CORS errors, or missing asset errors.

## Editing guidelines

- Preserve the existing interaction model, current set of chemical elements, all four layouts, and English and Estonian support unless the task explicitly changes them.
- Preserve the fast, serverless/static-site character, using only plain HTML, CSS, JavaScript, and SVG. Keep assets local and paths relative. Avoid external dependencies and runtime downloads. External reference links may open on user request.
- Do not use `<script type="module">` or `import`/`export` statements. Use standard `<script src="...">` tags instead. Never use root-relative paths starting with `/`.
- Do not use `fetch()` or `XMLHttpRequest`. Embed static data directly inside JavaScript files instead.
- Use only browser features that are **Baseline Widely available** (supported across Chrome, Edge, Firefox, and Safari on desktop and mobile). Check compatibility when uncertain. Provide a fallback for optional capabilities such as storage and pop-up windows.
- Add an entry for each new key in both language files. Optional explanations use the key followed by `info`. English supplies fallback text.
- Unless explicitly requested, make only surgical changes. Do not rewrite unrelated code.
- Add or update comments only for non-obvious data-order, scientific-formatting, or browser-compatibility constraints.
