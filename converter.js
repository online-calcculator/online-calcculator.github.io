(() => {
  if (!window.converterData) throw new Error("Converter data failed to load.");
  const converterData = window.converterData;
  const units = Object.fromEntries(converterData.units.map(unit => [unit.code, unit]));
  const $ = id => document.getElementById(id);
  const fromCode = document.body.dataset.from;
  const toCode = document.body.dataset.to;
  if (!units[fromCode] || !units[toCode]) throw new Error("This converter page has an unsupported unit pair.");
  const unitNames = code => units[code].aliases;
  const format = value => String(+value.toPrecision(10));
  const converterFor = (source, target) => converterData.converters.find(converter => converter.from === source && converter.to === target);
  const pageFor = (source, target) => {
    const converter = converterFor(source, target);
    if (!converter) throw new Error(`No converter page is registered for ${source} to ${target}.`);
    return converter.href;
  };
  const routeTo = (source, target, value) => {
    const query = value === "" ? "" : `?value=${encodeURIComponent(value)}`;
    window.location.href = `${pageFor(source, target)}${query}`;
  };
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const unitMatches = (query, code) => !query || unitNames(code).some(name => {
    const normalizedName = normalize(name);
    return normalizedName === query || normalizedName.startsWith(query);
  });
  const renderFinderResults = (fromValue, toValue, queryValue, resultElement, linksElement) => {
    const sourceQuery = normalize(fromValue);
    const targetQuery = normalize(toValue);
    const query = normalize(queryValue);
    const queryPair = query.split(" to ");
    const hasPairQuery = queryPair.length === 2;
    const matches = converterData.converters.filter(converter => {
      if (!unitMatches(sourceQuery, converter.from) || !unitMatches(targetQuery, converter.to)) return false;
      if (!query) return true;
      if (hasPairQuery) return unitMatches(queryPair[0], converter.from) && unitMatches(queryPair[1], converter.to);
      return normalize(converter.name).includes(query)
        || unitMatches(query, converter.from)
        || unitMatches(query, converter.to);
    });
    const hasFilter = Boolean(sourceQuery || targetQuery || query);
    resultElement.hidden = !hasFilter;
    linksElement.innerHTML = matches.length
      ? matches.map(converter => `<a href="${converter.href}">${converter.label}</a>`).join("")
      : hasFilter ? "<p>No matching conversions found.</p>" : "";
    return matches;
  };

  const updateUnitFinder = () => renderFinderResults(
    $("finder-from").value,
    $("finder-to").value,
    "",
    $("finder-results"),
    $("finder-links")
  );
  const updateHeaderFinder = () => renderFinderResults(
    $("header-finder-from").value,
    $("header-finder-to").value,
    $("converter-query").value,
    $("header-finder-results"),
    $("header-finder-links")
  );
  const setHeaderFinderOpen = open => {
    $("header-unit-finder").hidden = !open;
    $("converter-query").setAttribute("aria-expanded", String(open));
  };

  $("finder-from").addEventListener("input", updateUnitFinder);
  $("finder-to").addEventListener("input", updateUnitFinder);
  const finderSwap = $("finder-swap");
  if (finderSwap) {
    finderSwap.addEventListener("click", () => {
      const fromInput = $("finder-from");
      const toInput = $("finder-to");
      [fromInput.value, toInput.value] = [toInput.value, fromInput.value];
      updateUnitFinder();
    });
  }
  $("header-finder-from").addEventListener("input", updateHeaderFinder);
  $("header-finder-to").addEventListener("input", updateHeaderFinder);
  const headerFinderSwap = $("header-finder-swap");
  if (headerFinderSwap) {
    headerFinderSwap.addEventListener("click", () => {
      const fromInput = $("header-finder-from");
      const toInput = $("header-finder-to");
      [fromInput.value, toInput.value] = [toInput.value, fromInput.value];
      updateHeaderFinder();
    });
  }
  $("converter-query").addEventListener("focus", () => {
    setHeaderFinderOpen(true);
    updateHeaderFinder();
  });
  $("converter-query").addEventListener("click", () => {
    setHeaderFinderOpen(true);
    updateHeaderFinder();
    $("header-finder-from").focus({ preventScroll: true });
  });
  $("converter-query").addEventListener("input", updateHeaderFinder);
  $("converter-query").addEventListener("keydown", event => {
    if (event.key === "Escape") setHeaderFinderOpen(false);
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".header-search")) setHeaderFinderOpen(false);
  });
  $("converter-search").addEventListener("submit", event => {
    event.preventDefault();
    const query = $("converter-query").value;
    const matches = renderFinderResults("", "", query, $("header-finder-results"), $("header-finder-links"));
    const pair = normalize(query).split(" to ");
    if (pair.length === 2) {
      const match = matches.find(converter => unitMatches(pair[0], converter.from) && unitMatches(pair[1], converter.to));
      if (match) {
        routeTo(match.from, match.to, "");
        return;
      }
    }
    if (matches.length === 1) {
      routeTo(matches[0].from, matches[0].to, "");
      return;
    }
    setHeaderFinderOpen(true);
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
    $("b").value = value === "" ? "" : format(Number(value) * units[fromCode].meters / units[toCode].meters);
  }
  function navigateOnSwap(event) {
    event.preventDefault();
    convert();
    routeTo(toCode, fromCode, $("b").value);
  }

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
  convert();
})();
