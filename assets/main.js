document.addEventListener('DOMContentLoaded', function () {
  var hamburger = document.querySelector('.hamburger');
  var navlinks = document.querySelector('.navlinks');
  var overlay = document.querySelector('.navoverlay');
  var MOBILE_BP = 768;

  function closeMenu() {
    navlinks.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
  }
  function openMenu() {
    navlinks.classList.add('open');
    if (overlay) overlay.classList.add('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
  }

  if (hamburger && navlinks) {
    hamburger.addEventListener('click', function () {
      if (navlinks.classList.contains('open')) { closeMenu(); } else { openMenu(); }
    });
  }
  if (overlay) overlay.addEventListener('click', closeMenu);

  window.addEventListener('resize', function () {
    if (window.innerWidth > MOBILE_BP) closeMenu();
  });

  document.querySelectorAll('.navdrop > button').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (window.innerWidth <= MOBILE_BP) {
        e.preventDefault();
        var drop = btn.closest('.navdrop');
        drop.classList.toggle('mobopen');
      }
    });
  });

  document.querySelectorAll('.navlinks a').forEach(function (a) {
    a.addEventListener('click', function () { closeMenu(); });
  });

  document.querySelectorAll('.faqq').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var answer = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.style.maxHeight = expanded ? '0px' : answer.scrollHeight + 'px';
    });
  });
});
