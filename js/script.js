// =========================================================
// JAIHIND CABS - MAIN JAVASCRIPT
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================================
    // MOBILE MENU
    // =====================================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {

            navbar.classList.toggle("open");
            menuToggle.classList.toggle("active");

        });

    }


    // Close mobile menu when clicking a navigation link

    const navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (navbar) {
                navbar.classList.remove("open");
            }

            if (menuToggle) {
                menuToggle.classList.remove("active");
            }

        });

    });


    // =====================================================
    // HEADER SCROLL EFFECT
    // =====================================================

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    // =====================================================
    // SMOOTH SCROLL
    // =====================================================

     document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            const headerHeight = header
                ? header.offsetHeight
                : 80;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            scrollTarget = targetPosition;
            scrollCurrent = window.scrollY;
            isManualScroll = false;

            if (!isScrolling) {
                isScrolling = true;
                requestAnimationFrame(smoothScroll);
            }

        }

    });

});


    // =====================================================
    // SCROLL REVEAL ANIMATION
    // =====================================================

const revealElements = document.querySelectorAll(
    ".reveal, .section-heading, .service-card, .benefit-card, .destination-card, .step, .contact-card, .booking-info-card, .booking-form-card, .vehicle-visual, .vehicle-content, .service-cta, .experience-section, .how-section, .sightseeing-card, .review-card"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}


    // =====================================================
    // BACK TO TOP BUTTON
    // =====================================================

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 500) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =====================================================
    // CURRENT YEAR IN FOOTER
    // =====================================================

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {

        element.textContent = new Date().getFullYear();

    });


    // =====================================================
    // SERVICE CARD HOVER EFFECT
    // =====================================================

    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.classList.add("hovered");
        });

        card.addEventListener("mouseleave", function () {
            card.classList.remove("hovered");
        });

    });


    // =====================================================
    // DESTINATION CARD EFFECT
    // =====================================================

    const destinationCards =
        document.querySelectorAll(".destination-card");

    destinationCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.classList.add("active");
        });

        card.addEventListener("mouseleave", function () {
            card.classList.remove("active");
        });

    });


    // =====================================================
    // PHONE NUMBER CLICK TRACKING
    // =====================================================

    const phoneLinks =
        document.querySelectorAll('a[href^="tel:"]');

    phoneLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log("Calling Jaihind Cabs...");

        });

    });


    // =====================================================
    // WHATSAPP BUTTON
    // =====================================================

    const whatsappLinks =
        document.querySelectorAll(".whatsapp-link");

    whatsappLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log("Opening WhatsApp...");

        });

    });


    // =====================================================
    // BUTTON RIPPLE EFFECT
    // =====================================================



    // =====================================================
    // PRELOADER
    // =====================================================

    const preloader =
        document.querySelector(".preloader");

    if (preloader) {

        window.addEventListener("load", function () {

            setTimeout(function () {

                preloader.classList.add("loaded");

                setTimeout(function () {

                    preloader.style.display = "none";

                }, 500);

            }, 500);

        });

    }


    // =====================================================
    // ACTIVE NAVIGATION LINK
    // =====================================================

    const sections =
        document.querySelectorAll("section[id]");

    const navigationLinks =
        document.querySelectorAll('.navbar a[href^="#"]');

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                currentSection = section.getAttribute("id");

            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );


    // =====================================================
    // DISABLE BROKEN # LINKS
    // =====================================================

    document.querySelectorAll('a[href="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {
            event.preventDefault();
        });

    });


    // =====================================================
    // PAGE LOADED
    // =====================================================

    console.log(
        "Jaihind Cabs website loaded successfully."
    );

    let scrollTarget = window.scrollY;
let scrollCurrent = window.scrollY;
let isScrolling = false;
let isManualScroll = false;

window.addEventListener("wheel", function (event) {

    event.preventDefault();

    isManualScroll = false;

    scrollTarget += event.deltaY * 0.65;

    scrollTarget = Math.max(
        0,
        Math.min(
            scrollTarget,
            document.documentElement.scrollHeight - window.innerHeight
        )
    );

    if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(smoothScroll);
    }

}, { passive: false });

window.addEventListener("scroll", function () {

    if (!isScrolling) {
        isManualScroll = true;
        scrollCurrent = window.scrollY;
        scrollTarget = window.scrollY;
    }

});

function smoothScroll() {

    if (isManualScroll) {
        isScrolling = false;
        return;
    }

    scrollCurrent +=
        (scrollTarget - scrollCurrent) * 0.055;

    window.scrollTo(
        0,
        scrollCurrent
    );

    if (Math.abs(scrollTarget - scrollCurrent) > 0.2) {
        requestAnimationFrame(smoothScroll);
    } else {
        scrollCurrent = scrollTarget;
        window.scrollTo(0, scrollCurrent);
        isScrolling = false;
    }
}

const serviceImages = document.querySelectorAll(".service-image img");

function updateServiceImageZoom() {

    const windowHeight = window.innerHeight;

    serviceImages.forEach(function (image) {

        const rect = image.getBoundingClientRect();

        const imageCenter = rect.top + rect.height / 2;

        const distanceFromCenter =
            Math.abs(windowHeight / 2 - imageCenter);

        const progress =
            1 - distanceFromCenter / (windowHeight * 0.75);

        const clampedProgress =
            Math.max(0, Math.min(1, progress));

        const scale =
            0.88 + (clampedProgress * 0.14);

        image.style.transform =
            "scale(" + scale + ")";

    });

}

window.addEventListener(
    "scroll",
    updateServiceImageZoom,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateServiceImageZoom
);

updateServiceImageZoom();



});

window.addEventListener("load", function () {
    const navigation = performance.getEntriesByType("navigation")[0];

    if (navigation && navigation.type === "reload") {
        if (window.location.pathname.includes("/pages/")) {
            window.location.href = "../index.html";
            return;
        }

        if (window.location.pathname.endsWith("/index.html") ||
            window.location.pathname.endsWith("/")) {
            history.replaceState(null, "", window.location.pathname);
            window.scrollTo(0, 0);
        }
    }

    


});