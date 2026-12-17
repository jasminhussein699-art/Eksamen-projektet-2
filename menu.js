//skrevet med chatgpt
// Burgermenu
const menuButton = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {

    menuButton.addEventListener('click', () => {

        const isOpen = navLinks.classList.toggle('is-open');

        menuButton.setAttribute('aria-expanded', isOpen);

        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Luk menu' : 'Åbn menu'
        );

    });

    navLinks.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navLinks.classList.remove('is-open');

            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Åbn menu');

        });

    });

}