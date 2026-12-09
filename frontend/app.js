const header = document.querySelector('.header');
const menuToggle = document.querySelector('.header__menu-toggle');
const navigation = document.querySelector('.header__nav');

const catalogList = document.querySelector('#catalog-list');
const catalogTotal = document.querySelector('#catalog-total');
const searchInput = document.querySelector('#catalog-search');
const sortSelect = document.querySelector('#catalog-sort');

const priceFormatter = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });

const cabins = [
    {
        id: 'ecocabin-one',
        title: 'EcoCabin One',
        description: 'A compact, low-impact cabin made with sustainably sourced wood.',
        price: 45900
    },
    {
        id: 'ecocabin-family',
        title: 'EcoCabin Family',
        description: 'A bright family retreat with efficient insulation and natural materials.',
        price: 68900
    },
    {
        id: 'ecocabin-studio',
        title: 'EcoCabin Studio',
        description: 'A quiet workspace with triple glazing and an infrared floor.',
        price: 38500
    },
    {
        id: 'ecocabin-retreat',
        title: 'EcoCabin Retreat',
        description: 'A rounded timber cabin on a steel base, powered by its own solar panels.',
        price: 59900
    }
];

/* Header and mobile navigation */

function setMenuOpen(open) {
    navigation.classList.toggle('header__nav--open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function updateHeaderOnScroll() {
    header.classList.toggle('header--scrolled', window.scrollY > 24);
}

menuToggle.addEventListener('click', () => {
    setMenuOpen(!navigation.classList.contains('header__nav--open'));
});

navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
});

window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

/* Catalog: search, sort and total */

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function getVisibleCabins() {
    const query = searchInput.value.trim().toLowerCase();
    const [field, direction] = sortSelect.value.split('-');
    const multiplier = direction === 'desc' ? -1 : 1;

    return cabins
        .filter((cabin) => cabin.title.toLowerCase().includes(query))
        .sort((first, second) => {
            const result = field === 'price'
                ? first.price - second.price
                : first.title.localeCompare(second.title, undefined, { sensitivity: 'base' });
            return result * multiplier;
        });
}

function createCabinMarkup(cabin) {
    return `
        <article class="catalog__item">
            <div class="catalog__item-content">
                <h3 class="catalog__item-title">${escapeHtml(cabin.title)}</h3>
                <p class="catalog__item-description">${escapeHtml(cabin.description)}</p>
                <p class="catalog__item-price">${priceFormatter.format(cabin.price)}</p>
            </div>
        </article>
    `;
}

function renderCatalog() {
    const visibleCabins = getVisibleCabins();
    const total = visibleCabins.reduce((sum, cabin) => sum + cabin.price, 0);

    catalogList.innerHTML = '';
    if (visibleCabins.length === 0) {
        catalogList.insertAdjacentHTML('beforeend', '<p class="catalog__status">No cabins match your search.</p>');
    } else {
        catalogList.insertAdjacentHTML('beforeend', visibleCabins.map(createCabinMarkup).join(''));
    }

    catalogList.setAttribute('aria-busy', 'false');
    catalogTotal.textContent = priceFormatter.format(total);
}

searchInput.addEventListener('input', renderCatalog);
sortSelect.addEventListener('change', renderCatalog);

renderCatalog();
