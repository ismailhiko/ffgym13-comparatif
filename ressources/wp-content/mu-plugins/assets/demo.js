(() => {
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
