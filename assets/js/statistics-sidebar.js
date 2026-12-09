(function () {
  'use strict';

  var tools = Array.isArray(window.CALCPRO_TOOL_CATALOG)
    ? window.CALCPRO_TOOL_CATALOG.slice()
    : [];
  var aside = document.querySelector('.cp-sidebar');
  if (!aside || !tools.length) {
    throw new Error('Statistics calculator sidebar could not load its tool catalog.');
  }

  var routeOverrides = {
    'annuity-payout': 'annuity-payout-calculator',
    'cash-back-or-low-interest': 'cash-back-or-low-interest-calculator',
    'credit-cards-payoff': 'credit-card-payoff-calculator',
    'debt-consolidation': 'debt-consolidation-calculator',
    'debt-to-income-ratio': 'debt-ratio-calculator',
    'income-tax-calculator': 'tax-calculator',
    'marriage-tax-calculator': 'marriage-calculator',
    'mortgage-amortization': 'mortgage-amortization-calculator',
    'present-value': 'present-value-calculator',
    'rent-vs-buy': 'rent-vs-buy-calculator',
    'take-home-paycheck': 'take-home-pay-calculator',
    'weight-watcher-points': 'weight-watchers-points-calculator',
    'greatest-common-factor-calculator': 'gcf-calculator',
    'least-common-multiple-calculator': 'lcm-calculator',
    'percentage-calculator': 'percent-calculator',
    'random-password-generator': 'password-generator',
    'mortgage-calculator-uk': 'mortgage-calculator-uk',
    'dice-roller': 'dice-roller',
    'random-number-generator': 'random-number-generator',
    'base64-encode-decode': 'base64-encode-decode',
    'day-counter': 'day-counter',
    'roman-numeral-converter': 'roman-numeral-converter',
    'shoe-size-conversion': 'shoe-size-conversion',
    'url-encode-decode': 'url-encode-decode'
  };
  var categoryUrls = {
    Financial: 'https://smartcalculator.io/financial-calculator/',
    'Fitness & Health': 'https://smartcalculator.io/fitness-and-health-calculator/',
    Math: 'https://smartcalculator.io/math-calculator/',
    Other: 'https://smartcalculator.io/other-calculator/'
  };
  var current = tools.find(function (tool) {
    return tool.slug === 'statistics-calculator';
  });
  var categories = Object.keys(categoryUrls);
  if (current && categories.indexOf(current.category) !== -1) {
    categories.splice(categories.indexOf(current.category), 1);
    categories.unshift(current.category);
  }

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function toolFolder(tool) {
    return routeOverrides[tool.slug] ||
      (/-calculator$/i.test(tool.slug) ? tool.slug : tool.slug + '-calculator');
  }

  function toolLink(tool) {
    var link = make('a', '', tool.title);
    link.href = '../' + toolFolder(tool) + '/';
    link.setAttribute('data-category', tool.category);
    return link;
  }

  var panel = make('section', 'cp-tool-discovery');
  panel.setAttribute('aria-label', 'Search and browse calculators');
  panel.appendChild(make('h2', 'cp-tool-discovery-heading', 'All Calculators'));

  var form = make('form', 'cp-tool-discovery-search');
  form.setAttribute('role', 'search');
  var label = make('label', '', 'Search calculators');
  label.htmlFor = 'cp-tool-search';
  var input = make('input');
  input.type = 'search';
  input.id = 'cp-tool-search';
  input.name = 'q';
  input.placeholder = 'Try “loan” or “date”';
  input.autocomplete = 'off';
  input.setAttribute('aria-controls', 'cp-tool-search-results');
  var button = make('button', '', 'Search');
  button.type = 'submit';
  form.append(label, input, button);
  panel.appendChild(form);

  var status = make('p', 'cp-tool-discovery-status', 'Search all calculators on this site.');
  status.setAttribute('aria-live', 'polite');
  status.hidden = true;
  panel.appendChild(status);

  var results = make('ul', 'cp-tool-discovery-list cp-tool-discovery-search-results');
  results.id = 'cp-tool-search-results';
  panel.appendChild(results);

  var categoryBoxes = [];
  categories.forEach(function (category) {
    var categoryTools = tools.filter(function (tool) {
      return tool.category === category;
    });
    if (!categoryTools.length) return;

    var categoryBox = make('details', 'cp-tool-discovery-category');
    categoryBox.open = Boolean(current && category === current.category);
    categoryBox.appendChild(make('summary', '', category + ' Calculators'));

    var links = make('ul', 'cp-tool-discovery-list cp-tool-discovery-category-links');
    categoryTools.slice(0, 12).forEach(function (tool) {
      var item = make('li');
      var link = toolLink(tool);
      if (current && tool.slug === current.slug) {
        link.setAttribute('aria-current', 'page');
        link.appendChild(make('small', '', 'Current tool'));
      }
      item.appendChild(link);
      links.appendChild(item);
    });
    categoryBox.appendChild(links);

    var more = make('a', 'cp-tool-discovery-more', 'View all ' + category + ' calculators');
    more.href = categoryUrls[category];
    categoryBox.appendChild(more);
    panel.appendChild(categoryBox);
    categoryBoxes.push(categoryBox);
  });

  function renderResults(query) {
    var term = query.trim().toLowerCase();
    results.textContent = '';
    results.hidden = !term;
    categoryBoxes.forEach(function (categoryBox) {
      categoryBox.hidden = Boolean(term);
    });
    status.hidden = !term;
    if (!term) {
      status.textContent = 'Search all calculators on this site.';
      return;
    }

    var matches = tools.filter(function (tool) {
      return (tool.title + ' ' + tool.slug + ' ' + tool.category)
        .toLowerCase().indexOf(term) !== -1;
    });
    matches.forEach(function (tool) {
      var item = make('li');
      var link = toolLink(tool);
      link.appendChild(make('small', '', '  ·  ' + tool.category));
      item.appendChild(link);
      results.appendChild(item);
    });
    status.textContent = matches.length
      ? 'Found ' + matches.length + ' tool' + (matches.length === 1 ? '' : 's') + '. All matches are shown.'
      : 'No matching calculators found. Try a different keyword.';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    renderResults(input.value);
  });
  input.addEventListener('input', function () {
    renderResults(input.value);
  });
  input.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      input.value = '';
      renderResults('');
    }
  });

  var ad = aside.querySelector('.cp-ad-area');
  if (ad && ad.parentElement === aside) ad.insertAdjacentElement('afterend', panel);
  else aside.insertBefore(panel, aside.firstChild);
})();
