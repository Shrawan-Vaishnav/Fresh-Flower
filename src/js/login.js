export function initLoginPage() {
  const form = document.getElementById("login-account-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    window.location.href = "/account.html";
  });
}