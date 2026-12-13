/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });


    /* Close menu after clicking a navigation link */

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(item => {

        item.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}


/* =========================================================
   COLLECTION FILTER
========================================================= */

const filterButtons = document.querySelectorAll(
    ".category-buttons button"
);

const productCards = document.querySelectorAll(
    ".product-card"
);


if (filterButtons.length && productCards.length) {

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.category;


            /* Active button */

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");


            /* Filter products */

            productCards.forEach(card => {

                const productCategory =
                    card.dataset.category;

                if (
                    category === "all" ||
                    productCategory === category
                ) {

                    card.classList.remove("hidden");

                } else {

                    card.classList.add("hidden");

                }

            });

        });

    });

}