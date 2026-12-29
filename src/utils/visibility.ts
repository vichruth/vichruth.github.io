/**
 * Observes whether an element is near the viewport and calls onChange(visible).
 * Used to pause Canvas 2D loops when scrolled off-screen or when the tab is hidden.
 */
export function observeVisibility(
  el: Element,
  onChange: (visible: boolean) => void
): () => void {
  let inView = true;

  const notify = () => {
    onChange(inView && !document.hidden);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      inView = entry.isIntersecting;
      notify();
    },
    { threshold: 0.02 }
  );

  io.observe(el);
  document.addEventListener("visibilitychange", notify);

  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", notify);
  };
}
