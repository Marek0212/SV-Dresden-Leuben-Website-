// ==========================================================================
// SCRIPT.JS – Gefixte Version
// ==========================================================================

// ==========================================
// SCROLL / REVEAL ANIMATIONEN
// ==========================================
function initScrollReveal() {
    const grids = document.querySelectorAll('.services-grid');
    if (grids.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        grids.forEach(grid => grid.classList.add('is-visible'));
        return;
    }

    // 1. Vorab GPU-Layer anlegen, sobald der Nutzer in die Nähe scrollt,
    // damit Text beim Animationsstart schon gerastert ist (verhindert Start-Ruckler).
    const prepareObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-preparing');
            prepareObserver.unobserve(entry.target);
        });
    }, {
        rootMargin: '300px 0px 300px 0px'
    });

    // 2. Eigentliche Animation im sichtbaren Bereich starten
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const grid = entry.target;
            grid.classList.add('is-preparing');

            requestAnimationFrame(() => {
                grid.classList.add('is-visible');
            });

            // Erst nach vollständigem Ende aller 4 Boxen (450ms Delay + 800ms Dauer) freigeben,
            // damit keine laufende Nachbar-Animation gestört wird.
            setTimeout(() => {
                grid.classList.remove('is-preparing');
            }, 1400);

            revealObserver.unobserve(grid);
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
    });

    grids.forEach(grid => {
        prepareObserver.observe(grid);
        revealObserver.observe(grid);
    });
}

initScrollReveal();

// ==========================================
// BURGER MENÜ & SUCHE STEUERUNG
// ==========================================
let schliesseSuche = null;
let oeffneSuche = null;
let schliesseMenue = null;
let oeffneMenue = null;

// ==========================================
// SUCH-INDEX
// ==========================================
const suchIndex = [
    { title: "Startseite", url: "index.html", keywords: "startseite start home leuben schachverein dresden verein heim" },
    { title: "Taktikaufgaben", url: "taktikaufgaben.html", keywords: "taktik aufgabe puzzle schach matt rätsel aufgaben der woche übung" },
    { title: "News", url: "news.html", keywords: "aktuelles turnier meldung neuigkeiten news" },
    { title: "Trainingszeiten", url: "trainingszeiten.html", keywords: "training zeiten termine mannschaft übungsstunde übung" },
    { title: "Impressum", url: "impressum.html", keywords: "kontakt rechtliches anbieter adresse impressum" },
    { title: "Datenschutz", url: "datenschutz.html", keywords: "dsgvo privacy daten datenschutzerklärung datenschutz" }
];

document.addEventListener("DOMContentLoaded", () => {
    const suchIcon = document.querySelector('.hero-icon-1');
    const suchIconImg = suchIcon ? suchIcon.querySelector('.search-icon') : null;
    const suchCloseIconImg = suchIcon ? suchIcon.querySelector('.search-close-icon') : null;
    const suchPanel = document.getElementById('such-panel');
    const suchInput = document.getElementById('such-input');
    const suchErgebnisse = document.getElementById('such-ergebnisse');
    const searchBackdrop = document.getElementById('search-backdrop');
    const quickLinks = document.querySelector('.quick-links-bereich');

    const burgerIcon = document.querySelector('.hero-icon-2 .burger-icon');
    const closeIcon = document.querySelector('.hero-icon-2 .close-icon');
    const menuContainer = document.querySelector('.hero-icon-2');
    const navMenu = document.querySelector('nav');

    schliesseMenue = function () {
        if (navMenu) navMenu.classList.remove('offen');
        if (burgerIcon && closeIcon) {
            burgerIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        }
        if (searchBackdrop && (!suchPanel || !suchPanel.classList.contains('offen'))) {
            searchBackdrop.classList.remove('aktiv');
        }
    };

    oeffneMenue = function () {
        if (navMenu) {
            if (typeof schliesseSuche === 'function') schliesseSuche();
            navMenu.classList.add('offen');
        }
        if (burgerIcon && closeIcon) {
            burgerIcon.style.display = 'none';
            closeIcon.style.display = 'block';
        }
        if (searchBackdrop) searchBackdrop.classList.add('aktiv');
    };

    if (menuContainer && navMenu) {
        menuContainer.addEventListener('click', function (e) {
            e.stopPropagation();
            if (navMenu.classList.contains('offen')) {
                schliesseMenue();
            } else {
                oeffneMenue();
            }
        });
    }

    schliesseSuche = function () {
        if (!suchPanel) return;
        suchPanel.classList.remove('offen');
        if (suchInput) suchInput.value = '';
        if (suchErgebnisse) suchErgebnisse.innerHTML = '';
        if (quickLinks) quickLinks.style.display = 'block';
        if (suchIconImg && suchCloseIconImg) {
            suchIconImg.style.display = 'block';
            suchCloseIconImg.style.display = 'none';
        }
        if (searchBackdrop && (!navMenu || !navMenu.classList.contains('offen'))) {
            searchBackdrop.classList.remove('aktiv');
        }
    };

    oeffneSuche = function () {
        if (!suchPanel) return;
        if (typeof schliesseMenue === 'function') schliesseMenue();
        suchPanel.classList.add('offen');
        if (suchIconImg && suchCloseIconImg) {
            suchIconImg.style.display = 'none';
            suchCloseIconImg.style.display = 'block';
        }
        if (searchBackdrop) searchBackdrop.classList.add('aktiv');
        if (suchInput) setTimeout(() => suchInput.focus(), 100);
    };

    if (suchIcon && suchPanel) {
        suchIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            if (suchPanel.classList.contains('offen')) {
                schliesseSuche();
            } else {
                oeffneSuche();
            }
        });
    }

    if (searchBackdrop) {
        searchBackdrop.addEventListener('mouseenter', () => {
            if (suchPanel && suchPanel.classList.contains('offen')) schliesseSuche();
            if (navMenu && navMenu.classList.contains('offen')) schliesseMenue();
        });
        searchBackdrop.addEventListener('click', () => {
            schliesseSuche();
            schliesseMenue();
        });
        searchBackdrop.addEventListener('touchstart', () => {
            if (suchPanel && suchPanel.classList.contains('offen')) schliesseSuche();
            if (navMenu && navMenu.classList.contains('offen')) schliesseMenue();
        }, { passive: true });
        searchBackdrop.addEventListener('touchmove', () => {
            if (suchPanel && suchPanel.classList.contains('offen')) schliesseSuche();
            if (navMenu && navMenu.classList.contains('offen')) schliesseMenue();
        }, { passive: true });
    }

    window.addEventListener('scroll', () => {
        if (suchPanel && suchPanel.classList.contains('offen')) schliesseSuche();
        if (navMenu && navMenu.classList.contains('offen')) schliesseMenue();
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (suchPanel && suchPanel.classList.contains('offen')) schliesseSuche();
            if (navMenu && navMenu.classList.contains('offen')) schliesseMenue();
        }
    });

    if (suchInput && suchErgebnisse) {
        suchInput.addEventListener('input', () => {
            const query = suchInput.value.toLowerCase().trim();

            if (quickLinks) {
                quickLinks.style.display = query.length > 0 ? 'none' : 'block';
            }

            suchErgebnisse.innerHTML = '';
            if (query.length === 0) return;

            const treffer = suchIndex.filter(seite =>
                seite.title.toLowerCase().includes(query) ||
                seite.keywords.toLowerCase().includes(query)
            );

            if (treffer.length === 0) {
                suchErgebnisse.innerHTML = '<p>Keine Ergebnisse gefunden.</p>';
                return;
            }

            treffer.forEach(seite => {
                const link = document.createElement('a');
                link.href = seite.url;
                link.textContent = seite.title;
                suchErgebnisse.appendChild(link);
            });
        });
    }
    const jahrEl = document.getElementById("jahr");
    if (jahrEl) jahrEl.textContent = new Date().getFullYear();
});