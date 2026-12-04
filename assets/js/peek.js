// Home "More work": show the hovered or focused project's picture and key fact in the empty left column.
const peek = document.querySelector(".peek");
const items = [...document.querySelectorAll(".more li[data-fact]")];
function show(li) {
  items.forEach(x => x.classList.toggle("on", x === li));
  const img = li.dataset.img, tpl = li.dataset.tpl && document.getElementById(li.dataset.tpl);
  const box = peek.querySelector(".peek-img");
  box.style.backgroundImage = img ? `url("${img}")` : "";
  box.replaceChildren(tpl ? tpl.content.cloneNode(true) : "");
  peek.classList.toggle("diagram", !!tpl);
  peek.querySelector("figcaption").textContent = li.dataset.fact;
}
items.forEach(li => {
  li.addEventListener("mouseenter", () => show(li));
  li.addEventListener("focusin", () => show(li));
});
if (peek && items.length) show(items[0]);
