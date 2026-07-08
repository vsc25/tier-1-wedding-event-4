/* ========================================
   GALLERY.JS
   Gallery filter & Lightbox2 initialization
   ======================================== */

(function() {
    'use strict';

    // ========================================
    // GALLERY FILTER
    // ========================================
    function initGalleryFilter() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        if (filterBtns.length === 0 || galleryItems.length === 0) return;

        filterBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');

                // Update active button
                filterBtns.forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                // Filter items
                galleryItems.forEach(function(item) {
                    const category = item.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        item.classList.remove('hidden');

                        // Animate in
                        setTimeout(function() {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.9)';

                        setTimeout(function() {
                            item.style.display = 'none';
                            item.classList.add('hidden');
                        }, 300);
                    }
                });
            });
        });
    }

    // ========================================
    // LIGHTBOX2 INITIALIZATION
    // ========================================
    function initLightbox() {
        if (typeof lightbox !== 'undefined') {
            lightbox.option({
                'resizeDuration': 300,
                'wrapAround': true,
                'albumLabel': 'Image %1 of %2',
                'fadeDuration': 300,
                'imageFadeDuration': 300,
                'disableScrolling': true
            });
        }
    }

    // ========================================
    // LAZY LOAD GALLERY IMAGES
    // ========================================
    function initGalleryLazyLoad() {
        const galleryImages = document.querySelectorAll('.gallery-item img');

        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;

                        // If using data-src
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }

                        img.style.opacity = '1';
                        imageObserver.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px'
            });

            galleryImages.forEach(function(img) {
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                imageObserver.observe(img);
            });
        }
    }

    // ========================================
    // INITIALIZE
    // ========================================
    function init() {
        initGalleryFilter();
        initLightbox();
        initGalleryLazyLoad();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
