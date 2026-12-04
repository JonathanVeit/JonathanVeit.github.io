// Skills page: draw the tally marks, one per year in data-n. data-u (years still to confirm) is ignored for now.
for (const t of document.querySelectorAll(".tally")) {
  const n = +t.dataset.n;
  t.innerHTML = "<i></i>".repeat(n);
  t.setAttribute("role", "img");
  t.setAttribute("aria-label", n + (n === 1 ? " year" : " years"));
}
