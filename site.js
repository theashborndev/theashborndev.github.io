// Theme toggle (remembers choice per browser) + year in footer.
(function () {
  var root = document.documentElement;
  function current() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("mhs-theme", next); } catch (e) {}
    });
  });
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
// Advent widget: shown 1-25 December only ("Door N opens today"), hidden the rest of the year.
(function () {
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  document.querySelectorAll("[data-advent]").forEach(function (el) {
    if (m !== 11 || day > 25) return;
    var n = el.querySelector("[data-advent-n]"), t = el.querySelector("[data-advent-t]");
    if (n) n.textContent = day;
    if (t) t.textContent = day === 24 ? "Christmas Eve: a big gift is waiting!" : day === 25 ? "Christmas Day: the biggest gift of all!" :
      (d.getDay() === 0 || d.getDay() === 6) ? "Weekend door: double gifts today!" : (25 - day) + " more doors until Christmas";
    el.classList.add("on");
  });
})();
