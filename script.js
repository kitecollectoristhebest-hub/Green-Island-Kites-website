// 1. Automatically updates the footer copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Category filter buttons for your Kite Lineup
const filterButtons = document.querySelectorAll(".filter-btn");
const kiteCards = document.querySelectorAll(".card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update active button styling
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    // Show or hide kite cards based on category
    kiteCards.forEach((card) => {
      if (
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory
      ) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// [FILL IN] Optional: Add extra interactive features below (e.g., an image lightbox or sold-out badge toggle)
document.querySelectorAll(".dual-pay-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const select = button.parentElement.querySelector(".price-select");
    if (select && select.value) {
      window.open(select.value, "_blank", "noopener");
    }
  });
});
