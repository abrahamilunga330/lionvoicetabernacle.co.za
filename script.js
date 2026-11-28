// LION VOICE TABERNACLE
// WEBSITE JAVASCRIPT

console.log("Welcome to Lion Voice Tabernacle!");

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE HAMBURGER MENU

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.querySelector(".main-header nav");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // CLOSE MENU AFTER CLICKING A LINK

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Open navigation menu");

                menuToggle.textContent = "☰";

            });

        });

    }

    // ENGLISH AND FRENCH LANGUAGE BUTTONS

    const englishBtn = document.getElementById("englishBtn");
    const frenchBtn = document.getElementById("frenchBtn");

    function changeLanguage(language) {

        const elements = document.querySelectorAll("[data-en][data-fr]");

        elements.forEach(function (element) {

            element.textContent = element.getAttribute("data-" + language);

        });

        document.documentElement.lang = language;

    }

    if (englishBtn) {
        englishBtn.addEventListener("click", function () {
            changeLanguage("en");
        });
    }

    if (frenchBtn) {
        frenchBtn.addEventListener("click", function () {
            changeLanguage("fr");
        });
    }

});
    // HIGHLIGHT CURRENT SECTION IN MENU
    const sections = document.querySelectorAll("main section[id], section[id]");
    const menuLinks = document.querySelectorAll(".main-header nav a[href^='#']");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    menuLinks.forEach(function (link) {
                        link.classList.toggle(
                            "current",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });
                }
            });
        }, { rootMargin: "-40% 0px -55% 0px" });

        sections.forEach(function (section) { observer.observe(section); });
    }