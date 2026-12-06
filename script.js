document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Mobile hamburger menu toggle
    if (mobileMenuBtn && navLinks) {
        const closeMenu = () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        };

        mobileMenuBtn.addEventListener('click', e => {
            e.stopPropagation();
            const isOpen = navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active', isOpen);
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', e => {
            if (navLinks.classList.contains('active') && !navbar.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                     top: offsetPosition,
                     behavior: "smooth"
                });
            }
        });
    });

    // Fleet Slider Manual Glassmorphism Dots Logic
    const cards = document.querySelectorAll('.fleet-card');

    cards.forEach(card => {
        const images = card.querySelectorAll('.vehicle-slider img');
        const dots = card.querySelectorAll('.slider-dots .dot');
        
        if (images.length <= 1 || dots.length === 0) return;

        let touchStartX = 0;
        let touchEndX = 0;

        const sliderContainer = card.querySelector('.vehicle-slider');

        function showSlide(index) {
            images.forEach(img => img.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            images[index].classList.add('active');
            dots[index].classList.add('active');
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
            });
        });

        // Swipe Gestures for Mobile
        sliderContainer.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        sliderContainer.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50; 
            let activeIdx = Array.from(dots).findIndex(d => d.classList.contains('active'));
            if (activeIdx === -1) activeIdx = 0;

            if (touchEndX < touchStartX - swipeThreshold) {
                // Swiped left -> Next slide
                let nextIdx = (activeIdx + 1) % images.length;
                showSlide(nextIdx);
            }
            if (touchEndX > touchStartX + swipeThreshold) {
                // Swiped right -> Previous slide
                let prevIdx = (activeIdx - 1 + images.length) % images.length;
                showSlide(prevIdx);
            }
        }
    });

    // Cursor spotlight glow for Destination Category headers
    document.querySelectorAll('.destination-category summary').forEach(summary => {
        summary.addEventListener('mousemove', e => {
            const rect = summary.getBoundingClientRect();
            summary.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            summary.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        });
    });

    // Exclusive accordion for Destination Categories (auto-minimize previous category)
    const categoryDetails = document.querySelectorAll('.destination-category');
    categoryDetails.forEach(detail => {
        detail.addEventListener('toggle', () => {
            if (!detail.open) return;

            categoryDetails.forEach(other => {
                if (other !== detail && other.open) {
                    other.open = false;
                }
            });

            if (window.innerWidth <= 768) {
                requestAnimationFrame(() => {
                    const summary = detail.querySelector('summary');
                    if (!summary) return;
                    const rect = summary.getBoundingClientRect();
                    const navHeight = navbar ? navbar.offsetHeight + 12 : 84;
                    if (rect.top < navHeight || rect.top > window.innerHeight * 0.75) {
                        window.scrollTo({
                            top: window.pageYOffset + rect.top - navHeight,
                            behavior: 'smooth'
                        });
                    }
                });
            }
        });
    });

    // Touch / tap photo zoom on Destination Cards for mobile view
    const destinationCards = document.querySelectorAll('.destination-card');
    destinationCards.forEach(card => {
        card.addEventListener('click', e => {
            if (window.innerWidth > 992 && e.pointerType !== 'touch') return;
            const wasZoomed = card.classList.contains('photo-zoom');
            destinationCards.forEach(c => c.classList.remove('photo-zoom'));
            if (!wasZoomed) {
                card.classList.add('photo-zoom');
            }
        });
    });

    document.addEventListener('click', e => {
        if (!e.target.closest('.destination-card')) {
            destinationCards.forEach(c => c.classList.remove('photo-zoom'));
        }
    });
});
