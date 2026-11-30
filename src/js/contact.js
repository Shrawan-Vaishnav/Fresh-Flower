export function initContactPage() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusEl = document.getElementById("contact-form-status");
  const submitBtn = document.getElementById("contact-submit-btn");

  const setStatus = (message, isError) => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = `text-[14px] ${isError ? "text-red-600" : "text-green-700"}`;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submitBtn) submitBtn.disabled = true;
    setStatus("Sending…", false);

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      form.reset();
      setStatus("Thank you! Your message has been sent.", false);
    } catch {
      setStatus("Sorry, your message could not be sent. Please try again.", true);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
