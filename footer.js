/* ==========================================================================
   Common Footer Component (Hike Food & Beverage Consultants)
   Edit this single file to update the footer across all pages.
   ========================================================================== */

(function () {
    const footerHTML = `
    <!-- Footer Section -->
    <footer class="main-footer">
        <div class="container footer-container">
            <!-- Footer Column 1: Brand Info -->
            <div class="footer-col brand-col">
                <a href="index.html" class="footer-logo">
                    <img src="assets/logo.png" alt="Hike Logo" class="footer-logo-img">
                </a>
                <p class="footer-brand-desc">
                    Hike is your trusted partner for food &amp; beverage supply chain optimization and premium retail
                    product placement, guiding brands from procurement to shelf.
                </p>
                <div class="social-links">
                    <a href="#" aria-label="LinkedIn" class="social-icon-link">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                            </path>
                            <rect x="2" y="9" width="4" height="12"></rect>
                            <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                    </a>
                    <a href="#" aria-label="Instagram" class="social-icon-link">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                    </a>
                    <a href="#" aria-label="Twitter" class="social-icon-link">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path
                                d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z">
                            </path>
                        </svg>
                    </a>
                </div>
            </div>

            <!-- Footer Column 2: Navigation Links -->
            <div class="footer-col links-col">
                <h4 class="footer-col-title">Navigation</h4>
                <ul class="footer-link-list">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="projects.html">Projects</a></li>
                    <li><a href="index.html#core-services">Services</a></li>
                    <li><a href="index.html#industries">Industries</a></li>
                    <li><a href="case-studies.html">Case Studies</a></li>
                    <li><a href="contact.html">Contact Us</a></li>
                </ul>
            </div>

            <!-- Footer Column 3: Our Services -->
            <div class="footer-col links-col">
                <h4 class="footer-col-title">Our Services</h4>
                <ul class="footer-link-list">
                    <li><a href="product-development.html">Supply Chain Optimization</a></li>
                    <li><a href="manufacturing-setup.html">Product Placement Strategy</a></li>
                    <li><a href="regulatory-compliance.html">Logistics &amp; Distribution</a></li>
                    <li><a href="contract-manufacturing.html">Sourcing &amp; Procurement</a></li>
                    <li><a href="market-expansion.html">Warehouse &amp; Category Analytics</a></li>
                </ul>
            </div>

            <!-- Footer Column 4: Contact details -->
            <div class="footer-col contact-col">
                <h4 class="footer-col-title">Contact Us</h4>
                <ul class="footer-contact-list">
                    <li class="contact-item">
                        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <span>Ahmedabad, Gujarat</span>
                    </li>
                    <li class="contact-item">
                        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path
                                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
                            </path>
                        </svg>
                        <span>+91 90239 79663</span>
                    </li>
                    <li class="contact-item">
                        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z">
                            </path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                        <span>info.hikefnb@gmail.com</span>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Footer Bottom Section -->
        <div class="footer-bottom">
            <div class="container footer-bottom-inner">
                <p class="copyright-text">&copy; 2026 Hike Food &amp; Beverage Consultants. All Rights Reserved.</p>
                <div class="footer-policy-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>`;

    const placeholder = document.getElementById('site-footer');
    if (placeholder) {
        placeholder.outerHTML = footerHTML;
    } else if (document.body) {
        document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
})();
