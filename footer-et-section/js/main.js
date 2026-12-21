const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.textContent = open ? "Fermer" : "Menu";
}
burger.addEventListener("click", () =>
  setMenu(!nav.classList.contains("open")),
);
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") setMenu(false);
});

// Accordéon « Travaux publics » (mobile)
document.querySelectorAll(".dd-t").forEach((b) =>
  b.addEventListener("click", () => {
    const open = b.parentElement.classList.toggle("open");
    b.setAttribute("aria-expanded", open);
  }),
);

// Lien actif selon la page
const here = location.pathname.split("/").pop() || "index.html";
nav.querySelectorAll("a").forEach((a) => {
  if (a.getAttribute("href") === here) a.classList.add("on");
});

// Statut du standard (lundi-jeudi 8h30-17h, vendredi 8h30-16h30, heure de Paris)
(function () {
  const el = document.getElementById("status");
  if (!el) return;
  const n = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Europe/Paris" }),
  );
  const t = n.getHours() + n.getMinutes() / 60;
  const d = n.getDay();
  const close = d === 5 ? 16.5 : 17;
  const open = d >= 1 && d <= 5 && t >= 8.5 && t < close;
  el.textContent = open
    ? `Standard ouvert jusqu’à ${d === 5 ? "16h30" : "17h"} · Landudec`
    : "Standard fermé · réouverture à 8h30 en semaine";
  el.classList.toggle("open", open);
})();

// Retour en haut de page
const backtop = document.getElementById("backtop");
if (backtop)
  backtop.addEventListener("click", () =>
    scrollTo({ top: 0, behavior: "smooth" }),
  );
