(function () {
  'use strict';

  var tools = Array.isArray(window.CALCPRO_TOOL_CATALOG)
    ? window.CALCPRO_TOOL_CATALOG.slice()
    : [];
  var form = document.getElementById('searchPageForm');
  var input = document.getElementById('searchPageInput');
  var status = document.getElementById('searchPageStatus');
  var results = document.getElementById('searchPageResults');
  var emptyMessage = 'Enter a calculator name or topic to see matching tools.';

  var toolRoutes = {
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

  function toolFolder(tool) {
    return toolRoutes[tool.slug] ||
      (/-calculator$/i.test(tool.slug) ? tool.slug : tool.slug + '-calculator');
  }

  function renderResults() {
    var query = input.value.trim().toLowerCase();
    results.textContent = '';
    if (!query) {
      status.textContent = emptyMessage;
      var prompt = document.createElement('li');
      prompt.className = 'search-page-empty';
      prompt.textContent = emptyMessage;
      results.appendChild(prompt);
      return;
    }

    var matches = tools.filter(function (tool) {
      return (tool.title + ' ' + tool.slug + ' ' + tool.category)
        .toLowerCase().indexOf(query) !== -1;
    });

    matches.forEach(function (tool) {
      var item = document.createElement('li');
      var link = document.createElement('a');
      var title = document.createElement('span');
      var category = document.createElement('small');
      link.href = '../' + toolFolder(tool) + '/';
      title.textContent = tool.title;
      category.textContent = tool.category;
      link.appendChild(title);
      link.appendChild(category);
      item.appendChild(link);
      results.appendChild(item);
    });

    if (matches.length) {
      status.textContent = 'Found ' + matches.length + ' matching calculator' +
        (matches.length === 1 ? '.' : 's.');
    } else {
      status.textContent = 'No calculators matched your search. Try another term.';
      var noMatches = document.createElement('li');
      noMatches.className = 'search-page-empty';
      noMatches.textContent = status.textContent;
      results.appendChild(noMatches);
    }
  }

  if (!tools.length) {
    status.textContent = 'Calculator search is unavailable because the tool catalog did not load.';
    throw new Error('Calculator search page could not load its tool catalog.');
  }

  input.value = new URLSearchParams(window.location.search).get('q') || '';
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    renderResults();
  });
  input.addEventListener('input', renderResults);
  renderResults();

  var searchButton = document.getElementById('searchFocusButton');
  if (searchButton) {
    searchButton.addEventListener('click', function () {
      input.focus();
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
}());
