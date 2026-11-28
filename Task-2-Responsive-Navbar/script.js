
// =================================
// MAISON NAVIGATION SYSTEM
// =================================

const header = document.getElementById("header");

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const mobileOverlay = document.getElementById("mobile-overlay");
const closeMenu = document.getElementById("close-menu");

const megaTrigger = document.querySelector(".mega-trigger");
const megaMenu = document.getElementById("mega-menu");

const mobileLinks = document.querySelectorAll(".mobile-link");
const navLinks = document.querySelectorAll(".nav-links > li > a");


// 1. STICKY HEADER EFFECT

window.addEventListener("scroll", () => {

    header.classList.toggle("scrolled", window.scrollY > 30);

}, { passive: true });


// 2. MEGA MENU

function closeMegaMenu() {

    megaMenu.hidden = true;

    megaTrigger.setAttribute("aria-expanded", "false");

}

megaTrigger.addEventListener("click", (event) => {

    event.stopPropagation();

    const isOpen = megaTrigger.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        closeMegaMenu();
    } else {
        megaMenu.hidden = false;
        megaTrigger.setAttribute("aria-expanded", "true");
    }

});


// 3. MOBILE MENU

function openMobileMenu() {

    mobileMenu.classList.add("open");
    mobileOverlay.classList.add("show");

    mobileMenu.inert = false;
    mobileMenu.setAttribute("aria-hidden", "false");

    menuToggle.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    document.body.classList.add("menu-open");

    closeMenu.focus();

}

function closeMobileMenu() {

    mobileMenu.classList.remove("open");
    mobileOverlay.classList.remove("show");

    mobileMenu.inert = true;
    mobileMenu.setAttribute("aria-hidden", "true");

    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    document.body.classList.remove("menu-open");

    menuToggle.focus();

}

menuToggle.addEventListener("click", () => {

    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }

});

closeMenu.addEventListener("click", closeMobileMenu);

mobileOverlay.addEventListener("click", closeMobileMenu);


// 4. CLOSE MOBILE MENU AFTER LINK CLICK

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        closeMobileMenu();

    });

});


// 5. CLOSE MENUS WHEN CLICKING OUTSIDE

document.addEventListener("click", (event) => {

    if (
        !megaMenu.contains(event.target) &&
        !megaTrigger.contains(event.target)
    ) {
        closeMegaMenu();
    }

});


// 6. ESCAPE KEY SUPPORT

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        if (menuToggle.getAttribute("aria-expanded") === "true") {
            closeMobileMenu();
        } else {
            closeMegaMenu();
        }

    }

});


// 7. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );

            });

        }

    });

}, {
    rootMargin: "-25% 0px -65% 0px"
});

sections.forEach(section => observer.observe(section));


// 8. RESPONSIVE CLEANUP

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {

        if (menuToggle.getAttribute("aria-expanded") === "true") {

            mobileMenu.classList.remove("open");
            mobileOverlay.classList.remove("show");

            mobileMenu.inert = true;
            mobileMenu.setAttribute("aria-hidden", "true");

            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

            document.body.classList.remove("menu-open");

        }

    }

});
