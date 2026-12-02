
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const header = document.querySelector(".header");
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    // Cabeçalho ao rolar a página
    let scrollPending = false;

    const updateHeader = () => {
        if (!header) return;

        const shouldBeScrolled = window.scrollY > 30;
        const isScrolled = header.classList.contains("scrolled");

        if (shouldBeScrolled !== isScrolled) {
            header.classList.toggle("scrolled", shouldBeScrolled);
        }
    };

    const handleScroll = () => {
        if (scrollPending) return;

        scrollPending = true;

        requestAnimationFrame(() => {
            updateHeader();
            scrollPending = false;
        });
    };

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    updateHeader();

    // Menu mobile
    const closeMenu = () => {
        if (!nav || !menuToggle) return;

        nav.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    };

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        // Fecha o menu ao clicar em um link
        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        // Fecha o menu ao apertar ESC
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }

    // Animação suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });
        });
    });
});
