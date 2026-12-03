(() => {
    const preview = document.querySelector('.poc');
    const picker = preview?.querySelector('[data-palette-picker]');
    if (picker) {
        const choices = [...picker.querySelectorAll('input[type="radio"]')];
        const skin = [...preview.classList].find(name => name.startsWith('poc-'));
        const key = 'ffgym13-palette-' + skin;
        const apply = value => { preview.dataset.palette = value; };
        try {
            const previous = choices.find(choice => choice.value === localStorage.getItem(key));
            if (previous) previous.checked = true;
        } catch {
            // The picker still works without local storage.
        }
        apply(choices.find(choice => choice.checked).value);
        picker.hidden = false;
        for (const choice of choices) {
            choice.addEventListener('change', () => {
                if (!choice.checked) return;
                apply(choice.value);
                try {
                    localStorage.setItem(key, choice.value);
                } catch {
                    // This palette remains selected for the current page.
                }
            });
        }
    }

    const filter = document.querySelector('#poc-ville');
    const control = document.querySelector('[data-filter-control]');
    const count = document.querySelector('[data-club-count]');
    if (filter && control && count) {
        const items = [...document.querySelectorAll('[data-city]')];
        const update = () => {
            let visible = 0;
            items.forEach(item => {
                item.hidden = Boolean(filter.value && item.dataset.city !== filter.value);
                if (!item.hidden) visible += 1;
            });
            count.textContent = visible === 1 ? '1 club affiché' : `${visible} clubs affichés`;
        };
        control.hidden = false;
        count.hidden = false;
        filter.addEventListener('change', update);
        update();
    }
    document.querySelectorAll('.poc-mobile a').forEach(link => {
        link.addEventListener('click', () => { link.closest('details').open = false; });
    });
})();
