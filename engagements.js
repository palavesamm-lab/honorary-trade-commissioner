
/* ==========================================
   KITC HERO JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // --------------------------------------
    // SMOOTH NAVIGATION
    // --------------------------------------

    const heroLinks = document.querySelectorAll(
        '.kitc-hero a[href^="#"]'
    );

    heroLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            // Update browser URL
            history.replaceState(null, "", targetId);

            // Highlight the selected program
            if (this.classList.contains("kitc-latest-card")) {

                target.classList.add("kitc-program-highlight");

                setTimeout(function () {

                    target.classList.remove(
                        "kitc-program-highlight"
                    );

                }, 1800);

            }

        });

    });


    // --------------------------------------
    // REVEAL ANIMATION
    // --------------------------------------

    const revealElements = document.querySelectorAll(
        ".kitc-hero-content, .kitc-hero-visual"
    );

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("kitc-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {

        observer.observe(element);

    });

});
























document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       SCROLL REVEAL
    ===================================== */

    const programCards = document.querySelectorAll(
        ".kitc-program-card"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        programCards.forEach((card) => {
            revealObserver.observe(card);
        });

    } else {

        programCards.forEach((card) => {
            card.classList.add("is-visible");
        });

    }


    /* =====================================
       VIDEO PLAYBACK CONTROL
    ===================================== */

    const programVideos = document.querySelectorAll(
        ".kitc-program-media video"
    );

    programVideos.forEach((video) => {

        video.addEventListener("play", () => {

            programVideos.forEach((otherVideo) => {

                if (otherVideo !== video) {
                    otherVideo.pause();
                }

            });

        });

    });


    /* =====================================
       SMOOTH SECTION NAVIGATION
    ===================================== */

    const sectionLinks = document.querySelectorAll(
        '.kitc-programs a[href^="#"]'
    );

    sectionLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", targetId);

        });

    });

});

































document.addEventListener("DOMContentLoaded", function () {

    const button = document.querySelector(
        ".kitc-banner-button"
    );

    if (!button) return;

    button.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        history.replaceState(null, "", targetId);

    });

});
