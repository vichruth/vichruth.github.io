export function mountCopyEmail(email: string): void {
  const btn = document.getElementById("copy-email-btn");
  const status = document.getElementById("copy-email-status");
  if (!(btn instanceof HTMLButtonElement) || !(status instanceof HTMLElement)) {
    return;
  }

  let resetTimer = 0;

  btn.addEventListener("click", async () => {
    window.clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = "Copied to clipboard.";
    } catch {
      status.textContent = `Copy manually: ${email}`;
    }
    resetTimer = window.setTimeout(() => {
      status.textContent = "";
    }, 3000);
  });
}
