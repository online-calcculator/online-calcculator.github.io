(() => {
  const units = {
    in: { label: "inch (in)", singular: "inch", plural: "inches", symbol: "in", slug: "inches", meters: 0.0254, description: "An inch (in) is a unit of length in the imperial and US customary systems. Since 1959, one inch has been defined as exactly 2.54 cm." },
    cm: { label: "centimeter (cm)", singular: "centimeter", plural: "centimeters", symbol: "cm", slug: "cm", meters: 0.01, description: "A centimeter (cm) is a metric unit of length equal to one hundredth of a meter. It is widely used for everyday measurements." },
    mm: { label: "millimeter (mm)", singular: "millimeter", plural: "millimeters", symbol: "mm", slug: "mm", meters: 0.001, description: "A millimeter (mm) is a metric unit of length equal to one thousandth of a meter." },
    m: { label: "meter (m)", singular: "meter", plural: "meters", symbol: "m", slug: "meters", meters: 1, description: "A meter (m) is the base unit of length in the International System of Units." },
    ft: { label: "foot (ft)", singular: "foot", plural: "feet", symbol: "ft", slug: "feet", meters: 0.3048, description: "A foot (ft) is a unit of length in the imperial and US customary systems, equal to 12 inches." }
  };
  const $ = id => document.getElementById(id);
  const fromCode = document.body.dataset.from;
  const toCode = document.body.dataset.to;
  if (!units[fromCode] || !units[toCode]) throw new Error("This converter page has an unsupported unit pair.");

  const from = units[fromCode];
  const to = units[toCode];
  const title = `${from.plural} to ${to.plural}`;
  const factor = from.meters / to.meters;
  const fmt = value => String(+value.toPrecision(10));
  const unitCodes = Object.keys(units);
  const unitNames = code => [units[code].plural, units[code].singular, units[code].symbol, units[code].slug];
  const pageFor = (source, target) => {
    if (source === "in" && target === "cm") return "index.html";
    if (source === "cm" && target === "in") return "cm-to-inches.html";
    return `${units[source].slug}-to-${units[target].slug}.html`;
  };
  const routeTo = (source, target, value) => {
    const query = value === "" ? "" : `?value=${encodeURIComponent(value)}`;
    window.location.href = `${pageFor(source, target)}${query}`;
  };

  document.title = `Convert ${title}`;
  document.body.innerHTML = `
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="index.html">UnitConverters</a>
        <form class="header-search" id="converter-search" role="search">
          <label class="visually-hidden" for="converter-query">Search converters</label>
          <input id="converter-query" type="search" placeholder="Click to find units (e.g. cm to inches)" title="Click to jump to the unit finder" autocomplete="off">
          <button class="search-button" type="submit" aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.4"></circle><path d="m15.5 15.5 5 5"></path></svg>
          </button>
          <span id="search-message" class="search-message" aria-live="polite"></span>
        </form>
        <details class="header-categories" id="header-categories">
          <summary>Categories</summary>
          <nav class="category-menu" aria-label="Converter categories">
            <a href="#category-common">Common converters</a>
            <a href="#category-engineering">Engineering</a>
            <a href="#category-heat">Heat</a>
            <a href="#category-fluid">Fluid</a>
            <a href="#category-electricity">Electricity</a>
          </nav>
        </details>
      </div>
    </header>
    <div class="wrap layout">
      <main>
        <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="#">Length Converters</a> / <span>${title}</span></nav>
        <div class="title">
          <h1>Convert ${title}</h1>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2h16v20H4zm3 3v4h10V5zm0 7v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zm-8 5v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2z" fill-rule="evenodd"/></svg>
        </div>
        <section class="tool" aria-label="Length converter">
          <div class="tool-head"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2h16v20H4zm3 3v4h10V5zm0 7v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zm-8 5v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2z" fill-rule="evenodd"/></svg>Convert ${title}</div>
          <form class="tool-body" id="form">
            <p>Please provide values below to convert ${from.singular} [${from.symbol}] to ${to.singular} [${to.symbol}], or <a href="${pageFor(toCode, fromCode)}" id="vice">vice versa</a>.</p>
            <div class="fields">
              <label for="a">From:</label><input id="a" type="number" step="any" inputmode="decimal"><select id="ua" aria-label="From unit"></select>
              <button type="button" id="swap" aria-label="Swap units">⇅</button>
              <label for="b">To:</label><input id="b" readonly><select id="ub" aria-label="To unit"></select>
            </div>
            <div class="actions"><button class="primary"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2h16v20H4zm3 3v4h10V5zm0 7v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zm-8 5v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2z" fill-rule="evenodd"/></svg>Convert</button><button type="reset">↻ Clear</button></div>
          </form>
        </section>
        <section class="unit-finder" id="unit-finder" aria-labelledby="finder-title">
          <h2 id="finder-title">Find the Units to Convert</h2>
          <div class="finder-fields">
            <label class="finder-field" for="finder-from"><span>From Unit:</span><input id="finder-from" type="search" placeholder="e.g. centimeter" autocomplete="off"></label>
            <label class="finder-field" for="finder-to"><span>To Unit:</span><input id="finder-to" type="search" placeholder="e.g. inches" autocomplete="off"></label>
          </div>
          <div class="finder-results" id="finder-results" hidden>
            <strong>Popular Conversions:</strong>
            <div class="finder-links" id="finder-links"></div>
          </div>
        </section>
        <section class="popular">
          <h2>Popular length conversions</h2>
          <ul>
            <li><a href="${pageFor("cm", "in")}">cm to inches</a></li>
            <li><a href="${pageFor("ft", "m")}">feet to meters</a></li>
            <li><a href="${pageFor("m", "ft")}">meters to feet</a></li>
            <li><a href="${pageFor("mm", "in")}">mm to inches</a></li>
            <li><a href="${pageFor("in", "mm")}">inches to mm</a></li>
            <li><a href="${pageFor("cm", "m")}">cm to meters</a></li>
          </ul>
        </section>
        <article>
          <h2>${from.singular}</h2>
          <p>${from.description}</p>
          <h2>${to.singular}</h2>
          <p>${to.description}</p>
          <h2 id="formula-title">How to convert ${title}</h2>
          <p class="formula" id="formula"></p>
          <h2 id="table-title">${title} table</h2>
          <div class="table"><table>
            <thead><tr><th>${from.plural[0].toUpperCase()}${from.plural.slice(1)}</th><th>${to.plural[0].toUpperCase()}${to.plural.slice(1)}</th></tr></thead>
            <tbody id="rows"></tbody>
          </table></div>
        </article>
      </main>
      <aside aria-label="All converters">
        <p>All converters</p>
        <details open id="category-common"><summary>Common converters</summary>
          <ul><li><a href="#">Length</a></li><li><a href="#">Weight</a></li><li><a href="#">Volume</a></li><li><a href="#">Temperature</a></li><li><a href="#">Area</a></li><li><a href="#">Pressure</a></li><li><a href="#">Speed</a></li><li><a href="#">Time</a></li></ul></details>
        <details id="category-engineering"><summary>Engineering converters</summary><ul><li><a href="#">Torque</a></li><li><a href="#">Density</a></li></ul></details>
        <details id="category-heat"><summary>Heat converters</summary><ul><li><a href="#">Heat flux</a></li><li><a href="#">Fuel efficiency</a></li></ul></details>
        <details id="category-fluid"><summary>Fluid converters</summary><ul><li><a href="#">Flow</a></li><li><a href="#">Viscosity</a></li></ul></details>
        <details id="category-electricity"><summary>Electricity converters</summary><ul><li><a href="#">Charge</a></li><li><a href="#">Current</a></li></ul></details>
      </aside>
    </div>
    <footer>© 2026 UnitConverters</footer>`;

  for (const [select, selected] of [[$("ua"), fromCode], [$("ub"), toCode]]) {
    for (const code of Object.keys(units)) {
      select.add(new Option(units[code].label, code, code === selected, code === selected));
    }
  }

  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const unitMatches = (query, code) => {
    if (!query) return true;
    return unitNames(code).some(name => {
      const normalizedName = normalize(name);
      return normalizedName === query || normalizedName.startsWith(query);
    });
  };
  const finderUnitName = code => ["in", "ft"].includes(code) ? units[code].plural : units[code].symbol;
  const updateFinder = () => {
    const sourceQuery = normalize($("finder-from").value);
    const targetQuery = normalize($("finder-to").value);
    const matches = [];
    for (const source of unitCodes) {
      if (!unitMatches(sourceQuery, source)) continue;
      for (const target of unitCodes) {
        if (source === target || !unitMatches(targetQuery, target)) continue;
        matches.push({ source, target });
      }
    }
    $("finder-results").hidden = !sourceQuery && !targetQuery;
    $("finder-links").innerHTML = matches.length
      ? matches.map(({ source, target }) => `<a href="${pageFor(source, target)}">${finderUnitName(source)} to ${finderUnitName(target)}</a>`).join("")
      : "<p>No matching conversions found.</p>";
  };

  $("finder-from").addEventListener("input", updateFinder);
  $("finder-to").addEventListener("input", updateFinder);
  $("converter-query").addEventListener("click", () => {
    $("unit-finder").scrollIntoView({ behavior: "smooth", block: "center" });
    $("finder-from").focus({ preventScroll: true });
  });

  $("converter-search").addEventListener("submit", event => {
    event.preventDefault();
    const query = $("converter-query").value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
    const aliases = unitCodes.map(code => [code, unitNames(code).map(name => name.toLowerCase())]);
    const [sourceQuery, targetQuery] = query.split(" to ");
    const source = aliases.find(([, names]) => names.includes(sourceQuery));
    const target = aliases.find(([, names]) => names.includes(targetQuery));
    const match = unitCodes.flatMap(sourceCode => unitCodes
      .filter(targetCode => targetCode !== sourceCode)
      .map(targetCode => ({ sourceCode, targetCode })))
      .find(pair => {
        const sourceNames = unitNames(pair.sourceCode);
        const targetNames = unitNames(pair.targetCode);
        return sourceNames.some(sourceName => targetNames.some(targetName =>
          query === `${sourceName} to ${targetName}`
        ));
      });
    if (source && target && source[0] !== target[0]) {
      routeTo(source[0], target[0], "");
      return;
    }
    if (match) {
      routeTo(match.sourceCode, match.targetCode, "");
      return;
    }
    $("search-message").textContent = "No matching converter found.";
  });
  $("converter-query").addEventListener("input", () => {
    $("search-message").textContent = "";
  });

  const categories = $("header-categories");
  let categoriesPinned = false;
  categories.addEventListener("mouseenter", () => {
    categories.open = true;
  });
  categories.addEventListener("mouseleave", () => {
    if (!categoriesPinned) categories.open = false;
  });
  categories.querySelector("summary").addEventListener("click", event => {
    event.preventDefault();
    categoriesPinned = !categoriesPinned;
    categories.open = categoriesPinned || categories.matches(":hover");
  });
  document.addEventListener("click", event => {
    if (!categories.contains(event.target)) {
      categoriesPinned = false;
      categories.open = false;
    }
  });

  for (const link of document.querySelectorAll(".category-menu a")) {
    link.addEventListener("click", () => {
      const category = document.querySelector(link.getAttribute("href"));
      if (category) category.open = true;
      categoriesPinned = false;
      categories.open = false;
    });
  }

  function convert() {
    const value = $("a").value;
    $("b").value = value === "" ? "" : fmt(Number(value) * units[$("ua").value].meters / units[$("ub").value].meters);
  }
  function navigateOnSwap(event) {
    event.preventDefault();
    convert();
    routeTo($("ub").value, $("ua").value, $("b").value);
  }

  $("formula").innerHTML = `${to.plural} = ${from.plural} × ${fmt(factor)}<br>Example: 15 ${from.symbol} = 15 × ${fmt(factor)} = ${fmt(15 * factor)} ${to.symbol}`;
  $("rows").innerHTML = [1, 2, 5, 10, 12, 20, 50, 100]
    .map(value => `<tr><td>${value} ${from.symbol}</td><td>${fmt(value * factor)} ${to.symbol}</td></tr>`)
    .join("");

  const initialValue = new URLSearchParams(window.location.search).get("value");
  if (initialValue !== null) $("a").value = initialValue;
  $("a").addEventListener("input", convert);
  $("form").addEventListener("submit", event => {
    event.preventDefault();
    convert();
  });
  $("form").addEventListener("reset", () => setTimeout(convert, 0));
  $("swap").addEventListener("click", navigateOnSwap);
  $("vice").addEventListener("click", navigateOnSwap);
  $("ua").addEventListener("change", () => routeTo($("ua").value, $("ub").value, $("a").value));
  $("ub").addEventListener("change", () => routeTo($("ua").value, $("ub").value, $("a").value));
  convert();
})();
