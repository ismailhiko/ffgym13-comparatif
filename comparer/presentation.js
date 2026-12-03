(() => {
  const form = document.querySelector("#choix");
  const choices = [...form.elements.theme];
  const selection = document.querySelector("#selection");
  const notes = document.querySelector("#notes");
  const status = document.querySelector("#statut");
  const copy = form.querySelector("button");
  const manual = document.querySelector("#manual-copy");
  const manualLabel = document.querySelector("#manual-label");
  const preferenceKey = "ffgym13-comparatif-theme";

  if (location.protocol === "file:") {
    for (const link of document.querySelectorAll(".proposal a[href$='/']")) {
      link.setAttribute("href", link.getAttribute("href") + "index.html");
    }
  }

  function getPreference() {
    try {
      return localStorage.getItem(preferenceKey);
    } catch {
      return null;
    }
  }

  function updateSelection() {
    const active = choices.find((choice) => choice.checked);
    selection.textContent = active ? `Thème choisi : ${active.value}` : "Aucun thème sélectionné.";
    copy.disabled = !active;
    for (const choice of choices) {
      choice.closest("[data-choice]").querySelector("span").textContent = choice.checked ? "Thème choisi" : "Choisir ce thème";
    }
    return active;
  }

  function resetCopyStatus() {
    status.textContent = "";
    manual.hidden = true;
    manualLabel.hidden = true;
  }

  const preference = getPreference();
  const previous = choices.find((choice) => choice.value === preference);
  if (previous) previous.checked = true;
  updateSelection();

  for (const choice of choices) {
    choice.addEventListener("change", () => {
      resetCopyStatus();
      const active = updateSelection();
      try {
        localStorage.setItem(preferenceKey, active.value);
      } catch {
        // The current selection still works in browsers that block local storage.
      }
    });
  }
  notes.addEventListener("input", resetCopyStatus);

  async function copyFeedback(text) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // The document may lack clipboard permission when opened as a local file.
      }
    }
    manual.hidden = false;
    manualLabel.hidden = false;
    manual.value = text;
    manual.focus();
    manual.select();
    return document.execCommand("copy");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const active = updateSelection();
    if (!active) return;
    const detail = notes.value.trim();
    const text = `Bonjour,\n\nPour la refonte du site FFGym 13, je préfère la proposition ${active.value}.${detail ? `\n\nMa remarque : ${detail}` : ""}`;
    let copied = false;
    try {
      copied = await copyFeedback(text);
    } catch {
      // The selected text stays available if automatic copying is unavailable.
    }
    if (copied) {
      manual.hidden = true;
      manualLabel.hidden = true;
      copy.focus();
      status.textContent = "Avis copié.";
    } else {
      status.textContent = "Sélectionnez le texte et copiez-le manuellement.";
    }
  });
})();
