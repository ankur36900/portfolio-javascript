/**
 * Navigation & Page Interaction Logic
 * Handles active page indicator and smooth navigation between pages
 */

document.addEventListener('DOMContentLoaded', function() {
    setActiveNavLink();
});

/**
 * Sets the active navigation link based on the current page
 * Detects current page by checking the last part of the URL or document title
 */
function setActiveNavLink() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Get the current page path
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Remove active class from all links
    navLinks.forEach(link => {
        link.classList.remove('nav-link-active');
    });
    
    // Add active class to the current page link
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        // Compare with current page
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('nav-link-active');
        }
    });
}

/**
 * Smooth scroll for anchor links (optional enhancement)
 * Works with native scroll-behavior: smooth in CSS
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        const target = document.querySelector(href);
        
        // Only prevent default if target exists
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
