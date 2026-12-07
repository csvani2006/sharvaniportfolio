document.addEventListener("DOMContentLoaded", () => {
  const projectButtons = document.querySelectorAll(".project-open");

  projectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.dialog);
      if (dialog instanceof HTMLDialogElement) {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll(".project-dialog .dialog-close").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  document.querySelectorAll(".project-dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  const imageDialog = document.querySelector(".image-dialog");
  const previewImage = imageDialog.querySelector("img");
  const openImagePreview = (src, alt, label) => {
    previewImage.src = src;
    previewImage.alt = alt;
    imageDialog.setAttribute("aria-label", label);
    imageDialog.showModal();
  };

  document.querySelectorAll(".screenshot-tile").forEach((tile) => {
    const image = tile.querySelector("img");
    const revealLoadedImage = () => {
      if (image.naturalWidth > 0) {
        tile.classList.add("has-image");
      }
    };

    image.addEventListener("load", revealLoadedImage);
    revealLoadedImage();
    tile.addEventListener("click", () => {
      if (!tile.classList.contains("has-image")) {
        return;
      }
      openImagePreview(tile.dataset.preview, image.alt, image.alt);
    });
  });

  document.querySelectorAll(".cert-card").forEach((card) => {
    const preview = card.querySelector(".cert-preview");
    const image = preview.querySelector(".certificate-image");
    const button = card.querySelector(".cert-open");
    const status = card.querySelector(".cert-preview-status");

    const revealLoadedImage = () => {
      if (image.naturalWidth > 0) {
        preview.classList.add("has-image");
        status.textContent = "";
      }
    };

    image.addEventListener("load", revealLoadedImage);
    revealLoadedImage();
    button.addEventListener("click", () => {
      if (!preview.classList.contains("has-image")) {
        status.textContent = `Add ${button.dataset.certificateImage} to view this certificate.`;
        return;
      }
      openImagePreview(button.dataset.certificateImage, image.alt, `${image.alt} preview`);
    });
  });

  imageDialog.querySelector(".dialog-close").addEventListener("click", () => imageDialog.close());
  imageDialog.addEventListener("click", (event) => {
    if (event.target === imageDialog) {
      imageDialog.close();
    }
  });
  imageDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      imageDialog.close();
    }
  });
  imageDialog.addEventListener("close", () => {
    previewImage.removeAttribute("src");
    previewImage.alt = "";
    imageDialog.setAttribute("aria-label", "Image preview");
  });
});
