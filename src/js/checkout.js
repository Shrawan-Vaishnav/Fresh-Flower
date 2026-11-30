export function initCheckoutPage() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  const toggleLogin = document.getElementById("co-toggle-login");
  const loginPanel = document.getElementById("co-login-panel");
  const toggleCoupon = document.getElementById("co-toggle-coupon");
  const couponPanel = document.getElementById("co-coupon-panel");
  const applyCouponBtn = document.getElementById("co-apply-coupon-btn");
  const placeOrderBtn = document.getElementById("co-place-order-btn");

  function slideOpen(panel) {
    if (!panel) return;
    panel.style.maxHeight = `${panel.scrollHeight + 48}px`;
    panel.style.opacity = "1";
  }

  function slideClose(panel) {
    if (!panel) return;
    panel.style.maxHeight = `${panel.scrollHeight}px`;
    void panel.offsetHeight;
    requestAnimationFrame(() => {
      panel.style.maxHeight = "0px";
      panel.style.opacity = "0";
    });
  }

  let isLoginOpen = false;
  let isCouponOpen = false;

  toggleLogin?.addEventListener("click", () => {
    isLoginOpen = !isLoginOpen;
    toggleLogin.setAttribute("aria-expanded", String(isLoginOpen));
    if (isLoginOpen) slideOpen(loginPanel);
    else slideClose(loginPanel);
  });

  toggleCoupon?.addEventListener("click", () => {
    isCouponOpen = !isCouponOpen;
    toggleCoupon.setAttribute("aria-expanded", String(isCouponOpen));
    if (isCouponOpen) slideOpen(couponPanel);
    else slideClose(couponPanel);
  });

  window.addEventListener(
    "resize",
    () => {
      if (isLoginOpen && loginPanel) {
        loginPanel.style.maxHeight = `${loginPanel.scrollHeight + 48}px`;
      }
      if (isCouponOpen && couponPanel) {
        couponPanel.style.maxHeight = `${couponPanel.scrollHeight + 48}px`;
      }
    },
    { passive: true }
  );

  // Blank Apply Coupon & Place Order buttons — click only, no extra behavior
  applyCouponBtn?.addEventListener("click", () => {});
  placeOrderBtn?.addEventListener("click", () => {});

  // Custom Country Dropdown
  const countryWrap = document.getElementById("co-country-dropdown");
  const countryTrigger = document.getElementById("co-country-trigger");
  const countryMenu = document.getElementById("co-country-menu");
  const countryLabel = document.getElementById("co-country-label");
  const countryValue = document.getElementById("co-country-value");
  const countryArrow = document.getElementById("co-country-arrow");

  function closeCountryMenu() {
    countryMenu?.classList.add("hidden");
    countryArrow?.classList.remove("rotate-180");
  }

  countryTrigger?.addEventListener("click", () => {
    const isHidden = countryMenu?.classList.contains("hidden");
    if (isHidden) {
      countryMenu?.classList.remove("hidden");
      countryArrow?.classList.add("rotate-180");
    } else {
      closeCountryMenu();
    }
  });

  countryMenu?.addEventListener("click", (e) => {
    const opt = e.target.closest("[data-country-opt]");
    if (!opt) return;
    const chosen = opt.getAttribute("data-country-opt") || "";
    if (countryValue) countryValue.value = chosen;
    if (countryLabel) countryLabel.textContent = chosen || "Select Country";
    closeCountryMenu();
  });

  document.addEventListener("click", (e) => {
    if (countryWrap && !countryWrap.contains(e.target)) {
      closeCountryMenu();
    }
  });

  // Payment Method Radio -> Slow Slide Down / Slide Up Description Boxes
  const paymentRadios = Array.from(
    document.querySelectorAll('input[name="payment_method"]')
  );
  const paymentSlides = Array.from(
    document.querySelectorAll("[data-payment-slide]")
  );

  function syncPaymentDescriptions(initial = false) {
    const selected =
      paymentRadios.find((r) => r.checked)?.value || "cod";

    paymentSlides.forEach((box) => {
      const match = box.getAttribute("data-payment-slide") === selected;
      if (match) {
        box.style.maxHeight = initial ? "240px" : `${box.scrollHeight + 36}px`;
        box.style.opacity = "1";
      } else {
        if (initial) {
          box.style.maxHeight = "0px";
          box.style.opacity = "0";
        } else {
          slideClose(box);
        }
      }
    });
  }

  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", () => syncPaymentDescriptions(false));
  });

  syncPaymentDescriptions(true);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
}