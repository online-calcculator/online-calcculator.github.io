(function () {
  'use strict';

  var header = document.querySelector('.cp-site > .topbar');
  if (!header) return;

  var menu = header.querySelector('#navCategoryMenu');
  var toggle = header.querySelector('#navCategoryToggle');
  if (menu && toggle) {
    var clickedOpen = false;
    var pointerInside = false;
    var focusInside = false;
    var pointerCloseTimer = null;

    function syncMenu() {
      var open = clickedOpen || pointerInside || focusInside;
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
      clickedOpen = !clickedOpen;
      syncMenu();
    });
    menu.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
        clearTimeout(pointerCloseTimer);
        pointerInside = true;
        syncMenu();
      }
    });
    menu.addEventListener('pointerleave', function (event) {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
        clearTimeout(pointerCloseTimer);
        pointerCloseTimer = setTimeout(function () {
          pointerInside = false;
          syncMenu();
        }, 1000);
      }
    });
    menu.addEventListener('focusin', function () {
      focusInside = true;
      syncMenu();
    });
    menu.addEventListener('focusout', function (event) {
      if (!menu.contains(event.relatedTarget)) {
        focusInside = false;
        syncMenu();
      }
    });
    document.addEventListener('click', function (event) {
      if (!menu.contains(event.target)) {
        clickedOpen = false;
        focusInside = false;
        syncMenu();
      }
    });
  }

  var searchButton = header.querySelector('#searchFocusButton');
  if (searchButton) {
    searchButton.addEventListener('click', function () {
      var input = document.getElementById('cp-tool-search');
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus();
      } else {
        window.location.href = '../all-calculators/';
      }
    });
  }
}());