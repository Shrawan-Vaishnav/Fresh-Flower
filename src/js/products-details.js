export function initProductDetailsPage() {
  const mainImg = document.getElementById("pd-main-img");
  if (!mainImg) return;

  const DEFAULT_MAIN_IMG =
    "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product/2.png";
  mainImg.src = DEFAULT_MAIN_IMG;
  mainImg.alt = "Pink Flower Tree Red";

  // --- 1. Left Thumbnail Strip: Smooth Upward Scroll + Blur-to-Clear Main Image ---
  const thumbTrack = document.getElementById("pd-thumb-track");
  let thumbButtons = Array.from(document.querySelectorAll(".pd-thumb-btn"));
  const THUMB_STEP = 112; // 100px thumbnail + 12px gap
  let blurTimer = null;

  function syncThumbnailStyles() {
    thumbButtons.forEach((btn, i) => {
      const isTop = i === 0;
      btn.classList.toggle("border-[#E55472]", isTop);
      btn.classList.toggle("border-transparent", !isTop);
    });
  }

  function revealMainImageWithBlur(imgUrl) {
    if (!imgUrl) return;
    clearTimeout(blurTimer);

    mainImg.classList.add(
      "transition-all",
      "duration-300",
      "ease-out",
      "blur-[5px]",
      "opacity-65",
      "scale-[1.01]"
    );

    blurTimer = setTimeout(() => {
      mainImg.src = imgUrl;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          mainImg.classList.remove("blur-[5px]", "opacity-65", "scale-[1.01]");
          mainImg.classList.add("blur-0", "opacity-100", "scale-100");
        });
      });
    }, 90);
  }

  function animateThumbUpToIndex(foundIdx, imgUrl) {
    if (!thumbTrack || !thumbButtons.length) return;

    if (foundIdx <= 0) {
      mainImg.src = imgUrl;
      syncThumbnailStyles();
      return;
    }

    thumbTrack.style.transition = "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)";
    thumbTrack.style.transform = `translateY(-${foundIdx * THUMB_STEP}px)`;
    revealMainImageWithBlur(imgUrl);

    setTimeout(() => {
      const rotated = [
        ...thumbButtons.slice(foundIdx),
        ...thumbButtons.slice(0, foundIdx),
      ];

      thumbTrack.style.transition = "none";
      rotated.forEach((btn) => thumbTrack.appendChild(btn));
      thumbButtons = rotated;
      thumbTrack.style.transform = "translateY(0)";
      syncThumbnailStyles();

      void thumbTrack.offsetHeight;
      requestAnimationFrame(() => {
        thumbTrack.style.transition = "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)";
      });
    }, 340);
  }

  syncThumbnailStyles();

  thumbTrack?.addEventListener("click", (e) => {
    const clickedBtn = e.target.closest(".pd-thumb-btn");
    if (!clickedBtn) return;
    const imgUrl = clickedBtn.dataset.pdThumb;
    if (!imgUrl) return;
    const foundIdx = thumbButtons.findIndex((b) => b === clickedBtn);
    animateThumbUpToIndex(foundIdx, imgUrl);
  });

  // --- 2. Color, Size, Qty, Add to Cart & Tabs ---
  document.querySelectorAll("[data-pd-color]").forEach((dot) => {
    dot.addEventListener("click", () => {
      document.querySelectorAll("[data-pd-color]").forEach((d) => {
        d.classList.remove("ring-2", "ring-offset-2", "ring-[#E55472]");
      });
      dot.classList.add("ring-2", "ring-offset-2", "ring-[#E55472]");
    });
  });

  document.querySelectorAll("[data-pd-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-pd-size]").forEach((b) => {
        b.classList.remove("font-semibold", "text-[#E55472]");
      });
      btn.classList.add("font-semibold", "text-[#E55472]");
    });
  });

  const qtyMinus = document.getElementById("pd-qty-minus");
  const qtyPlus = document.getElementById("pd-qty-plus");
  const qtyVal = document.getElementById("pd-qty-val");
  let qty = 2;

  qtyMinus?.addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    if (qtyVal) qtyVal.textContent = String(qty).padStart(2, "0");
  });

  qtyPlus?.addEventListener("click", () => {
    qty += 1;
    if (qtyVal) qtyVal.textContent = String(qty).padStart(2, "0");
  });

  document.getElementById("pd-add-to-cart")?.addEventListener("click", () => {
    const cartModal = document.getElementById("cart-modal");
    const cartModalCard = document.getElementById("cart-modal-card");
    const cartModalImg = document.getElementById("cart-modal-img");
    const cartModalTitle = document.getElementById("cart-modal-title");
    const titleText =
      document.getElementById("pd-title")?.textContent?.trim() || "Pink Flower Tree Red";

    if (!cartModal || !cartModalCard) return;
    if (cartModalImg) {
      cartModalImg.src = mainImg.src;
      cartModalImg.alt = titleText;
    }
    if (cartModalTitle) {
      cartModalTitle.textContent = titleText;
    }

    cartModal.classList.remove("hidden");
    cartModal.classList.add("flex");
    requestAnimationFrame(() => {
      cartModal.classList.remove("opacity-0");
      cartModalCard.classList.remove("scale-95");
      cartModalCard.classList.add("scale-100");
    });
  });

  document.querySelectorAll("[data-pd-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const target = tabBtn.dataset.pdTab;

      document.querySelectorAll(".pd-tab-btn").forEach((b) => {
        b.classList.remove("bg-[#E55472]");
        b.classList.add("bg-[#333333]");
      });
      tabBtn.classList.remove("bg-[#333333]");
      tabBtn.classList.add("bg-[#E55472]");

      document.querySelectorAll(".pd-tab-panel").forEach((panel) => {
        panel.classList.add("hidden");
      });
      document.getElementById(`pd-panel-${target}`)?.classList.remove("hidden");
    });
  });

  // --- 3. Related Products (8 Images, Infinite Loop, Hover Arrows + Finger Swipe, Click = Refresh Only) ---
  const relViewport = document.getElementById("rel-slider-viewport");
  const relTrack = document.getElementById("rel-slider-track");
  const relPrevBtn = document.getElementById("rel-prev-btn");
  const relNextBtn = document.getElementById("rel-next-btn");

  if (relViewport && relTrack) {
    const baseItems = Array.from(relTrack.querySelectorAll(".rel-item"));
    const totalBase = baseItems.length;

    if (totalBase > 1) {
      baseItems.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute("data-clone", "true");
        relTrack.appendChild(clone);
      });

      const allItems = Array.from(relTrack.querySelectorAll(".rel-item"));
      let currentIndex = 0;
      let isAnimating = false;
      let isDragging = false;
      let dragged = false;
      let startX = 0;
      let currentDragX = 0;
      let baseOffset = 0;

      function getOffsetForIndex(idx) {
        const target = allItems[idx];
        return target ? target.offsetLeft - allItems[0].offsetLeft : 0;
      }

      function applyTransform(idx, animate = true) {
        relTrack.style.transition = animate ? "transform 420ms ease-out" : "none";
        relTrack.style.transform = `translateX(-${getOffsetForIndex(idx)}px)`;
        if (!animate) {
          void relTrack.offsetWidth;
          relTrack.style.transition = "transform 420ms ease-out";
        }
      }

      function slideNext() {
        if (isAnimating) return;
        isAnimating = true;
        currentIndex += 1;
        applyTransform(currentIndex, true);
      }

      function slidePrev() {
        if (isAnimating) return;
        if (currentIndex === 0) {
          currentIndex = totalBase;
          applyTransform(currentIndex, false);
        }
        requestAnimationFrame(() => {
          isAnimating = true;
          currentIndex -= 1;
          applyTransform(currentIndex, true);
        });
      }

      relNextBtn?.addEventListener("click", slideNext);
      relPrevBtn?.addEventListener("click", slidePrev);

      relViewport.addEventListener("pointerdown", (e) => {
        if (isAnimating) return;
        isDragging = true;
        dragged = false;
        startX = e.clientX;
        currentDragX = 0;
        if (currentIndex === 0) {
          currentIndex = totalBase;
          applyTransform(currentIndex, false);
        }
        baseOffset = getOffsetForIndex(currentIndex);
        relTrack.style.transition = "none";
        relViewport.setPointerCapture(e.pointerId);
      });

      relViewport.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        currentDragX = e.clientX - startX;
        if (Math.abs(currentDragX) > 6) dragged = true;
        relTrack.style.transform = `translateX(-${baseOffset - currentDragX}px)`;
      });

      function finishDrag() {
        if (!isDragging) return;
        isDragging = false;
        const moved = currentDragX;
        currentDragX = 0;

        if (Math.abs(moved) > 25) {
          isAnimating = true;
          if (moved < 0) currentIndex += 1;
          else currentIndex -= 1;
          applyTransform(currentIndex, true);
          return;
        }

        applyTransform(currentIndex, true);
      }

      relViewport.addEventListener("pointerup", finishDrag);
      relViewport.addEventListener("pointercancel", () => {
        isDragging = false;
        currentDragX = 0;
        applyTransform(currentIndex, true);
      });

      let touchStartX = 0;
      relViewport.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
      );

      relViewport.addEventListener(
        "touchend",
        (e) => {
          const diffX = touchStartX - e.changedTouches[0].clientX;
          if (Math.abs(diffX) > 35) {
            if (diffX > 0) slideNext();
            else slidePrev();
          }
        },
        { passive: true }
      );

      relTrack.addEventListener("transitionend", (e) => {
        if (e.target !== relTrack || e.propertyName !== "transform") return;
        if (currentIndex >= totalBase) {
          currentIndex = currentIndex % totalBase;
          applyTransform(currentIndex, false);
        } else if (currentIndex < 0) {
          currentIndex = ((currentIndex % totalBase) + totalBase) % totalBase;
          applyTransform(currentIndex, false);
        }
        isAnimating = false;
      });

      window.addEventListener(
        "resize",
        () => {
          if (currentIndex >= totalBase) currentIndex = currentIndex % totalBase;
          applyTransform(currentIndex, false);
          isAnimating = false;
        },
        { passive: true }
      );

      applyTransform(0, false);

      relTrack.addEventListener("click", (e) => {
        const link = e.target.closest("[data-refresh-only]");
        if (!link) return;
        e.preventDefault();
        e.stopPropagation();
        if (!dragged) {
          window.location.reload();
        }
      });
    }
  }
}