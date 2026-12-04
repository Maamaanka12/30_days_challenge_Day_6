(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var list = document.getElementById('dish-list');
  var status = document.getElementById('menu-status');
  var active = 'all';

  function updateUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      params.set('cat', active);
      window.history.replaceState(null, '', window.location.pathname + '?' + params.toString() + window.location.hash);
    } catch (e) {}
  }

  function applyFilter() {
    var count = 0;
    var items = list ? list.querySelectorAll('li') : [];

    items.forEach(function (li) {
      var show = active === 'all' || li.getAttribute('data-cat') === active;
      li.hidden = !show;
      if (show) count++;
    });

    status.textContent = count === 0
      ? 'No dishes in this category.'
      : 'Showing ' + count + (count === 1 ? ' dish.' : ' dishes.');

    updateUrl();
  }

  function selectTab(btn) {
    active = btn.getAttribute('data-filter');
    tabs.forEach(function (b) {
      b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
    });
    applyFilter();
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectTab(btn);
    });

    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();

      var index = tabs.indexOf(btn);
      var step = e.key === 'ArrowRight' ? 1 : -1;
      var next = (index + step + tabs.length) % tabs.length;
      tabs[next].focus();
      tabs[next].click();
    });
  });

  try {
    var category = new URLSearchParams(window.location.search).get('cat');
    var match = tabs.filter(function (b) {
      return b.getAttribute('data-filter') === category;
    })[0];
    if (match) match.click();
  } catch (e) {}

  function setupReservation() {
    var form = document.getElementById('reserve-form');
    if (!form) return;

    var err = document.getElementById('form-error');
    var ok = document.getElementById('form-ok');
    var btn = document.getElementById('reserve-btn');
    var dateInput = document.getElementById('r-date');
    var timeInput = document.getElementById('r-time');
    var name = document.getElementById('r-name');
    var phone = document.getElementById('r-phone');
    var guests = document.getElementById('r-guests');

    try {
      dateInput.min = new Date().toISOString().slice(0, 10);
    } catch (e) {}

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true;
      ok.hidden = true;

      var count = parseInt(guests.value, 10);
      var firstBad = null;
      if (!name.value.trim()) firstBad = firstBad || name;
      if (!phone.value.trim()) firstBad = firstBad || phone;
      if (!dateInput.value) firstBad = firstBad || dateInput;
      if (!timeInput.value) firstBad = firstBad || timeInput;
      if (!(count >= 1 && count <= 20)) firstBad = firstBad || guests;

      if (firstBad) {
        err.textContent = 'Please complete the highlighted fields. Guests must be 1 to 20.';
        err.hidden = false;
        firstBad.focus();
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Sending…';

      window.setTimeout(function () {
        btn.disabled = false;
        btn.textContent = 'Request Reservation';
        ok.textContent = 'Thank you, ' + name.value.trim() + '. Table for ' + count +
          ' on ' + dateInput.value + ' at ' + timeInput.value +
          '. We will call ' + phone.value.trim() + ' to confirm.';
        ok.hidden = false;
        if (ok.focus) ok.focus();
      }, 700);
    });
  }

  setupReservation();

  var year = document.getElementById('year');
  if (year) {
    year.textContent = new Intl.NumberFormat('en-US', { useGrouping: false })
      .format(new Date().getFullYear());
  }
})();
