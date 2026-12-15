/* ==========================================================================
   Common Footer Component (Hike Food & Beverage Consultants)
   Edit this single file to update the footer across all pages.
   ========================================================================== */

(function () {
    const footerHTML = `
    <!-- Footer Section -->
    <footer class="main-footer">
        <div class="container footer-container">
            <!-- Column 1: Brand Info -->
            <div class="footer-col brand-col">
                <a href="index.html" class="footer-logo" aria-label="Hike Home">
                    <img src="assets/logo.png" alt="Hike Logo" class="footer-logo-img" loading="lazy">
                </a>
                <p class="footer-brand-desc">
                    End-to-end B2B sourcing, private-label OEM manufacturing, and retail placement across food, beverages, cosmetics, and home care.
                </p>
                <div class="social-links">
                 <!--   <a href="#" aria-label="LinkedIn" class="social-icon-link">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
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
                    </a> -->
                    <a href="https://wa.me/919023979663" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" class="social-icon-link">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.313-4.984-4.359-5.141-4.563-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"/>
                        </svg>
                    </a>
                </div>
            </div>

            <!-- Column 2: Product Divisions -->
            <div class="footer-col links-col">
                <h4 class="footer-col-title">Products</h4>
                <ul class="footer-link-list">
                    <li><a href="products.html">Food, Spices &amp; Seasonings</a></li>
                    <li><a href="beverages.html">Beverages Premix &amp; Mukhwas</a></li>
                    <li><a href="cosmetics.html">Cosmetics &amp; Personal Care</a></li>
                    <li><a href="home-care.html">Home Care &amp; Cleaning</a></li>
                </ul>
            </div>

            <!-- Column 3: Company -->
            <div class="footer-col links-col">
                <h4 class="footer-col-title">Company</h4>
                <ul class="footer-link-list">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="index.html#industries">Industries</a></li>
                    <li><a href="index.html#core-services">Services</a></li>
                    <li><a href="contact.html">Contact Us</a></li>
                </ul>
            </div>

            <!-- Column 4: Our Services -->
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

            <!-- Column 5: Contact Details -->
            <div class="footer-col contact-col">
                <h4 class="footer-col-title">Get in Touch</h4>
                <ul class="footer-contact-list">
                    <li class="contact-item">
                        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="2" y1="12" x2="22" y2="12"></line>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                        <span>Remote Consulting (Worldwide)</span>
                    </li>
                    <li class="contact-item">
                        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                        <a href="tel:+919023979663" class="footer-contact-link">+91 90239 79663</a>
                    </li>
                    <li class="contact-item">
                        <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                        <a href="mailto:hifefnb@gmail.com" class="footer-contact-link">hifefnb@gmail.com</a>
                    </li>
                </ul>
                <a href="contact.html" class="footer-cta-btn">
                    <span>Book Free Consultation</span>
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12h14"></path>
                        <path d="M12 5l7 7-7 7"></path>
                    </svg>
                </a>
            </div>
        </div>

        <!-- Footer Bottom Section -->
        <div class="footer-bottom">
            <div class="container footer-bottom-inner">
                <p class="copyright-text">&copy; 2026 Hike Consultants. All Rights Reserved.</p>
                <div class="footer-policy-links">
                    <a href="contact.html">Support</a>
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
