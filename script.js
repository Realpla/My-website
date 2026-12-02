// Smooth scroll for the nav links
document.querySelectorAll('header.nav a').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Typing effect for the role title
(function () {
  var role = document.querySelector('.role');
  var cursor = role.querySelector('.cursor');
  var text = 'FULL-STACK DEVELOPER';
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
