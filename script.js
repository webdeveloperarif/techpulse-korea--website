(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const dots = [...document.querySelectorAll(".dot")];
  let current = 0;
  let timer;
  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  }
  function restartTimer() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 6000);
  }
  document.querySelector(".prev").addEventListener("click", () => { showSlide(current - 1); restartTimer(); });
  document.querySelector(".next").addEventListener("click", () => { showSlide(current + 1); restartTimer(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restartTimer(); }));
  restartTimer();

  document.querySelector(".mobile-menu").addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("open");
  });

  document.querySelectorAll(".demo-form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      if (!form.reportValidity()) return;
      status.textContent = "Thank you! This is a demo — no information was sent or saved.";
      form.reset();
    });
  });

  const modal = document.getElementById("issue-modal");
  const title = document.getElementById("modal-title");
  function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); }
  document.querySelectorAll(".issue-button").forEach(button => button.addEventListener("click", () => {
    title.textContent = button.dataset.issue;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }));
  document.querySelectorAll(".modal-close, .modal-close-action").forEach(button => button.addEventListener("click", closeModal));
  modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
})();