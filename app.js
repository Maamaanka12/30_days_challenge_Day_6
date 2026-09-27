// Menu filter + reservation validation. No animation libs.
(function(){
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var list = document.getElementById('dish-list');
  var status = document.getElementById('menu-status');
  var active = 'all';

  function apply(){
    var count = 0;
    var items = list ? list.querySelectorAll('li') : [];
    items.forEach(function(li){
      var show = (active === 'all' || li.getAttribute('data-cat') === active);
      li.hidden = !show;
      if(show) count++;
    });
    if(count === 0){
      status.textContent = 'No dishes in this category.';
    } else {
      status.textContent = 'Showing ' + count + (count === 1 ? ' dish.' : ' dishes.');
    }
    try{
      var params = new URLSearchParams(window.location.search);
      params.set('cat', active);
      window.history.replaceState(null, '', window.location.pathname + '?' + params.toString() + window.location.hash);
    }catch(e){}
  }

  tabs.forEach(function(btn){
    btn.addEventListener('click', function(){
      active = btn.getAttribute('data-filter');
      tabs.forEach(function(b){ b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      apply();
    });
    btn.addEventListener('keydown', function(e){
      if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){
        e.preventDefault();
        var i = tabs.indexOf(btn);
        var n = e.key === 'ArrowRight' ? (i+1)%tabs.length : (i-1+tabs.length)%tabs.length;
        tabs[n].focus();
        tabs[n].click();
      }
    });
  });

  // Deep link state on load
  try{
    var p = new URLSearchParams(window.location.search);
    var c = p.get('cat');
    if(c){
      var match = tabs.filter(function(b){ return b.getAttribute('data-filter') === c; })[0];
      if(match) match.click();
    }
  }catch(e){}

  // Reservation
  var form = document.getElementById('reserve-form');
  if(form){
    var err = document.getElementById('form-error');
    var ok = document.getElementById('form-ok');
    var btn = document.getElementById('reserve-btn');
    var dateInput = document.getElementById('r-date');
    try{ dateInput.min = new Date().toISOString().slice(0,10); }catch(e){}
    form.addEventListener('submit', function(e){
      e.preventDefault();
      err.hidden = true; ok.hidden = true;
      var name = document.getElementById('r-name');
      var phone = document.getElementById('r-phone');
      var guests = document.getElementById('r-guests');
      var firstBad = null;
      if(!name.value.trim()) firstBad = firstBad || name;
      if(!phone.value.trim()) firstBad = firstBad || phone;
      if(!dateInput.value) firstBad = firstBad || dateInput;
      if(!document.getElementById('r-time').value) firstBad = firstBad || document.getElementById('r-time');
      var g = parseInt(guests.value, 10);
      if(!(g >= 1 && g <= 20)) firstBad = firstBad || guests;
      if(firstBad){
        err.textContent = 'Please complete the highlighted fields. Guests must be 1 to 20.';
        err.hidden = false;
        firstBad.focus();
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Sending…';
      window.setTimeout(function(){
        btn.disabled = false;
        btn.textContent = 'Request Reservation';
        var d = dateInput.value;
        var t = document.getElementById('r-time').value;
        ok.textContent = 'Thank you, ' + name.value.trim() + '. Table for ' + g + ' on ' + d + ' at ' + t + '. We will call ' + phone.value.trim() + ' to confirm.';
        ok.hidden = false;
        ok.focus && ok.focus();
      }, 700);
    });
  }

  var y = document.getElementById('year');
  if(y) y.textContent = new Intl.NumberFormat('en-US',{useGrouping:false}).format(new Date().getFullYear());
})();
