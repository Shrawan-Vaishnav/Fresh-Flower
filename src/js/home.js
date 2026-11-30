// Hero section Animation (Manual Control + 2 Dots + Mobile Touch Swipe)
function initHeroSlider() {
  const track = document.getElementById("slides-track");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");
  const dotsWrap = document.getElementById("hero-dots");
  if (!track) return;

  const slides = Array.from(track.querySelectorAll(".slide-item"));
  const totalSlides = slides.length;
  if (!totalSlides) return;

  let currentIndex = 0;
  let touchStartX = 0;

  function syncHeroDots() {
    if (!dotsWrap) return;
    const dotButtons = Array.from(dotsWrap.querySelectorAll("[data-hero-dot]"));
    dotButtons.forEach((dot, i) => {
      dot.className =
        i === currentIndex
          ? "w-2.5 h-2.5 rounded-full bg-[#E55472] transition-colors cursor-pointer"
          : "w-2.5 h-2.5 rounded-full bg-gray-400/70 hover:bg-[#E55472] transition-colors cursor-pointer";
    });
  }

  function updateSlider() {
    slides.forEach((slide, index) => {
      if (index === currentIndex) {
        slide.classList.remove("opacity-0", "z-0", "pointer-events-none", "slide-active");
        slide.classList.add("opacity-100", "z-10", "pointer-events-auto");
        void slide.offsetWidth;
        slide.classList.add("slide-active");
      } else {
        slide.classList.remove("opacity-100", "z-10", "pointer-events-auto", "slide-active");
        slide.classList.add("opacity-0", "z-0", "pointer-events-none");
      }
    });
    syncHeroDots();
  }

  function goToSlide(index) {
    currentIndex = ((index % totalSlides) + totalSlides) % totalSlides;
    updateSlider();
  }

  nextBtn?.addEventListener("click", () => goToSlide(currentIndex + 1));
  prevBtn?.addEventListener("click", () => goToSlide(currentIndex - 1));

  dotsWrap?.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-hero-dot]");
    if (!dot) return;
    goToSlide(Number(dot.dataset.heroDot));
  });

  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  track.addEventListener(
    "touchend",
    (e) => {
      const diffX = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) goToSlide(currentIndex + 1);
        else goToSlide(currentIndex - 1);
      }
    },
    { passive: true }
  );

  updateSlider();
}

// Helper: Mobile (<640px) 5 Dots Scroll + Desktop (>=640px) Continuous Loop Arrows
function createMobileDotsDesktopArrows({
  grid,
  prevBtn,
  nextBtn,
  dotsWrap,
  itemSelector,
  dotAttr,
  labelPrefix,
}) {
  const baseItems = Array.from(grid.querySelectorAll(itemSelector));
  const totalBase = baseItems.length;
  if (totalBase <= 1) return;

  const DOT_COUNT = 5;
  const isMobile = () => window.innerWidth < 640;

  baseItems.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute("data-clone", "true");
    grid.appendChild(clone);
  });

  const allItems = Array.from(grid.querySelectorAll(itemSelector));
  let desktopIndex = 0;
  let mobileDot = 0;
  let isAnimating = false;
  let lockTimer = null;
  let touchStartX = 0;

  function lockAnimation() {
    isAnimating = true;
    clearTimeout(lockTimer);
    lockTimer = setTimeout(() => {
      isAnimating = false;
    }, 600);
  }

  function unlockAnimation() {
    isAnimating = false;
    clearTimeout(lockTimer);
  }

  function getOffsetForItemIndex(idx) {
    const clampedIdx = Math.max(0, Math.min(idx, allItems.length - 1));
    const target = allItems[clampedIdx];
    return target ? target.offsetLeft - allItems[0].offsetLeft : 0;
  }

  function renderMobileDots() {
    if (!dotsWrap) return;
    if (!isMobile()) {
      dotsWrap.innerHTML = "";
      return;
    }

    dotsWrap.innerHTML = Array.from({ length: DOT_COUNT })
      .map(
        (_, i) => `
        <button type="button" data-${dotAttr}="${i}" aria-label="${labelPrefix} ${i + 1}"
          class="w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
            i === mobileDot ? "bg-[#E55472]" : "bg-gray-300 hover:bg-[#E55472]"
          }"></button>`
      )
      .join("");
  }

  function setGridX(px, animate = true) {
    grid.style.transition = animate ? "transform 450ms ease-out" : "none";
    grid.style.transform = `translateX(-${px}px)`;
    if (!animate) {
      void grid.offsetWidth;
      grid.style.transition = "transform 450ms ease-out";
    }
  }

  function applyDesktop(idx, animate = true) {
    desktopIndex = idx;
    setGridX(getOffsetForItemIndex(desktopIndex), animate);
    renderMobileDots();
  }

  function applyMobile(dotIdx, animate = true) {
    mobileDot = ((dotIdx % DOT_COUNT) + DOT_COUNT) % DOT_COUNT;
    const itemIdx = Math.min(mobileDot, allItems.length - 1);
    setGridX(getOffsetForItemIndex(itemIdx), animate);
    renderMobileDots();
  }

  function syncForViewport(animate = false) {
    if (isMobile()) {
      applyMobile(mobileDot, animate);
    } else {
      if (desktopIndex >= totalBase) desktopIndex = desktopIndex % totalBase;
      applyDesktop(desktopIndex, animate);
    }
  }

  nextBtn?.addEventListener("click", () => {
    if (isMobile() || isAnimating) return;
    lockAnimation();
    applyDesktop(desktopIndex + 1, true);
  });

  prevBtn?.addEventListener("click", () => {
    if (isMobile() || isAnimating) return;
    if (desktopIndex === 0) {
      desktopIndex = totalBase;
      applyDesktop(desktopIndex, false);
    }
    lockAnimation();
    requestAnimationFrame(() => {
      applyDesktop(desktopIndex - 1, true);
    });
  });

  dotsWrap?.addEventListener("click", (e) => {
    const dot = e.target.closest(`[data-${dotAttr}]`);
    if (!dot || !isMobile()) return;
    applyMobile(Number(dot.getAttribute(`data-${dotAttr}`)), true);
  });

  grid.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  grid.addEventListener(
    "touchend",
    (e) => {
      if (!isMobile()) return;
      const diffX = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) applyMobile(mobileDot + 1, true);
        else applyMobile(mobileDot - 1, true);
      }
    },
    { passive: true }
  );

  grid.addEventListener("transitionend", (e) => {
    if (e.target !== grid || e.propertyName !== "transform") return;
    if (!isMobile() && desktopIndex >= totalBase) {
      applyDesktop(desktopIndex % totalBase, false);
    }
    unlockAnimation();
  });

  window.addEventListener(
    "resize",
    () => {
      unlockAnimation();
      syncForViewport(false);
    },
    { passive: true }
  );

  syncForViewport(false);
}

function initNewsSlider() {
  const grid = document.getElementById("news-grid");
  const prevBtn = document.getElementById("news-prev");
  const nextBtn = document.getElementById("news-next");
  const dotsWrap = document.getElementById("latest-news-dots");
  if (!grid) return;

  createMobileDotsDesktopArrows({
    grid,
    prevBtn,
    nextBtn,
    dotsWrap,
    itemSelector: "article",
    dotAttr: "news-dot",
    labelPrefix: "News slide",
  });
}

function initTopProductsSlider() {
  const grid = document.getElementById("top-products-grid");
  const prevBtn = document.getElementById("top-prev");
  const nextBtn = document.getElementById("top-next");
  const dotsWrap = document.getElementById("top-products-dots");
  if (!grid) return;

  createMobileDotsDesktopArrows({
    grid,
    prevBtn,
    nextBtn,
    dotsWrap,
    itemSelector: ".top-prod-item",
    dotAttr: "top-dot",
    labelPrefix: "Top products slide",
  });
}

export function initHomePage() {
  initHeroSlider();
  initNewsSlider();
  initTopProductsSlider();
}