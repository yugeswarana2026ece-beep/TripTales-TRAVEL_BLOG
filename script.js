document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  const storyForm = document.getElementById("story-form");
  const titleInput = document.getElementById("story-title");
  const destinationInput = document.getElementById("story-destination");
  const descriptionInput = document.getElementById("story-description");
  const formFeedback = document.getElementById("form-feedback");

  const storiesGrid = document.getElementById("stories-grid");
  const storyCountEl = document.getElementById("story-count");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");

        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
      });
    });
  }

  function showFeedback(message, type) {
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.hidden = false;
  }

  function clearInputError(inputElement) {
    inputElement.classList.remove("input-error");
  }

  [titleInput, destinationInput, descriptionInput].forEach((field) => {
    field.addEventListener("input", () => clearInputError(field));
  });

  function getStoryImage(destination) {
    const lower = destination.toLowerCase();
    if (lower.includes("ooty")) return "images/ooty.jpg";
    if (lower.includes("kerala") || lower.includes("alleppey")) return "images/kerala.jpg";
    if (lower.includes("manali") || lower.includes("himalaya")) return "images/manali.jpg";
    if (lower.includes("goa")) return "images/goa.jpg";
    return "images/default-story.jpg";
  }

  function createStoryCard(title, destination, description) {
    const article = document.createElement("article");
    article.className = "story-card story-card--new";

    const mediaDiv = document.createElement("div");
    mediaDiv.className = "card-media";

    const img = document.createElement("img");
    img.src = getStoryImage(destination);
    img.alt = `Travel photo for ${destination}`;
    img.className = "card-image";

    const tag = document.createElement("span");
    tag.className = "card-tag card-tag--new";
    tag.textContent = "New Story";

    mediaDiv.appendChild(img);
    mediaDiv.appendChild(tag);

    const bodyDiv = document.createElement("div");
    bodyDiv.className = "card-body";

    const locationP = document.createElement("p");
    locationP.className = "card-location";
    locationP.innerHTML = `
      <svg class="location-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>
    `;
    const locationText = document.createTextNode(destination);
    locationP.appendChild(locationText);

    const titleH3 = document.createElement("h3");
    titleH3.className = "card-title";
    titleH3.textContent = title;

    const descP = document.createElement("p");
    descP.className = "card-text";
    descP.textContent = description;

    bodyDiv.appendChild(locationP);
    bodyDiv.appendChild(titleH3);
    bodyDiv.appendChild(descP);

    article.appendChild(mediaDiv);
    article.appendChild(bodyDiv);

    return article;
  }

  function updateStoryCount() {
    if (storyCountEl && storiesGrid) {
      storyCountEl.textContent = String(storiesGrid.children.length);
    }
  }

  storyForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const destination = destinationInput.value.trim();
    const description = descriptionInput.value.trim();

    [titleInput, destinationInput, descriptionInput].forEach(clearInputError);

    const missingFields = [];

    if (title === "") {
      missingFields.push("Travel Story Title");
      titleInput.classList.add("input-error");
    }

    if (destination === "") {
      missingFields.push("Destination Name");
      destinationInput.classList.add("input-error");
    }

    if (description === "") {
      missingFields.push("Story Description");
      descriptionInput.classList.add("input-error");
    }

    if (missingFields.length > 0) {
      showFeedback(
        `Please fill in all required fields before posting: ${missingFields.join(", ")}.`,
        "error"
      );

      if (title === "") titleInput.focus();
      else if (destination === "") destinationInput.focus();
      else descriptionInput.focus();
      return;
    }

    const newCard = createStoryCard(title, destination, description);
    storiesGrid.prepend(newCard);
    updateStoryCount();

    storyForm.reset();
    showFeedback(
      `Success! Your story "${title}" (${destination}) has been added to the Travel Stories section above.`,
      "success"
    );
  });
});
