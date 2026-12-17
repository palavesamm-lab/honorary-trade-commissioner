
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scroll for Explore Articles
    const exploreButton = document.querySelector(
        ".hero-button"
    );

    if (exploreButton) {

        exploreButton.addEventListener("click", function (event) {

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

    }

    // Smooth navigation for feature cards
    const featureCards = document.querySelectorAll(
        ".feature-card"
    );

    featureCards.forEach(function (card) {

        card.addEventListener("click", function (event) {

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
































document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       AUTOMATIC BLOG PAGINATION
    ========================================== */

    const articlesGrid = document.getElementById("articlesGrid");
    const pagination = document.getElementById("blogPagination");

    if (articlesGrid && pagination) {

        const articles = Array.from(
            articlesGrid.querySelectorAll(".article-card")
        );

        const articlesPerPage = 4;
        let currentPage = 1;

        const totalPages = Math.ceil(
            articles.length / articlesPerPage
        );

        function createButton(label, className, callback, disabled = false) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "page-btn " + className;
            button.textContent = label;
            button.disabled = disabled;

            button.addEventListener("click", callback);

            return button;
        }

        function renderPagination() {

            pagination.innerHTML = "";

            // Hide pagination if there are four or fewer articles
            if (totalPages <= 1) {
                return;
            }

            // Previous button
            pagination.appendChild(
                createButton(
                    "←",
                    "previous",
                    function () {
                        if (currentPage > 1) {
                            currentPage--;
                            showArticles();
                        }
                    },
                    currentPage === 1
                )
            );

            // Calculate which page numbers to display
            let pagesToShow = [];

            if (totalPages <= 5) {

                for (let i = 1; i <= totalPages; i++) {
                    pagesToShow.push(i);
                }

            } else {

                pagesToShow.push(1);

                if (currentPage > 3) {
                    pagesToShow.push("...");
                }

                let start = Math.max(2, currentPage - 1);
                let end = Math.min(totalPages - 1, currentPage + 1);

                for (let i = start; i <= end; i++) {
                    if (!pagesToShow.includes(i)) {
                        pagesToShow.push(i);
                    }
                }

                if (currentPage < totalPages - 2) {
                    pagesToShow.push("...");
                }

                if (!pagesToShow.includes(totalPages)) {
                    pagesToShow.push(totalPages);
                }

            }

            // Render page number buttons
            pagesToShow.forEach(function (page) {

                if (page === "...") {

                    const dots = document.createElement("span");
                    dots.className = "page-ellipsis";
                    dots.textContent = "...";

                    pagination.appendChild(dots);
                    return;

                }

                const pageButton = createButton(
                    String(page),
                    page === currentPage ? "active" : "",
                    function () {
                        currentPage = page;
                        showArticles();
                    }
                );

                if (page === currentPage) {
                    pageButton.setAttribute("aria-current", "page");
                }

                pagination.appendChild(pageButton);

            });

            // Next button
            pagination.appendChild(
                createButton(
                    "Next →",
                    "next",
                    function () {
                        if (currentPage < totalPages) {
                            currentPage++;
                            showArticles();
                        }
                    },
                    currentPage === totalPages
                )
            );
        }


        function showArticles() {

            const startIndex = (currentPage - 1) * articlesPerPage;
            const endIndex = startIndex + articlesPerPage;

            articles.forEach(function (article, index) {

                const isVisible =
                    index >= startIndex && index < endIndex;

                article.style.display = isVisible ? "grid" : "none";

            });

            renderPagination();

        }

        showArticles();

    }


    /* ==========================================
       ENQUIRY FORM VALIDATION
    ========================================== */

    const enquiryForm = document.getElementById("enquiryForm");
    const formStatus = document.getElementById("formStatus");

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!enquiryForm.checkValidity()) {
                enquiryForm.reportValidity();
                return;
            }

            const formData = new FormData(enquiryForm);

            const name = String(formData.get("name") || "").trim();
            const email = String(formData.get("email") || "").trim();
            const message = String(formData.get("message") || "").trim();

            if (!name || !email || !message) {

                formStatus.textContent =
                    "Please complete all fields.";

                return;
            }

            formStatus.textContent =
                "Thank you! Your details are ready for submission.";

            // Connect this form to your email service or backend
            // to actually deliver the enquiry.

        });

    }

});
