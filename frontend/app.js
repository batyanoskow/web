const header = document.querySelector('.header');
const menuToggle = document.querySelector('.header__menu-toggle');
const navigation = document.querySelector('.header__nav');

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
