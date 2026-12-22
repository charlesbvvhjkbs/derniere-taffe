// L'exemple de l'accueil : mêmes jalons et même calcul que l'app
// (dépense par semaine ÷ 7 × jours). Rien n'est enregistré ni envoyé.
(() => {
  const JALONS = [1, 3, 7, 14, 30, 90, 365];
  const $ = (id) => document.getElementById(id);
  const curseurJours = $("curseur-jours"), curseurDepense = $("curseur-depense"), image = $("pousse");
  if (!curseurJours || !curseurDepense || !image) return;

  const euros = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
  const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
  // Curseur resserré au début : les premiers jours sont ceux qui bougent le plus.
  const versJours = (v) => Math.round(365 * (v / 1000) ** 2.2);
  let stadeAffiche = 5;

  function dessiner() {
    const jours = versJours(Number(curseurJours.value));
    const depense = Number(curseurDepense.value);
    const argent = euros.format((depense / 7) * jours);
    const stade = 1 + JALONS.filter((j) => jours >= j).length;
    const suivant = JALONS[stade - 1];

    $("jours").textContent = jours;
    $("unite").textContent = jours > 1 ? "jours sans vape" : "jour sans vape";
    $("argent").textContent = argent;
    $("palier").textContent = suivant
      ? `Prochain palier : jour ${suivant}, dans ${pluriel(suivant - jours, "jour")}.`
      : "Un an sans vape. Pousse est devenue un arbre.";
    $("valeur-jours").textContent = pluriel(jours, "jour");
    $("valeur-depense").textContent = `${depense} € par semaine`;
    $("calcul").textContent = `Exemple : ${depense} € ÷ 7 × ${pluriel(jours, "jour")}. C'est aussi le calcul de l'app.`;
    curseurJours.setAttribute("aria-valuetext", `${pluriel(jours, "jour")}, ${argent} gardés`);
    curseurDepense.setAttribute("aria-valuetext", `${depense} euros par semaine`);

    for (const c of [curseurJours, curseurDepense]) {
      const part = (c.value - c.min) / (c.max - c.min);
      c.style.setProperty("--part", `${part * 100}%`);
    }
    if (stade !== stadeAffiche) {
      stadeAffiche = stade;
      image.src = `img/pousse-${stade}.svg`;
      image.classList.remove("grandit");
      void image.offsetWidth; // relance la petite animation à chaque stade
      image.classList.add("grandit");
    }
  }

  curseurJours.addEventListener("input", dessiner);
  curseurDepense.addEventListener("input", dessiner);
  $("reglages").hidden = false;
  dessiner();
})();
