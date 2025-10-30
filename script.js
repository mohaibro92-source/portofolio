document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
            }
        });
    });

    // 2. Fade-in on Scroll Animation
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };
    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 3. Quote Carousel
    const quotes = document.querySelectorAll('.quote-carousel .quote');
    let currentQuoteIndex = 0;
    
    function showNextQuote() {
        quotes[currentQuoteIndex].classList.remove('active');
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        quotes[currentQuoteIndex].classList.add('active');
    }
    
    setInterval(showNextQuote, 5000); // Change quote every 5 seconds

    // 4. Gallery Lightbox
    const galleryItems = document.querySelectorAll('.gallery-item'); // This now includes achievement cards
    const lightbox = document.getElementById('lightbox');
    const lightboxContentWrapper = document.getElementById('lightbox-content-wrapper');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const type = item.getAttribute('data-type');
            const src = item.getAttribute('data-src');
            
            lightboxContentWrapper.innerHTML = ''; // Clear previous content

            if (type === 'image') {
                const img = document.createElement('img');
                img.src = src;
                img.classList.add('lightbox-content');
                lightboxContentWrapper.appendChild(img);
            } else if (type === 'video') {
                const iframe = document.createElement('iframe');
                iframe.src = src;
                iframe.setAttribute('frameborder', '0');
                iframe.setAttribute('allow', 'autoplay; encrypted-media');
                iframe.setAttribute('allowfullscreen', '');
                iframe.style.width = '90vw';
                iframe.style.height = '50.625vw'; // 16:9 aspect ratio
                iframe.style.maxWidth = '1280px';
                iframe.style.maxHeight = '720px';
                lightboxContentWrapper.appendChild(iframe);
            }
            
            lightbox.style.display = 'flex';
        });
    });

    function closeLightbox() {
        lightbox.style.display = 'none';
        lightboxContentWrapper.innerHTML = ''; // Stop video playback
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
});