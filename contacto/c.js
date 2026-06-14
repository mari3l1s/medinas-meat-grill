const form = document.getElementById("contact-form");
const success = document.getElementById("success-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  form.classList.add("hidden");
  success.classList.remove("hidden");

  setTimeout(() => {
    success.classList.add("hidden");
    form.classList.remove("hidden");
    form.reset();
  }, 5000);
});
