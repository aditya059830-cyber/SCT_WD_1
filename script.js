/* ==========================================================================
   SkillCraft Technology - script.js
   ========================================================================== */

// ---------- 1. Select the elements we need from the HTML ----------
// Each of these matches an ID or class that exists in index.html
const header   = document.querySelector(".site-header"); // the fixed navbar
const navToggle = document.getElementById("navToggle");  // the hamburger button
const navMenu   = document.getElementById("navMenu");    // the menu list
const navLinks  = document.querySelectorAll(".nav-link"); // all menu links
const sections  = document.querySelectorAll("main section[id]"); // Home, About, Services, Contact
const yearSpan  = document.getElementById("year");       // year in the footer


// ---------- 2. Change navbar style when scrolling ----------
function handleHeaderScroll() {
  // window.scrollY = how many pixels the page has been scrolled down
  if (window.scrollY > 50) {
    header.classList.add("scrolled");    // adds light background + shadow (see CSS)
  } else {
    header.classList.remove("scrolled"); // back to transparent at the top
  }
}


// ---------- 3. Highlight the menu link of the section being viewed ----------
function highlightActiveLink() {
  let currentId = "home"; // default section

  sections.forEach(function (section) {
    // section.offsetTop = distance from the top of the page to this section
    // We subtract 150 so the link changes slightly before the section reaches the top
    if (window.scrollY >= section.offsetTop - 150) {
      currentId = section.id;
    }
  });

  navLinks.forEach(function (link) {
    // Each link's href looks like "#about", so we compare it to "#" + currentId
    if (link.getAttribute("href") === "#" + currentId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}


// ---------- 4. Open and close the mobile menu ----------
function openMenu() {
  navMenu.classList.add("active");
  navToggle.classList.add("active");
  navToggle.setAttribute("aria-expanded", "true"); // tells screen readers the menu is open
}

function closeMenu() {
  navMenu.classList.remove("active");
  navToggle.classList.remove("active");
  navToggle.setAttribute("aria-expanded", "false");
}

// Clicking the hamburger button toggles the menu
navToggle.addEventListener("click", function () {
  if (navMenu.classList.contains("active")) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Clicking any menu link closes the menu
navLinks.forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

// Pressing the Escape key also closes the menu
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// If the window is resized to desktop size, make sure the menu is reset
window.addEventListener("resize", function () {
  if (window.innerWidth > 768) {
    closeMenu();
  }
});


// ---------- 5. Run the scroll functions every time the user scrolls ----------
window.addEventListener("scroll", function () {
  handleHeaderScroll();
  highlightActiveLink();
});


// ---------- 6. Set the current year in the footer ----------
yearSpan.textContent = new Date().getFullYear();


// ---------- 7. Run once on page load ----------
// This makes sure the navbar looks correct if the page is
// refreshed while already scrolled down.
handleHeaderScroll();
highlightActiveLink();