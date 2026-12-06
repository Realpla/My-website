
document.querySelectorAll('header.nav a').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      // Backup for browsers that ignore smooth scrolling
      setTimeout(function () {
        if (Math.abs(window.pageYOffset - y) > 8) window.scrollTo(0, y);
      }, 700);
    }
  });
});


(function () {
  var role = document.querySelector('.role');
  var cursor = role.querySelector('.cursor');
  var text = 'MY LIFE INFORMATION';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  role.textContent = '';
  role.appendChild(cursor);
  var i = 0;
  var timer = setInterval(function () {
    role.insertBefore(document.createTextNode(text.charAt(i)), cursor);
    i++;
    if (i >= text.length) clearInterval(timer);
  }, 90);
})();


(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.querySelector('.menu');
  btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();
