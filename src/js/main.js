import '../style.css';

import { renderHeader } from './header.js';
import { renderFooter } from './footer.js';
import { initHomePage } from './home.js';
import { initShopPage } from './shop.js';
import { initProductDetailsPage } from './products-details.js';
import { initCartPage } from './cart.js';
import { initCheckoutPage } from './checkout.js';
import { initAccountPage } from './account.js';
import { initRegisterPage } from './register.js';
import { initLoginPage } from './login.js';

// Display Header & Footer
renderHeader();
renderFooter();

// Initialize Home, Shop & Product Details Pages
initHomePage();
initShopPage();
initProductDetailsPage();
initCartPage();
initCheckoutPage();
initAccountPage();
initRegisterPage();
initLoginPage();

// <---------------------------Static Right Slide-Out Cart Drawer------------------------->
(function initHeaderCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-drawer-backdrop");
  const itemsWrap = document.getElementById("cart-drawer-items");
  const subtotalEl = document.getElementById("cart-drawer-subtotal");
  const badgeEl = document.getElementById("header-cart-badge");
  const mobileBadgeEl = document.getElementById("mobile-cart-badge");
  const headerTotalEl = document.getElementById("header-cart-total");

  if (!drawer || !backdrop || !itemsWrap) return;

  const staticCartItems = [
    {
      title: "Premium Joyful",
      price: 65,
      qty: 1,
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/2.png",
    },
    {
      title: "The White Rose",
      price: 85,
      qty: 1,
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/3.png",
    },
    {
      title: "Red Rose Bouquet",
      price: 92,
      qty: 1,
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/4.png",
    },
    {
      title: "Pink Flower Tree",
      price: 68,
      qty: 1,
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/1.png",
    },
  ];

  function renderStaticDrawer() {
    if (badgeEl) badgeEl.textContent = "2";
    if (mobileBadgeEl) mobileBadgeEl.textContent = "2";
    if (headerTotalEl) headerTotalEl.textContent = "$89.25";
    if (subtotalEl) subtotalEl.textContent = "$310.00";

    itemsWrap.innerHTML = staticCartItems
      .map(
        (item) => `
        <div class="relative flex items-center gap-3 sm:gap-4 py-4 sm:py-5">
          <span
            aria-hidden="true"
            class="absolute top-3 left-0 z-10 w-6 h-6 rounded-full bg-white border border-gray-200 text-[#888888] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </span>

          <div class="w-[68px] sm:w-[82px] h-[82px] sm:h-[96px] bg-[#F7F7F7] shrink-0 overflow-hidden flex items-center justify-center">
            <img src="${item.img}" alt="${item.title}" class="w-full h-full object-cover">
          </div>

          <div class="flex-1 min-w-0">
            <h3 class="text-[13px] sm:text-[14px] font-medium text-[#333333] leading-snug">
              ${item.title}
            </h3>
            <p class="mt-1 sm:mt-1.5 text-[12px] sm:text-[13px] text-[#666666]">
              ${item.qty} x $${item.price.toFixed(2)}
            </p>
          </div>
        </div>`
      )
      .join("");
  }

  function openDrawer() {
    renderStaticDrawer();
    drawer.classList.remove("translate-x-full");
    drawer.classList.add("translate-x-0");
    backdrop.classList.remove("opacity-0", "pointer-events-none");
    backdrop.classList.add("opacity-100");
    document.body.classList.add("overflow-hidden");
  }

  function closeDrawer() {
    drawer.classList.remove("translate-x-0");
    drawer.classList.add("translate-x-full");
    backdrop.classList.remove("opacity-100");
    backdrop.classList.add("opacity-0", "pointer-events-none");
    document.body.classList.remove("overflow-hidden");
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("#header-cart-btn, [data-open-cart]");
    if (trigger) {
      e.preventDefault();
      openDrawer();
      return;
    }

    if (e.target.closest("#cart-drawer-close") || e.target === backdrop) {
      closeDrawer();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.classList.contains("translate-x-full")) {
      closeDrawer();
    }
  });

  renderStaticDrawer();
})();

// <---------------------------Add To Cart Modal---------------------------------------->
const cartModal = document.getElementById("cart-modal");
const cartModalCard = document.getElementById("cart-modal-card");
const cartModalImg = document.getElementById("cart-modal-img");
const cartModalTitle = document.getElementById("cart-modal-title");

function openCartModal({ title, image }) {
  if (!cartModal || !cartModalCard) return;
  if (cartModalImg) {
    cartModalImg.src = image || "";
    cartModalImg.alt = title || "Product";
  }
  if (cartModalTitle) {
    cartModalTitle.textContent = title || "Product";
  }

  cartModal.classList.remove("hidden");
  cartModal.classList.add("flex");
  requestAnimationFrame(() => {
    cartModal.classList.remove("opacity-0");
    cartModalCard.classList.remove("scale-95");
    cartModalCard.classList.add("scale-100");
  });
}

function closeCartModal() {
  if (!cartModal || !cartModalCard) return;
  cartModal.classList.add("opacity-0");
  cartModalCard.classList.remove("scale-100");
  cartModalCard.classList.add("scale-95");

  setTimeout(() => {
    cartModal.classList.add("hidden");
    cartModal.classList.remove("flex");
  }, 200);
}

// <---------------------------Quick View & Side Buttons Modal----------------------------->
const qvModal = document.getElementById("quick-view-modal");
const qvCard = document.getElementById("quick-view-card");
const qvImg = document.getElementById("qv-img");
const qvTitle = document.getElementById("qv-title");
const qvPrice = document.getElementById("qv-price");
const qvOldPrice = document.getElementById("qv-old-price");
const qvQtyMinus = document.getElementById("qv-qty-minus");
const qvQtyPlus = document.getElementById("qv-qty-plus");
const qvQtyVal = document.getElementById("qv-qty-val");

let qvQty = 2;

function setQvQty(val) {
  qvQty = Math.max(1, val);
  if (qvQtyVal) {
    qvQtyVal.textContent = String(qvQty).padStart(2, "0");
  }
}

function openQuickViewModal({ title, image, price, oldPrice }) {
  if (!qvModal || !qvCard) return;

  if (qvImg) {
    qvImg.src = image || "";
    qvImg.alt = title || "Product";
  }
  if (qvTitle) {
    qvTitle.textContent = title || "Product";
  }
  if (qvPrice) {
    qvPrice.textContent = price || "$18.00";
  }
  if (qvOldPrice) {
    qvOldPrice.textContent = oldPrice || "";
    qvOldPrice.classList.toggle("hidden", !oldPrice);
  }

  setQvQty(2);

  qvModal.classList.remove("hidden");
  qvModal.classList.add("flex");
  requestAnimationFrame(() => {
    qvModal.classList.remove("opacity-0");
    qvCard.classList.remove("scale-95");
    qvCard.classList.add("scale-100");
  });
}

function closeQuickViewModal() {
  if (!qvModal || !qvCard) return;
  qvModal.classList.add("opacity-0");
  qvCard.classList.remove("scale-100");
  qvCard.classList.add("scale-95");

  setTimeout(() => {
    qvModal.classList.add("hidden");
    qvModal.classList.remove("flex");
  }, 200);
}

qvQtyMinus?.addEventListener("click", () => setQvQty(qvQty - 1));
qvQtyPlus?.addEventListener("click", () => setQvQty(qvQty + 1));

document.querySelectorAll("[data-qv-size]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-qv-size]").forEach((b) => {
      b.classList.remove("font-semibold", "text-[#E55472]");
    });
    btn.classList.add("font-semibold", "text-[#E55472]");
  });
});

document.querySelectorAll("[data-qv-color]").forEach((dot) => {
  dot.addEventListener("click", () => {
    document.querySelectorAll("[data-qv-color]").forEach((d) => {
      d.classList.remove("ring-2", "ring-offset-2", "ring-[#E55472]");
    });
    dot.classList.add("ring-2", "ring-offset-2", "ring-[#E55472]");
  });
});

document.addEventListener("click", (e) => {
  // Related products ke link/image par click ho toh sirf page refresh ho
  if (e.target.closest("[data-refresh-only]")) {
    e.preventDefault();
    window.location.reload();
    return;
  }

  // Sirf product ki images (data-open-product) par click -> /product-details.html
  const productImg = e.target.closest("img[data-open-product]");
  if (productImg) {
    e.preventDefault();
    window.location.href = "/product-details.html";
    return;
  }

  const addBtn = e.target.closest('button[title="Add to Cart"]');
  if (addBtn) {
    const card = addBtn.closest(".group");
    const imgEl = card?.querySelector("img");
    const titleEl = card?.querySelector("h3 a") || card?.querySelector("h3");

    openCartModal({
      title: titleEl?.textContent?.trim() || imgEl?.alt?.trim() || "Product",
      image: imgEl?.src || "",
    });
    return;
  }

  const sideBtn = e.target.closest('button[title="Quick View"], button[title="Wishlist"]');
  if (sideBtn) {
    const card = sideBtn.closest(".group");
    const imgEl = card?.querySelector("img");
    const titleEl = card?.querySelector("h3 a") || card?.querySelector("h3");
    const priceSpans = card?.querySelectorAll("h3 + div span");

    openQuickViewModal({
      title: titleEl?.textContent?.trim() || imgEl?.alt?.trim() || "Product",
      image: imgEl?.src || "",
      price: priceSpans?.[0]?.textContent?.trim() || "",
      oldPrice: priceSpans?.[1]?.textContent?.trim() || "",
    });
    return;
  }

  if (e.target === cartModal || e.target.closest("#cart-modal-close")) {
    closeCartModal();
  }
  if (e.target === qvModal || e.target.closest("#qv-close")) {
    closeQuickViewModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (cartModal && !cartModal.classList.contains("hidden")) closeCartModal();
    if (qvModal && !qvModal.classList.contains("hidden")) closeQuickViewModal();
  }
});