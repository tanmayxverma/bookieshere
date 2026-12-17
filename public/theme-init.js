(function () {
  try {
    var stored = localStorage.getItem("theme");
    if (stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {}
})();

(function () {
  var links = document.querySelectorAll("link[data-async-font]");
  for (var i = 0; i < links.length; i++) links[i].media = "all";
})();
