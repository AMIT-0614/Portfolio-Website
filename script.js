document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const scrollUpBtn = document.querySelector(".scroll-up-btn");
    const menuToggle = document.querySelector(".menu-btn-toggle");
    const menu = document.querySelector(".navbar .menu");
    const menuIcon = document.querySelector(".menu-btn-toggle i");

    // Sticky navbar & scroll-up button visibility
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }

        if (window.scrollY > 500) {
            scrollUpBtn.classList.add("show");
        } else {
            scrollUpBtn.classList.remove("show");
        }
    });

    // Scroll to top action
    scrollUpBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Mobile navigation toggle
    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("active");
        menuIcon.classList.toggle("fa-bars");
        menuIcon.classList.toggle("fa-times");
    });

    document.querySelectorAll(".navbar .menu li a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
            menuIcon.classList.add("fa-bars");
            menuIcon.classList.remove("fa-times");
        });
    });

    // Lightweight Typing Effect
    const roles = ["a Java Developer","an AI Engineer", "a Web Developer", "a Backend Engineer", "a Problem Solver"];

    function startTyping(selector) {
        const element = document.querySelector(selector);
        if (!element) return;

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeLoop() {
            const currentRole = roles[roleIndex];
            element.textContent = currentRole.substring(0, charIndex);

            let speed = isDeleting ? 55 : 100;

            if (!isDeleting && charIndex === currentRole.length) {
                speed = 1600;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 400;
            }

            charIndex += isDeleting ? -1 : 1;
            setTimeout(typeLoop, speed);
        }

        typeLoop();
    }

    startTyping(".typing");
    startTyping(".typing-2");

    // Contact form mailto handler (works out-of-the-box on GitHub Pages)
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("sender-name").value.trim();
            const email = document.getElementById("sender-email").value.trim();
            const subject = document.getElementById("sender-subject").value.trim();
            const message = document.getElementById("sender-message").value.trim();

            const mailtoBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
            window.location.href = `mailto:amitkumar.it271@gmail.com{encodeURIComponent(subject)}&body=${mailtoBody}`;
        });
    }
});
