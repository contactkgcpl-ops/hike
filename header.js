/* ==========================================================================
   Common Header Component (Hike Food & Beverage Consultants)
   Edit this single file to update the navigation/header across all pages.
   ========================================================================== */

(function () {
    const headerHTML = `
    <!-- Header Navigation -->
    <header class="main-header" id="mainHeader">
        <div class="container header-container">
            <!-- Brand Logo -->
            <a href="index.html" class="logo" aria-label="Hike Home">
                <img src="assets/logo.png" alt="Hike Logo" class="logo-img">
            </a>

            <!-- Desktop Nav Menu -->
            <nav class="nav-menu" id="navMenu">
                <ul class="nav-list">
                    <li><a href="index.html" class="nav-link" data-page="index">Home</a></li>
                    <li><a href="about.html" class="nav-link" data-page="about">About Us</a></li>
                    <li class="dropdown">
                        <a href="products.html" class="nav-link dropdown-toggle" id="productsToggle" data-page="products">
                            Products
                            <svg class="dropdown-arrow" viewBox="0 0 24 24" width="16" height="16">
                                <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </a>
                        <ul class="dropdown-menu">
                            <li><a href="products.html" data-page="products-food">Food, Spices &amp; Seasonings</a></li>
                            <li><a href="beverages.html" data-page="beverages">Beverages Premix &amp; Mukhwas</a></li>
                            <li><a href="cosmetics.html" data-page="cosmetics">Cosmetics &amp; Personal Care</a></li>
                            <li><a href="home-care.html" data-page="home-care">Home Care &amp; Cleaning</a></li>
                        </ul>
                    </li>
                    <!-- <li><a href="projects.html" class="nav-link" data-page="projects">Projects</a></li> -->
                    <li class="dropdown">
                        <a href="#" class="nav-link dropdown-toggle" id="servicesToggle" data-page="services">
                            Services
                            <svg class="dropdown-arrow" viewBox="0 0 24 24" width="16" height="16">
                                <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </a>
                        <ul class="dropdown-menu">
                            <li><a href="product-development.html" data-page="product-development">Supply Chain Optimization</a></li>
                            <li><a href="manufacturing-setup.html" data-page="manufacturing-setup">Product Placement Strategy</a></li>
                            <li><a href="regulatory-compliance.html" data-page="regulatory-compliance">Logistics &amp; Distribution</a></li>
                            <li><a href="contract-manufacturing.html" data-page="contract-manufacturing">Sourcing &amp; Procurement</a></li>
                            <li><a href="market-expansion.html" data-page="market-expansion">Warehouse &amp; Category Analytics</a></li>
                        </ul>
                    </li>
                    <li><a href="index.html#industries" class="nav-link">Industries</a></li>
                    <!-- <li><a href="case-studies.html" class="nav-link" data-page="case-studies">Case Studies</a></li> -->
                    <li><a href="contact.html" class="nav-link" data-page="contact">Contact Us</a></li>
                    <li class="mobile-only-nav-item">
                        <a href="https://ecommerce.hikefnb.com/" class="nav-link nav-link-ecommerce" target="_blank" rel="noopener noreferrer">
                            <span>Explore Store</span>
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                        </a>
                    </li>

                </ul>
            </nav>

            <!-- Header CTA -->
            <div class="header-cta">
                <a href="contact.html" class="btn btn-consultation-header" id="headerConsultBtn">
                    <span>Book Free Consultation</span>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                </a>
                <a href="https://ecommerce.hikefnb.com/" class="btn btn-ecommerce-header" id="headerEcommerceBtn" target="_blank" rel="noopener noreferrer">
                    <span>Explore Store</span>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                </a>
            </div>

            <!-- Hamburger Button for Mobile -->
            <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle Menu">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </button>
        </div>
    </header>`;

    // Inject header synchronously so there is no layout shift or FOUC
    const placeholder = document.getElementById('site-header');
    if (placeholder) {
        placeholder.outerHTML = headerHTML;
    } else if (document.body) {
        document.body.insertAdjacentHTML('afterbegin', headerHTML);
    }

    // Determine current page slug (supports both /page.html and /page pretty URLs)
    const rawSegment = window.location.pathname.split('/').pop() || 'index.html';
    const currentSlug = (rawSegment.replace(/\.html$/i, '') || 'index').toLowerCase();

    const serviceSlugs = [
        'product-development',
        'manufacturing-setup',
        'regulatory-compliance',
        'contract-manufacturing',
        'market-expansion'
    ];

    // Set active class on matching nav item
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        if (currentSlug === 'index') {
            navMenu.querySelector('[data-page="index"]')?.classList.add('active');
        } else if (currentSlug === 'products') {
            navMenu.querySelector('[data-page="products"]')?.classList.add('active');
            navMenu.querySelector('[data-page="products-food"]')?.classList.add('active');
        } else if (currentSlug === 'beverages') {
            navMenu.querySelector('[data-page="products"]')?.classList.add('active');
            navMenu.querySelector('[data-page="beverages"]')?.classList.add('active');
        } else if (currentSlug === 'cosmetics') {
            navMenu.querySelector('[data-page="products"]')?.classList.add('active');
            navMenu.querySelector('[data-page="cosmetics"]')?.classList.add('active');
        } else if (currentSlug === 'home-care') {
            navMenu.querySelector('[data-page="products"]')?.classList.add('active');
            navMenu.querySelector('[data-page="home-care"]')?.classList.add('active');
        } else if (currentSlug === 'product-detail') {
            navMenu.querySelector('[data-page="products"]')?.classList.add('active');
        } else if (currentSlug === 'projects' || currentSlug.endsWith('-consultancy')) {
            navMenu.querySelector('[data-page="projects"]')?.classList.add('active');
        } else if (serviceSlugs.includes(currentSlug)) {
            navMenu.querySelector('[data-page="services"]')?.classList.add('active');
            navMenu.querySelector(`[data-page="${currentSlug}"]`)?.classList.add('active');
        } else {
            navMenu.querySelector(`[data-page="${currentSlug}"]`)?.classList.add('active');
        }
    }

    // Initialize header interactions once
    if (window.__hikeHeaderInitialized) return;
    window.__hikeHeaderInitialized = true;

    function initHeaderInteractions() {
        const header = document.getElementById('mainHeader');
        const mobileToggle = document.getElementById('mobileToggle');
        const menu = document.getElementById('navMenu');

        // Ensure mobile overlay exists on every page
        let mobileOverlay = document.getElementById('mobileOverlay');
        if (!mobileOverlay && document.body) {
            mobileOverlay = document.createElement('div');
            mobileOverlay.className = 'mobile-menu-overlay';
            mobileOverlay.id = 'mobileOverlay';
            document.body.appendChild(mobileOverlay);
        }

        // Scroll effect
        if (header) {
            const scrollThreshold = 20;
            const handleScroll = () => {
                if (window.scrollY > scrollThreshold) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            };
            window.addEventListener('scroll', handleScroll);
            handleScroll();
        }

        // Mobile drawer open/close
        const openMobileMenu = () => {
            mobileToggle?.classList.add('active');
            menu?.classList.add('active');
            mobileOverlay?.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeMobileMenu = () => {
            mobileToggle?.classList.remove('active');
            menu?.classList.remove('active');
            mobileOverlay?.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                if (mobileToggle.classList.contains('active')) {
                    closeMobileMenu();
                } else {
                    openMobileMenu();
                }
            });
        }

        if (mobileOverlay) {
            mobileOverlay.addEventListener('click', closeMobileMenu);
        }

        // Mobile navigation & dropdown handling
        const dropdowns = document.querySelectorAll('.nav-menu .dropdown');
        const menuLinks = document.querySelectorAll('.nav-menu a');

        menuLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 991) {
                    const href = link.getAttribute('href') || '';

                    if (link.classList.contains('dropdown-toggle') || href === '#') {
                        e.preventDefault();
                        const parentDropdown = link.closest('.dropdown');
                        dropdowns.forEach((dd) => {
                            if (dd !== parentDropdown) {
                                dd.classList.remove('active');
                            }
                        });
                        if (parentDropdown) {
                            parentDropdown.classList.toggle('active');
                        }
                        return;
                    }

                    const linkPageSlug = (href.split('#')[0].replace(/\.html$/i, '') || currentSlug).toLowerCase();
                    const isAnchorOnSamePage =
                        href.startsWith('#') ||
                        (href.includes('#') && linkPageSlug === currentSlug);

                    if (isAnchorOnSamePage) {
                        e.preventDefault();
                        closeMobileMenu();
                        const targetId = href.split('#')[1];
                        const targetEl = document.getElementById(targetId);
                        if (targetEl) {
                            targetEl.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                }
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 991) {
                closeMobileMenu();
                dropdowns.forEach((dd) => dd.classList.remove('active'));
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeaderInteractions);
    } else {
        initHeaderInteractions();
    }
})();
