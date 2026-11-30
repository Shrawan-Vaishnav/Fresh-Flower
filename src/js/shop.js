export function initShopPage() {
  const container = document.getElementById("shop-products-container");
  if (!container) return;

  const MIN_LIMIT = 50;
  const MAX_LIMIT = 5000;

  const products = [
    {
      id: 2,
      title: "RED ROSE BOUQUET",
      price: 16,
      oldPrice: null,
      badge: "HOT",
      badgeType: "hot",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/2.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
    {
      id: 1,
      title: "PINK FLOWER TREE",
      price: 18,
      oldPrice: 21,
      badge: "10%",
      badgeType: "discount",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/1.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
    {
      id: 4,
      title: "RED ROSE BOUQUET",
      price: 16,
      oldPrice: null,
      badge: "HOT",
      badgeType: "hot",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/4.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
    {
      id: 7,
      title: "PINK FLOWER TREE",
      price: 22,
      oldPrice: 26,
      badge: "10%",
      badgeType: "discount",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/7.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
    {
      id: 3,
      title: "RED ROSE BOUQUET",
      price: 16,
      oldPrice: null,
      badge: "HOT",
      badgeType: "hot",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/3.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
    {
      id: 8,
      title: "PINK FLOWER TREE",
      price: 18,
      oldPrice: 21,
      badge: "10%",
      badgeType: "discount",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/8.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
    {
      id: 5,
      title: "PREMIUM JOYFUL",
      price: 16,
      oldPrice: null,
      badge: "HOT",
      badgeType: "hot",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/4.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
    {
      id: 6,
      title: "PINK FLOWER TREE",
      price: 18,
      oldPrice: 21,
      badge: "10%",
      badgeType: "discount",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/1.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
    {
      id: 9,
      title: "RED ROSE BOUQUET",
      price: 16,
      oldPrice: null,
      badge: "HOT",
      badgeType: "hot",
      img: "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/5.png",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae asperiores sit odit nesciunt, aliquid, deleniti non et ut dolorem!",
    },
  ];

  const state = {
    view: "grid",
    minPrice: MIN_LIMIT,
    maxPrice: 1500,
    search: "",
    sort: "default",
    page: 2,
  };

  const gridBtn = document.getElementById("shop-grid-btn");
  const listBtn = document.getElementById("shop-list-btn");
  const sortSelect = document.getElementById("shop-sort");
  const resultCount = document.getElementById("shop-result-count");
  const minInput = document.getElementById("shop-price-min");
  const maxInput = document.getElementById("shop-price-max");
  const fillBar = document.getElementById("shop-price-fill");
  const priceRangeText = document.getElementById("shop-price-range-text");
  const searchForm = document.getElementById("shop-search-form");
  const searchInput = document.getElementById("shop-search-input");

  function syncPriceRangeUI() {
    const clampedMin = Math.min(Math.max(state.minPrice, MIN_LIMIT), MAX_LIMIT);
    const clampedMax = Math.min(Math.max(state.maxPrice, MIN_LIMIT), MAX_LIMIT);
    state.minPrice = Math.min(clampedMin, clampedMax);
    state.maxPrice = Math.max(clampedMin, clampedMax);

    const minPct = ((state.minPrice - MIN_LIMIT) / (MAX_LIMIT - MIN_LIMIT)) * 100;
    const maxPct = ((state.maxPrice - MIN_LIMIT) / (MAX_LIMIT - MIN_LIMIT)) * 100;

    if (minInput) minInput.value = String(state.minPrice);
    if (maxInput) maxInput.value = String(state.maxPrice);

    if (fillBar) {
      fillBar.style.left = `${minPct}%`;
      fillBar.style.right = `${100 - maxPct}%`;
    }

    if (priceRangeText) {
      priceRangeText.textContent = `$${state.minPrice} - $${state.maxPrice}`;
    }
  }

  function setActiveViewButtons() {
    if (!gridBtn || !listBtn) return;

    if (state.view === "grid") {
      gridBtn.className =
        "w-[40px] h-[40px] flex items-center justify-center bg-[#E55472] text-white transition-colors cursor-pointer";
      listBtn.className =
        "w-[40px] h-[40px] flex items-center justify-center border border-gray-200 text-[#666666] hover:border-[#E55472] hover:text-[#E55472] transition-colors cursor-pointer";
    } else {
      listBtn.className =
        "w-[40px] h-[40px] flex items-center justify-center bg-[#E55472] text-white transition-colors cursor-pointer";
      gridBtn.className =
        "w-[40px] h-[40px] flex items-center justify-center border border-gray-200 text-[#666666] hover:border-[#E55472] hover:text-[#E55472] transition-colors cursor-pointer";
    }
  }

  function updatePaginationUI() {
    document.querySelectorAll(".shop-page-num").forEach((btn) => {
      const isCurrent = Number(btn.dataset.page) === state.page;
      btn.className = isCurrent
        ? "shop-page-num w-9 h-9 rounded-full bg-[#E55472] text-white text-[13px] font-medium flex items-center justify-center transition-colors cursor-pointer"
        : "shop-page-num w-9 h-9 rounded-full border border-gray-200 text-[#555555] hover:border-[#E55472] hover:text-[#E55472] text-[13px] flex items-center justify-center transition-colors cursor-pointer";
    });
  }

  function renderProducts() {
    let filtered = products.filter((p) => {
      if (state.search && !p.title.toLowerCase().includes(state.search.toLowerCase())) {
        return false;
      }
      return true;
    });

    if (state.sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (state.sort === "name-asc") filtered.sort((a, b) => a.title.localeCompare(b.title));

    if (state.view === "list") {
      filtered = filtered.slice(0, 3);
    } else {
      filtered = filtered.slice(0, 9);
    }

    if (resultCount) {
      resultCount.textContent = "Showing 9 of 20 results";
    }

    if (state.view === "grid") {
      container.className = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10";
      container.innerHTML = filtered
        .map(
          (p) => `
          <div class="group text-center">
            <div class="relative bg-[#F9F9F9] overflow-hidden aspect-[4/5] flex items-center justify-center">
              <span class="absolute top-3.5 left-0 z-10 ${p.badgeType === "hot" ? "bg-[#E55472]" : "bg-[#8DC645]"} text-white text-[11px] font-bold px-2.5 py-1 leading-none">
                ${p.badge}
              </span>
              <a href="/product-details.html?id=${p.id}" class="block w-full h-full">
                <img src="${p.img}" alt="${p.title}" class="w-full h-full object-cover">
              </a>
              <div class="absolute bottom-0 inset-x-0 flex items-center bg-[#666666] text-white opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
                <button type="button" title="Quick View"
                  class="w-[46px] h-[42px] shrink-0 flex items-center justify-center text-white hover:bg-[#E55472] border-r border-white/25 transition-colors cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                </button>
                <button type="button" title="Add to Cart"
                  class="flex-1 h-[42px] px-2 flex items-center justify-center text-[12px] font-medium uppercase tracking-[0.04em] text-white hover:bg-[#E55472] border-r border-white/25 whitespace-nowrap transition-colors cursor-pointer">
                  ADD TO CART
                </button>
                <button type="button" title="Wishlist"
                  class="w-[46px] h-[42px] shrink-0 flex items-center justify-center text-white hover:bg-[#E55472] transition-colors cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="m16 3 4 4-4 4" /><path d="M20 7H4" /><path d="m8 21-4-4 4-4" /><path d="M4 17h16" />
                  </svg>
                </button>
              </div>
            </div>
            <h3 class="mt-3.5 text-[12px] font-normal uppercase tracking-[0.04em] text-[#444444]">
              <a href="/product-details.html?id=${p.id}" class="hover:text-[#E55472] transition">${p.title}</a>
            </h3>
            <div class="mt-1 text-[13px] space-x-1.5">
              <span class="font-medium text-[#555555]">$${p.price}</span>
              ${p.oldPrice ? `<span class="text-gray-400 line-through text-[12px]">$${p.oldPrice}</span>` : ""}
            </div>
          </div>`
        )
        .join("");
    } else {
      container.className = "flex flex-col gap-9";
      container.innerHTML = filtered
        .map(
          (p) => `
          <div class="group flex flex-col sm:flex-row items-center gap-7 sm:gap-9">
            <div class="relative w-full sm:w-[270px] shrink-0 bg-[#F9F9F9] overflow-hidden aspect-[4/4.6]">
              <span class="absolute top-3.5 left-0 z-10 ${p.badgeType === "hot" ? "bg-[#E55472]" : "bg-[#8DC645]"} text-white text-[11px] font-bold px-2.5 py-1 leading-none">
                ${p.badge}
              </span>
              <a href="/product-details.html?id=${p.id}" class="block w-full h-full">
                <img src="${p.img}" alt="${p.title}" class="w-full h-full object-cover">
              </a>
            </div>
            <div class="flex-1 text-left">
              <h3 class="text-[18px] font-medium uppercase tracking-[0.03em] text-[#333333]">
                <a href="/product-details.html?id=${p.id}" class="hover:text-[#E55472] transition">${p.title}</a>
              </h3>
              <div class="mt-2 text-[14px] space-x-2">
                <span class="font-medium text-[#444444]">$${p.price}</span>
                ${p.oldPrice ? `<span class="text-gray-400 line-through text-[12.5px]">$${p.oldPrice}</span>` : ""}
              </div>
              <div class="mt-2 text-[12px] text-[#999999] tracking-wider">&#9734;&#9734;&#9734;&#9734;&#9734;</div>
              <p class="mt-3 text-[13px] text-[#666666] leading-[1.7] max-w-[440px]">${p.desc}</p>
              <div class="mt-5 inline-flex items-center bg-[#666666] text-white">
                <button type="button" title="Quick View"
                  class="w-[42px] h-[38px] flex items-center justify-center text-white hover:bg-[#E55472] border-r border-white/25 transition-colors cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                </button>
                <button type="button" title="Add to Cart"
                  class="h-[38px] px-5 flex items-center justify-center text-[11.5px] font-medium uppercase tracking-[0.04em] text-white hover:bg-[#E55472] border-r border-white/25 whitespace-nowrap transition-colors cursor-pointer">
                  ADD TO CART
                </button>
                <button type="button" title="Wishlist"
                  class="w-[42px] h-[38px] flex items-center justify-center text-white hover:bg-[#E55472] transition-colors cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="m16 3 4 4-4 4" /><path d="M20 7H4" /><path d="m8 21-4-4 4-4" /><path d="M4 17h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>`
        )
        .join("");
    }
  }

  minInput?.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    state.minPrice = Math.min(val, state.maxPrice);
    syncPriceRangeUI();
  });

  maxInput?.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    state.maxPrice = Math.max(val, state.minPrice);
    syncPriceRangeUI();
  });

  gridBtn?.addEventListener("click", () => {
    state.view = "grid";
    setActiveViewButtons();
    renderProducts();
  });

  listBtn?.addEventListener("click", () => {
    state.view = "list";
    setActiveViewButtons();
    renderProducts();
  });

  sortSelect?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    state.search = searchInput?.value?.trim() || "";
    renderProducts();
  });

  searchInput?.addEventListener("input", (e) => {
    state.search = e.target.value.trim();
    renderProducts();
  });

  document.getElementById("shop-pagination")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-page]");
    if (!btn) return;
    const val = btn.dataset.page;
    if (val === "prev") state.page = Math.max(1, state.page - 1);
    else if (val === "next") state.page = Math.min(3, state.page + 1);
    else if (!Number.isNaN(Number(val))) state.page = Number(val);
    updatePaginationUI();
    renderProducts();
  });

  syncPriceRangeUI();
  setActiveViewButtons();
  updatePaginationUI();
  renderProducts();
}