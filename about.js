
document.addEventListener("DOMContentLoaded", function () {

    // Smooth navigation to section links
    document.querySelectorAll(
        '.ki-about-hero a[href^="#"], .ki-enquiry a[href^="#"]'
    ).forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });

});




















document.addEventListener("DOMContentLoaded", () => {

    const learnButton = document.querySelector(
        ".council-learn-btn"
    );

    if (!learnButton) return;

    learnButton.addEventListener("click", function (event) {

        const href = this.getAttribute("href");

        if (!href || !href.startsWith("#")) return;

        const target = document.querySelector(href);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});

































document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(
        ".commissioner-section .reveal"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }

});


















/* =====================================
   MISSION / VISION / VALUES ANIMATION
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".mvv-card");

    if (!("IntersectionObserver" in window)) {
        cards.forEach(card => card.classList.add("mvv-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach((entry, index) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("mvv-visible");
                obs.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    cards.forEach((card, index) => {

        card.style.transitionDelay = `${index * 120}ms`;
        observer.observe(card);

    });

});
