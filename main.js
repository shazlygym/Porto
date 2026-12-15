const root = document.documentElement;
const pause = document.querySelector("#pause");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function setPaused(value) {
  root.classList.toggle("paused", value);
  root.classList.toggle("motion-enabled", !value);
  const label = value ? "Play motion" : "Pause motion";
  pause.querySelector("b").textContent = label;
  pause.setAttribute("aria-label", label);
  window.dispatchEvent(new Event("motionchange"));
}
pause.hidden = false;
setPaused(reduced.matches);
pause.onclick = () => setPaused(!root.classList.contains("paused"));
reduced.onchange = (e) => setPaused(e.matches);

const menu = document.querySelector("#menu");
const links = document.querySelector("#links");
function toggleMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
document.addEventListener("click", (e) =>
  toggleMenu(menu.contains(e.target) && !links.classList.contains("open")),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && links.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
});
function tick() {
  document.querySelector("time").textContent = clock.format(new Date());
}
tick();
setInterval(tick, 15000);

const belt = document.querySelector(".belt");
belt.append(
  belt.firstElementChild.cloneNode(true),
  belt.firstElementChild.cloneNode(true),
);
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        reveal.unobserve(entry.target);
      }
  });
  document
    .querySelectorAll("h2, .projects a, article, details, .stats, .bio")
    .forEach((el) => reveal.observe(el));
}

// Keep the prerendered artwork visible if WebGL isn't supported.
if (
  window.WebGL2RenderingContext &&
  document
    .querySelector("canvas")
    .getContext("webgl2", { alpha: true, antialias: true })
) {
  import("./bag.js").catch((error) =>
    console.warn("Using static product artwork", error),
  );
}
