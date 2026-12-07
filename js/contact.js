document.addEventListener("DOMContentLoaded", () => {
  const copyButton = document.querySelector(".copy-link");
  const feedback = document.querySelector(".contact-feedback");

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      feedback.textContent = "LinkedIn profile link copied.";
    } catch (error) {
      feedback.textContent = "Could not copy the link here. Use the LinkedIn button above instead.";
    }
  });
});
