/* Marca el enlace de la sección que está en el centro de la pantalla. */
(function () {
  var links = document.querySelectorAll(".site-nav a[href*='#']");
  if (!links.length || !("IntersectionObserver" in window)) return;

  var groups = new Map();
  links.forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var id = href.slice(href.indexOf("#") + 1);
    if (!id) return;
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(link);
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var group = groups.get(entry.target.id);
        if (!group) return;
        group.forEach(function (link) {
          if (entry.isIntersecting) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 }
  );

  groups.forEach(function (_links, id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
})();
