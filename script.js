const bouton = document.querySelector('.menu-bouton');
const menu = document.querySelector('#menu-principal');

bouton.addEventListener('click', () => {
    const estOuvert = menu.classList.toggle('ouvert');
    bouton.setAttribute('aria-expanded', estOuvert);
});

menu.querySelectorAll('a').forEach((lien) => {
    lien.addEventListener('click', () => {
        menu.classList.remove('ouvert');
        bouton.setAttribute('aria-expanded', 'false');
    });
});