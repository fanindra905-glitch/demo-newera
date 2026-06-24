document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       1. ANIMATED LOADING SCREEN
       ========================================================================== */
    const loadingScreen = document.getElementById('loading-screen');
    window.addEventListener('load', () => {
        // Leave loading screen visible slightly longer for standard premium feel
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');
        }, 1200);
    });

    // Fallback in case load event takes too long
    setTimeout(() => {
        if (!loadingScreen.classList.contains('fade-out')) {
            loadingScreen.classList.add('fade-out');
        }
    }, 4000);


    /* ==========================================================================
       2. LIGHT/DARK THEME TOGGLE
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
    } else {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
        }
    });


    /* ==========================================================================
       3. STICKY HEADER & MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const header = document.getElementById('main-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
    const menuOpenIcon = mobileMenuBtn.querySelector('.menu-open');
    const menuCloseIcon = mobileMenuBtn.querySelector('.menu-close');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    // Sticky header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // Mobile drawer toggle
    function toggleMobileDrawer() {
        mobileNavDrawer.classList.toggle('active');
        menuOpenIcon.classList.toggle('hidden');
        menuCloseIcon.classList.toggle('hidden');
        
        // Adjust display styles
        if (menuCloseIcon.classList.contains('hidden')) {
            menuCloseIcon.style.display = 'none';
            menuOpenIcon.style.display = 'block';
        } else {
            menuCloseIcon.style.display = 'block';
            menuOpenIcon.style.display = 'none';
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileDrawer);

    // Close mobile drawer when clicking navigation links
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNavDrawer.classList.contains('active')) {
                toggleMobileDrawer();
            }
        });
    });


    /* ==========================================================================
       4. SCROLL INTERSECTION OBSERVER (Fade-ins & Nav Highlight)
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    // Reveal elements on scroll
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Animates once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    scrollRevealElements.forEach(el => revealObserver.observe(el));

    // Active Navigation highlights on scroll
    const navObserverOptions = {
        threshold: 0.5,
        rootMargin: '-80px 0px -40% 0px'
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));


    /* ==========================================================================
       5. HERO FLOATING ELEMENTS MOUSE PARALLAX
       ========================================================================== */
    const heroSection = document.getElementById('home');
    const floatingElements = document.querySelectorAll('.floating-element');

    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const width = window.innerWidth;
            const height = window.innerHeight;
            
            // Normalize offsets to -0.5 to 0.5 range
            const moveX = (clientX / width) - 0.5;
            const moveY = (clientY / height) - 0.5;

            floatingElements.forEach((el, index) => {
                // Different speed based on element index for organic depth
                const depthFactor = (index % 3 + 1) * 20; 
                const x = moveX * depthFactor;
                const y = moveY * depthFactor;
                el.style.transform = `translate(${x}px, ${y - 10}px) rotate(${moveX * depthFactor * 0.5}deg)`;
            });
        });

        // Reset transforms when mouse leaves hero area
        heroSection.addEventListener('mouseleave', () => {
            floatingElements.forEach(el => {
                el.style.transform = '';
            });
        });
    }


    /* ==========================================================================
       6. STATISTICS COUNTER ANIMATION
       ========================================================================== */
    const statsSection = document.getElementById('stats-counter');
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    function startCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds
            const stepTime = 30;
            const steps = Math.ceil(duration / stepTime);
            const increment = target / steps;
            let current = 0;
            let step = 0;

            const timer = setInterval(() => {
                current += increment;
                step++;
                if (step >= steps) {
                    stat.textContent = target + (target === 15 && stat.parentNode.querySelector('.stat-label').textContent.includes('Ratio') ? '' : '+');
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + '+';
                }
            }, stepTime);
        });
    }

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            const [entry] = entries;
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                startCounters();
                statsObserver.unobserve(statsSection);
            }
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }


    /* ==========================================================================
       7. CURRICULUM TABS IN ACADEMICS
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Toggle button focus state
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Swap visible curriculum sheets
            tabPanes.forEach(pane => {
                if (pane.getAttribute('id') === targetTab) {
                    pane.classList.add('active');
                } else {
                    pane.classList.remove('active');
                }
            });
        });
    });


    /* ==========================================================================
       8. GALLERY MASONRY FILTERING & LIGHTBOX
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-arrow.prev');
    const lightboxNext = document.querySelector('.lightbox-arrow.next');

    let activeGalleryIndices = [];
    let currentLightboxIndex = 0;

    // Filter logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
            updateActiveGalleryIndices();
        });
    });

    // Track visible items in gallery for correct Next/Prev index sequencing
    function updateActiveGalleryIndices() {
        activeGalleryIndices = [];
        galleryItems.forEach((item, index) => {
            if (!item.classList.contains('hide')) {
                activeGalleryIndices.push(index);
            }
        });
    }
    updateActiveGalleryIndices();

    // Lightbox modal trigger
    galleryItems.forEach((item, index) => {
        const trigger = item.querySelector('.lightbox-trigger');
        const showLightbox = () => {
            currentLightboxIndex = activeGalleryIndices.indexOf(index);
            openLightbox(index);
        };
        
        // Open on image click or search zoom icon click
        item.querySelector('img').addEventListener('click', showLightbox);
        if (trigger) {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation(); // Avoid duplicate calls
                showLightbox();
            });
        }
    });

    function openLightbox(itemIndex) {
        const item = galleryItems[itemIndex];
        const imgSrc = item.querySelector('img').src;
        const imgAlt = item.querySelector('img').alt;
        const caption = item.querySelector('.gallery-overlay h4').textContent;

        lightboxImg.src = imgSrc;
        lightboxImg.alt = imgAlt;
        lightboxCaption.textContent = caption;

        lightboxModal.classList.add('active');
        body.style.overflow = 'hidden'; // Stop page scrolls behind modal
    }

    function closeLightbox() {
        lightboxModal.classList.remove('active');
        body.style.overflow = '';
    }

    function showNextImage() {
        if (activeGalleryIndices.length === 0) return;
        currentLightboxIndex = (currentLightboxIndex + 1) % activeGalleryIndices.length;
        const targetIndex = activeGalleryIndices[currentLightboxIndex];
        openLightbox(targetIndex);
    }

    function showPrevImage() {
        if (activeGalleryIndices.length === 0) return;
        currentLightboxIndex = (currentLightboxIndex - 1 + activeGalleryIndices.length) % activeGalleryIndices.length;
        const targetIndex = activeGalleryIndices[currentLightboxIndex];
        openLightbox(targetIndex);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Close lightbox on click outside the image
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.classList.contains('lightbox-content-wrapper')) {
            closeLightbox();
        }
    });

    // Keyboard controls for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'ArrowLeft') showPrevImage();
    });


    /* ==========================================================================
       9. TESTIMONIALS SLIDER
       ========================================================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startSlideInterval() {
        slideTimer = setInterval(nextSlide, 5000); // Slider rotates every 5s
    }

    function stopSlideInterval() {
        clearInterval(slideTimer);
    }

    // Set dot indicators trigger actions
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'), 10);
            showSlide(index);
            stopSlideInterval();
            startSlideInterval(); // Reset timer after manual intervention
        });
    });

    // Pause sliding on card mouse hover
    const testimonialsContainer = document.querySelector('.testimonials-slider-container');
    if (testimonialsContainer) {
        testimonialsContainer.addEventListener('mouseenter', stopSlideInterval);
        testimonialsContainer.addEventListener('mouseleave', startSlideInterval);
    }

    // Init slider
    startSlideInterval();


    /* ==========================================================================
       10. ADMISSIONS INQUIRY FORM VALIDATION
       ========================================================================== */
    const form = document.getElementById('admissions-form');
    const successPopup = document.getElementById('form-success-popup');
    const confirmedPhoneSpan = document.getElementById('confirmed-phone');
    const successCloseBtn = document.getElementById('success-close-btn');

    // Input elements
    const inputs = {
        parentName: document.getElementById('parent-name'),
        studentName: document.getElementById('student-name'),
        grade: document.getElementById('grade-applied'),
        phone: document.getElementById('phone'),
        email: document.getElementById('email')
    };

    function validateField(input, validationFn, errorSpanId) {
        const value = input.value.trim();
        const isValid = validationFn(value);
        const group = input.closest('.form-group');

        if (!isValid) {
            group.classList.add('invalid');
        } else {
            group.classList.remove('invalid');
        }
        return isValid;
    }

    // Validation helper rules
    const rules = {
        required: value => value.length > 0,
        phone: value => /^[0-9]{10}$/.test(value),
        email: value => value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    };

    // Attach real-time keyup validation triggers
    inputs.parentName.addEventListener('input', () => validateField(inputs.parentName, rules.required));
    inputs.studentName.addEventListener('input', () => validateField(inputs.studentName, rules.required));
    inputs.grade.addEventListener('change', () => validateField(inputs.grade, rules.required));
    inputs.phone.addEventListener('input', () => validateField(inputs.phone, rules.phone));
    inputs.email.addEventListener('input', () => validateField(inputs.email, rules.email));

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Perform final check before submit
        const isParentValid = validateField(inputs.parentName, rules.required);
        const isStudentValid = validateField(inputs.studentName, rules.required);
        const isGradeValid = validateField(inputs.grade, rules.required);
        const isPhoneValid = validateField(inputs.phone, rules.phone);
        const isEmailValid = validateField(inputs.email, rules.email);

        if (isParentValid && isStudentValid && isGradeValid && isPhoneValid && isEmailValid) {
            // Success response
            confirmedPhoneSpan.textContent = inputs.phone.value;
            successPopup.classList.remove('hidden');
            form.reset();
        }
    });

    successCloseBtn.addEventListener('click', () => {
        successPopup.classList.add('hidden');
    });


    /* ==========================================================================
       11. BACK TO TOP SCROLL
       ========================================================================== */
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
