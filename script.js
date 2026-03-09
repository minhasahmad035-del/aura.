document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // Simple toggle for demonstration
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#070707';
                navLinks.style.padding = '20px';
                navLinks.style.borderBottom = '1px solid #222';
            }
        });
    }

    // GSAP Animations
    if (typeof gsap !== 'undefined') {
        const tl = gsap.timeline();

        // Hero Animation
        tl.fromTo('.hero-badge',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.2 }
        )
            .fromTo('.hero-content h1',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                '-=0.4'
            )
            .fromTo('.hero-content p',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
                '-=0.4'
            )
            .fromTo('.hero-content .btn',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: 'power2.out' },
                '-=0.4'
            );

        // Simple scroll animation for product cards
        const productCards = document.querySelectorAll('.product-card');

        const animateCards = () => {
            productCards.forEach((card, index) => {
                const cardTop = card.getBoundingClientRect().top;
                if (cardTop < window.innerHeight * 0.85) {
                    if (!card.classList.contains('animated')) {
                        gsap.fromTo(card,
                            { opacity: 0, y: 50 },
                            { opacity: 1, y: 0, duration: 0.6, delay: 0.1, ease: 'power2.out' }
                        );
                        card.classList.add('animated');
                    }
                }
            });
        };

        window.addEventListener('scroll', animateCards);
        animateCards(); // Initial check
    }
});
