const orderButtons = document.querySelectorAll(".order-button");

orderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const dishName = button.dataset.dish;
    alert(`Thanks for choosing ${dishName} at BOOB'S Restaurant! Please call us to complete your order.`);
  });
});

const contactForm = document.querySelector("#contact-form-element");

if (contactForm) {
  const formFields = [
    { name: "name", errorId: "contact-name-error" },
    { name: "email", errorId: "contact-email-error" },
    { name: "phone", errorId: "contact-phone-error" },
    { name: "subject", errorId: "contact-subject-error" },
    { name: "message", errorId: "contact-message-error" },
  ];
  const feedback = document.querySelector("#contact-form-feedback");
  let hasSubmitted = false;

  function getFieldError(fieldName, value) {
    if (!value) {
      return "Please fill in this field.";
    }

    if (fieldName === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return "Enter a valid email address.";
    }

    if (fieldName === "phone") {
      // Permit common phone punctuation, but require a plausible digit count.
      const digits = value.replace(/\D/g, "");
      if (!/^[+()\d\s.-]+$/.test(value) || digits.length < 7 || digits.length > 15) {
        return "Enter a valid phone number with 7 to 15 digits.";
      }
    }

    return "";
  }

  function validateField(field) {
    const input = contactForm.elements.namedItem(field.name);
    const error = document.querySelector(`#${field.errorId}`);
    const message = getFieldError(field.name, input.value.trim());

    input.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
    return { input, message };
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hasSubmitted = true;
    feedback.textContent = "";
    feedback.classList.remove("is-error");

    const results = formFields.map(validateField);
    const firstInvalid = results.find((result) => result.message);

    if (firstInvalid) {
      feedback.textContent = "Please correct the highlighted fields and try again.";
      feedback.classList.add("is-error");
      firstInvalid.input.focus();
      return;
    }

    const name = contactForm.elements.namedItem("name").value.trim();
    feedback.textContent = `Thanks, ${name}! Your details are valid. This demo does not send messages to the restaurant.`;
    contactForm.reset();
    formFields.forEach((field) => {
      const input = contactForm.elements.namedItem(field.name);
      input.removeAttribute("aria-invalid");
      document.querySelector(`#${field.errorId}`).textContent = "";
    });
    hasSubmitted = false;
  });

  contactForm.addEventListener("input", (event) => {
    if (hasSubmitted && event.target.name) {
      const field = formFields.find((item) => item.name === event.target.name);
      if (field) {
        validateField(field);
      }
      feedback.textContent = "";
      feedback.classList.remove("is-error");
    }
  });
}

const gallery = document.querySelector(".gallery-grid");
const galleryForm = document.querySelector("#gallery-add-form");

if (gallery && galleryForm) {
  const galleryFeedback = document.querySelector("#gallery-feedback");

  gallery.addEventListener("click", (event) => {
    const removeButton = event.target.closest(".gallery-remove");
    if (removeButton && gallery.contains(removeButton)) {
      removeButton.closest(".gallery-item").remove();
      galleryFeedback.textContent = "Image removed from the gallery.";
      galleryFeedback.classList.remove("is-error");
    }
  });

  galleryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    galleryFeedback.textContent = "";
    galleryFeedback.classList.remove("is-error");

    const imageUrl = galleryForm.elements.namedItem("imageUrl").value.trim();
    const caption = galleryForm.elements.namedItem("caption").value.trim();
    let parsedUrl;

    try {
      parsedUrl = new URL(imageUrl);
    } catch {
      galleryFeedback.textContent = "Enter a valid image URL beginning with http:// or https://.";
      galleryFeedback.classList.add("is-error");
      return;
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol) || !caption) {
      galleryFeedback.textContent = "Enter an image URL using http:// or https:// and a caption.";
      galleryFeedback.classList.add("is-error");
      return;
    }

    // Build nodes and use textContent so user-provided captions stay plain text.
    const item = document.createElement("figure");
    item.className = "gallery-item";

    const image = document.createElement("img");
    image.src = parsedUrl.href;
    image.alt = caption;
    image.loading = "lazy";
    image.addEventListener("error", () => {
      item.remove();
      galleryFeedback.textContent = "That image could not be loaded. Check the URL and try again.";
      galleryFeedback.classList.add("is-error");
    }, { once: true });

    const captionElement = document.createElement("figcaption");
    captionElement.textContent = caption;

    const removeButton = document.createElement("button");
    removeButton.className = "gallery-remove";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${caption} image`);

    item.append(image, captionElement, removeButton);
    gallery.append(item);
    galleryForm.reset();
    galleryFeedback.textContent = "Image added to the gallery.";
  });
}
