// Elements
const searchInput = document.getElementById("searchInput");
const checkboxes = document.querySelectorAll(".cat-checks input[type='checkbox']");
const cards = document.querySelectorAll(".course-card");
const sections = document.querySelectorAll(".course-section");

// FILTER FUNCTION
function filterCourses() {
    const searchText = searchInput.value.toLowerCase();

    // Determine selected categories
    const selectedCategories = [...checkboxes]
        .filter(ch => ch.checked)
        .map(ch => ch.parentElement.textContent.trim().toLowerCase());

    cards.forEach(card => {
        const keywords = card.getAttribute("data-category")?.toLowerCase() || "";
        const title = card.querySelector("h3").textContent.toLowerCase();

        const matchesSearch = keywords.includes(searchText) || title.includes(searchText);
        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.some(cat => keywords.includes(cat));

        card.style.display = (matchesSearch && matchesCategory) ? "" : "none";
    });

    // Hide/Show Sections
    sections.forEach(section => {
        const visibleCards = section.querySelectorAll(".course-card:not([style*='display: none'])");

        if (visibleCards.length > 0) {
            section.style.display = "";
        } else {
            section.style.display = "none";
        }
    });
}

// EVENTS
searchInput.addEventListener("keyup", filterCourses);
checkboxes.forEach(ch => ch.addEventListener("change", filterCourses));

// MOBILE NAV TOGGLE
const navToggle = document.querySelector('.nav-toggle');
const navEl = document.querySelector('.nav');
if (navToggle && navEl) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navEl.classList.toggle('open');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navEl.contains(e.target) && !navToggle.contains(e.target)) {
      navEl.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

