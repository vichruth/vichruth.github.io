export function mountFieldLightbox(): void {
  const dialog = document.getElementById("field-lightbox");
  if (!(dialog instanceof HTMLDialogElement)) return;

  const img = dialog.querySelector<HTMLImageElement>("#fl-img");
  const title = dialog.querySelector<HTMLElement>("#fl-title");
  const caption = dialog.querySelector<HTMLElement>("#fl-caption");
  const closeBtn = dialog.querySelector<HTMLButtonElement>("#fl-close");
  if (!img || !title || !caption || !closeBtn) return;

  document.querySelectorAll<HTMLButtonElement>("[data-field-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      img.src = btn.dataset.src ?? "";
      img.alt = btn.dataset.alt ?? "";
      title.textContent = btn.dataset.title ?? "";
      caption.textContent = btn.dataset.caption ?? "";
      dialog.showModal();
    });
  });

  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog) dialog.close();
  });
}
