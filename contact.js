
document.addEventListener("DOMContentLoaded", function () {

    const contactButton = document.querySelector(
        ".kitc-contact-button"
    );

    if (!contactButton) return;

    contactButton.addEventListener("click", function (event) {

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






















document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".kitc-reveal"
    );

    if ("IntersectionObserver" in window) {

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
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    }


    /* =====================================
       CONTACT FORM VALIDATION
    ===================================== */

    const contactForm = document.getElementById(
        "kitcContactForm"
    );

    const formStatus = document.getElementById(
        "kitcFormStatus"
    );

    if (contactForm && formStatus) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const submitButton = contactForm.querySelector(
                ".kitc-submit-button"
            );

            const originalButtonContent = submitButton.innerHTML;

            submitButton.disabled = true;

            submitButton.innerHTML =
                '<span>Submitting...</span>' +
                '<i class="fa-solid fa-spinner fa-spin"></i>';

            formStatus.textContent = "";
            formStatus.className = "kitc-form-status";

            /*
              FRONT-END DEMO ONLY.

              Connect your backend, PHP mail handler,
              CRM or form service before accepting enquiries.
            */

            formStatus.textContent =
                "The form is validated. Please connect the form to your email or CRM service to send this enquiry.";

            formStatus.classList.add("success");

            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonContent;

        });

    }


    /* =====================================
       SMOOTH GOOGLE MAP / PAGE NAVIGATION
    ===================================== */

    document.querySelectorAll(
        '.kitc-contact-page a[href^="#"]'
    ).forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});
