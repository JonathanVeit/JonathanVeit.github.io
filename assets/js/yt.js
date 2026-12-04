// Click-to-load YouTube: the link works without JS; with JS it swaps in a privacy-enhanced iframe.
document.addEventListener("click", function (e) {
  var a = e.target.closest("a.yt[data-yt]");
  if (!a) return;
  e.preventDefault();
  var f = document.createElement("iframe");
  f.className = "yt-frame";
  f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.yt + "?autoplay=1";
  f.title = a.getAttribute("aria-label") || "YouTube video";
  f.allow = "autoplay; encrypted-media; picture-in-picture";
  f.allowFullscreen = true;
  a.replaceWith(f);
});
