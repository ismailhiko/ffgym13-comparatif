(() => {
  const form = document.querySelector("#choix");
  const choices = [...form.elements.theme];
  const selection = document.querySelector("#selection");
  const notes = document.querySelector("#notes");
  const status = document.querySelector("#statut");
  const submit = form.querySelector("button");
  const prefix = "ffgym13-comparatif-";
  const preferenceKey = prefix + "theme";
  const savedThemeKey = prefix + "vote-enregistre";
  const voterKey = prefix + "votant";
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  let busy = false;

  function readStored(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function remember(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The visible selection still works in browsers that block local storage.
    }
  }

  function getVoterId() {
    const stored = localStorage.getItem(voterKey);
    if (stored && uuidPattern.test(stored)) return stored;
    const newId = crypto.randomUUID();
    localStorage.setItem(voterKey, newId);
    return newId;
  }

  function setStatus(message = "", state = "") {
    status.textContent = message;
    status.dataset.state = state;
  }

  function updateSelection() {
    const active = choices.find((choice) => choice.checked);
    selection.textContent = active
      ? `Thème choisi : ${active.dataset.themeLabel}`
      : "Aucun thème sélectionné.";
    submit.disabled = busy || !active;
    submit.textContent = busy
      ? "Envoi du vote…"
      : readStored(savedThemeKey) ? "Modifier mon vote" : "Envoyer mon vote";
    for (const choice of choices) {
      choice.disabled = busy;
      choice.closest("[data-choice]").querySelector("span").textContent =
        choice.checked ? "Thème choisi" : "Choisir ce thème";
    }
    notes.disabled = busy;
    return active;
  }

  const preference = readStored(preferenceKey);
  const previous = choices.find(
    (choice) => choice.value === preference || choice.dataset.themeLabel === preference
  );
  if (previous) previous.checked = true;
  const initial = updateSelection();
  if (initial && readStored(savedThemeKey) === initial.value) {
    setStatus(`Votre vote pour ${initial.dataset.themeLabel} est enregistré.`, "success");
  }

  for (const choice of choices) {
    choice.addEventListener("change", () => {
      setStatus();
      const active = updateSelection();
      if (active) remember(preferenceKey, active.value);
    });
  }
  notes.addEventListener("input", () => setStatus());

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    const active = updateSelection();
    if (!active) return;

    const note = notes.value.trim();
    if (note.length > notes.maxLength) {
      setStatus("Votre remarque doit contenir 750 caractères maximum.", "error");
      notes.focus();
      return;
    }

    let voterId;
    try {
      voterId = getVoterId();
    } catch {
      setStatus("Ce navigateur bloque l’enregistrement de votre choix. Autorisez le stockage local puis réessayez.", "error");
      return;
    }

    const restoreFocus = document.activeElement === submit;
    busy = true;
    updateSelection();
    setStatus("Envoi en cours…");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(form.dataset.voteEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        signal: controller.signal,
        body: JSON.stringify({ theme: active.value, ...(note ? { note } : {}), voterId }),
      });
      if (!response.ok || (await response.json()).ok !== true) {
        throw new Error("Vote non confirmé");
      }
      remember(savedThemeKey, active.value);
      setStatus(`Votre vote pour ${active.dataset.themeLabel} a bien été enregistré.`, "success");
    } catch {
      setStatus("Impossible de confirmer l’enregistrement de votre vote. Réessayez dans quelques instants.", "error");
    } finally {
      clearTimeout(timer);
      busy = false;
      updateSelection();
      if (restoreFocus) submit.focus();
    }
  });
})();
