/**
 * script.js
 * Week 3 JavaScript enhancements for the responsive portfolio.
 * Includes form validation, theme toggle, scroll-to-top, and DOM updates.
 */

// Wait until DOM content is loaded before attaching listeners
document.addEventListener('DOMContentLoaded', function () {
    console.log('script.js loaded');
    initTheme();
    setActiveNavLink();
    initScrollTopButton();
    initFormValidation();
    initAboutToggle();
    initHeroToggle();
});

/**
 * validateEmail()
 * Check if the email has a simple valid pattern.
 */
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

/**
 * showMessage()
 * Display a message for form feedback or theme status.
 */
function showMessage(element, message, type = 'error') {
    if (!element) {
        return;
    }

    element.textContent = message;
    element.classList.remove('success', 'error', 'visible');
    element.classList.add(type, 'visible');

    if (type === 'success') {
        element.setAttribute('role', 'status');
    } else {
        element.setAttribute('role', 'alert');
    }
}

function clearMessage(element) {
    if (!element) {
        return;
    }

    element.textContent = '';
    element.classList.remove('success', 'error', 'visible');
    element.removeAttribute('role');
}

/**
 * toggleTheme()
 * Switch between dark and light modes.
 */
function toggleTheme() {
    const currentTheme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
}

function applyTheme(theme) {
    const themeToggle = document.getElementById('theme-toggle');
    const isLight = theme === 'light';

    document.body.classList.toggle('light-mode', isLight);
    document.body.classList.toggle('dark-mode', !isLight);

    if (themeToggle) {
        themeToggle.textContent = isLight ? 'Dark Mode' : 'Light Mode';
    }

    localStorage.setItem('preferredTheme', theme);
}

function initTheme() {
    const savedTheme = localStorage.getItem('preferredTheme');
    const themeToUse = savedTheme === 'light' ? 'light' : 'dark';
    applyTheme(themeToUse);

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

/**
 * scrollToTop()
 * Smoothly scroll the page back to the top.
 */
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initScrollTopButton() {
    const scrollButton = document.getElementById('scroll-top');
    if (!scrollButton) {
        return;
    }

    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            scrollButton.classList.add('show');
        } else {
            scrollButton.classList.remove('show');
        }
    });

    scrollButton.addEventListener('click', scrollToTop);
}

function setActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const isActive = href === currentPage || (currentPage === '' && href === 'index.html');
        link.classList.toggle('nav-link-active', isActive);
    });
}

function initFormValidation() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) {
        return;
    }

    const nameInput = document.getElementById('user-name');
    const emailInput = document.getElementById('user-email');
    const messageInput = document.getElementById('user-message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        clearMessage(nameError);
        clearMessage(emailError);
        clearMessage(messageError);
        clearMessage(formMessage);

        let isValid = true;
        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const messageValue = messageInput.value.trim();

        if (nameValue === '') {
            showMessage(nameError, 'Name is required. Please enter your full name.', 'error');
            isValid = false;
        }

        if (emailValue === '') {
            showMessage(emailError, 'Email is required. Please enter your email address.', 'error');
            isValid = false;
        } else if (!validateEmail(emailValue)) {
            showMessage(emailError, 'Please enter a valid email address like user@example.com.', 'error');
            isValid = false;
        }

        if (messageValue.length < 10) {
            showMessage(messageError, 'Message must contain at least 10 characters.', 'error');
            isValid = false;
        }

        if (isValid) {
            showMessage(formMessage, 'Success! Your message was validated successfully.', 'success');
            contactForm.reset();
        } else {
            showMessage(formMessage, 'Please correct the errors above before sending.', 'error');
        }
    });

    nameInput.addEventListener('input', function () {
        if (nameInput.value.trim() !== '') {
            clearMessage(nameError);
        }
    });

    emailInput.addEventListener('input', function () {
        if (validateEmail(emailInput.value.trim())) {
            clearMessage(emailError);
        }
    });

    messageInput.addEventListener('input', function () {
        if (messageInput.value.trim().length >= 10) {
            clearMessage(messageError);
        }
    });
}

function initAboutToggle() {
    const toggleButton = document.getElementById('about-toggle');
    const hiddenSection = document.getElementById('about-hidden');

    if (!toggleButton || !hiddenSection) {
        return;
    }

    toggleButton.addEventListener('click', function () {
        const isVisible = hiddenSection.classList.toggle('visible');
        toggleButton.textContent = isVisible ? 'Hide More' : 'Read More';
    });
}

function initHeroToggle() {
    const heroButton = document.getElementById('hero-toggle');
    const heroHidden = document.getElementById('hero-hidden');

    if (!heroButton || !heroHidden) {
        return;
    }

    heroButton.addEventListener('click', function () {
        const isVisible = heroHidden.classList.toggle('visible');
        heroButton.textContent = isVisible ? 'Hide Fun Fact' : 'Show Fun Fact';
    });
}
