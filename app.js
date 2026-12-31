/**
 * NARENDRA SINGH WEBSITE
 * HOMEPAGE INTERACTIVE LOGIC
 *
 * 1. Hamburger Navigation
 * 2. Smooth Scrolling
 * 3. Dark Mode
 * 4. Skills Progress Animation
 * 5. Electrical Engineering Hub Navigation
 * 6. Control Panel Design Redirection
 * 7. VFD Calculator Redirection
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. SELECT HTML ELEMENTS
    // ==========================================

    const hamburger =
        document.getElementById('hamburger-lines') ||
        document.getElementById('menu');

    const navList =
        document.getElementById('nav-list') ||
        document.getElementById('nav');

    const darkModeToggle =
        document.getElementById('dark-mode-toggle') ||
        document.getElementById('theme');

    const progressBar =
        document.querySelectorAll('.skills-progress > div');

    const scrollLinks =
        document.querySelectorAll('.scroll-links');


    // ==========================================
    // 2. HAMBURGER MENU NAVIGATION
    // ==========================================

    if (hamburger && navList) {

        const menuClass =
            navList.id === 'nav' ? 'open' : 'active';

        function closeMenu() {

            hamburger.classList.remove('active');

            navList.classList.remove(menuClass);

            hamburger.setAttribute(
                'aria-expanded',
                'false'
            );

        }

        // Open and close menu

        hamburger.onclick = (event) => {

            event.stopPropagation();

            hamburger.classList.toggle('active');

            navList.classList.toggle(menuClass);

            hamburger.setAttribute(
                'aria-expanded',
                String(navList.classList.contains(menuClass))
            );

        };

        // Close menu after clicking any navigation link

        navList.querySelectorAll('a').forEach(link => {

            link.addEventListener('click', () => {

                closeMenu();

            });

        });

        // Close menu when clicking outside

        document.addEventListener('click', (event) => {

            if (
                !navList.contains(event.target) &&
                !hamburger.contains(event.target)
            ) {

                closeMenu();

            }

        });

        // Close menu using Escape key

        document.addEventListener('keydown', (event) => {

            if (
                event.key === 'Escape' &&
                navList.classList.contains(menuClass)
            ) {

                closeMenu();

                hamburger.focus();

            }

        });

    }


    // ==========================================
    // 3. SMOOTH SCROLLING
    // ==========================================

    scrollLinks.forEach(link => {

        link.addEventListener('click', (event) => {

            const href =
                event.currentTarget.getAttribute('href');

            // Allow normal page redirection

            if (!href || !href.startsWith('#')) {

                return;

            }

            const id = href.slice(1);

            const element = document.getElementById(id);

            if (element) {

                event.preventDefault();

                const header =
                    document.querySelector('header');

                const headerHeight =
                    header && getComputedStyle(header).position === 'sticky'
                        ? header.offsetHeight
                        : 60;

                const targetPosition =
                    element.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight;

                window.scrollTo({

                    top: targetPosition,

                    behavior: 'smooth'

                });

            }

        });

    });


    // ==========================================
    // 4. DARK MODE AND LIGHT MODE
    // ==========================================

    if (darkModeToggle) {

        function applyTheme(theme) {

            const isDarkMode = theme === 'dark';

            // Updated homepage theme

            if (darkModeToggle.id === 'theme') {

                document.body.classList.toggle(
                    'dark',
                    isDarkMode
                );

                darkModeToggle.textContent =
                    isDarkMode ? '☀' : '☾';

            }

            // Original homepage theme

            else {

                document.body.classList.toggle(
                    'dark-mode',
                    isDarkMode
                );

                document.body.classList.toggle(
                    'light-mode',
                    !isDarkMode
                );

                darkModeToggle.innerHTML = isDarkMode

                    ? '<i class="fas fa-sun"></i>'

                    : '<i class="fas fa-moon"></i>';

            }

            darkModeToggle.setAttribute(
                'aria-pressed',
                String(isDarkMode)
            );

        }


        // Load previously saved theme

        let savedTheme = 'light';

        try {

            savedTheme =
                localStorage.getItem('theme') || 'light';

        } catch (error) {

            console.warn('Theme storage unavailable.');

        }

        applyTheme(savedTheme);


        // Toggle dark and light mode

        darkModeToggle.onclick = () => {

            const isDarkMode =

                document.body.classList.contains('dark-mode') ||

                document.body.classList.contains('dark');

            const newTheme =
                isDarkMode ? 'light' : 'dark';

            applyTheme(newTheme);

            try {

                localStorage.setItem('theme', newTheme);

            } catch (error) {

                console.warn('Unable to save theme.');

            }

        };

    }


    // ==========================================
    // 5. SKILLS PROGRESS BAR ANIMATION
    // ==========================================

    if (progressBar.length > 0) {

        function initialBar(bar) {

            bar.setAttribute('data-visited', 'false');

            bar.style.width = '0%';

        }


        // Initialize all progress bars

        progressBar.forEach(bar => {

            initialBar(bar);

        });


        // Animate individual progress bar

        function singleBar(bar) {

            const skillLevel = parseInt(
                bar.getAttribute('data-skill_level'),
                10
            );

            if (Number.isNaN(skillLevel)) {

                return;

            }

            const targetLevel =
                Math.max(0, Math.min(100, skillLevel));

            bar.style.transition = 'width 1.2s ease-in-out';

            bar.style.width = targetLevel + '%';

        }


        // Check progress bar visibility

        function checkScroll() {

            progressBar.forEach(bar => {

                const coordinates =
                    bar.getBoundingClientRect();

                const isVisible =

                    coordinates.top < window.innerHeight &&

                    coordinates.bottom > 0;


                if (

                    isVisible &&

                    bar.getAttribute('data-visited') === 'false'

                ) {

                    bar.setAttribute(
                        'data-visited',
                        'true'
                    );

                    singleBar(bar);

                }

                else if (

                    coordinates.top > window.innerHeight

                ) {

                    initialBar(bar);

                }

            });

        }


        // Scroll and resize listeners

        window.addEventListener(
            'scroll',
            checkScroll,
            { passive: true }
        );

        window.addEventListener('resize', checkScroll);

        window.addEventListener('load', checkScroll);

        checkScroll();

    }


    // ==========================================
    // 6. ELECTRICAL ENGINEERING HUB
    // ==========================================

    const topicsContainer =
        document.getElementById('topics');


    // Website page locations

    const pageLinks = {

        controlPanel:
            'electrical-engineering/control-panel-design.html',

        vfdCalculator:
            'electrical-engineering/control-panel-design.html#vfd',

        electricalEngineering:
            'electrical-engineering/electrical-engineering.html',

        poetry:
            'shayri/shayri.html'

    };


    // ==========================================
    // 7. ENGINEERING CARD REDIRECTION
    // ==========================================

    if (topicsContainer) {

        topicsContainer.addEventListener(

            'click',

            function (event) {

                const selectedCard =
                    event.target.closest('.topic');

                if (!selectedCard) return;

                const allCards = Array.from(

                    topicsContainer.querySelectorAll('.topic')

                );

                const cardIndex =
                    allCards.indexOf(selectedCard);


                // ==================================
                // 01 - CONTROL PANEL DESIGN
                // ==================================

                if (cardIndex === 0) {

                    event.preventDefault();

                    event.stopImmediatePropagation();

                    window.location.href =
                        pageLinks.controlPanel;

                    return;

                }


                // ==================================
                // 02 - VFD ENGINEERING
                // ==================================

                // Existing VFD popup remains unchanged.


                // ==================================
                // 03 - PLC AND AUTOMATION
                // ==================================

                // Existing PLC popup remains unchanged.


                // ==================================
                // 04 - ELECTRICAL CALCULATORS
                // ==================================

                if (cardIndex === 3) {

                    event.preventDefault();

                    event.stopImmediatePropagation();

                    window.location.href =
                        pageLinks.vfdCalculator;

                    return;

                }


                // ==================================
                // 05 - INDUSTRIAL NETWORKS
                // ==================================

                // Existing network popup remains unchanged.


                // ==================================
                // 06 - INTERVIEW PREPARATION
                // ==================================

                // Existing interview popup remains unchanged.

            },

            true

        );

    }

});