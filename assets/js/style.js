(function () {
  'use strict';

  var groups = {
    'Financial': [
      '401k-calculator.html', 'apr-calculator.html', 'average-return-calculator.html',
      'bond-calculator.html', 'commission-calculator.html', 'currency-calculator.html',
      'down-payment-calculator.html', 'gdp-calculator.html', 'heloc-calculator.html',
      'home-equity-loan.html', 'house-affordability.html', 'inflation-calculator.html',
      'irr-calculator.html', 'loan-calculator.html', 'margin-calculator.html',
      'mortgage-payoff-calculator.html', 'payback-period-calculator.html',
      'pension-calculator.html', 'present-value.html', 'real-estate-calculator.html',
      'real-estate-calculator-standalone.html', 'retirement-calculator.html',
      'resistor-calculator.html', 'social-security-calculator.html', 'student-loan.html'
    ],
    'Fitness & Health': [
      'bra-size-calculator.html', 'calorie-calculator.html', 'calories-burned.html',
      'gfr-calculator.html', 'golf-handicap-calculator.html', 'healthy-weight-calculator.html',
      'pace-calculator.html', 'pace-calculator-standalone.html', 'sleep-calculator.html',
      'weight-watcher-points.html'
    ],
    'Math': [
      'area-calculator.html', 'binary-calculator.html', 'dice-roller.html',
      'dice-roller-standalone.html', 'fraction-calculator.html', 'gpa-calculator.html',
      'grade-calculator.html', 'half-life-calculator.html', 'hex-calculator.html',
      'number-sequence.html', 'percentage-calculator.html', 'probability-calculator.html',
      'random-number-generator.html', 'ratio-calculator.html', 'root-calculator.html',
      'sample-size-calculator.html', 'slope-calculator.html', 'distance-calculator.html',
      'volume-calculator.html',
      'z-score-calculator.html'
    ],
    'Other': [
      'bandwidth-calculator.html', 'base64-encode-decode.html', 'btu-calculator.html',
      'concrete-calculator.html', 'date-calculator.html', 'day-counter.html',
      'engine-horsepower-calculator.html',
      'height-calculator.html', 'hours-calculator.html', 'horsepower-calculator.html',
      'ip-subnet-calculator.html', 'roman-numeral-converter.html', 'roofing-calculator.html',
      'speed-calculator.html', 'square-footage-calculator.html',
      'stair-calculator.html', 'surface-area-calculator.html', 'time-calculator.html',
      'time-duration-calculator.html', 'tip-calculator.html', 'url-encode-decode.html'
    ]
  };
  var categoryUrls = {
    'Math': '../math-calculator/',
    'Financial': '../financial-calculator/',
    'Fitness & Health': '../fitness-and-health-calculator/',
    'Other': '../other-calculator/'
  };
  var specialNames = {
    '401k': '401(k)', 'apr': 'APR', 'btu': 'BTU', 'gdp': 'GDP', 'gfr': 'GFR',
    'gpa': 'GPA', 'ip': 'IP', 'url': 'URL', 'base64': 'Base64', 'z': 'Z'
  };
  var tools = Array.isArray(window.CALCPRO_TOOL_CATALOG) ? window.CALCPRO_TOOL_CATALOG.slice() : [];

  if (!tools.length) {
    Object.keys(groups).forEach(function (category) {
      groups[category].forEach(function (file) {
        var slug = file.replace(/\.html$/i, '').replace(/-(?:calpro|standalone)$/i, '');
        if (tools.some(function (tool) { return tool.slug === slug; })) return;
        var title = slug.split('-').map(function (part) {
          return specialNames[part.toLowerCase()] || (part.charAt(0).toUpperCase() + part.slice(1));
        }).join(' ').replace('Weight Watcher Points', 'Weight Watchers Points');
        tools.push({ file: file, slug: slug, title: title, category: category });
      });
    });
  }

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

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

  function toolHref(tool) {
    var folder = toolFolder(tool);
    if (window.location.protocol === 'file:') return '../' + folder + '/';
    var pathParts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean);
    if (pathParts[pathParts.length - 1] && /^index\.html$/i.test(pathParts[pathParts.length - 1])) {
      pathParts.pop();
    }
    return '../'.repeat(pathParts.length) + folder + '/';
  }

  function linkFor(tool) {
    var link = make('a', '', tool.title);
    link.href = toolHref(tool);
    link.setAttribute('data-category', tool.category);
    return link;
  }

  function currentTool() {
    var pathParts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean);
    var file = (pathParts[pathParts.length - 1] || '').toLowerCase();
    if (file === 'index.html' && pathParts.length > 1) {
      file = pathParts[pathParts.length - 2].toLowerCase();
    }
    var base = file.replace(/\.html$/i, '').replace(/\s+\(\d+\)$/i, '');
    return tools.find(function (tool) { return tool.file.toLowerCase() === file; }) ||
      tools.find(function (tool) {
        return tool.slug.toLowerCase() === base.replace(/-(?:calpro|standalone)$/i, '') ||
          toolFolder(tool).toLowerCase() === base;
      });
  }

  function enhanceSaveRestoreButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('button'), function (button) {
      if (button.classList.contains('cp-universal-save') || button.classList.contains('cp-file-action') || button.id === 'calcpro-amort-save' ||
          button.id === 'calcpro-age-save' || button.id === 'calcpro-annuity-save' ||
          button.id === 'calcpro-anorexic-save' ||
          button.classList.contains('calcpro-annuity-save') ||
          button.closest('.cp-accordion-trigger') ||
          button.closest('.calcpro-apr')) return;

      var text = button.textContent.replace(/\s+/g, ' ').trim();
      var details = [
        text,
        button.getAttribute('title') || '',
        button.getAttribute('aria-label') || ''
      ].join(' ');
      var action = button.hasAttribute('data-restore') || /\brestore\b/i.test(details)
        ? 'restore'
        : button.hasAttribute('data-save') || /\bsave\b/i.test(details) ? 'save' : '';

      if (!action) return;

      var labelText = action === 'restore' ? 'Restore' : /\bprint\b/i.test(text) ? text : 'Save';
      var icon = make('img');
      icon.src = action === 'restore' ? 'restore-page.svg' : '/assets/images/save-save-file.svg';
      icon.alt = '';
      icon.setAttribute('aria-hidden', 'true');

      var label = make('span', '', labelText);
      button.textContent = '';
      button.classList.add('cp-file-action', 'cp-file-action-' + action);
      button.setAttribute('data-cp-file-action', action);
      button.appendChild(icon);
      button.appendChild(label);

      if (!button.hasAttribute('aria-label')) {
        button.setAttribute('aria-label', labelText);
      }
    });
  }

  function enhanceCalculateButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('.cp-tool-area button'), function (button) {
      var details = [
        button.textContent,
        button.getAttribute('title') || '',
        button.getAttribute('aria-label') || ''
      ].join(' ');
      if (!/\bcalculate\b/i.test(details)) return;
      if (button.classList.contains('cp-calculate-play-normalized')) return;

      var hasPlayGlyph = /[▶►›▸]/;
      ['::before', '::after'].forEach(function (pseudo) {
        if (hasPlayGlyph.test(window.getComputedStyle(button, pseudo).content || '')) {
          button.classList.add(pseudo === '::before' ? 'cp-calculate-play-hide-before' : 'cp-calculate-play-hide-after');
        }
      });

      Array.prototype.forEach.call(button.querySelectorAll('*'), function (element) {
        var before = window.getComputedStyle(element, '::before').content || '';
        var after = window.getComputedStyle(element, '::after').content || '';
        var className = element.getAttribute('class') || '';
        if (
          hasPlayGlyph.test(element.textContent.trim()) ||
          hasPlayGlyph.test(before) ||
          hasPlayGlyph.test(after) ||
          /(?:play|arrow|triangle)/i.test(className) ||
          /^(?:IMG|SVG)$/.test(element.tagName)
        ) {
          element.classList.add('cp-calculate-play-suppressed');
        }
      });

      function removeExistingGlyphs(node) {
        Array.prototype.forEach.call(node.childNodes, function (child) {
          if (child.nodeType === 3) child.nodeValue = child.nodeValue.replace(/[▶►›▸]/g, '');
          else removeExistingGlyphs(child);
        });
      }
      removeExistingGlyphs(button);

      var icon = make('img', 'cp-calculate-play-icon');
      icon.src = '/assets/images/circule.svg';
      icon.alt = '';
      icon.setAttribute('aria-hidden', 'true');
      button.appendChild(icon);
      button.classList.add('cp-calculate-play-normalized');
    });
  }

  function init() {
    enhanceSaveRestoreButtons();
    enhanceCalculateButtons();

    var aside = document.querySelector('.cp-sidebar, .calpro401-sidebar, .calcpro-dice-standalone-rail, .calpro-pace-demo-sidebar, aside');
    if (!aside || aside.querySelector('.cp-tool-discovery')) return;
    var current = currentTool();
    var isDirectoryPage = Boolean(document.querySelector('.directory-layout, .math-layout'));
    if (!current && !isDirectoryPage) return;
    var currentCategory = current ? current.category : null;
    aside.setAttribute('aria-label', 'Advertisement and calculator directory');

    Array.prototype.slice.call(aside.children).forEach(function (child) {
      if (!child.matches('.cp-ad-area, .calpro401-ad-area, .calcpro-dice-standalone-ad, .calpro-pace-demo-ad')) child.remove();
    });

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
    form.appendChild(label);
    form.appendChild(input);
    form.appendChild(button);
    panel.appendChild(form);

    var status = make('p', 'cp-tool-discovery-status', 'Search all calculators on this site.');
    status.setAttribute('aria-live', 'polite');
    status.hidden = true;
    panel.appendChild(status);
    var results = make('ul', 'cp-tool-discovery-list cp-tool-discovery-search-results');
    results.id = 'cp-tool-search-results';
    panel.appendChild(results);

    var categoryBoxes = [];
    var categories = Object.keys(categoryUrls);
    if (currentCategory && categories.indexOf(currentCategory) !== -1) {
      categories.splice(categories.indexOf(currentCategory), 1);
      categories.unshift(currentCategory);
    }

    categories.forEach(function (category) {
      var categoryTools = tools.filter(function (tool) { return tool.category === category; });
      if (!categoryTools.length) return;

      var categoryBox = make('details', 'cp-tool-discovery-category');
      categoryBox.open = category === currentCategory;
      var categoryTitle = make('summary', '', category + ' Calculators');
      categoryBox.appendChild(categoryTitle);
      var categoryLinks = make('ul', 'cp-tool-discovery-list cp-tool-discovery-category-links');
      categoryTools.slice(0, 12).forEach(function (tool) {
        var item = make('li');
        var link = linkFor(tool);
        if (current && tool.slug === current.slug) {
          link.setAttribute('aria-current', 'page');
          link.appendChild(make('small', '', 'Current tool'));
        }
        item.appendChild(link);
        categoryLinks.appendChild(item);
      });
      categoryBox.appendChild(categoryLinks);
      var more = make('a', 'cp-tool-discovery-more', 'View all ' + category + ' calculators');
      more.href = categoryUrls[category];
      categoryBox.appendChild(more);
      panel.appendChild(categoryBox);
      categoryBoxes.push(categoryBox);
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      renderResults(input.value);
    });
    input.addEventListener('input', function () { renderResults(input.value); });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        input.value = '';
        renderResults('');
      }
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
        return (tool.title + ' ' + tool.slug + ' ' + tool.category).toLowerCase().indexOf(term) !== -1;
      });
      var visibleMatches = matches.slice(0, 20);
      visibleMatches.forEach(function (tool) {
        var item = make('li');
        var link = linkFor(tool);
        link.appendChild(make('small', '', '  ·  ' + tool.category));
        item.appendChild(link);
        results.appendChild(item);
      });
      if (matches.length > 20) {
        var seeAll = make('a', 'cp-tool-discovery-see-all', 'See all ' + matches.length + ' matching calculators');
        var pathParts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean);
        if (pathParts[pathParts.length - 1] && /^index\.html$/i.test(pathParts[pathParts.length - 1])) {
          pathParts.pop();
        }
        seeAll.href = window.location.protocol === 'file:'
          ? '../calculator-search/?q=' + encodeURIComponent(query.trim())
          : '../'.repeat(pathParts.length) + 'calculator-search/?q=' + encodeURIComponent(query.trim());
        results.appendChild(make('li', 'cp-tool-discovery-see-all-item'));
        results.lastChild.appendChild(seeAll);
      }
      status.textContent = matches.length
        ? matches.length > 20
          ? 'Found ' + matches.length + ' tools. Showing the first 20.'
          : 'Found ' + matches.length + ' tool' + (matches.length === 1 ? '' : 's') + '. All matches are shown.'
        : 'No matching calculators found. Try a different keyword.';
    }

    var ad = aside.querySelector('.cp-ad-area, .calpro401-ad-area, .calcpro-dice-standalone-ad, .calpro-pace-demo-ad');
    if (ad && ad.parentElement === aside) ad.insertAdjacentElement('afterend', panel);
    else aside.insertBefore(panel, aside.firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}());

(function () {
  'use strict';

  var resultSelector = [
    '[id*="result" i]', '[class*="result" i]',
    '[id*="output" i]', '[class*="output" i]',
    '[id*="answer" i]', '[class*="answer" i]',
    '[id*="summary" i]', '[class*="summary" i]',
    '[data-result]', '[aria-live="polite"]', '[role="status"]'
  ].join(',');
  var dialog;
  var activeResult;
  var saveTargets = new WeakMap();

  function isVisible(element) {
    if (element.hidden || element.closest('[hidden]')) return false;
    var style = window.getComputedStyle(element);
    return style.display !== 'none' && style.visibility !== 'hidden' && element.getClientRects().length > 0;
  }

  function isResult(element) {
    if (!isVisible(element) || element.closest('.info-bar, .cp-tool-discovery')) return false;
    if (/^(TABLE|TBODY|THEAD|TFOOT|TR|TD|TH)$/.test(element.tagName)) return false;
    if (element.matches('[class*="error" i],[class*="placeholder" i],[class*="empty" i]')) return false;
    if (element.querySelector('form')) return false;
    var text = (element.innerText || element.textContent).replace(/\s+/g, ' ').trim();
    if (!text || /^(?:result|results|answer|output|summary)(?:\s+(?:save|print|download|copy|restore))*$/i.test(text)) return false;
    return !/^(?:enter\b|customize\b|select\b|calculate\b|your results?\b.*(?:appear|show)|results?\s+(?:will|appear)|no calculation\b)/i.test(text);
  }

  function makeSaveIcon() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M5 3h12l4 4v14H3V3h2zm1 2v5h10V5H6zm6 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z');
    svg.appendChild(path);
    return svg;
  }

  function isSaveAction(button) {
    if (button.closest('.cp-accordion-trigger')) return false;
    var details = [
      button.textContent || '',
      button.value || '',
      button.id || '',
      typeof button.className === 'string' ? button.className : '',
      button.getAttribute('aria-label') || '',
      button.getAttribute('title') || ''
    ].join(' ');
    return !/\brestore\b/i.test(details) &&
      (button.hasAttribute('data-save') || /\b(save|print)\b/i.test(details));
  }

  function prepareSaveButton(button) {
    button.type = 'button';
    button.className = 'cp-universal-save';
    button.disabled = false;
    button.removeAttribute('data-cp-file-action');
    button.setAttribute('aria-label', 'Save or export results');
    button.title = 'Save or export these results';
    button.textContent = '';
    button.appendChild(makeSaveIcon());
    var label = document.createElement('span');
    label.textContent = 'Save';
    button.appendChild(label);
  }

  function addSaveButton(result) {
    if (!result.hasAttribute('data-cp-save-root')) result.setAttribute('data-cp-save-root', 'true');
    if (result.querySelector('.cp-universal-save')) return;

    var headingSelector = 'h2,h3,[class*="result"][class*="head"],[class*="result"][class*="heading"],[class*="result"][class*="title"],[class*="result"][class*="bar"],[class*="result"][class*="banner"],[class*="summary"][class*="heading"],[class*="headline"]';
    var heading = result.querySelector(headingSelector);
    if (!heading && result.previousElementSibling && result.previousElementSibling.matches(headingSelector)) {
      heading = result.previousElementSibling;
    }
    if (heading) {
      var headingSave = heading.querySelector('.cp-universal-save');
      if (headingSave) {
        saveTargets.set(headingSave, result);
        return;
      }
    }

    var existing = Array.prototype.find.call(
      result.querySelectorAll('button,input[type="button"],input[type="submit"]'),
      isSaveAction
    );
    if (!existing && heading) {
      existing = Array.prototype.find.call(
        heading.querySelectorAll('button,input[type="button"],input[type="submit"]'),
        isSaveAction
      );
    }
    if (existing && existing.tagName === 'BUTTON') {
      prepareSaveButton(existing);
      saveTargets.set(existing, result);
      return;
    }

    var button = document.createElement('button');
    prepareSaveButton(button);
    saveTargets.set(button, result);
    if (existing) {
      existing.replaceWith(button);
      return;
    }

    if (heading) {
      heading.appendChild(button);
      return;
    }

    var toolbar = document.createElement('div');
    toolbar.className = 'cp-save-toolbar';
    toolbar.appendChild(button);
    result.insertBefore(toolbar, result.firstChild);
  }

  function enhanceResults(scope) {
    if (scope.hasAttribute('data-hide-save-buttons')) {
      Array.prototype.forEach.call(
        scope.querySelectorAll('button,input[type="button"],input[type="submit"]'),
        function (button) {
          if (isSaveAction(button)) button.hidden = true;
        }
      );
      Array.prototype.forEach.call(scope.querySelectorAll('.cp-save-toolbar'), function (toolbar) {
        toolbar.hidden = true;
      });
      return;
    }

    var candidates = Array.prototype.filter.call(scope.querySelectorAll(resultSelector), isResult);
    candidates.filter(function (candidate) {
      return !candidates.some(function (other) {
        return other !== candidate && other.contains(candidate);
      });
    }).forEach(addSaveButton);
  }

  function createDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'cp-save-dialog';
    dialog.setAttribute('aria-labelledby', 'cp-save-dialog-title');

    var heading = document.createElement('h2');
    heading.id = 'cp-save-dialog-title';
    heading.textContent = 'Save your results';
    dialog.appendChild(heading);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'cp-save-dialog-close';
    close.setAttribute('aria-label', 'Close save options');
    close.textContent = '×';
    close.addEventListener('click', function () { dialog.close(); });
    dialog.appendChild(close);

    var options = document.createElement('div');
    options.className = 'cp-save-dialog-options';
    [
      ['print', 'Print'],
      ['text', 'Download .txt'],
      ['pdf', 'Save as PDF']
    ].forEach(function (option) {
      var button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('data-cp-export', option[0]);
      button.textContent = option[1];
      options.appendChild(button);
    });
    dialog.appendChild(options);

    var note = document.createElement('p');
    note.className = 'cp-save-dialog-note';
    note.textContent = 'In the print dialog, choose Save as PDF to download the page-style result.';
    dialog.appendChild(note);

    var status = document.createElement('p');
    status.className = 'cp-save-dialog-status';
    status.setAttribute('aria-live', 'polite');
    dialog.appendChild(status);

    dialog.addEventListener('click', function (event) {
      var action = event.target.closest('[data-cp-export]');
      if (!action) return;
      var type = action.getAttribute('data-cp-export');
      if (type === 'text') downloadText();
      else if (type === 'pdf' || type === 'print') printResults();
    });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && dialog.open) dialog.close();
    });
    document.body.appendChild(dialog);
  }

  function exportClone() {
    if (!activeResult) return null;
    var clone = activeResult.cloneNode(true);
    Array.prototype.forEach.call(
      clone.querySelectorAll('.cp-universal-save,.cp-save-toolbar,button,input,select,textarea,.info-bar,[hidden],[aria-hidden="true"],[data-cp-exclude-export]'),
      function (element) { element.remove(); }
    );
    return clone;
  }

  function resultText() {
    var clone = exportClone();
    if (!clone) return '';
    var blockTags = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|DD|DIV|DL|DT|FIELDSET|FIGCAPTION|FIGURE|FOOTER|H[1-6]|HEADER|HR|LI|MAIN|NAV|OL|P|SECTION|SUMMARY|UL)$/;

    function ignored(element) {
      return element.hidden || element.hasAttribute('hidden') ||
        element.getAttribute('aria-hidden') === 'true' ||
        /^(BUTTON|INPUT|SELECT|SCRIPT|STYLE|TEXTAREA)$/.test(element.tagName) ||
        element.matches('.cp-universal-save,.cp-save-toolbar,[data-cp-exclude-export]');
    }

    function inlineText(node) {
      if (node.nodeType === 3) return node.nodeValue || '';
      if (node.nodeType !== 1 || ignored(node)) return '';
      if (node.tagName === 'BR') return ' ';
      if (node.tagName === 'SVG') {
        var description = node.getAttribute('aria-label');
        return description ? 'Chart: ' + description : '';
      }
      return Array.prototype.map.call(node.childNodes, inlineText).join('');
    }

    function tableRows(node, rows) {
      Array.prototype.forEach.call(node.children, function (child) {
        if (child.tagName === 'TR') rows.push(child);
        else if (child.tagName !== 'TABLE') tableRows(child, rows);
      });
    }

    function blockText(node) {
      if (node.nodeType === 3) return node.nodeValue || '';
      if (node.nodeType !== 1 || ignored(node)) return '';
      if (node.tagName === 'SVG') {
        var description = node.getAttribute('aria-label');
        return description ? '\nChart: ' + description + '\n' : '';
      }
      if (node.tagName === 'TABLE') {
        var rows = [];
        tableRows(node, rows);
        return '\n' + rows.map(function (row) {
          var cells = Array.prototype.filter.call(row.children, function (child) {
            return child.tagName === 'TH' || child.tagName === 'TD';
          });
          return cells.map(function (cell) { return inlineText(cell).replace(/\s+/g, ' ').trim(); })
            .filter(Boolean).join(' | ');
        }).filter(Boolean).join('\n') + '\n';
      }
      if (node.tagName === 'DETAILS' && !node.open) {
        var summary = node.querySelector('summary');
        return summary ? '\n' + inlineText(summary).replace(/\s+/g, ' ').trim() + '\n' : '';
      }

      var content = Array.prototype.map.call(node.childNodes, blockText).join('');
      if (node.tagName === 'LI') content = '- ' + content;
      return blockTags.test(node.tagName) ? '\n' + content + '\n' : content;
    }

    return blockText(clone).replace(/\u00a0/g, ' ').split('\n')
      .map(function (line) { return line.replace(/[ \t]+/g, ' ').trim(); })
      .join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function fileName(extension) {
    var name = (document.title || 'calculator-results')
      .replace(/\s*\|\s*.*$/, '')
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, '-')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'calculator-results';
    return name + '-results.' + extension;
  }

  function downloadText() {
    var text = resultText();
    if (!text) {
      dialog.querySelector('.cp-save-dialog-status').textContent = 'There are no results to save yet.';
      return;
    }
    var blob = new Blob([text + '\r\n'], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName('txt');
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    dialog.close();
  }

  function printResults() {
    var clone = exportClone();
    var status = dialog.querySelector('.cp-save-dialog-status');
    if (!clone) {
      status.textContent = 'There are no results to save yet.';
      return;
    }

    var toolArea = activeResult.closest('.cp-tool-area');
    var styleRoot = activeResult.closest('.cp-site') || activeResult.closest('.cp-layout') || toolArea;
    var ancestors = [];
    for (var current = activeResult.parentElement; current && current !== styleRoot; current = current.parentElement) {
      ancestors.unshift(current);
    }
    var wrapper = styleRoot ? styleRoot.cloneNode(false) : document.createElement('div');
    var parent = wrapper;
    ancestors.forEach(function (ancestor) {
      var copy = ancestor.cloneNode(false);
      parent.appendChild(copy);
      parent = copy;
    });
    clone.classList.add('cp-print-export');
    parent.appendChild(clone);

    var host = document.createElement('div');
    host.className = 'cp-print-export-host';
    host.appendChild(wrapper);
    document.body.appendChild(host);
    document.body.classList.add('cp-printing-results');

    var cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      document.body.classList.remove('cp-printing-results');
      host.remove();
      window.removeEventListener('afterprint', cleanup);
    }
    window.addEventListener('afterprint', cleanup, { once: true });
    dialog.close();
    window.print();
    window.setTimeout(cleanup, 30000);
  }

  function initializeSaveOptions() {
    Array.prototype.forEach.call(document.querySelectorAll('.cp-tool-area'), function (toolArea) {
      enhanceResults(toolArea);
      var observer = new MutationObserver(function () { enhanceResults(toolArea); });
      observer.observe(toolArea, {
        attributes: true,
        attributeFilter: ['class', 'hidden', 'style', 'aria-hidden'],
        childList: true,
        subtree: true
      });
    });
    createDialog();

    document.addEventListener('click', function (event) {
      var button = event.target.closest('.cp-universal-save');
      if (!button) return;
      var result = saveTargets.get(button) || button.closest('[data-cp-save-root]');
      if (!result) return;
      activeResult = result;
      dialog.querySelector('.cp-save-dialog-status').textContent = '';
      dialog.showModal();
      if (!(button.hasAttribute('data-save') && button.closest('.calcpro-apr'))) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSaveOptions);
  } else {
    initializeSaveOptions();
  }
}());

(function () {
  'use strict';

  var resultSelector = [
    '[id*="result" i]', '[class*="result" i]',
    '[id*="output" i]', '[class*="output" i]',
    '[id*="answer" i]', '[class*="answer" i]',
    '[id*="summary" i]', '[class*="summary" i]',
    '[data-result]'
  ].join(',');
  var liveResultSelector = resultSelector + ',[aria-live="polite"],[role="status"]';
  var scrollTimer;
  var infoBarDisplays = new WeakMap();
  var infoBarStates = new WeakMap();

  function isVisible(element) {
    if (element.hidden || !element.textContent.trim()) return false;
    var style = window.getComputedStyle(element);
    return style.display !== 'none' && style.visibility !== 'hidden' && element.getClientRects().length > 0;
  }

  function scrollToResult(source) {
    var scope = source.closest('.cp-tool-area') || source.closest('form') || document;
    var candidates = Array.prototype.filter.call(scope.querySelectorAll(resultSelector), isVisible);
    if (!candidates.length) {
      candidates = Array.prototype.filter.call(scope.querySelectorAll(liveResultSelector), isVisible);
    }

    var topLevel = candidates.filter(function (candidate) {
      return !candidates.some(function (other) {
        return other !== candidate && other.contains(candidate);
      });
    });
    topLevel.sort(function (a, b) {
      return a.getBoundingClientRect().top - b.getBoundingClientRect().top;
    });
    var targetId = source.getAttribute('data-result-target');
    var preferredTarget = targetId ? document.getElementById(targetId) : null;
    var target = preferredTarget && scope.contains(preferredTarget) && isVisible(preferredTarget)
      ? preferredTarget
      : topLevel[0];
    if (!target) return;
    var behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    target.scrollIntoView({ behavior: behavior, block: 'start' });
  }

  function hasCalculationError(scope) {
    return Array.prototype.some.call(
      scope.querySelectorAll('[id*="error" i],[class*="error" i],[role="alert"]'),
      isVisible
    );
  }

  function isActualResult(element) {
      if (!isVisible(element) || element.closest('.info-bar')) return false;
      if (/(?:placeholder|empty-state)/i.test(element.getAttribute('class') || '')) return false;

      var text = (element.innerText || element.textContent).replace(/\s+/g, ' ').trim();
      if (!text || /^(?:result|results|answer|output|summary)(?:\s+(?:save|print|download|copy))*$/i.test(text)) {
        return false;
      }
      if (/^(?:enter\b|customize\b|select\b|calculate\b|your results?\b.*(?:appear|show)|results?\s+(?:will|appear)|no calculation\b)/i.test(text)) {
        return false;
      }
      return !Array.prototype.some.call(
        element.querySelectorAll('.placeholder,[class*="placeholder" i],[data-placeholder]'),
        isVisible
      );
  }

  function hasActualResult(scope) {
    if (hasCalculationError(scope)) return false;
    return Array.prototype.some.call(scope.querySelectorAll(liveResultSelector), isActualResult);
  }

  function updateInfoBars(scope) {
    var state = infoBarStates.get(scope);
    if (!state || !state.pending) return;
    if (hasCalculationError(scope)) {
      state.pending = false;
      setInfoBarsHidden(scope, false);
    } else if (hasActualResult(scope)) {
      state.pending = false;
      setInfoBarsHidden(scope, true);
    }
  }

  function setInfoBarsHidden(scope, hidden) {
    Array.prototype.forEach.call(scope.querySelectorAll('.info-bar'), function (infoBar) {
      if (!infoBarDisplays.has(infoBar)) infoBarDisplays.set(infoBar, infoBar.style.display);
      if (infoBar.hidden !== hidden) infoBar.hidden = hidden;
      var display = hidden ? 'none' : infoBarDisplays.get(infoBar);
      if (infoBar.style.display !== display) infoBar.style.display = display;
    });
  }

  function beginInfoBarCalculation(scope) {
    var state = infoBarStates.get(scope);
    if (!state) return;
    state.pending = true;
    window.setTimeout(function () {
      updateInfoBars(scope);
    }, 100);
  }

  function resetInfoBar(scope) {
    var state = infoBarStates.get(scope);
    if (state) state.pending = false;
    setInfoBarsHidden(scope, false);
  }

  function getActionDetails(button) {
    return [
      button.textContent || '',
      button.value || '',
      button.id || '',
      typeof button.className === 'string' ? button.className : '',
      button.getAttribute('aria-label') || '',
      button.getAttribute('title') || ''
    ].join(' ');
  }

  function infoBarScope(infoBar, toolArea) {
    for (var current = infoBar.parentElement; current && toolArea.contains(current); current = current.parentElement) {
      if (current.querySelectorAll('form').length > 0) return current;
      if (current === toolArea) break;
    }
    return toolArea;
  }

  var infoBarMarkup = '<span class="info-icon"><img src="/assets/images/info-circle.svg" alt="Info Circle" srcset="/assets/images/info-circle.svg" height="24px"></span><span class="info-text">Customize your inputs and calculate your results instantly.</span>';

  function normalizeInfoBar(infoBar) {
    infoBar.innerHTML = infoBarMarkup;
  }

  function isInstructionBar(element) {
    var className = typeof element.className === 'string' ? element.className : '';
    if (!/(?:^|[\s_-])(?:hint|instruction|prompt|guidance|introbar|headingbar|formbar|notice|info-bar)(?:$|[\s_-])/i.test(className)) {
      return false;
    }
    return /\b(?:modify|customize|change|adjust|enter)\b[\s\S]{0,180}\b(?:calculate|compute)\b/i.test(element.textContent);
  }

  function normalizeInfoBars(toolArea) {
    Array.prototype.forEach.call(toolArea.querySelectorAll('.info-bar'), normalizeInfoBar);

    Array.prototype.forEach.call(toolArea.querySelectorAll('div[class]'), function (instruction) {
      if (instruction.classList.contains('info-bar') || !isInstructionBar(instruction)) return;
      var scope = infoBarScope(instruction, toolArea);
      if (!scope) return;

      var infoBar = scope.querySelector('.info-bar');
      if (infoBar) {
        normalizeInfoBar(infoBar);
      } else {
        infoBar = document.createElement('div');
        infoBar.className = 'info-bar';
        normalizeInfoBar(infoBar);
        instruction.parentNode.insertBefore(infoBar, instruction);
      }

      instruction.hidden = true;
      instruction.style.display = 'none';
      instruction.setAttribute('aria-hidden', 'true');
    });

    if (!toolArea.querySelector('.info-bar')) {
      var infoBar = document.createElement('div');
      infoBar.className = 'info-bar';
      normalizeInfoBar(infoBar);
      toolArea.insertBefore(infoBar, toolArea.firstChild);
    }
  }

  function initializeInfoBars() {
    Array.prototype.forEach.call(document.querySelectorAll('.cp-tool-area'), function (toolArea) {
      if (toolArea.hasAttribute('data-hide-info-bar')) {
        Array.prototype.forEach.call(toolArea.querySelectorAll('.info-bar'), function (infoBar) {
          infoBar.hidden = true;
        });
        return;
      }

      normalizeInfoBars(toolArea);
      var scopes = [];
      Array.prototype.forEach.call(toolArea.querySelectorAll('.info-bar'), function (infoBar) {
        var scope = infoBarScope(infoBar, toolArea);
        if (!scope) return;
        if (scopes.indexOf(scope) === -1) scopes.push(scope);
      });

      scopes.forEach(function (scope) {
        infoBarStates.set(scope, { pending: false });
        setInfoBarsHidden(scope, false);
        scope.addEventListener('submit', function () {
          beginInfoBarCalculation(scope);
        }, true);
        scope.addEventListener('click', function (event) {
          var button = event.target.closest('button,input[type="submit"],input[type="button"]');
          if (!button || !scope.contains(button)) return;
          var details = getActionDetails(button);
          if (/\b(reset|clear)\b/i.test(details)) {
            resetInfoBar(scope);
          } else if (button.matches('button[type="submit"],input[type="submit"]') ||
                     /\b(calculate|compute|convert|generate|solve|estimate|find|check|run|count|roll)\b/i.test(details)) {
            beginInfoBarCalculation(scope);
          }
        }, true);

        var observer = new MutationObserver(function () {
          updateInfoBars(scope);
        });
        observer.observe(scope, {
          attributes: true,
          attributeFilter: ['class', 'hidden', 'style', 'aria-hidden'],
          characterData: true,
          childList: true,
          subtree: true
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeInfoBars);
  } else {
    initializeInfoBars();
  }

  function scheduleResultScroll(source) {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(function () {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          scrollToResult(source);
        });
      });
    }, 60);
  }

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (form.matches('form') && form.closest('.cp-tool-area')) {
      scheduleResultScroll(form);
    }
  }, true);

  document.addEventListener('click', function (event) {
    var button = event.target.closest('button,input[type="submit"],input[type="button"]');
    if (!button || !button.closest('.cp-tool-area')) return;

    var details = getActionDetails(button);
    if (/\b(save|restore|reset|clear|print|download|search|close|cancel)\b/i.test(details)) return;
    if (!button.matches('button[type="submit"],input[type="submit"]') &&
        !/\b(calculate|compute|convert|generate|solve|estimate|find|check|run|count|roll)\b/i.test(details)) return;

    scheduleResultScroll(button);
  }, true);
}());

(function () {
  'use strict';
  var sections = document.querySelectorAll('.cp-article .cp-accordion-section');
  if (!sections.length) return;

  function updateItem(item, open) {
    var button = item.querySelector('.cp-accordion-trigger');
    var panel = item.querySelector('.cp-accordion-panel');
    if (!button || !panel) return;
    item.dataset.open = open ? 'true' : 'false';
    button.setAttribute('aria-expanded', String(open));
    panel.setAttribute('aria-hidden', String(!open));
    panel.inert = !open;
  }

  sections.forEach(function (section) {
    var items = Array.from(section.querySelectorAll('.cp-accordion-item'));
    items.forEach(function (item) {
      updateItem(item, false);
      var button = item.querySelector('.cp-accordion-trigger');
      button.addEventListener('click', function () {
        var open = item.dataset.open === 'true';
        if (!open && section.classList.contains('cp-accordion-faq')) {
          items.forEach(function (other) { if (other !== item) updateItem(other, false); });
        }
        updateItem(item, !open);
      });
    });
  });
})();

(function () {
  var wheelSelector = [
    '[id*="donut" i]', '[class*="donut" i]',
    '[id*="pie" i]', '[class*="pie" i]',
    '[id*="ring" i]', '[class*="ring" i]',
    '[id*="wheel" i]', '[class*="wheel" i]',
    'svg[role="img"][aria-label*="share" i]',
    'svg[role="img"][aria-label*="breakdown" i]',
    'svg[role="img"][aria-label*="composition" i]',
    'svg[role="img"][aria-label*="proportion" i]',
    'svg[role="img"][aria-label*="distribution" i]',
    'svg[role="img"][aria-label*="allocation" i]'
  ].join(',');
  var tooltip;

  function getWheel(target) {
    if (!target || !target.closest) return null;
    var node = target;
    while (node && node !== document) {
      if (node.matches && node.matches(wheelSelector)) {
        var name = (node.id || '') + ' ' + (node.getAttribute('class') || '');
        var excluded = /legend|label|hole|wrap|row|flex|caption|title|text|swatch/i.test(name);
        var image = window.getComputedStyle(node).backgroundImage;
        var svgElement = node.namespaceURI === 'http://www.w3.org/2000/svg';
        var chartElement = (svgElement && node.tagName.toLowerCase() === 'svg') ||
          (!svgElement && (node.getAttribute('role') === 'img' || image.indexOf('conic-gradient(') !== -1));
        if (!excluded && chartElement && !node.closest('.calcpro-investment')) return node;
      }
      var backgroundImage = window.getComputedStyle(node).backgroundImage;
      var nodeName = (node.id || '') + ' ' + (node.getAttribute('class') || '');
      if (node.namespaceURI !== 'http://www.w3.org/2000/svg' && backgroundImage.indexOf('conic-gradient(') !== -1 &&
        !/legend|label|hole|wrap|row|flex|caption|title|text|swatch/i.test(nodeName) &&
        !node.closest('.calcpro-investment')) return node;
      node = node.parentElement;
    }
    return null;
  }

  function getSegment(target, wheel, event) {
    var segment = target.closest('path,circle,ellipse,polygon');
    if ((!segment || !wheel.contains(segment)) && event && document.elementsFromPoint) {
      var stack = document.elementsFromPoint(event.clientX, event.clientY);
      for (var i = 0; i < stack.length; i++) {
        var candidate = stack[i].closest && stack[i].closest('path,circle,ellipse,polygon');
        if (candidate && wheel.contains(candidate)) {
          segment = candidate;
          break;
        }
      }
    }
    if (!segment || !wheel.contains(segment)) return null;
    var details = segment.querySelector('title');
    var attributes = segment.dataset;
    var className = typeof segment.className === 'string' ? segment.className : segment.getAttribute('class') || '';
    if (details || segment.getAttribute('title') || segment.getAttribute('aria-label') ||
      attributes.label || attributes.value || attributes.percent ||
      segment.hasAttribute('stroke-dasharray') || /slice|segment|sector|arc/i.test(className + ' ' + segment.id)) {
      return segment;
    }
    var color = getNodeColor(segment);
    if (color && getLegendText(wheel, color)) return segment;
    if (wheel.namespaceURI === 'http://www.w3.org/2000/svg' && color) {
      var explicitColor = segment.hasAttribute('fill') || segment.hasAttribute('stroke') ||
        segment.style.fill || segment.style.stroke;
      var rgb = color.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
      var lightTrack = rgb && Math.min(Number(rgb[1]), Number(rgb[2]), Number(rgb[3])) > 215 &&
        Math.max(Number(rgb[1]), Number(rgb[2]), Number(rgb[3])) - Math.min(Number(rgb[1]), Number(rgb[2]), Number(rgb[3])) < 35;
      if (explicitColor && !lightTrack && colorKey(color) !== '255,255,255') return segment;
    }
    return null;
  }

  function getNodeColor(node) {
    if (!node) return '';
    var style = window.getComputedStyle(node);
    var svgElement = node.namespaceURI === 'http://www.w3.org/2000/svg';
    var fill = svgElement ? (node.getAttribute('fill') || style.fill) : '';
    var stroke = svgElement ? (node.getAttribute('stroke') || style.stroke) : '';
    var background = style.backgroundColor;
    if (fill && fill !== 'none' && fill !== 'transparent' && fill !== 'rgba(0, 0, 0, 0)') return fill;
    if (stroke && stroke !== 'none' && stroke !== 'transparent' && stroke !== 'rgba(0, 0, 0, 0)') return stroke;
    if (background && background !== 'transparent' && background !== 'rgba(0, 0, 0, 0)') return background;
    return '';
  }

  function splitGradientStops(value) {
    var parts = [];
    var depth = 0;
    var start = 0;
    for (var i = 0; i < value.length; i++) {
      if (value[i] === '(') depth++;
      else if (value[i] === ')') depth--;
      else if (value[i] === ',' && depth === 0) {
        parts.push(value.slice(start, i).trim());
        start = i + 1;
      }
    }
    parts.push(value.slice(start).trim());
    return parts;
  }

  function angleDegrees(value, unit) {
    var angle = Number(value);
    if (unit === 'turn') return angle * 360;
    if (unit === 'rad') return angle * 180 / Math.PI;
    if (unit === '%') return angle * 3.6;
    return angle;
  }

  function gradientSegmentAt(wheel, event) {
    var image = window.getComputedStyle(wheel).backgroundImage;
    if (!image || image.indexOf('conic-gradient(') === -1) return '';
    var match = image.match(/conic-gradient\((.*)\)/i);
    if (!match) return '';
    var bounds = wheel.getBoundingClientRect();
    var dx = event.clientX - (bounds.left + bounds.width / 2);
    var dy = event.clientY - (bounds.top + bounds.height / 2);
    var radius = Math.sqrt(dx * dx + dy * dy);
    if (/(donut|ring)/i.test((wheel.id || '') + ' ' + (wheel.getAttribute('class') || '')) &&
      radius < Math.min(bounds.width, bounds.height) * 0.2) return '';
    var pointerAngle = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
    var rotationMatch = match[1].match(/\bfrom\s+(-?\d*\.?\d+)(deg|turn|rad)?/i);
    var rotation = rotationMatch ? angleDegrees(rotationMatch[1], (rotationMatch[2] || 'deg').toLowerCase()) : 0;
    var transform = window.getComputedStyle(wheel).transform;
    var matrix = transform.match(/^matrix\(([^)]+)\)$/);
    if (matrix) {
      var transformValues = matrix[1].split(',').map(Number);
      rotation += Math.atan2(transformValues[1], transformValues[0]) * 180 / Math.PI;
    }
    var angle = (pointerAngle - rotation + 360) % 360;
    var stops = [];
    splitGradientStops(match[1]).forEach(function (part) {
      var colorMatch = part.match(/(#[\da-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|[a-z]+)\s*/i);
      if (!colorMatch || /^(from|at)$/i.test(colorMatch[1])) return;
      var positions = [];
      var positionPattern = /(-?\d*\.?\d+)(deg|turn|rad|%)?/ig;
      var remainder = part.slice(colorMatch.index + colorMatch[0].length);
      var position;
      while ((position = positionPattern.exec(remainder))) {
        positions.push(angleDegrees(position[1], (position[2] || 'deg').toLowerCase()));
      }
      if (positions.length) {
        var stopAngle = ((positions[0] % 360) + 360) % 360;
        if (stopAngle === 0 && positions[0] > 0) stopAngle = 360;
        stops.push({ color: colorMatch[1], angle: stopAngle });
      }
    });
    if (!stops.length) return '';
    stops.sort(function (a, b) { return a.angle - b.angle; });
    for (var i = 0; i < stops.length - 1; i++) {
      var start = stops[i].angle;
      var end = stops[i + 1].angle;
      if (end > start && angle >= start && angle < end) {
        var colors = [];
        stops.forEach(function (stop) {
          if (colors.map(colorKey).indexOf(colorKey(stop.color)) === -1) colors.push(stop.color);
        });
        return {
          color: stops[i].color,
          percent: (end - start) / 3.6,
          index: colors.map(colorKey).indexOf(colorKey(stops[i].color))
        };
      }
    }
    return '';
  }

  function getText(node) {
    if (!node) return '';
    var title = node.querySelector && node.querySelector('title');
    return (node.getAttribute('title') || (title && title.textContent) ||
      node.getAttribute('aria-label') || '').trim();
  }

  function getSegmentLabel(segment, wheel) {
    if (!segment) return '';
    var segmentName = segment.id || segment.getAttribute('class') || '';
    var wheelName = (wheel.id || '') + ' ' + (wheel.getAttribute('class') || '');
    var wheelWords = wheelName.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    var ignored = /^(?:calcpro|donut|pie|ring|slice|segment|sector|arc|chart|series|track|background|path)$/;
    var words = segmentName.toLowerCase().split(/[^a-z0-9]+/).filter(function (word) {
      return word && wheelWords.indexOf(word) === -1 && !ignored.test(word);
    });
    return words.map(function (word) { return word.charAt(0).toUpperCase() + word.slice(1); }).join(' ');
  }

  function colorKey(color) {
    var match = color.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (match) return [match[1], match[2], match[3]].join(',');
    match = color.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (match) {
      var hex = match[1];
      if (hex.length === 3) hex = hex.replace(/(.)/g, '$1$1');
      return [0, 2, 4].map(function (index) { return parseInt(hex.slice(index, index + 2), 16); }).join(',');
    }
    return color.toLowerCase();
  }

  function getLegendScope(wheel) {
    var node = wheel.parentElement;
    while (node && node !== document.body && !node.classList.contains('cp-tool-area')) {
      if (node.querySelector('[class*="legend" i],[class*="key" i]')) return node;
      node = node.parentElement;
    }
    return node && node.classList.contains('cp-tool-area') ? node : wheel.parentElement || document.body;
  }

  function getLegendText(wheel, color) {
    var scope = getLegendScope(wheel);
    var entries = Array.prototype.slice.call(scope.querySelectorAll(
      '[class*="legend" i] li,[class*="legend" i] > div,[class*="legend" i] > span,[class*="legend" i] [role="listitem"],' +
      '[class*="key" i] li,[class*="key" i] > div,[class*="key" i] > span,[class*="key" i] [role="listitem"]'
    ));
    entries.sort(function (a, b) { return a.textContent.length - b.textContent.length; });
    var expected = colorKey(color);
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      var text = entry.textContent.trim();
      if (!text || text.length > 110) continue;
      var swatches = [entry].concat(Array.prototype.slice.call(entry.querySelectorAll('span,i,b,svg path,svg circle,svg rect')));
      for (var j = 0; j < swatches.length; j++) {
        var swatchColor = getNodeColor(swatches[j]);
        if (swatchColor && colorKey(swatchColor) === expected) return text;
      }
    }
    return '';
  }

  function getPercentFromLegendValues(wheel, label) {
    var scope = getLegendScope(wheel);
    var entries = Array.prototype.slice.call(scope.querySelectorAll(
      '[class*="legend" i] li,[class*="legend" i] > div,[class*="legend" i] > span,[class*="legend" i] [role="listitem"],' +
      '[class*="key" i] li,[class*="key" i] > div,[class*="key" i] > span,[class*="key" i] [role="listitem"]'
    ));
    var parts = [];
    var seen = {};
    entries.forEach(function (entry) {
      var text = entry.textContent.trim();
      if (!text || text.length > 110 || seen[text]) return;
      seen[text] = true;
      var partLabel = getLabelFromText(text);
      var amount = text.match(/[$€£]\s*-?\d[\d,]*(?:\.\d+)?/);
      var value = amount ? amount[0] : getResultValue(wheel, partLabel);
      var number = Number(value.replace(/[^0-9.-]/g, ''));
      if (partLabel && isFinite(number) && number >= 0) parts.push({ label: partLabel, value: number });
    });
    var total = parts.reduce(function (sum, part) { return sum + part.value; }, 0);
    var selected = parts.filter(function (part) { return part.label.toLowerCase() === label.toLowerCase(); });
    if (!selected.length || total <= 0) return '';
    return (selected[0].value / total * 100).toFixed(1).replace(/\.0$/, '') + '%';
  }

  function getResultValue(wheel, label) {
    if (!label) return '';
    var scope = wheel.closest('.cp-tool-area') || wheel.parentElement && wheel.parentElement.parentElement || document.body;
    var labels = [label];
    if (/^(?:principal|loan amount|loan principal)$/i.test(label)) {
      labels.push('Loan amount', 'Principal', 'Loan principal', 'Total loan amount', 'Total debt principal');
    }
    if (/^(?:initial deposit|starting amount)$/i.test(label)) labels.push('Initial deposit', 'Starting amount');
    if (/^interest$/i.test(label)) labels.push('Total interest', 'Total loan interest');
    var normalizedLabels = labels.map(function (item) { return item.toLowerCase(); });
    var titles = wheel.querySelectorAll('title');
    for (var titleIndex = 0; titleIndex < titles.length; titleIndex++) {
      var titleText = titles[titleIndex].textContent.trim();
      var titleLabel = getLabelFromText(titleText);
      var titleAmount = titleText.match(/[$€£]\s*-?\d[\d,]*(?:\.\d+)?/);
      if (titleAmount && normalizedLabels.indexOf(titleLabel.toLowerCase()) !== -1) return titleAmount[0];
    }
    var inputs = scope.querySelectorAll('input');
    for (var inputIndex = 0; inputIndex < inputs.length; inputIndex++) {
      var input = inputs[inputIndex];
      var inputLabel = input.getAttribute('aria-label') || '';
      var associated = input.id && scope.querySelector('label[for="' + input.id.replace(/"/g, '\\"') + '"]');
      if (associated) inputLabel = associated.textContent.trim();
      if (normalizedLabels.indexOf(inputLabel.toLowerCase().trim()) !== -1 && input.value.trim()) return input.value.trim();
    }
    var candidates = scope.querySelectorAll('tr,dt,dd,li,[class*="metric"],[class*="result"],[class*="summary"],[class*="stat"]');
    var matches = [];
    for (var i = 0; i < candidates.length; i++) {
      var candidate = candidates[i];
      var first = candidate.querySelector('th,td,dt,dd') || candidate.firstElementChild;
      var candidateLabel = first ? first.textContent.trim() : candidate.textContent.trim();
      if (normalizedLabels.indexOf(candidateLabel.toLowerCase().trim()) === -1) continue;
      var text = candidate.textContent.trim();
      var amount = text.match(/[$€£]\s*-?\d[\d,]*(?:\.\d+)?/);
      if (amount) matches.push({ text: text, amount: amount[0] });
    }
    matches.sort(function (a, b) { return a.text.length - b.text.length; });
    if (matches.length) return matches[0].amount;
    if (/^fees?$/i.test(label)) {
      var combinedAmount = '';
      for (var candidateIndex = 0; candidateIndex < candidates.length; candidateIndex++) {
        var row = candidates[candidateIndex];
        var rowLabel = row.querySelector('th,td,dt,dd') || row.firstElementChild;
        if (!rowLabel || !/^interest\s*\+\s*fee$/i.test(rowLabel.textContent.trim())) continue;
        combinedAmount = row.textContent.match(/[$€£]\s*-?\d[\d,]*(?:\.\d+)?/);
        if (combinedAmount) break;
      }
      var interestAmount = getResultValue(wheel, 'Interest');
      if (combinedAmount && interestAmount) {
        var total = Number(combinedAmount[0].replace(/[^0-9.-]/g, ''));
        var interest = Number(interestAmount.replace(/[^0-9.-]/g, ''));
        var symbol = combinedAmount[0].match(/[$€£]/);
        var fee = Math.max(0, total - interest).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return (symbol ? symbol[0] : '') + fee;
      }
    }
    return '';
  }

  function getLabelFromText(text) {
    var separator = text.search(/[:\n]/);
    var label;
    if (separator !== -1) {
      label = text.slice(0, separator).trim();
    } else {
      var percent = text.match(/-?\d+(?:\.\d+)?\s*(?:%|percent)/i);
      var prefix = percent ? text.slice(0, percent.index) : text;
      var amount = prefix.match(/[$€£]\s*-?\d[\d,]*(?:\.\d+)?/);
      if (amount) {
        label = prefix.slice(0, amount.index).trim();
      } else if (percent && !prefix.trim()) {
        label = text.slice(percent.index + percent[0].length).replace(/\b(?:of total|of the total|share of|chart)\b.*$/i, '').trim();
      } else {
        label = prefix.trim();
      }
    }
    return label.slice(0, 90);
  }

  function getTooltip() {
    if (tooltip) return tooltip;
    tooltip = document.createElement('div');
    tooltip.className = 'cp-wheel-tooltip';
    tooltip.setAttribute('role', 'status');
    tooltip.setAttribute('aria-live', 'polite');
    tooltip.hidden = true;
    tooltip.innerHTML = '<span class="cp-wheel-tooltip-swatch"></span><span class="cp-wheel-tooltip-content"><span class="cp-wheel-tooltip-label"></span><span class="cp-wheel-tooltip-detail"></span></span>';
    document.body.appendChild(tooltip);
    return tooltip;
  }

  function showTooltip(wheel, segment, event, gradientData) {
    var text = getText(segment);
    var data = segment ? segment.dataset : {};
    var color = (segment && getNodeColor(segment)) || (gradientData && gradientData.color) || getNodeColor(wheel) || '#245a89';
    var legend = getLegendText(wheel, color);
    if (!text && legend) text = legend;
    var label = data.label || (text && getLabelFromText(text)) || getSegmentLabel(segment, wheel);
    var value = data.value || '';
    var percent = data.percent || '';
    if (text) {
      var percentMatch = text.match(/-?\d+(?:\.\d+)?\s*(?:%|percent)/i);
      var valueMatch = text.match(/[$€£]\s*-?\d[\d,]*(?:\.\d+)?/);
      if (!valueMatch) {
        var bareValue = text.match(/-?\d[\d,]*(?:\.\d+)?/);
        if (bareValue && (!percentMatch || bareValue.index < percentMatch.index)) valueMatch = bareValue;
      }
      if (!value && valueMatch) value = valueMatch[0].trim();
      if (!percent && percentMatch) percent = percentMatch[0].replace(/\s+/g, ' ').replace(/percent/i, '%');
    }
    if (!value && !text) {
      var fraction = (wheel.getAttribute('aria-label') || '').match(/\d+\s*\/\s*\d+/);
      if (fraction) value = fraction[0].replace(/\s/g, '');
    }
    if (!value && label) {
      var ariaClauses = (wheel.getAttribute('aria-label') || '').split(/[,;]|\band\b/i);
      for (var clauseIndex = 0; clauseIndex < ariaClauses.length; clauseIndex++) {
        if (ariaClauses[clauseIndex].toLowerCase().indexOf(label.toLowerCase()) === -1) continue;
        var ariaAmount = ariaClauses[clauseIndex].match(/[$€£]\s*-?\d[\d,]*(?:\.\d+)?/);
        if (ariaAmount) {
          value = ariaAmount[0];
          break;
        }
      }
    }
    if (!value) value = getResultValue(wheel, label);
    if (!percent && gradientData) percent = gradientData.percent.toFixed(1).replace(/\.0$/, '') + '%';
    if (!percent && label) {
      var clauses = (wheel.getAttribute('aria-label') || '').split(/[,;]|\band\b/i);
      for (var i = 0; i < clauses.length; i++) {
        if (clauses[i].toLowerCase().indexOf(label.toLowerCase()) === -1) continue;
        var chartPercent = clauses[i].match(/(\d+(?:\.\d+)?)\s*(?:%|percent)/i);
        if (chartPercent) {
          percent = chartPercent[1] + '%';
          break;
        }
      }
    }
    if (!percent) percent = getPercentFromLegendValues(wheel, label);
    if (!percent && gradientData) percent = gradientData.percent.toFixed(1).replace(/\.0$/, '') + '%';
    var detail = [value, percent].filter(Boolean).join(' · ');
    if (!detail && text && text !== label) detail = text.slice(label.length).replace(/^[\s:,-]+/, '').trim();
    if (!label) {
      var aria = wheel.getAttribute('aria-label') || '';
      var ariaParts = aria.split(/[,;]|\b(?:versus|vs\.?|and)\b/i).map(function (part) { return part.trim(); }).filter(Boolean);
      var separator = aria.indexOf(':');
      if (gradientData && ariaParts[gradientData.index]) label = getLabelFromText(ariaParts[gradientData.index]);
      if (!label && separator > 0) label = aria.slice(0, separator).trim();
      var identifier = segment && (segment.id || segment.getAttribute('class'));
      if (!label) label = identifier ? identifier.replace(/^(calcpro[-_])/, '').replace(/[-_]+/g, ' ') : 'Chart segment';
    }
    if (!detail) {
      var chartLabel = wheel.getAttribute('aria-label') || '';
      detail = chartLabel && chartLabel !== label ? chartLabel : '';
    }
    var popup = getTooltip();
    popup.style.setProperty('--cp-wheel-color', color);
    popup.querySelector('.cp-wheel-tooltip-label').textContent = label;
    popup.querySelector('.cp-wheel-tooltip-detail').textContent = detail;
    popup.querySelector('.cp-wheel-tooltip-detail').hidden = !detail;
    popup.hidden = false;
    var left = event.clientX + 14;
    var top = event.clientY + 14;
    var rect = popup.getBoundingClientRect();
    if (left + rect.width > window.innerWidth - 8) left = event.clientX - rect.width - 14;
    if (top + rect.height > window.innerHeight - 8) top = event.clientY - rect.height - 14;
    popup.style.left = Math.max(8, left) + 'px';
    popup.style.top = Math.max(8, top) + 'px';
  }

  function hideTooltip() {
    if (tooltip) tooltip.hidden = true;
  }

  document.addEventListener('pointermove', function (event) {
    var wheel = getWheel(event.target);
    if (!wheel) return;
    var segment = getSegment(event.target, wheel, event);
    var gradient = window.getComputedStyle(wheel).backgroundImage.indexOf('conic-gradient(') !== -1;
    if (!segment && !gradient) {
      hideTooltip();
      return;
    }
    var gradientData = gradient ? gradientSegmentAt(wheel, event) : '';
    if (gradient && !gradientData && !segment) {
      hideTooltip();
      return;
    }
    showTooltip(wheel, segment, event, gradientData || null);
  });

  document.addEventListener('pointerout', function (event) {
    var wheel = getWheel(event.target);
    if (wheel && (!event.relatedTarget || !wheel.contains(event.relatedTarget))) hideTooltip();
  });
})();