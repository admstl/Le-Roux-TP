// Section « De l'étude à la livraison » : onglets + défilement automatique
(function () {
  const root = document.getElementById("flow");
  if (!root) return;
  const tabs = [...root.querySelectorAll(".flow-tab")];
  const panels = [...root.querySelectorAll(".flow-panel")];
  const strip = root.querySelector(".flow-tabs");
  let cur = 0;

  function go(k) {
    cur = (k + tabs.length) % tabs.length;
    tabs.forEach((t, i) => {
      t.classList.toggle("on", i === cur);
      t.setAttribute("aria-selected", i === cur);
    });
    panels.forEach((p, i) => p.classList.toggle("on", i === cur));
    // sur mobile, garde l'onglet actif visible dans la bande horizontale
    if (strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: tabs[cur].offsetLeft - 16, behavior: "smooth" });
    }
  }

  tabs.forEach((t, i) => t.addEventListener("click", () => i !== cur && go(i)));
  // la barre de progression de l'onglet actif passe à l'étape suivante en fin d'animation
  tabs.forEach((t) =>
    t.querySelector(".bar").addEventListener("animationend", () => go(cur + 1)),
  );
  // pause au survol ou au focus
  ["mouseenter", "focusin"].forEach((ev) =>
    root.addEventListener(ev, () => root.classList.add("paused")),
  );
  ["mouseleave", "focusout"].forEach((ev) =>
    root.addEventListener(ev, () => root.classList.remove("paused")),
  );
  // ne tourne que lorsque la section est visible
  new IntersectionObserver(
    (es) => es.forEach((e) => root.classList.toggle("run", e.isIntersecting)),
    { threshold: 0.35 },
  ).observe(root);
})();
