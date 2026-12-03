(() => {
    const preview = document.querySelector('.poc');
    const options = preview?.querySelector('[data-preview-options]');
    if (options) {
        const skin = [...preview.classList].find(name => name.startsWith('poc-'));
        const main = preview.querySelector('#site-content');
        const sections = [...main.querySelectorAll(':scope > section[id]')];
        const initialOrder = sections.map(section => section.id);
        const priorities = {
            journal: ['actualites', 'disciplines', 'competitions', 'clubs'],
            clubs: ['clubs', 'disciplines', 'competitions', 'actualites'],
            agenda: ['competitions', 'actualites', 'disciplines', 'clubs'],
        };
        const voteLink = options.querySelector('.poc-use-version');
        const voteUrl = new URL(voteLink.getAttribute('href'), location.href);

        function updateLink() {
            voteUrl.searchParams.set('theme', options.dataset.themeSlug);
            voteUrl.searchParams.set('palette', preview.dataset.palette || 'original');
            voteUrl.searchParams.set('layout', preview.dataset.layout || 'original');
            voteLink.href = voteUrl.href;
        }

        function bindChoice(name, apply) {
            const choices = [...options.querySelectorAll('[name="poc-' + name + '"]')];
            const key = 'ffgym13-' + name + '-' + skin;
            try {
                const stored = localStorage.getItem(key);
                const previous = choices.find(choice => choice.value === stored);
                if (previous) previous.checked = true;
            } catch {
                // All variants remain usable without local storage.
            }
            function select(choice) {
                preview.dataset[name] = choice.value;
                apply(choice.value);
                updateLink();
            }
            select(choices.find(choice => choice.checked));
            for (const choice of choices) {
                choice.addEventListener('change', () => {
                    if (!choice.checked) return;
                    select(choice);
                    try {
                        localStorage.setItem(key, choice.value);
                    } catch {
                        // The selection remains active until you leave the page.
                    }
                });
            }
        }

        bindChoice('palette', () => {});
        bindChoice('layout', layout => {
            const order = priorities[layout] || initialOrder;
            for (const id of order) {
                const section = sections.find(item => item.id === id);
                if (section) main.append(section);
            }
        });
        options.hidden = false;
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
