(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
        return;
    }

    const selector = [
        ".school-hero .hero-copy",
        ".school-hero .hero-image",
        ".school-hero .hero-badge",
        ".section-heading",
        ".program-card",
        ".welcome-image",
        ".welcome-section .col-lg-6",
        ".about-hero-copy",
        ".about-emblem",
        ".about-story-grid > *",
        ".about-values-heading",
        ".about-value-card",
        ".about-contact-inner",
        ".services-hero-copy",
        ".services-preview",
        ".services-section-heading",
        ".services-subject-card",
        ".services-team-card",
        ".services-contact-inner",
        ".contact-intro",
        ".contact-form-card",
        ".contact-details-card",
        ".contact-faq-heading",
        ".contact-faq-item",
        ".admission-intro",
        ".admission-form-card",
        ".admission-support",
        ".footer-cta",
        ".footer-main > div"
    ].join(", ");

    const elements = document.querySelectorAll(selector);
    if (!elements.length) {
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                currentObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -24px 0px"
    });

    elements.forEach(element => {
        const siblings = Array.from(element.parentElement.children)
            .filter(sibling => sibling.matches(selector));
        const delay = Math.min(Math.max(siblings.indexOf(element), 0) * 90, 360);

        element.classList.add("reveal-on-scroll");
        element.style.setProperty("--reveal-delay", `${delay}ms`);
        observer.observe(element);
    });

    document.documentElement.classList.add("motion-ready");
})();
