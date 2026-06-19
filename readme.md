# Personal Portfolio Website - Week 3 (JavaScript)

## Project Overview

This project is an interactive personal portfolio website developed using HTML5, CSS3, and JavaScript. The website showcases personal information, skills, and contact details while demonstrating JavaScript concepts such as DOM manipulation, event handling, form validation, and local storage.

## Project Objectives

* Create an interactive portfolio website.
* Implement JavaScript functionality on an existing responsive website.
* Apply DOM manipulation and event handling concepts.
* Validate user input using JavaScript.
* Improve user experience with interactive features.

---

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)

---

## Features

### HTML Features

* Semantic HTML structure
* About section
* Skills section
* Contact section
* Navigation menu
* Profile image

### CSS Features

* Responsive design
* Flexbox and Grid layouts
* Hover effects
* Custom color scheme
* Mobile-friendly interface

### JavaScript Features

* Dark/Light Mode Toggle
* Contact Form Validation
* Scroll-To-Top Button
* About Section Toggle
* Hero Section Fun Fact Toggle
* Local Storage Support
* Dynamic Content Updates

---

## Technical Requirements Completion

| Requirement                         | Status      |
| ----------------------------------- | ----------- |
| Create script.js file               | ✅ Completed |
| Form validation with error messages | ✅ Completed |
| At least 3 interactive features     | ✅ Completed |
| DOM manipulation                    | ✅ Completed |
| Event listeners                     | ✅ Completed |
| Reusable functions                  | ✅ Completed |

---

## Interactive Features

### 1. Dark/Light Mode Toggle

Users can switch between dark mode and light mode. The selected theme is saved using Local Storage and restored automatically when the page reloads.

### 2. Contact Form Validation

The contact form validates:

* Name field
* Email field
* Message length

Error messages are displayed if validation fails.

### 3. Scroll-To-Top Button

A button appears when the user scrolls down and allows smooth scrolling back to the top of the page.

### 4. About Section Toggle

Users can expand or collapse additional information in the About section.

### 5. Hero Section Toggle

Users can show or hide additional content in the hero section.

---

## JavaScript Concepts Used

### Variables and Data Types

Used for storing user input and application state.

### Functions

Reusable functions were created such as:

* validateEmail()
* showMessage()
* clearMessage()
* toggleTheme()
* scrollToTop()

### DOM Manipulation

Examples include:

* Updating text content
* Adding and removing classes
* Showing and hiding elements

### Event Handling

Implemented using:

* click events
* submit events
* input events
* scroll events
* DOMContentLoaded event

### Local Storage

Used to save and restore the user's theme preference.

---

## Project Structure

```text
portfolio-javascript/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── images/
│   └── profile.jpg
│
└── screenshots/
```

---

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/ankur36900/portfolio-javascript.git
```

2. Open the project folder.

3. Open `index.html` in a web browser.

4. Test the interactive features.

---

## Screenshots

Add screenshots of:

* Home Page
* Dark Mode
* Light Mode
* Contact Form Validation
* Mobile Responsive View

---

## Testing Evidence

### Test Case 1

Action: Toggle theme button

Expected Result: Theme switches between dark and light modes

Result: Passed

### Test Case 2

Action: Submit form with invalid email

Expected Result: Error message displayed

Result: Passed

### Test Case 3

Action: Submit valid form

Expected Result: Success message displayed

Result: Passed

### Test Case 4

Action: Scroll down page

Expected Result: Scroll-To-Top button appears

Result: Passed

### Test Case 5

Action: Reload page after changing theme

Expected Result: Theme preference remains saved

Result: Passed

---

## Conclusion

This project successfully demonstrates JavaScript fundamentals including DOM manipulation, event handling, form validation, local storage, and interactive web development techniques while meeting all Week 3 internship requirements.
