document.addEventListener("DOMContentLoaded", () => {
    // Intersection Observer to trigger slide animations
    const slides = document.querySelectorAll('.slide');

    const observerOptions = {
        root: document.querySelector('.presentation-container'), // the scroll container
        rootMargin: '0px',
        threshold: 0.5 // trigger when 50% of the slide is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                // Optional: remove class when out of view so animations repeat on scroll back
                // For presentations, usually we keep them visible once they appeared, 
                // but removing it gives a fresh feel every time you scroll back.
                entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    slides.forEach(slide => {
        observer.observe(slide);
    });
});
