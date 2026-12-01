
// Select HTML elements

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close mobile navigation

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Check whether the menu is open

    const isOpen = navLinks.classList.contains("active");

    // Update accessibility information

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu after selecting a navigation link

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});

//Animation for navigation bar

gsap.from(".hero-label", {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: "power3.out",
});

//animation for main heading
gsap.from(".hero h1", {
    opacity: 0,
    y: 5,
    duration: 1,
    delay: 0.3,
    ease: "power3.out",
});
// Animate the description
gsap.from(".hero-description", {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.6
});

// Animate the button
gsap.from(".hero-button", {
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.9
});

// Animate the image
gsap.from(".hero-image", {
    opacity: 0,
    x: 80,
    duration: 1.3,
    delay: 0.4,
    ease: "power3.out"
});

//scroll animation
gsap.registerPlugin(ScrollTrigger);

//Animation for service card while scrolling
gsap.fromTo(
    ".service-card",

    {
        opacity: 0,
        y: 50
    },

    {
        opacity: 1,
        y: 0,

        duration: 0.8,
        stagger: 0.3,
        ease: "power2.out",

        scrollTrigger: {
            trigger: ".services-container",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    }
);


/* ==========================
   COMMUNITY SECTION ANIMATION
========================== */

// Animate Community Image

gsap.from(".community-image", {

    opacity: 0,
    x: -80,
    duration: 1.2,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".community",
        start: "top 75%",
        toggleActions: "play none none reverse"
    }

});


// Animate Community Heading

gsap.from(".community-content h2", {

    opacity: 0,
    x: 60,
    duration: 1,
    delay: 0.2,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".community",
        start: "top 75%",
        toggleActions: "play none none reverse"
    }

});


// Animate Community Paragraphs

gsap.from(
    ".community-content p:not(.section-label)",
    {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",

        scrollTrigger: {
            trigger: ".community",
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    }
);


// Animate Community Button

gsap.from(".community-button", {

    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.5,
    ease: "power2.out",

    scrollTrigger: {
        trigger: ".community",
        start: "top 75%",
        toggleActions: "play none none reverse"
    }

});
