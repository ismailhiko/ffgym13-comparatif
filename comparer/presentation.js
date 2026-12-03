(() => {
  const form = document.querySelector("#choix");
  const choices = [...form.elements.theme];
  const selection = document.querySelector("#selection");
  const givenName = form.elements.givenName;
  const familyName = form.elements.familyName;
  const appearance = document.querySelector("#vote-appearance");
  const palette = form.elements.palette;
  const layout = form.elements.layout;
  const variants = JSON.parse(document.querySelector("#vote-variants").textContent);
  const linked = new URLSearchParams(location.search);
  let currentTheme;
  const notes = document.querySelector("#notes");
  const status = document.querySelector("#statut");
  const submit = form.querySelector("button");
  const prefix = "ffgym13-comparatif-";
  const preferenceKey = prefix + "theme";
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

  function setVariants(select, items, key, requested) {
    const allowed = value => items.some(([id]) => id === value);
    const stored = readStored(key);
    select.replaceChildren(...items.map(([id, label]) => new Option(label, id)));
    if (allowed(requested)) select.value = requested;
    else if (allowed(stored)) select.value = stored;
  }

  function showVariants(theme) {
    const group = Object.hasOwn(variants, theme) ? variants[theme] : null;
    appearance.hidden = !group;
    palette.disabled = layout.disabled = busy || !group;
    if (!group || currentTheme === theme) return;
    currentTheme = theme;
    const fromPreview = linked.get("theme") === theme;
    setVariants(palette, group.palettes, "ffgym13-palette-" + group.skin, fromPreview ? linked.get("palette") : null);
    setVariants(layout, group.layouts, "ffgym13-layout-" + group.skin, fromPreview ? linked.get("layout") : null);
    if (fromPreview) {
      remember("ffgym13-palette-" + group.skin, palette.value);
      remember("ffgym13-layout-" + group.skin, layout.value);
      linked.delete("theme");
    }
  }

  function updateSelection() {
    const active = choices.find((choice) => choice.checked);
    selection.textContent = active
      ? `Thème choisi : ${active.dataset.themeLabel}`
      : "Aucun thème sélectionné.";
    showVariants(active?.value);
    submit.disabled = busy || !active;
    submit.textContent = busy
      ? "Envoi du vote…"
      : "Enregistrer mon choix";
    for (const choice of choices) {
      choice.disabled = busy;
      choice.closest("[data-choice]").querySelector("span").textContent =
        choice.checked ? "Thème choisi" : "Choisir ce thème";
    }
    givenName.disabled = busy;
    familyName.disabled = busy;
    notes.disabled = busy;
    return active;
  }

  const preference = linked.get("theme") || readStored(preferenceKey);
  const previous = choices.find(
    (choice) => choice.value === preference || choice.dataset.themeLabel === preference
  );
  if (previous) previous.checked = true;
  updateSelection();

  for (const choice of choices) {
    choice.addEventListener("change", () => {
      setStatus();
      const active = updateSelection();
      if (active) remember(preferenceKey, active.value);
    });
  }
  for (const field of [palette, layout]) {
    field.addEventListener("change", () => {
      if (currentTheme) remember("ffgym13-" + field.name + "-" + variants[currentTheme].skin, field.value);
      setStatus();
    });
  }
  for (const field of [givenName, familyName, notes]) {
    field.addEventListener("input", () => setStatus());
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    const active = updateSelection();
    if (!active) return;

    const person = { givenName: givenName.value.trim(), familyName: familyName.value.trim() };
    if (!person.givenName || !person.familyName) {
      setStatus("Indiquez votre prénom et votre nom.", "error");
      (!person.givenName ? givenName : familyName).focus();
      return;
    }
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

    const version = { palette: palette.value, layout: layout.value };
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
        body: JSON.stringify({ ...person, ...version, theme: active.value, ...(note ? { note } : {}), voterId }),
      });
      const result = await response.json();
      if (response.status === 409 && result.code === "duplicate_vote") {
        setStatus(result.message, "error");
        return;
      }
      if (response.status === 400 && ["invalid_name", "invalid_variant"].includes(result.code)) {
        setStatus(result.message, "error");
        return;
      }
      if (!response.ok || result.ok !== true) {
        throw new Error("Vote non confirmé");
      }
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
