const FIXED_CART_ITEMS = [
  {
    id: "Brake-Conversion-Kit",
    title: "Brake Conversion Kit",
    unitPriceText: "$149.00",
    lineTotalText: "$298.00",
    qty: 2,
    img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/1.png",
  },
  {
    id: "OE-Replica-Wheels",
    title: "OE Replica Wheels",
    unitPriceText: "$85.00",
    lineTotalText: "$170.00",
    qty: 2,
    img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/2.png",
  },
  {
    id: "Wheel-Bearing-Retainer",
    title: "Wheel Bearing Retainer",
    unitPriceText: "$75.00",
    lineTotalText: "$150.00",
    qty: 2,
    img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/3.png",
  },
];

const FIXED_SUBTOTAL_TEXT = "$618.00";
const FIXED_SHIPPING_TEXT = "$15.00";
const FIXED_VAT_TEXT = "$00.00";
const FIXED_ORDER_TOTAL_TEXT = "$633.00";

export function initCartPage() {
  const rowsWrap = document.getElementById("cart-items-tbody");
  if (!rowsWrap) return;

  const subtotalEl = document.getElementById("cart-subtotal-val");
  const shippingEl = document.getElementById("cart-shipping-val");
  const vatEl = document.getElementById("cart-vat-val");
  const totalEl = document.getElementById("cart-total-val");
  const couponForm = document.getElementById("cart-coupon-form");
  const applyCouponBtn = document.getElementById("cart-apply-coupon-btn");

  const items = FIXED_CART_ITEMS.map((item) => ({ ...item }));

  function renderFixedSummary() {
    if (subtotalEl) subtotalEl.textContent = FIXED_SUBTOTAL_TEXT;
    if (shippingEl) shippingEl.textContent = FIXED_SHIPPING_TEXT;
    if (vatEl) vatEl.textContent = FIXED_VAT_TEXT;
    if (totalEl) totalEl.textContent = FIXED_ORDER_TOTAL_TEXT;
  }

  function renderCart() {
    rowsWrap.innerHTML = items
      .map(
        (item, index) => `
        <div class="py-7 sm:py-8 flex flex-col md:flex-row items-center md:justify-between gap-5 md:gap-6">
          <div class="flex flex-col md:flex-row items-center gap-4 md:gap-7 flex-1">
            <button type="button" data-cart-cross="${index}" aria-label="Remove item"
              class="text-[#666666] hover:text-[#E55472] text-[15px] leading-none transition-colors cursor-pointer">
              &times;
            </button>

            <a href="/product-details.html"
              class="w-28 h-32 sm:w-32 sm:h-36 bg-[#F9F9F9] overflow-hidden shrink-0 flex items-center justify-center">
              <img src="${item.img}" alt="${item.title}" class="w-full h-full object-cover">
            </a>

            <a href="/product-details.html"
              class="flex-1 text-[16.5px] sm:text-[18px] font-medium text-[#222222] hover:text-[#E55472] transition-colors text-center">
              ${item.title}
            </a>
          </div>

          <div class="flex flex-col md:flex-row items-center gap-5 md:gap-14 lg:gap-20">
            <span class="text-[16px] sm:text-[17px] font-medium text-[#333333]">
              ${item.unitPriceText}
            </span>

            <div class="inline-flex items-center border border-[#EAEAEA] h-[46px] px-2.5 bg-white">
              <button type="button" data-cart-dec="${index}" aria-label="Decrease quantity"
                class="w-8 h-full flex items-center justify-center text-[16px] text-[#666666] hover:text-[#E55472] cursor-pointer">
                -
              </button>
              <span data-cart-qty-val="${index}"
                class="w-11 text-center text-[15px] sm:text-[15.5px] font-medium text-[#333333]">
                ${String(item.qty).padStart(2, "0")}
              </span>
              <button type="button" data-cart-inc="${index}" aria-label="Increase quantity"
                class="w-8 h-full flex items-center justify-center text-[16px] text-[#666666] hover:text-[#E55472] cursor-pointer">
                +
              </button>
            </div>

            <span class="text-[16px] sm:text-[17px] font-bold text-[#222222] md:min-w-[85px] md:text-right">
              ${item.lineTotalText}
            </span>
          </div>
        </div>`
      )
      .join("");

    renderFixedSummary();
  }

  rowsWrap.addEventListener("click", (e) => {
    if (e.target.closest("[data-cart-cross]")) {
      return;
    }

    const incBtn = e.target.closest("[data-cart-inc]");
    if (incBtn) {
      const idx = Number(incBtn.dataset.cartInc);
      if (items[idx]) {
        items[idx].qty += 1;
        const qtySpan = rowsWrap.querySelector(`[data-cart-qty-val="${idx}"]`);
        if (qtySpan) qtySpan.textContent = String(items[idx].qty).padStart(2, "0");
        renderFixedSummary();
      }
      return;
    }

    const decBtn = e.target.closest("[data-cart-dec]");
    if (decBtn) {
      const idx = Number(decBtn.dataset.cartDec);
      if (items[idx]) {
        items[idx].qty = Math.max(1, items[idx].qty - 1);
        const qtySpan = rowsWrap.querySelector(`[data-cart-qty-val="${idx}"]`);
        if (qtySpan) qtySpan.textContent = String(items[idx].qty).padStart(2, "0");
        renderFixedSummary();
      }
    }
  });

  couponForm?.addEventListener("submit", (e) => {
    e.preventDefault();
  });

  applyCouponBtn?.addEventListener("click", () => {});

  renderCart();
}