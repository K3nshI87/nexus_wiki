const navigation = document.querySelector("#wiki-nav");
const toggle = document.querySelector(".nav-toggle");
const mobileLayout = window.matchMedia("(max-width: 700px)");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
}

function menuIsOpen() {
  return toggle.getAttribute("aria-expanded") === "true";
}

toggle.addEventListener("click", () => setMenu(!menuIsOpen()));

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !menuIsOpen()) return;
  setMenu(false);
  if (link.hash && link.pathname === window.location.pathname) {
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  }
});

document.addEventListener("click", (event) => {
  if (menuIsOpen() && !navigation.contains(event.target) && !toggle.contains(event.target)) {
    if (navigation.contains(document.activeElement)) toggle.focus();
    setMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuIsOpen()) {
    setMenu(false);
    toggle.focus();
  }
});

mobileLayout.addEventListener("change", () => setMenu(false));
document.documentElement.classList.add("nav-ready");
