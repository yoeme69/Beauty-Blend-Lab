const widget = document.querySelector<HTMLElement>("[data-booking-widget]");

if (widget) {
  const appointment = widget.closest("section");
  const floatingContact = document.querySelector<HTMLElement>(".whatsapp-button");
  // The booking section already has an inline WhatsApp link. Keep the floating
  // contact button clear of the calendar, its controls and the direct link.
  if (appointment && floatingContact && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      floatingContact.hidden = entry.isIntersecting;
    }).observe(appointment);
  }

  const status = widget.querySelector<HTMLElement>("[data-booking-status]");
  const embed = widget.querySelector<HTMLElement>(".booking-embed");
  const frames = new WeakSet<HTMLIFrameElement>();
  let loaded = false;

  const timeout = window.setTimeout(() => {
    if (status && !loaded) {
      widget.dataset.bookingState = "delayed";
      status.hidden = false;
      status.textContent = "Continue on Vagaro to view services and available times.";
    }
  }, 15000);

  const markLoaded = () => {
    loaded = true;
    widget.dataset.bookingState = "ready";
    window.clearTimeout(timeout);
    if (status) status.hidden = true;
  };

  const prepareFrames = () => {
    embed?.querySelectorAll<HTMLIFrameElement>("iframe").forEach((frame) => {
      if (frames.has(frame)) return;
      frames.add(frame);
      frame.title = "Book an appointment with Beauty Blend Lab on Vagaro";
      frame.addEventListener("load", markLoaded, { once: true });
    });
  };

  if (embed) {
    new MutationObserver(prepareFrames).observe(embed, { childList: true, subtree: true });
    prepareFrames();
  }

  // Vagaro injects a second viewport that disables pinch zoom. Retain the site's
  // original accessible viewport without changing the vendor's generated code.
  const retainViewport = () => {
    if (document.head.querySelector('meta[name="viewport"]:not(#viewport)')) {
      document.head.querySelectorAll('meta#viewport[name="viewport"]').forEach((meta) => meta.remove());
    }
  };
  new MutationObserver(retainViewport).observe(document.head, { childList: true });
  retainViewport();
}
