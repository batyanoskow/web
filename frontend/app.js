const header = document.querySelector('.header');
const menuToggle = document.querySelector('.header__menu-toggle');
const navigation = document.querySelector('.header__nav');

const catalogList = document.querySelector('#catalog-list');
const catalogTotal = document.querySelector('#catalog-total');
const searchInput = document.querySelector('#catalog-search');
const sortSelect = document.querySelector('#catalog-sort');
const formsContainer = document.querySelector('.catalog__forms');

const modal = document.querySelector('#app-modal');
const modalDialog = modal.querySelector('.app-modal__dialog');
const modalTitle = modal.querySelector('#app-modal-title');
const modalMessage = modal.querySelector('#app-modal-message');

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

let nextCabinNumber = cabins.length + 1;
let lastFocusedElement = null;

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

window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

/* Modal window */

function openModal(title, messageHtml) {
    lastFocusedElement = document.activeElement;
    modalTitle.textContent = title;
    modalMessage.innerHTML = messageHtml;
    modal.classList.add('app-modal--open');
    modal.setAttribute('aria-hidden', 'false');
    modalDialog.focus();
}

function closeModal() {
    if (!modal.classList.contains('app-modal--open')) return;
    modal.classList.remove('app-modal--open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement) lastFocusedElement.focus();
}

modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-modal-close]')) closeModal();
});

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeModal();
    setMenuOpen(false);
});

/* Helpers */

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

/* Catalog: search, sort and total */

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
            <div class="catalog__item-actions">
                <button class="catalog__action" type="button" data-edit-id="${escapeHtml(cabin.id)}">Edit</button>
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

/* Create and edit forms */

const fieldLabels = {
    title: 'Title',
    description: 'Description',
    price: 'Price'
};

function createFormMarkup(prefix, heading, submitLabel, withCancel) {
    return `
        <form class="catalog__form" id="${prefix}-form" novalidate${withCancel ? ' hidden' : ''}>
            <h3 class="catalog__form-title">${heading}</h3>
            <label class="catalog__field" for="${prefix}-title">
                <span class="catalog__label">Title</span>
                <input class="catalog__input" id="${prefix}-title" name="title" type="text" required minlength="2" maxlength="80" autocomplete="off">
            </label>
            <label class="catalog__field" for="${prefix}-description">
                <span class="catalog__label">Description</span>
                <textarea class="catalog__input catalog__textarea" id="${prefix}-description" name="description" rows="3" required minlength="5" maxlength="500"></textarea>
            </label>
            <label class="catalog__field" for="${prefix}-price">
                <span class="catalog__label">Price (EUR)</span>
                <input class="catalog__input" id="${prefix}-price" name="price" type="number" required min="0" max="10000000" step="0.01">
            </label>
            <div class="catalog__form-actions">
                <button class="btn catalog__submit" type="submit">${submitLabel}</button>
                ${withCancel ? '<button class="catalog__cancel" type="button" data-cancel-edit>Cancel</button>' : ''}
            </div>
        </form>
    `;
}

formsContainer.insertAdjacentHTML('beforeend', createFormMarkup('create', 'Create a cabin', 'Create cabin', false));
formsContainer.insertAdjacentHTML('beforeend', createFormMarkup('edit', 'Edit cabin', 'Save changes', true));

const createForm = document.querySelector('#create-form');
const editForm = document.querySelector('#edit-form');

function describeFieldError(field) {
    const label = fieldLabels[field.name];
    const { validity } = field;

    if (validity.valueMissing) return `${label} is required.`;
    if (validity.badInput) return `${label} must be a number.`;
    if (validity.rangeUnderflow) return `${label} cannot be lower than ${field.min}.`;
    if (validity.rangeOverflow) return `${label} cannot be higher than ${field.max}.`;
    if (validity.stepMismatch) return `${label} can have no more than two decimal places.`;

    if (field.type !== 'number') {
        const length = field.value.trim().length;
        if (length === 0) return `${label} cannot contain only spaces.`;
        if (length < field.minLength) return `${label} must contain at least ${field.minLength} characters.`;
        if (length > field.maxLength) return `${label} must contain no more than ${field.maxLength} characters.`;
    }
    return '';
}

function validateForm(form) {
    const errors = [...form.elements]
        .filter((field) => field.name in fieldLabels)
        .map(describeFieldError)
        .filter(Boolean);

    if (errors.length > 0) {
        const items = errors.map((error) => `<li>${escapeHtml(error)}</li>`).join('');
        openModal('Please check your details', `<ul>${items}</ul>`);
        return null;
    }

    return {
        title: form.elements.title.value.trim(),
        description: form.elements.description.value.trim(),
        price: Number(form.elements.price.value)
    };
}

function closeEditForm() {
    editForm.reset();
    editForm.hidden = true;
    delete editForm.dataset.id;
}

createForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = validateForm(createForm);
    if (!values) return;

    cabins.push({ id: `cabin-${nextCabinNumber}`, ...values });
    nextCabinNumber += 1;
    createForm.reset();
    renderCatalog();
    openModal('Cabin created', `<p>${escapeHtml(values.title)} was added to the collection.</p>`);
});

editForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = validateForm(editForm);
    if (!values) return;

    const cabin = cabins.find((entry) => entry.id === editForm.dataset.id);
    if (!cabin) {
        closeEditForm();
        return;
    }

    Object.assign(cabin, values);
    closeEditForm();
    renderCatalog();
    openModal('Cabin updated', `<p>${escapeHtml(values.title)} was saved.</p>`);
});

editForm.addEventListener('click', (event) => {
    if (event.target.closest('[data-cancel-edit]')) closeEditForm();
});

catalogList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-edit-id]');
    if (!button) return;

    const cabin = cabins.find((entry) => entry.id === button.dataset.editId);
    if (!cabin) return;

    editForm.dataset.id = cabin.id;
    editForm.elements.title.value = cabin.title;
    editForm.elements.description.value = cabin.description;
    editForm.elements.price.value = cabin.price;
    editForm.hidden = false;
    editForm.elements.title.focus();
});

renderCatalog();
