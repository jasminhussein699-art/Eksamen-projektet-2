
const sider = [
    { navn: "Forside", fil: "Forside.html" },
    { navn: "Besøg os", fil: "Besøgos.html" },
    { navn: "Om os", fil: "omos.html" },
    { navn: "Faciliteter", fil: "faciliteter.html" },
    { navn: "Svømmere", fil: "svømmere.html" }
];

const params = new URLSearchParams(window.location.search);
const soegeord = params.get("q")?.trim().toLowerCase() || "";

const overskrift = document.getElementById("soeg-overskrift");
const resultatContainer = document.getElementById("soeg-resultater");

overskrift.textContent = soegeord
    ? `Søgeresultater for: ${soegeord}`
    : "Skriv noget i søgefeltet.";

async function soegPaaSider() {
    if (!soegeord) return;

    for (const side of sider) {
        try {
            const response = await fetch(side.fil);

            if (!response.ok) continue;

            const html = await response.text();
            const dokument = new DOMParser().parseFromString(html, "text/html");

            const tekst = dokument.body.innerText.toLowerCase();

            if (tekst.includes(soegeord)) {
                const resultat = document.createElement("p");
                const link = document.createElement("a");

                link.href = side.fil;
                link.textContent = side.navn;

                resultat.appendChild(link);
                resultatContainer.appendChild(resultat);
            }

        } catch (fejl) {
            console.error("Kunne ikke søge på:", side.fil, fejl);
        }
    }

    if (!resultatContainer.hasChildNodes()) {
        resultatContainer.textContent = "Vi fandt desværre ingen resultater.";
    }
}

soegPaaSider();

<script>
    const menuButton = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuButton.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('is-open');

        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Luk menu' : 'Åbn menu'
        );
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            navLinks.classList.remove('is-open');
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Åbn menu');
        });
    });
</script>