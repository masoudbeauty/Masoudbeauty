const $ = (id) => document.getElementById(id);
const searchPanel = $("searchPanel");
const cartDrawer = $("cartDrawer");
const overlay = $("overlay");
function closePanels() {
  searchPanel.classList.remove("open");
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
  document.body.classList.remove("lock");
  searchPanel.setAttribute("aria-hidden", "true");
  cartDrawer.setAttribute("aria-hidden", "true");
}
function openPanel(panel) {
  closePanels();
  panel.classList.add("open");
  overlay.classList.add("show");
  document.body.classList.add("lock");
  panel.setAttribute("aria-hidden", "false");
}
$("searchToggle").addEventListener("click", () => openPanel(searchPanel));
$("searchClose").addEventListener("click", closePanels);
$("cartToggle").addEventListener("click", () => openPanel(cartDrawer));
$("cartClose").addEventListener("click", closePanels);
overlay.addEventListener("click", closePanels);
$("menuToggle").addEventListener("click", () => $("mainNav")?.classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => $("mainNav")?.classList.remove("open")));
$("year").textContent = new Date().getFullYear().toLocaleString("fa-IR");
$("siteSearch").addEventListener("keydown", event => {
  if (event.key === "Escape") closePanels();
});
document.addEventListener("keydown", event => { if (event.key === "Escape") closePanels(); });
