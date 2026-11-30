export function initRegisterPage() {
  const form = document.getElementById("register-account-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
}