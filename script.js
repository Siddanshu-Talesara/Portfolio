
'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 01. MOBILE NAVIGATION
    // ==========================================

    const menuIcon = document.getElementById('menuIcon');
    const navLinks = document.getElementById('navLinks');

    function closeMenu() {

        if (!menuIcon || !navLinks) return;

        navLinks.classList.remove('active');
        menuIcon.setAttribute('aria-expanded', 'false');

        const icon = menuIcon.querySelector('i');

        if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    }

    if (menuIcon && navLinks) {

        menuIcon.addEventListener('click', () => {

            const isOpen = navLinks.classList.toggle('active');

            menuIcon.setAttribute(
                'aria-expanded',
                String(isOpen)
            );

            const icon = menuIcon.querySelector('i');

            if (icon) {
                icon.classList.toggle('fa-bars', !isOpen);
                icon.classList.toggle('fa-xmark', isOpen);
            }
        });

        navLinks.querySelectorAll('a').forEach(link => {

            link.addEventListener('click', closeMenu);

        });

        // Close menu when clicking outside navigation

        document.addEventListener('click', event => {

            if (
                !menuIcon.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                closeMenu();
            }
        });

        // Close menu using Escape key

        document.addEventListener('keydown', event => {

            if (event.key === 'Escape') {
                closeMenu();
            }
        });

        // Reset menu when switching to desktop

        window.addEventListener('resize', () => {

            if (window.innerWidth > 980) {
                closeMenu();
            }
        });
    }


    // ==========================================
    // 02. REDUCED MOTION PREFERENCE
    // ==========================================

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;


    // ==========================================
    // 03. PROFESSIONAL TYPING ANIMATION
    // ==========================================

    const typingText = document.getElementById('typingText');

    const words = [

        'Unity Game Development',

        'Gameplay Programming',

        'Technical Leadership',

        'Mobile Game Development',

        'Multiplayer & Networking',

        'AR / VR / Mixed Reality',

        'IoT & Sensor Integration',

        'Cross-Platform Development',

        'Game Architecture & Optimization',

        'Skillz SDK & Competitive Gaming',

        'AI Model Integration',

        'Python & Machine Learning',

        'Roblox Studio & Luau Learning'

    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typingSpeed = 65;
    const deletingSpeed = 35;
    const wordHoldTime = 1800;
    const nextWordDelay = 300;

    function typeEffect() {

        if (!typingText) return;

        const currentWord = words[wordIndex];

        if (deleting) {

            charIndex--;

        } else {

            charIndex++;

        }

        typingText.textContent = currentWord.substring(
            0,
            charIndex
        );

        let speed = deleting
            ? deletingSpeed
            : typingSpeed;

        // Complete word

        if (!deleting && charIndex === currentWord.length) {

            deleting = true;

            speed = wordHoldTime;

        }

        // Complete deletion

        else if (deleting && charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            speed = nextWordDelay;

        }

        setTimeout(typeEffect, speed);
    }

    if (typingText) {

        if (reducedMotion) {

            typingText.textContent = words[0];

        } else {

            typingText.textContent = '';

            typeEffect();

        }
    }


    // ==========================================
    // 04. PROJECT FILTERING AND LIVE SEARCH
    // ==========================================

    const filterButtons = Array.from(
        document.querySelectorAll('.filter-btn')
    );

    const projectCards = Array.from(
        document.querySelectorAll('.project-card')
    );

    const projectSearch = document.getElementById(
        'projectSearch'
    );

    const projectCount = document.getElementById(
        'projectCount'
    );

    const emptyState = document.getElementById(
        'emptyState'
    );

    let selectedFilter = 'all';


    function updateProjects() {

        const searchQuery = projectSearch
            ? projectSearch.value.trim().toLowerCase()
            : '';

        let visibleCount = 0;

        projectCards.forEach(card => {

            // Support multiple project categories

            const categories = (
                card.dataset.category || ''
            )
                .toLowerCase()
                .split(/\s+/)
                .filter(Boolean);

            const projectContent = (
                card.textContent +
                ' ' +
                categories.join(' ')
            ).toLowerCase();

            // Check selected filter

            const matchesFilter =

                selectedFilter === 'all' ||

                categories.includes(selectedFilter);

            // Support multiple search words

            const searchWords = searchQuery
                .split(/\s+/)
                .filter(Boolean);

            const matchesSearch = searchWords.every(word =>

                projectContent.includes(word)

            );

            const isVisible =

                matchesFilter && matchesSearch;

            card.hidden = !isVisible;

            // Also support CSS-based filtering

            card.classList.toggle(
                'hidden',
                !isVisible
            );

            if (isVisible) {

                visibleCount++;

            }

        });


        // Update project counter

        if (projectCount) {

            projectCount.textContent =

                `Showing ${visibleCount} of ${projectCards.length} projects`;

        }


        // Show empty message if no projects match

        if (emptyState) {

            emptyState.hidden = visibleCount !== 0;

        }

    }


    // ==========================================
    // 05. PROJECT FILTER BUTTON EVENTS
    // ==========================================

    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            selectedFilter = (
                button.dataset.filter || 'all'
            ).toLowerCase();

            filterButtons.forEach(btn => {

                const isActive = btn === button;

                btn.classList.toggle(
                    'active',
                    isActive
                );

                btn.setAttribute(
                    'aria-pressed',
                    String(isActive)
                );

            });

            updateProjects();

        });

    });


    // ==========================================
    // 06. LIVE PROJECT SEARCH
    // ==========================================

    if (projectSearch) {

        projectSearch.addEventListener(

            'input',

            updateProjects

        );

        // Clear search using Escape key

        projectSearch.addEventListener('keydown', event => {

            if (event.key === 'Escape') {

                projectSearch.value = '';

                updateProjects();

            }

        });

    }

    // Initialize projects on page load

    updateProjects();


    // ==========================================
    // 07. AUTOMATIC PROJECT STATISTICS
    // ==========================================

    const metricElements = document.querySelectorAll(
        '.metrics > div'
    );

    metricElements.forEach(metric => {

        const label = metric.querySelector('span');
        const value = metric.querySelector('strong');

        if (!label || !value) return;

        const labelText = label.textContent.toLowerCase();

        if (labelText.includes('project')) {

            value.textContent = projectCards.length;

        }

    });


    // ==========================================
    // 08. IMAGE LOADING AND FALLBACK SYSTEM
    // ==========================================

    function enableImage(img, fallback = null) {

        if (!img) return;

        function showImage() {

            if (img.naturalWidth > 0) {

                img.hidden = false;

                if (fallback) {

                    fallback.hidden = true;

                }

            } else {

                showFallback();

            }

        }


        function showFallback() {

            img.hidden = true;

            if (fallback) {

                fallback.hidden = false;

            }

        }

        img.addEventListener(
            'load',
            showImage
        );

        img.addEventListener(
            'error',
            showFallback
        );

        // Handle cached images and previously failed images

        if (img.complete) {

            showImage();

        }

    }


    // ==========================================
    // 09. PROFILE PHOTO
    // ==========================================

    const profilePhoto = document.getElementById(
        'profilePhoto'
    );

    const photoFallback = document.getElementById(
        'photoFallback'
    );

    enableImage(
        profilePhoto,
        photoFallback
    );


    // ==========================================
    // 10. PROJECT IMAGE FALLBACKS
    // ==========================================

    const projectImages = document.querySelectorAll(
        '.art img'
    );

    projectImages.forEach(img => {

        const artContainer = img.closest('.art');

        const fallbackIcon = artContainer
            ? artContainer.querySelector('i')
            : null;

        enableImage(
            img,
            fallbackIcon
        );

    });


    // ==========================================
    // 11. SCROLL REVEAL ANIMATION
    // ==========================================

    const revealElements = document.querySelectorAll(

        '.section-head, ' +

        '.skill, ' +

        '.timeline article, ' +

        '.about-grid'

    );

    if (
        'IntersectionObserver' in window &&
        !reducedMotion
    ) {

        const revealObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            'active'
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.08
            }

        );

        revealElements.forEach(element => {

            element.classList.add(
                'will-reveal'
            );

            revealObserver.observe(
                element
            );

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add('active');

        });

    }


    // ==========================================
    // 12. ACTIVE NAVIGATION ON SCROLL
    // ==========================================

    const sections = Array.from(
        document.querySelectorAll('main section[id]')
    );

    const navigationLinks = Array.from(
        document.querySelectorAll('#navLinks a')
    );

    function updateActiveNavigation() {

        const header = document.querySelector('header');

        const offset = header
            ? header.offsetHeight + 80
            : 150;

        let currentSection = 'home';

        sections.forEach(section => {

            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= offset) {

                currentSection = section.id;

            }

        });

        navigationLinks.forEach(link => {

            const isActive =

                link.getAttribute('href') === `#${currentSection}`;

            link.classList.toggle(

                'active',

                isActive

            );

            if (isActive) {

                link.setAttribute(
                    'aria-current',
                    'location'
                );

            } else {

                link.removeAttribute(
                    'aria-current'
                );

            }

        });

    }

    let scrollTicking = false;

    window.addEventListener('scroll', () => {

        if (!scrollTicking) {

            window.requestAnimationFrame(() => {

                updateActiveNavigation();

                scrollTicking = false;

            });

            scrollTicking = true;

        }

    }, { passive: true });

    updateActiveNavigation();


    // ==========================================
    // 13. EXTERNAL LINK SECURITY
    // ==========================================

    document.querySelectorAll(
        'a[target="_blank"]'
    ).forEach(link => {

        link.relList.add(
            'noopener',
            'noreferrer'
        );

    });


    // ==========================================
    // 14. AUTOMATIC COPYRIGHT YEAR
    // ==========================================

    const footerCopyright = document.querySelector(
        'footer > span'
    );

    if (footerCopyright) {

        const currentYear = new Date().getFullYear();

        footerCopyright.textContent =

            `© ${currentYear} Siddanshu Talesara | Unity Game Developer`;

    }


    // ==========================================
    // 15. INITIALIZATION LOG
    // ==========================================

    console.info(
        'Portfolio initialized successfully.'
    );

    console.info(
        `Total Projects: ${projectCards.length}`
    );

});
