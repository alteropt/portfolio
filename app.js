document.addEventListener("DOMContentLoaded", function () {
  var root = document.documentElement;
  var items = document.querySelectorAll(".reveal");

  window.addEventListener("pointermove", function (event) {
    root.style.setProperty("--pointer-x", event.clientX + "px");
    root.style.setProperty("--pointer-y", event.clientY + "px");
  }, { passive: true });

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  items.forEach(function (item) { observer.observe(item); });
});
