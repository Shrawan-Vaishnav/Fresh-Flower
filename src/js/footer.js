export function renderFooter() {
  const footer = document.querySelector("#footer");
  if (!footer) return;

  footer.innerHTML = `
    <div class="relative bg-[#272727] text-[#CCCCCC] font-['Montserrat',sans-serif]">
      <!-- BRAND LOGO STRIP SLIDER (Non-Selectable & Click/Drag Slide) -->
      <section id="brand-logo-section" class="relative w-full bg-[#F7F7F7] mt-16 lg:mt-24 py-6 border-t border-b border-gray-200 select-none">
        <div class="max-w-[1500px] mx-auto px-4 sm:px-6 relative">

          <!-- Slider Viewport -->
          <div id="brand-slider-viewport" class="overflow-hidden cursor-grab active:cursor-grabbing px-8 sm:px-10">
            <div id="brand-logo-track" class="flex items-center transition-transform duration-500 ease-out">

              <!-- 1. Florist -->
              <div class="brand-slide shrink-0 w-1/2 sm:w-1/3 lg:w-1/6 flex items-center justify-center py-4 px-3">
                <img src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/brand-logo/1.png" alt="Florist Center Garden" draggable="false"
                  class="max-h-[80px] w-auto opacity-75 hover:opacity-100 transition duration-300 object-contain pointer-events-none select-none">
              </div>

              <!-- 2. Nature -->
              <div class="brand-slide shrink-0 w-1/2 sm:w-1/3 lg:w-1/6 flex items-center justify-center py-4 px-3">
                <img src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/brand-logo/2.png" alt="Nature Vintage Logo" draggable="false"
                  class="max-h-[80px] w-auto opacity-75 hover:opacity-100 transition duration-300 object-contain pointer-events-none select-none">
              </div>

              <!-- 3. Anna & John -->
              <div class="brand-slide shrink-0 w-1/2 sm:w-1/3 lg:w-1/6 flex items-center justify-center py-4 px-3">
                <img src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/brand-logo/3.png" alt="Anna & John" draggable="false"
                  class="max-h-[80px] w-auto opacity-75 hover:opacity-100 transition duration-300 object-contain pointer-events-none select-none">
              </div>

              <!-- 4. Anna & John (Leaf) -->
              <div class="brand-slide shrink-0 w-1/2 sm:w-1/3 lg:w-1/6 flex items-center justify-center py-4 px-3">
                <img src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/brand-logo/4.png" alt="Anna & John" draggable="false"
                  class="max-h-[80px] w-auto opacity-75 hover:opacity-100 transition duration-300 object-contain pointer-events-none select-none">
              </div>

              <!-- 5. Claire & Smith -->
              <div class="brand-slide shrink-0 w-1/2 sm:w-1/3 lg:w-1/6 flex items-center justify-center py-4 px-3">
                <img src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/brand-logo/5.png" alt="Claire & Smith" draggable="false"
                  class="max-h-[80px] w-auto opacity-75 hover:opacity-100 transition duration-300 object-contain pointer-events-none select-none">
              </div>

              <!-- 6. Florist -->
              <div class="brand-slide shrink-0 w-1/2 sm:w-1/3 lg:w-1/6 flex items-center justify-center py-4 px-3">
                <img src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/brand-logo/1.png" alt="Florist Center Garden" draggable="false"
                  class="max-h-[80px] w-auto opacity-75 hover:opacity-100 transition duration-300 object-contain pointer-events-none select-none">
              </div>

            </div>
          </div>
        </div>
      </section>

      <!-- MAIN FOOTER COLUMNS -->
      <div class="max-w-[1300px] mx-auto px-4 sm:px-6 pt-20 pb-12">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">

          <!-- 1. MY ACCOOUT (2 cols) -->
          <div class="lg:col-span-2">
            <h3 class="text-[14px] font-semibold uppercase tracking-wider text-white mb-8">
              MY ACCOOUT
            </h3>
            <ul class="space-y-4 text-[13.5px] text-[#B0B0B0]">
              <li><a href="/account.html" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>My account</a></li>
              <li><a href="/checkout.html" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Checkout</a></li>
              <li><a href="/contact.html" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Contact us</a></li>
              <li><a href="/cart.html" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Shopping Cart</a></li>
              <li><a href="/wishlist.html" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Wishlist</a></li>
            </ul>
          </div>

          <!-- 2. QUICK LINKS (2 cols) -->
          <div class="lg:col-span-2">
            <h3 class="text-[14px] font-semibold uppercase tracking-wider text-white mb-8">
              QUICK LINKS
            </h3>
            <ul class="space-y-4 text-[13.5px] text-[#B0B0B0]">
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Store Location</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Orders Tracking</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Size Guide</a></li>
              <li><a href="/account.html" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>My account</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>FAQs</a></li>
            </ul>
          </div>

          <!-- 3. INFORMATION (2 cols) -->
          <div class="lg:col-span-2">
            <h3 class="text-[14px] font-semibold uppercase tracking-wider text-white mb-8">
              INFORMATION
            </h3>
            <ul class="space-y-4 text-[13.5px] text-[#B0B0B0]">
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Privacy Page</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>About us</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Careers</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Delivery Inforamtion</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Term &amp; Conditions</a></li>
            </ul>
          </div>

          <!-- 4. CUSTOMER SERVICE (2 cols) -->
          <div class="lg:col-span-2">
            <h3 class="text-[14px] font-semibold uppercase tracking-wider text-white mb-8">
              CUSTOMER SERVICE
            </h3>
            <ul class="space-y-4 text-[13.5px] text-[#B0B0B0]">
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Shipping Policy</a></li>
              <li><a href="/contact.html" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Help &amp; Contact Us</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Returns &amp; Refunds</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Online Stores</a></li>
              <li><a href="#" class="group/link inline-flex items-center gap-0 hover:text-[#E55472] transition-colors duration-200"><span class="inline-block max-w-0 overflow-hidden opacity-0 group-hover/link:max-w-[20px] group-hover/link:opacity-100 group-hover/link:mr-1 transition-all duration-300 text-[#E55472] font-semibold">//</span>Terms and Conditions</a></li>
            </ul>
          </div>

          <!-- 5. ABOUT OUR SHOP (4 cols) -->
          <div class="lg:col-span-4 lg:pl-6">
            <h3 class="text-[14px] font-semibold uppercase tracking-wider text-white mb-8">
              ABOUT OUR SHOP
            </h3>
            <p class="text-[13.5px] text-[#B0B0B0] leading-[1.7] mb-4">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod incididunt ut labore et dolore
            </p>

            <!-- Contact Info -->
            <ul class="space-y-2.5 text-[13.5px] text-[#B0B0B0]">
              <li class="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="shrink-0 mt-1 text-[#999999]">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Brooklyn, New York, United States</span>
              </li>
              <li class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="shrink-0 text-[#999999]">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.79a2 2 0 0 1-.45 2.11L8.08 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.57 2.79.69A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href="tel:+0123456789" class="hover:text-[#E55472] transition-colors">+0123-456789</a>
              </li>
              <li class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="shrink-0 text-[#999999]">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <a href="mailto:example@example.com" class="hover:text-[#E55472] transition-colors">example@example.com</a>
              </li>
            </ul>

            <!-- Single-Row Payment Method Badges -->
            <div class="flex items-center gap-2 mt-5">
              <span class="bg-[#888888] text-[#222222] text-[9.5px] font-bold tracking-wider px-2 py-0.5 rounded-[2px]">VISA</span>
              <span class="bg-[#888888] text-[#222222] text-[9.5px] font-bold tracking-wider px-2 py-0.5 rounded-[2px]">PayPal</span>
              <span class="bg-[#888888] text-[#222222] text-[9.5px] font-bold tracking-wider px-2 py-0.5 rounded-[2px]">MasterCard</span>
              <span class="bg-[#888888] text-[#222222] text-[9.5px] font-bold tracking-wider px-2 py-0.5 rounded-[2px]">AMEX</span>
              <span class="bg-[#888888] text-[#222222] text-[9.5px] font-bold tracking-wider px-2 py-0.5 rounded-[2px]">DISCOVER</span>
            </div>
          </div>

        </div>
      </div>

      <!-- BOTTOM COPYRIGHT & SOCIAL BAR -->
      <div class="max-w-[1300px] mx-auto border-t border-white/10 mt-6">
        <div class="max-w-[1300px] mx-auto px-4 sm:px-6 py-5 
                    flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#999999] tracking-wide">
          <p class="uppercase">© 2026 - JUST FOR YOU</p>

          <!-- Social Media Icons -->
          <div class="flex items-center gap-5 text-[#B0B0B0]">
            <a href="#" aria-label="Facebook" class="hover:text-[#E55472] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" aria-label="Twitter" class="hover:text-[#E55472] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" aria-label="Pinterest" class="hover:text-[#E55472] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 20l4-9"/><path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"/></svg>
            </a>
            <a href="#" aria-label="Instagram" class="hover:text-[#E55472] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>
        </div>
      </div>

      <!-- DIAMOND SCROLL-TO-TOP BUTTON -->
      <button
        id="scroll-to-top"
        type="button"
        aria-label="Scroll to top"
        class="fixed bottom-18 right-12 z-40 w-10 h-10 bg-white hover:bg-[#E55472] text-[#333333] hover:text-white 
               shadow-lg rotate-45 flex items-center justify-center transition-colors duration-300 cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="-rotate-45">
          <path d="m18 15-6-6-6 6"/>
        </svg>
      </button>

    </div>
  `;

  const scrollBtn = footer.querySelector("#scroll-to-top");
  if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const track = footer.querySelector("#brand-logo-track");
  const viewport = footer.querySelector("#brand-slider-viewport");

  if (track && viewport) {
    const baseSlides = Array.from(track.querySelectorAll(".brand-slide"));
    const totalBase = baseSlides.length;

    if (totalBase > 1) {
      baseSlides.forEach((slide) => {
        const clone = slide.cloneNode(true);
        clone.setAttribute("data-clone", "true");
        track.appendChild(clone);
      });

      const allSlides = Array.from(track.querySelectorAll(".brand-slide"));
      let currentIndex = 0;
      let isAnimating = false;
      let isDragging = false;
      let startX = 0;
      let currentDragX = 0;
      let baseOffset = 0;

      function getOffsetForIndex(idx) {
        const target = allSlides[idx];
        return target ? target.offsetLeft - allSlides[0].offsetLeft : 0;
      }

      function applyTransform(idx, animate = true) {
        track.style.transition = animate ? "transform 500ms ease-out" : "none";
        track.style.transform = `translateX(-${getOffsetForIndex(idx)}px)`;
        if (!animate) {
          void track.offsetWidth;
          track.style.transition = "transform 500ms ease-out";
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

      viewport.addEventListener("pointerdown", (e) => {
        if (isAnimating) return;
        isDragging = true;
        startX = e.clientX;
        currentDragX = 0;
        if (currentIndex === 0) {
          currentIndex = totalBase;
          applyTransform(currentIndex, false);
        }
        baseOffset = getOffsetForIndex(currentIndex);
        track.style.transition = "none";
        viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        currentDragX = e.clientX - startX;
        track.style.transform = `translateX(-${baseOffset - currentDragX}px)`;
      });

      function finishDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        const moved = currentDragX;
        currentDragX = 0;

        if (Math.abs(moved) > 25) {
          if (moved < 0) {
            isAnimating = true;
            currentIndex += 1;
            applyTransform(currentIndex, true);
          } else {
            isAnimating = true;
            currentIndex -= 1;
            applyTransform(currentIndex, true);
          }
          return;
        }

        const rect = viewport.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        if (clickX >= rect.width / 2) {
          slideNext();
        } else {
          slidePrev();
        }
      }

      viewport.addEventListener("pointerup", finishDrag);
      viewport.addEventListener("pointercancel", () => {
        isDragging = false;
        currentDragX = 0;
        applyTransform(currentIndex, true);
      });

      track.addEventListener("transitionend", (e) => {
        if (e.target !== track || e.propertyName !== "transform") return;
        if (currentIndex >= totalBase) {
          currentIndex = currentIndex % totalBase;
          applyTransform(currentIndex, false);
        }
        isAnimating = false;
      });

      window.addEventListener(
        "resize",
        () => {
          applyTransform(currentIndex, false);
          isAnimating = false;
        },
        { passive: true }
      );

      applyTransform(0, false);
    }
  }
}