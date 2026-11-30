export function initAccountPage() {
  const dashboardWrap = document.getElementById("account-dashboard-wrap");
  if (!dashboardWrap) return;

  const tabButtons = Array.from(document.querySelectorAll(".acc-tab-btn"));
  const panels = Array.from(document.querySelectorAll(".acc-panel"));
  const logoutBtn = document.getElementById("acc-logout-btn");
  const inlineLogoutBtn = document.getElementById("acc-inline-logout");
  const detailsForm = document.getElementById("acc-details-form");

  function setSelectedTab(tabName) {
    tabButtons.forEach((btn) => {
      const tabKey = btn.getAttribute("data-acc-tab");
      const isSelected = tabKey === tabName;

      btn.className = isSelected
        ? "acc-tab-btn w-full px-6 py-[18px] flex items-center justify-between font-medium bg-[#081617] text-white transition-colors cursor-pointer text-left"
        : "acc-tab-btn w-full px-6 py-[18px] flex items-center justify-between font-normal text-[#777777] hover:text-[#E55472] transition-colors cursor-pointer text-left";
    });

    panels.forEach((panel) => {
      const match = panel.getAttribute("data-acc-panel") === tabName;
      panel.classList.toggle("hidden", !match);
    });
  }

  function goToLoginPage() {
    window.location.href = "/login.html";
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-acc-tab");
      if (!target) return;
      setSelectedTab(target);
    });
  });

  document.querySelectorAll("[data-acc-jump]").forEach((jumpBtn) => {
    jumpBtn.addEventListener("click", () => {
      const target = jumpBtn.getAttribute("data-acc-jump");
      if (!target) return;
      setSelectedTab(target);
    });
  });

  // Download File click -> reload / load the same file again
  document.addEventListener("click", (e) => {
    const dlLink = e.target.closest("[data-acc-download-file]");
    if (!dlLink) return;
    e.preventDefault();
    window.location.href = "/account.html";
    window.location.reload();
  });

  logoutBtn?.addEventListener("click", goToLoginPage);
  inlineLogoutBtn?.addEventListener("click", goToLoginPage);

  detailsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
  });

  // Dashboard default selected on load
  setSelectedTab("dashboard");
}