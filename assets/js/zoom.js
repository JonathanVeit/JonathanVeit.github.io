// Click an image to see it full screen; click, Esc or the close button closes it.
(function () {
  var imgs = [].filter.call(document.querySelectorAll("main img"), function (i) {
    return !i.closest("a, .panel, .head");
  });
  if (!imgs.length) return;
  var d = document.createElement("dialog");
  d.className = "zoom";
  d.innerHTML = '<img alt=""><button type="button" aria-label="Close">×</button>';
  document.body.appendChild(d);
  var big = d.querySelector("img");
  d.addEventListener("click", function () { d.close(); });
  function open(i) {
    big.src = i.currentSrc || i.src;
    big.alt = i.alt;
    d.showModal();
  }
  imgs.forEach(function (i) {
    i.classList.add("zoomable");
    i.tabIndex = 0;
    i.setAttribute("role", "button");
    i.setAttribute("aria-label", "Enlarge: " + (i.alt || "image"));
    i.addEventListener("click", function () { open(i); });
    i.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
    });
  });
})();
