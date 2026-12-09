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
const formulaire = document.querySelector('.formulaire-devis');
const message = document.querySelector('#message-formulaire');

if (formulaire) {
    formulaire.addEventListener('submit', async (evenement) => {
        evenement.preventDefault();

        const bouton = formulaire.querySelector('button[type="submit"]');
        bouton.disabled = true;
        bouton.textContent = 'Envoi en cours…';
        message.textContent = '';

        try {
            const reponse = await fetch(formulaire.action, {
                method: 'POST',
                body: new FormData(formulaire),
                headers: { Accept: 'application/json' }
            });

            if (reponse.ok) {
                formulaire.reset();
                message.textContent = 'Merci ! Votre demande de devis a bien été envoyée. Nous vous répondons sous 24\u00A0h.';
                message.className = 'succes';
            } else {
                throw new Error('Réponse refusée');
            }
        } catch (erreur) {
            message.textContent = "Désolé, l'envoi a échoué. Appelez-nous au 06 78 91 01 11.";
            message.className = 'erreur';
        } finally {
            bouton.disabled = false;
            bouton.textContent = 'Envoyer ma demande';
        }
    });
}