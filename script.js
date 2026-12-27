(function () {
  const root = document.documentElement;

  // Theme: saved choice, else system preference
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const prefersDark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");

  document.getElementById("theme").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // BibTeX toggles
  document.querySelectorAll(".bib-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const box = document.getElementById(btn.dataset.bib);
      box.hidden = !box.hidden;
    })
  );

  // Research cards: expand / collapse all
  const projects = document.querySelectorAll(".project");
  const setAll = (v) => projects.forEach((p) => { p.open = v; });
  const ea = document.getElementById("expand-all"), ca = document.getElementById("collapse-all");
  if (ea) ea.addEventListener("click", () => setAll(true));
  if (ca) ca.addEventListener("click", () => setAll(false));

  document.getElementById("year").textContent = new Date().getFullYear();
})();
