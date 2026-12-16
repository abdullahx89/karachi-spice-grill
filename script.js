// 1. DOM Manipulation: Toggle Weekend Special Offer Banner
const toggleOfferBtn = document.getElementById("toggle-offer-btn");
const offerBox = document.getElementById("offer-box");

const tagIconSvg = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <circle cx="7" cy="7" r="1.5"/>
  </svg>
`;

toggleOfferBtn.addEventListener("click", function () {
  const isHidden = offerBox.style.display === "none";

  if (isHidden) {
    offerBox.style.display = "flex";
    toggleOfferBtn.innerHTML = tagIconSvg + "Hide Weekend Deal";
  } else {
    offerBox.style.display = "none";
    toggleOfferBtn.innerHTML = tagIconSvg + "Show Weekend Deal";
  }
});

// 2. DOM Manipulation: Menu Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const selectedCategory = btn.getAttribute("data-filter");

    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });
    btn.classList.add("active");

    menuCards.forEach(function (card) {
      const cardCategory = card.getAttribute("data-category");
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 3. Form Validation & Submission Feedback
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formFeedback.style.color = "#dc2626";
    formFeedback.textContent = "Please fill out all required fields.";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formFeedback.style.color = "#dc2626";
    formFeedback.textContent = "Please enter a valid email address.";
    return;
  }

  formFeedback.style.color = "#15803d";
  formFeedback.textContent = "Thank you, " + name + "! Your reservation request has been received.";
  contactForm.reset();
});