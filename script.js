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