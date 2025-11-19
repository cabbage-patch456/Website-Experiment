document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.skew-card');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = getComputedStyle(entry.target).transform + ' translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        // Add a slight delay for staggered effect
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
});
