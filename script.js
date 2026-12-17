
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e) {

        const id = this.getAttribute("href");

        if (!id || id === "#") return;

        const target = document.querySelector(id);

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


document.addEventListener("DOMContentLoaded", function () {

    const navLinks = document.querySelectorAll(
        "#primaryNavigation .nav-link"
    );

    const currentPath = decodeURIComponent(
        window.location.pathname
    ).toLowerCase();

    navLinks.forEach(link => {

        const href = link.getAttribute("href");

        link.classList.remove("active");
        link.removeAttribute("aria-current");

        if (!href) return;

        // Homepage
        if (
            href === "#home" &&
            (currentPath === "/" || currentPath.endsWith("/index.html"))
        ) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
            return;
        }

        // Other HTML pages
        if (href.includes(".html")) {

            const linkPath = decodeURIComponent(
                new URL(href, window.location.href).pathname
            ).toLowerCase();

            if (linkPath === currentPath) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        }

    });

});
















document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("primaryNavigation");
    const header = document.getElementById("mainHeader");

    if (!menuToggle || !navigation || !header) {
        console.error("Header elements not found. Check HTML IDs.");
        return;
    }

    const navLinks = navigation.querySelectorAll(".nav-link");
    const mobileView = window.matchMedia("(max-width: 767px)");

    /* =====================================
       OPEN / CLOSE MOBILE MENU
    ===================================== */

    function openMenu() {

        navigation.classList.add("show");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation");

    }

    function closeMenu() {

        navigation.classList.remove("show");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.contains("show");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    /* =====================================
       NAVIGATION ACTIVE LINK
    ===================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            if (mobileView.matches) {
                closeMenu();
            }

        });

    });

    /* =====================================
       CLOSE ON OUTSIDE CLICK
    ===================================== */

    document.addEventListener("click", event => {

        if (
            mobileView.matches &&
            !header.contains(event.target)
        ) {
            closeMenu();
        }

    });

    /* =====================================
       CLOSE USING ESCAPE KEY
    ===================================== */

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            navigation.classList.contains("show")
        ) {
            closeMenu();
            menuToggle.focus();
        }

    });

    /* =====================================
       CLOSE WHEN SCREEN RESIZES
    ===================================== */

    mobileView.addEventListener("change", () => {
        closeMenu();
    });

    /* =====================================
       HEADER SCROLL EFFECT
    ===================================== */

    function updateHeader() {

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

});
























/* ==========================================
   HERO SECTION INTERACTIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const heroSection = document.querySelector(".hero-section");

    if (!heroSection) return;

    const revealElements = heroSection.querySelectorAll(
        ".reveal-left, .reveal-right"
    );

    const cards = heroSection.querySelectorAll(
        ".hero-info-card"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       SCROLL REVEAL
    ===================================== */

    if (reducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    } else {

        document.documentElement.classList.add("js-enabled");

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    }


    /* =====================================
       FLOATING CARD ENTRANCE
    ===================================== */

    if (!reducedMotion) {

        cards.forEach((card, index) => {

            card.style.transitionDelay = `${index * 120}ms`;

        });

    }


    /* =====================================
       SMOOTH CTA NAVIGATION
    ===================================== */

    const heroButton = heroSection.querySelector(
        ".hero-button"
    );

    if (heroButton) {

        heroButton.addEventListener("click", event => {

            const targetId = heroButton.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    }

});























/* ==========================================
   INTRODUCTION SCROLL ANIMATION
========================================== */

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {

    const introElements = document.querySelectorAll(
        ".intro-photo, .intro-card"
    );

    // Fallback for older browsers
    if (!("IntersectionObserver" in window)) {

        introElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    const introObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    introElements.forEach(element => {
        introObserver.observe(element);
    });

});
































/* ==========================================
   TRADE SECTION - INTERACTIONS
========================================== */

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".trade-heading, .focus-card, .focus-center"
    );

    // Scroll reveal observer
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach((element, index) => {

            element.style.transitionDelay =
                `${(index % 5) * 90}ms`;

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }

    // Pause orbit animations when page is hidden
    document.addEventListener("visibilitychange", () => {

        const orbits = document.querySelectorAll(".center-orbit");

        orbits.forEach(orbit => {
            orbit.style.animationPlayState =
                document.hidden ? "paused" : "running";
        });

    });

});
































/* ==========================================
   ENGAGEMENT HIGHLIGHTS
   SCROLL ANIMATION
========================================== */

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".engagement-heading, .engagement-image, " +
        ".engagement-content, .engagement-outcomes"
    );

    // Scroll reveal animation

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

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

        revealElements.forEach((element, index) => {

            element.style.transitionDelay =
                `${index * 120}ms`;

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }


    // Image loading fallback

    const eventImage = document.querySelector(
        ".engagement-image img"
    );

    if (eventImage) {

        eventImage.addEventListener("error", () => {

            eventImage.style.display = "none";

            eventImage.parentElement.style.background = "#F2F3F5";

            console.warn(
                "Please check the inauguration image file path."
            );

        });

    }

});


























/* ==========================================
   LATEST UPDATES JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       VIDEO AUTOPLAY
    ====================================== */

    const video = document.getElementById("conferenceVideo");

    if (video) {

        video.muted = true;

        const playVideo = () => {
            const playPromise = video.play();

            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    console.log("Video autoplay is unavailable.");
                });
            }
        };

        // Start video when section becomes visible
        const videoObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        playVideo();
                    } else {
                        video.pause();
                    }

                });

            },
            {
                threshold: 0.25
            }
        );

        videoObserver.observe(video);

        // Attempt autoplay on page load
        playVideo();
    }


    /* ======================================
       SCROLL REVEAL ANIMATION
    ====================================== */

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ======================================
       PUBLICATION CARD STAGGER
    ====================================== */

    const mediaCards = document.querySelectorAll(".media-card");

    mediaCards.forEach((card, index) => {

        card.style.transitionDelay = `${index * 70}ms`;

    });


    /* ======================================
       BOTTOM NAVIGATION SCROLL
    ====================================== */

    const readLink = document.querySelector(".updates-read-link");

    if (readLink) {

        readLink.addEventListener("click", function(event) {

            const target = document.querySelector("#media-coverage");

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }

        });

    }

});






























document.addEventListener("DOMContentLoaded", () => {

    /* ==================================
       SCROLL REVEAL ANIMATION
    ================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${index * 100}ms`;
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    /* ==================================
       BUSINESS ENQUIRY FORM
    ================================== */

    const enquiryForm = document.getElementById("kitcEnquiryForm");
    const formStatus = document.getElementById("formStatus");

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!enquiryForm.reportValidity()) {
                return;
            }

            const formData = new FormData(enquiryForm);

            const name = formData.get("name");
            const email = formData.get("email");
            const phone = formData.get("phone");
            const organization = formData.get("organization");
            const message = formData.get("message");

            const subject = encodeURIComponent(
                "KITC Business Enquiry - " + name
            );

            const body = encodeURIComponent(
                `Name: ${name}\n` +
                `Email: ${email}\n` +
                `Phone: ${phone}\n` +
                `Organization: ${organization}\n\n` +
                `Enquiry:\n${message}`
            );

            // Replace with your confirmed receiving email.
            const recipient = "YOUR_EMAIL@example.com";

            const mailtoLink =
                `mailto:${recipient}?subject=${subject}&body=${body}`;

            formStatus.textContent =
                "Opening your email application to send the enquiry...";

            window.location.href = mailtoLink;

        });

    }

});























/* =========================================
   FOOTER JAVASCRIPT
========================================= */

// Automatic copyright year
const footerYear = document.getElementById("footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


// Smooth navigation for footer internal links
document.querySelectorAll(
    '.commissioner-footer a[href^="#"]'
).forEach(link => {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});
