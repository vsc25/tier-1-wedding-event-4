/* ========================================
   MAIN.JS
   Parallax, Scroll-to-Top, Pill Nav, Smooth Scroll
   ======================================== */

(function() {
    'use strict';

    // ========================================
    // PARALLAX EFFECT
    // ========================================
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.hero-parallax, .cta-parallax');

        if (parallaxElements.length === 0) return;

        let ticking = false;

        function updateParallax() {
            parallaxElements.forEach(el => {
                const rect = el.parentElement.getBoundingClientRect();

                // Only apply parallax when element is in viewport
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    // Center-relative offset — works for hero AND any mid-page section.
                    // Clamped to ≤ 0: a positive value would push the background div
                    // DOWN, leaving a visible gap at the top of inner-page heroes.
                    const sectionMid  = rect.top + rect.height / 2;
                    const viewportMid = window.innerHeight / 2;
                    const offset      = Math.min(0, (viewportMid - sectionMid) * 0.3);
                    el.style.transform = 'translateY(' + offset + 'px)';
                }
            });

            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });

        // Initial call
        updateParallax();
    }

    // ========================================
    // SCROLL TO TOP BUTTON
    // ========================================
    function initScrollTop() {
        const scrollTopBtn = document.getElementById('scrollTop');
        if (!scrollTopBtn) return;

        let ticking = false;

        function toggleScrollTop() {
            const scrollY = window.scrollY || window.pageYOffset;

            if (scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }

            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(toggleScrollTop);
                ticking = true;
            }
        }, { passive: true });
    }

    // Global scroll to top function
    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // ========================================
    // PILL NAVBAR SCROLL LIFT
    // ========================================
    function initPillNav() {
        const pillNav = document.getElementById('pillNav');
        if (!pillNav) return;

        let ticking = false;

        function handleScroll() {
            const scrollY = window.scrollY || window.pageYOffset;

            if (scrollY > 80) {
                pillNav.classList.add('scrolled');
            } else {
                pillNav.classList.remove('scrolled');
            }

            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(handleScroll);
                ticking = true;
            }
        }, { passive: true });

        // Mobile toggle
        const pillToggle = document.getElementById('pillToggle');
        const pillMenu = document.getElementById('pillMenu');

        if (pillToggle && pillMenu) {
            pillToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                const isOpen = pillMenu.classList.toggle('open');
                pillToggle.setAttribute('aria-expanded', isOpen);
            });

            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!pillNav.contains(e.target) && pillMenu.classList.contains('open')) {
                    pillMenu.classList.remove('open');
                    pillToggle.setAttribute('aria-expanded', 'false');
                }
            });

            // Close menu on link click
            const pillLinks = pillMenu.querySelectorAll('.pill-link');
            pillLinks.forEach(function(link) {
                link.addEventListener('click', function() {
                    pillMenu.classList.remove('open');
                    pillToggle.setAttribute('aria-expanded', 'false');
                });
            });
        }
    }

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ========================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale');

        if (animatedElements.length === 0 || !('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(function(el) {
            observer.observe(el);
        });
    }

    // ========================================
    // LAZY LOAD IMAGES
    // ========================================
    function initLazyLoad() {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');

        if ('loading' in HTMLImageElement.prototype) {
            // Browser supports native lazy loading
            lazyImages.forEach(function(img) {
                img.src = img.dataset.src || img.src;
            });
        } else {
            // Fallback for older browsers
            if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver(function(entries) {
                    entries.forEach(function(entry) {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            img.src = img.dataset.src || img.src;
                            img.removeAttribute('data-src');
                            imageObserver.unobserve(img);
                        }
                    });
                });

                lazyImages.forEach(function(img) {
                    imageObserver.observe(img);
                });
            }
        }
    }

    // ========================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ========================================
    function initActiveNav() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.pill-link');

        navLinks.forEach(function(link) {
            const linkPath = link.getAttribute('href');
            if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            } else {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
            }
        });
    }

    // ========================================
    // HONEYPOT FIELD PROTECTION
    // ========================================
    function initHoneypot() {
        const honeypot = document.getElementById('website');
        if (honeypot) {
            // Set a timestamp when page loads
            window.pageLoadTime = Date.now();
        }
    }

    // ========================================
    // PERFORMANCE: DEBOUNCE/THROTTLE HELPERS
    // ========================================
    window.debounce = function(func, wait) {
        let timeout;
        return function executedFunction() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                func.apply(context, args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    window.throttle = function(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    };

    // ========================================
    // INITIALIZE ALL
    // ========================================
    function init() {
        initParallax();
        initScrollTop();
        initPillNav();
        initSmoothScroll();
        initScrollAnimations();
        initLazyLoad();
        initActiveNav();
        initHoneypot();

        // Add page transition class
        document.body.classList.add('page-transition');
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
