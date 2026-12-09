const API_URL = 'http://localhost:3000/api';
const ADMIN_STORAGE_KEY = 'ecocabins_admin';

const page = document.body.dataset.page || 'home';
const isAdminPage = page === 'admin';

const header = document.querySelector('.header');
const menuToggle = document.querySelector('.header__menu-toggle');
const navigation = document.querySelector('.header__nav');

const modal = document.querySelector('#app-modal');
const modalDialog = modal.querySelector('.app-modal__dialog');
const modalTitle = modal.querySelector('#app-modal-title');
const modalMessage = modal.querySelector('#app-modal-message');

const priceFormatter = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });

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

function showError(error) {
    openModal('Something went wrong', `<p>${escapeHtml(error.message)}</p>`);
}

/* REST API */

async function request(path, options = {}) {
    let response;
    try {
        response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...options.headers }
        });
    } catch {
        throw new Error('The cabin service is not available. Start the backend with "npm start" in the backend folder.');
    }

    if (response.status === 204) return null;
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.message || 'The cabin service could not complete that request.');
    return data;
}

const api = {
    getCabins: () => request('/items'),
    createCabin: (values) => request('/items', { method: 'POST', body: JSON.stringify(values) }),
    updateCabin: (id, values) => request(`/items/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(values) }),
    deleteCabin: (id) => request(`/items/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    login: (username, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) })
};

/* Admin login page */

function initLoginPage() {
    const loginForm = document.querySelector('#login-form');

    if (sessionStorage.getItem(ADMIN_STORAGE_KEY)) {
        window.location.replace('/admin');
        return;
    }

    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const username = loginForm.elements.username.value.trim();
        const password = loginForm.elements.password.value;
        const errors = [];
        if (!username) errors.push('Username is required.');
        if (!password) errors.push('Password is required.');
        if (errors.length > 0) {
            openModal('Please check your details', `<ul>${errors.map((error) => `<li>${error}</li>`).join('')}</ul>`);
            return;
        }

        try {
            const admin = await api.login(username, password);
            sessionStorage.setItem(ADMIN_STORAGE_KEY, admin.username);
            window.location.assign('/admin');
        } catch (error) {
            showError(error);
        }
    });
}

/* Catalog: search, sort, total and CRUD */

function initCatalog() {
    const catalogList = document.querySelector('#catalog-list');
    const catalogTotal = document.querySelector('#catalog-total');
    const searchInput = document.querySelector('#catalog-search');
    const sortSelect = document.querySelector('#catalog-sort');
    const formsContainer = document.querySelector('.catalog__forms');

    let cabins = [];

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
        const actions = isAdminPage ? `
            <div class="catalog__item-actions">
                <button class="catalog__action" type="button" data-edit-id="${escapeHtml(cabin.id)}">Edit</button>
                <button class="catalog__action catalog__action--delete" type="button" data-delete-id="${escapeHtml(cabin.id)}">Delete</button>
            </div>` : '';

        return `
            <article class="catalog__item">
                <div class="catalog__item-content">
                    <h3 class="catalog__item-title">${escapeHtml(cabin.title)}</h3>
                    <p class="catalog__item-description">${escapeHtml(cabin.description)}</p>
                    <p class="catalog__item-price">${priceFormatter.format(cabin.price)}</p>
                </div>${actions}
            </article>
        `;
    }

    function renderStatus(message) {
        catalogList.innerHTML = '';
        catalogList.insertAdjacentHTML('beforeend', `<p class="catalog__status">${escapeHtml(message)}</p>`);
    }

    function renderCatalog() {
        const visibleCabins = getVisibleCabins();
        const total = visibleCabins.reduce((sum, cabin) => sum + cabin.price, 0);

        if (visibleCabins.length === 0) {
            renderStatus(cabins.length === 0 ? 'There are no cabins in the collection yet.' : 'No cabins match your search.');
        } else {
            catalogList.innerHTML = '';
            catalogList.insertAdjacentHTML('beforeend', visibleCabins.map(createCabinMarkup).join(''));
        }

        catalogTotal.textContent = priceFormatter.format(total);
    }

    async function loadCabins() {
        catalogList.setAttribute('aria-busy', 'true');
        try {
            cabins = (await api.getCabins()).map((cabin) => ({ ...cabin, price: Number(cabin.price) }));
            renderCatalog();
        } catch (error) {
            cabins = [];
            renderStatus(error.message);
            catalogTotal.textContent = priceFormatter.format(0);
        } finally {
            catalogList.setAttribute('aria-busy', 'false');
        }
    }

    searchInput.addEventListener('input', renderCatalog);
    sortSelect.addEventListener('change', renderCatalog);

    if (isAdminPage) initAdminForms({ formsContainer, catalogList, getCabins: () => cabins, reload: loadCabins });

    loadCabins();
}

/* Create, edit and delete (admin page only) */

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

function initAdminForms({ formsContainer, catalogList, getCabins, reload }) {
    formsContainer.insertAdjacentHTML('beforeend', createFormMarkup('create', 'Create a cabin', 'Create cabin', false));
    formsContainer.insertAdjacentHTML('beforeend', createFormMarkup('edit', 'Edit cabin', 'Save changes', true));

    const createForm = document.querySelector('#create-form');
    const editForm = document.querySelector('#edit-form');

    function closeEditForm() {
        editForm.reset();
        editForm.hidden = true;
        delete editForm.dataset.id;
    }

    async function submitWith(form, action, successTitle) {
        const values = validateForm(form);
        if (!values) return;

        const submitButton = form.querySelector('[type="submit"]');
        submitButton.disabled = true;
        try {
            await action(values);
            await reload();
            openModal(successTitle, `<p>${escapeHtml(values.title)} was saved.</p>`);
            return true;
        } catch (error) {
            showError(error);
            return false;
        } finally {
            submitButton.disabled = false;
        }
    }

    createForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (await submitWith(createForm, api.createCabin, 'Cabin created')) createForm.reset();
    });

    editForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const { id } = editForm.dataset;
        if (await submitWith(editForm, (values) => api.updateCabin(id, values), 'Cabin updated')) closeEditForm();
    });

    editForm.addEventListener('click', (event) => {
        if (event.target.closest('[data-cancel-edit]')) closeEditForm();
    });

    catalogList.addEventListener('click', async (event) => {
        const editButton = event.target.closest('[data-edit-id]');
        const deleteButton = event.target.closest('[data-delete-id]');

        if (editButton) {
            const cabin = getCabins().find((entry) => entry.id === editButton.dataset.editId);
            if (!cabin) return;
            editForm.dataset.id = cabin.id;
            editForm.elements.title.value = cabin.title;
            editForm.elements.description.value = cabin.description;
            editForm.elements.price.value = cabin.price;
            editForm.hidden = false;
            editForm.elements.title.focus();
        }

        if (deleteButton) {
            const { deleteId } = deleteButton.dataset;
            if (!window.confirm('Delete this cabin? This action cannot be undone.')) return;
            try {
                await api.deleteCabin(deleteId);
                if (editForm.dataset.id === deleteId) closeEditForm();
                await reload();
            } catch (error) {
                showError(error);
            }
        }
    });

    document.querySelector('[data-logout]').addEventListener('click', () => {
        sessionStorage.removeItem(ADMIN_STORAGE_KEY);
        window.location.assign('/login');
    });
}

/* Start */

if (page === 'login') {
    initLoginPage();
} else if (isAdminPage && !sessionStorage.getItem(ADMIN_STORAGE_KEY)) {
    window.location.replace('/login');
} else {
    initCatalog();
}
