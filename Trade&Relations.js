/* =========================================
   TRADE SECTION REVEAL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".trade-relations-section .reveal"
    );

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("active");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observerInstance.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach((element, index) => {

        element.style.transitionDelay = `${Math.min(index * 80, 320)}ms`;

        observer.observe(element);

    });

});































/* =========================================
   KITC SECTOR SCROLL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector("#kitc-sectors");

    if (!section) return;

    const revealItems = section.querySelectorAll(".sector-reveal");

    // Respect reduced-motion preferences
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealItems.forEach(function (item) {
            item.classList.add("is-visible");
        });
        return;
    }

    const sectorObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealItems.forEach(function (item) {
        sectorObserver.observe(item);
    });

});






























/* ==========================================
   KITC JOURNEY - SCROLL REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const journeySection = document.querySelector("#kitc-journey");

    if (!journeySection) return;

    const revealElements = journeySection.querySelectorAll(
        ".journey-reveal"
    );

    const steps = journeySection.querySelectorAll(".journey-step");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* Show everything if reduced motion is enabled */

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        journeySection.classList.add("is-active");

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

        return;
    }

    /* Activate connector and heading */

    const sectionObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    journeySection.classList.add("is-active");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    sectionObserver.observe(journeySection);


    /* Reveal heading and stages individually */

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.2,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });


    /* Interactive step focus */

    steps.forEach(function (step) {

        step.addEventListener("mouseenter", function () {
            step.classList.add("is-hovered");
        });

        step.addEventListener("mouseleave", function () {
            step.classList.remove("is-hovered");
        });

    });

});




































/* ==========================================
   KITC CTA - INTERACTIVE ANIMATION
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".kitc-cta-card");

    if (!cards.length) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* Reveal immediately for reduced motion or
       browsers without IntersectionObserver */

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        cards.forEach(card => {
            card.classList.add("is-visible");
        });
    } else {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.2,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        cards.forEach(card => {
            observer.observe(card);
        });
    }

    /* Smooth scrolling for CTA */

    document.querySelectorAll(
        '.kitc-cta-button[href^="#"]'
    ).forEach(button => {

        button.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    });

});
