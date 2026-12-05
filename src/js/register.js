document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("register-modal");
  const closeBtn = document.getElementById("close-modal");

  modal?.classList.remove("hidden");

  closeBtn?.addEventListener("click", () => {
    modal.classList.add("hidden");
  });
});
