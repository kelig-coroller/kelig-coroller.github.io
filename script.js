document.addEventListener("mousemove", (event) => {
    document.body.style.setProperty("--mouse-x", `${event.clientX}px`);
    document.body.style.setProperty("--mouse-y", `${event.clientY}px`);
});
const compteurs = document.querySelectorAll(".stat-card strong");

const observateur = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            const compteur = entry.target;
            const objectif = Number(compteur.textContent);

            if (!Number.isNaN(objectif)) {

                let debut = null;
                const duree = 1500;

                function animation(temps) {
                    if (debut === null) debut = temps;

                    const progression = Math.min(
                        (temps - debut) / duree, 1
                    );

                    compteur.textContent = Math.floor(
                        progression * objectif
                    );

                    if (progression < 1) {
                        requestAnimationFrame(animation);
                    }
                }

                requestAnimationFrame(animation);
            }

            observateur.unobserve(compteur);
        }
    });
}, { threshold: 0.5 });

compteurs.forEach(compteur => {
    observateur.observe(compteur);
});

/* =========================================
   MENU DE NAVIGATION MOBILE
========================================= */

const mobileMenuToggle = document.querySelector(".menu-toggle");
const mobileNavLinks = document.querySelector("#mobile-nav");

if (mobileMenuToggle && mobileNavLinks) {

    function closeMobileMenu() {
        mobileMenuToggle.classList.remove("active");
        mobileNavLinks.classList.remove("active");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        mobileMenuToggle.setAttribute("aria-label", "Ouvrir le menu");
    }

    mobileMenuToggle.addEventListener("click", () => {

        const isOpen = mobileNavLinks.classList.toggle("active");

        mobileMenuToggle.classList.toggle("active", isOpen);
        mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
        mobileMenuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

    });

    mobileNavLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMobileMenu();
        }
    });

}
