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
  const sidebarIconShapes = {
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    length: '<path d="M3 8h18v8H3z"/><path d="M7 8v4m4-4v3m4-3v4m4-4v3"/>',
    weight: '<path d="M9 5a3 3 0 0 1 6 0v2h3l2 13H4L6 7h3z"/><path d="M9 7h6m-3 4v4"/>',
    volume: '<path d="M7 4h10l-1 16H8L7 4z"/><path d="M8 9h8"/>',
    temperature: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 8v8"/>',
    area: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 10h6V4m4 16v-6h6"/>',
    pressure: '<circle cx="12" cy="13" r="8"/><path d="M12 13l4-4M8 4l1 2m7-2-1 2M4 13h2m12 0h2"/>',
    speed: '<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 13 4-5m-9 8h10"/>',
    time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    engineering: '<path d="m14 4 2-1 2 2-1 2 2 2 2 1v3l-2 1-1 3-2 1-2-1-2 1-2-1-1-3-2-1v-3l2-1 1-3 2-1z"/><circle cx="13" cy="11" r="2.5"/>',
    torque: '<path d="m14 6 4-3 3 3-3 4-3-1-8 9a2 2 0 0 1-3-3l9-8z"/>',
    density: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    heat: '<path d="M12 3c1 4-3 5-2 8 1-1 2-2 2-3 4 3 5 6 3 9a5 5 0 0 1-9-3c0-4 4-6 6-11z"/><path d="M14 14c1 2 0 4-2 4"/>',
    fuel: '<path d="M6 20V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15z"/><path d="M8 6h7v5H8zm9 2h2l2 3v6a2 2 0 0 1-4 0"/>',
    flow: '<path d="M3 7h12l-3-3m3 3-3 3M21 17H9l3-3m-3 3 3 3"/>',
    viscosity: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    charge: '<rect x="4" y="7" width="16" height="11" rx="2"/><path d="M20 10h1v5h-1M8 12h3m-1.5-1.5v3"/>',
    current: '<path d="M13 2 5 13h6l-1 9 9-12h-6l1-8z"/>'
  };
  const sidebarIcon = name => `<svg class="sidebar-icon" viewBox="0 0 24 24" aria-hidden="true">${sidebarIconShapes[name]}</svg>`;
  const sidebarCategories = [
    {
      id: "category-common",
      title: "Common Converters",
      icon: "grid",
      items: [
        ["Length", "length"], ["Weight and Mass", "weight"], ["Volume", "volume"], ["Temperature", "temperature"],
        ["Area", "area"], ["Pressure", "pressure"], ["Energy", "heat"], ["Power", "current"],
        ["Force", "engineering"], ["Time", "time"], ["Speed", "speed"], ["Angle", "area"],
        ["Fuel Consumption", "fuel"], ["Numbers", "grid"], ["Data Storage", "grid"],
        ["Volume - Dry", "volume"], ["Currency", "grid"], ["Case", "grid"]
      ]
    },
    {
      id: "category-engineering",
      title: "Engineering Converters",
      icon: "engineering",
      items: [
        ["Volume", "volume"], ["Temperature", "temperature"], ["Area", "area"], ["Pressure", "pressure"],
        ["Energy", "heat"], ["Power", "current"], ["Force", "engineering"], ["Time", "time"],
        ["Speed", "speed"], ["Angle", "area"], ["Fuel Consumption", "fuel"], ["Numbers", "grid"],
        ["Data Storage", "grid"], ["Volume - Dry", "volume"], ["Velocity - Angular", "speed"],
        ["Currency", "grid"], ["Acceleration - Angular", "speed"], ["Acceleration", "speed"],
        ["Density", "density"], ["Specific Volume", "volume"], ["Moment of Inertia", "engineering"],
        ["Moment of Force", "torque"], ["Torque", "torque"]
      ]
    },
    {
      id: "category-heat",
      title: "Heat Converters",
      icon: "heat",
      items: [
        ["Fuel Efficiency - Mass", "fuel"], ["Fuel Efficiency - Volume", "fuel"],
        ["Temperature Interval", "temperature"], ["Thermal Expansion", "heat"],
        ["Thermal Resistance", "heat"], ["Thermal Conductivity", "heat"],
        ["Specific Heat Capacity", "heat"], ["Heat Density", "heat"],
        ["Heat Flux Density", "heat"], ["Heat Transfer Coefficient", "heat"]
      ]
    },
    {
      id: "category-fluid",
      title: "Fluids Converters",
      icon: "flow",
      items: [
        ["Flow", "flow"], ["Flow - Mass", "flow"], ["Flow - Molar", "flow"],
        ["Mass Flux Density", "flow"], ["Concentration - Molar", "volume"],
        ["Concentration - Solution", "volume"], ["Viscosity - Dynamic", "viscosity"],
        ["Viscosity - Kinematic", "viscosity"], ["Surface Tension", "viscosity"],
        ["Permeability", "volume"]
      ]
    },
    {
      id: "category-light",
      title: "Light Converters",
      icon: "area",
      items: [
        ["Luminance", "area"], ["Luminous Intensity", "area"], ["Illumination", "area"],
        ["Digital Image Resolution", "grid"], ["Frequency Wavelength", "speed"]
      ]
    },
    {
      id: "category-electricity",
      title: "Electricity Converters",
      icon: "current",
      items: [
        ["Charge", "charge"], ["Linear Charge Density", "charge"], ["Surface Charge Density", "charge"],
        ["Volume Charge Density", "charge"], ["Current", "current"], ["Linear Current Density", "current"],
        ["Surface Current Density", "current"], ["Electric Field Strength", "current"],
        ["Electric Potential", "charge"], ["Electric Resistance", "charge"], ["Electric Resistivity", "charge"],
        ["Electric Conductance", "charge"], ["Electric Conductivity", "charge"],
        ["Electrostatic Capacitance", "charge"], ["Inductance", "engineering"]
      ]
    },
    {
      id: "category-magnetism",
      title: "Magnetism Converters",
      icon: "engineering",
      items: [
        ["Magnetomotive Force", "engineering"], ["Magnetic Field Strength", "engineering"],
        ["Magnetic Flux", "flow"], ["Magnetic Flux Density", "density"]
      ]
    },
    {
      id: "category-radiology",
      title: "Radiology Converters",
      icon: "heat",
      items: [
        ["Radiation", "heat"], ["Radiation-Activity", "heat"],
        ["Radiation-Exposure", "heat"], ["Radiation-Absorbed Dose", "heat"]
      ]
    },
    {
      id: "category-systems",
      title: "Common Unit Systems",
      icon: "grid",
      items: []
    }
  ];
  const renderSidebarCategory = ({ id, title, icon, items }) => `
    <details ${id === "category-common" ? "open" : ""} id="${id}">
      <summary>${sidebarIcon(icon)}${title}</summary>
      ${items.length ? `<ul>${items.map(([name, itemIcon]) => `<li><a href="#">${sidebarIcon(itemIcon)}${name}</a></li>`).join("")}</ul>` : ""}
    </details>`;

  document.title = `Convert ${title}`;
  document.body.innerHTML = `
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="index.html">Unit<span>Converters</span></a>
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
            ${sidebarCategories.map(({ id, title }) => `<a href="#${id}">${title}</a>`).join("")}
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
          <h2>
            <span class="popular-heading"><span>Popular Length Conversions</span><small>Quick access to commonly used conversions.</small></span>
            <span class="popular-badge">Popular</span>
          </h2>
          <ul>
            <li><a href="${pageFor("cm", "in")}">cm to inches</a></li>
            <li><a href="${pageFor("in", "cm")}">inches to cm</a></li>
            <li><a href="${pageFor("ft", "m")}">feet to meters</a></li>
            <li><a href="${pageFor("m", "ft")}">meters to feet</a></li>
            <li><a href="${pageFor("mm", "in")}">mm to inches</a></li>
            <li><a href="${pageFor("in", "mm")}">inches to mm</a></li>
            <li><a href="${pageFor("cm", "m")}">cm to meters</a></li>
            <li><a href="${pageFor("m", "cm")}">meters to cm</a></li>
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
        <p>${sidebarIcon("grid")}All converters</p>
        ${sidebarCategories.map(renderSidebarCategory).join("")}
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

  const sidebar = document.querySelector("aside");
  const openSidebarCategory = category => {
    for (const openCategory of sidebar.querySelectorAll("details[open]")) {
      if (openCategory !== category) openCategory.open = false;
    }
    category.open = true;
  };
  for (const category of sidebar.querySelectorAll("details")) {
    category.querySelector("summary").addEventListener("click", () => {
      if (!category.open) {
        for (const openCategory of sidebar.querySelectorAll("details[open]")) {
          if (openCategory !== category) openCategory.open = false;
        }
      }
    });
  }

  for (const link of document.querySelectorAll(".category-menu a")) {
    link.addEventListener("click", () => {
      const category = document.querySelector(link.getAttribute("href"));
      if (category) openSidebarCategory(category);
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
