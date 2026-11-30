export function renderHeader() {
  const header = document.querySelector("#header");
  if (!header) return;

  header.innerHTML = `
    <header class="relative w-full bg-white z-40">
      <!-- TOP HEADER (Height: 125px on Desktop) -->
      <div class="border-b border-gray-100">
        <div class="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-14
                    h-[85px] lg:h-[125px] 
                    flex lg:grid lg:grid-cols-[auto_1fr_auto] items-center justify-between gap-8">

          <!-- 1. LEFT: LOGO -->
          <a href="/index.html" class="shrink-0">
            <img
              src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/logo.png"
              alt="Fiama Logo"
              class="w-[105px] lg:w-[125px] h-auto"
            >
          </a>

          <!-- 2. CENTER: PHONE + SEARCH GROUP -->
          <div class="hidden lg:flex items-center justify-center gap-12 xl:gap-16 w-full px-6">
            
            <!-- PHONE -->
            <div class="flex items-center gap-3.5 shrink-0 py-2 cursor-default">
              <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" 
                   fill="none" stroke="currentColor" stroke-width="1.5" class="text-gray-800">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.79a2 2 0 0 1-.45 2.11L8.08 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.57 2.79.69A2 2 0 0 1 22 16.92z"/>
              </svg>
              <div class="whitespace-nowrap leading-snug">
                <h4 class="text-[13px] tracking-wider text-gray-500 uppercase">PHONE</h4>
                <a href="tel:+0123456789" class="text-[15px] text-gray-900 hover:text-pink-500 transition cursor-pointer">
                  +0123-456-789
                </a>
              </div>
            </div>

            <!-- SEARCH BAR -->
            <form class="flex items-center justify-between border border-gray-300 
                         focus-within:border-pink-400 rounded-full h-[50px] px-6 
                         w-full max-w-[500px] transition">
              <input
                type="text"
                placeholder="Search here..."
                class="w-full min-w-0 outline-none bg-transparent text-[15px] text-gray-700 placeholder:text-gray-500"
              >
              <button type="submit" aria-label="Search" class="shrink-0 text-gray-700 hover:text-pink-500 transition cursor-pointer p-2 -mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" 
                     fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
              </button>
            </form>

          </div>

          <!-- 3. RIGHT: CART + MOBILE HAMBURGER -->
          <div class="flex items-center gap-5 shrink-0">
            <button id="header-cart-btn" type="button"
              class="flex items-center gap-3.5 group py-2 text-left cursor-pointer focus:outline-none">
              <div class="relative shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" 
                     fill="none" stroke="currentColor" stroke-width="1.5" class="text-gray-800 group-hover:text-[#E55472] transition-colors">
                  <path d="M5 8h14l1.5 13h-17L5 8z"/>
                  <path d="M9 9V6a3 3 0 0 1 6 0v3"/>
                </svg>
                <span id="header-cart-badge"
                  class="absolute -top-2 -right-2.5 bg-[#E55472] text-white rounded-full 
                         w-5 h-5 flex items-center justify-center text-[11px] font-medium leading-none">
                  2
                </span>
              </div>
              <div class="hidden sm:block whitespace-nowrap leading-snug">
                <h4 class="text-[12px] tracking-[0.06em] text-gray-500 uppercase font-normal">YOUR CART</h4>
                <p id="header-cart-total" class="text-[#E55472] text-[14px] font-medium mt-0.5">$89.25</p>
              </div>
            </button>

            <!-- HAMBURGER BUTTON -->
            <button
              id="menu-toggle"
              type="button"
              class="lg:hidden text-2xl text-gray-800 hover:text-pink-500 transition p-2 focus:outline-none cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded="false"
              aria-controls="mobile-menu">
              ☰
            </button>
          </div>

        </div>
      </div>

      <!-- DESKTOP NAVIGATION -->
      <div id="sticky-nav-wrapper" class="hidden lg:block w-full bg-white border-b border-gray-100 transition-all duration-300 z-50">
        <div id="sticky-nav-inner" class="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-14 h-[70px] flex items-center justify-center relative">
          
          <!-- STICKY LOGO -->
          <a href="/index.html" id="sticky-logo" class="hidden shrink-0">
            <img
              src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/logo.png"
              alt="Fiama Logo"
              class="w-[115px] h-auto"
            >
          </a>

          <!-- NAVIGATION LINKS -->
          <nav id="sticky-nav-menu" class="flex items-center h-full">
            <ul class="flex items-center gap-6 xl:gap-8 text-[15px] font-normal text-gray-700 uppercase tracking-wider h-full">
              
              <!-- 1. HOME WITH DROPDOWN -->
              <li class="relative group h-full flex items-center">
                <a href="/index.html" class="h-full px-4 flex items-center group-hover:text-pink-500 transition">
                  Home
                </a>

                <div class="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
                            transition-all duration-200 ease-out
                            absolute top-full left-0 w-[235px]
                            bg-white border-t-2 border-pink-500 shadow-[0_15px_35px_rgba(0,0,0,0.08)]
                            py-4 z-50 normal-case tracking-normal text-left">
                  <ul class="text-[15px] text-gray-600">
                    <li><a href="/index.html" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Home Style - 01</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Home Style - 02</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Home Style - 03</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Home Style - 04</a></li>
                  </ul>
                </div>
              </li>

              <!-- 2. PAGES WITH MEGA MENU -->
              <li class="group h-full flex items-center">
                <a href="/account.html" class="h-full px-4 flex items-center group-hover:text-pink-500 transition">
                  Pages
                </a>

                <div class="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
                            transition-all duration-200 ease-out
                            absolute top-full left-1/2 -translate-x-1/2 w-[calc(100%-80px)] max-w-[1180px]
                            bg-white border-t-2 border-pink-500 shadow-[0_15px_35px_rgba(0,0,0,0.08)]
                            p-8 lg:p-10 z-50 normal-case tracking-normal text-left">
                  
                  <div class="grid grid-cols-4 gap-8">
                    
                    <div class="group/col">
                      <h3 class="mb-3">
                        <a href="#" class="block w-full bg-gray-50 border-b border-dashed border-gray-300 px-3.5 py-2.5 text-[15px] font-medium text-gray-800 group-hover/col:text-pink-500 transition">
                          Inner Pages
                        </a>
                      </h3>
                      <ul class="text-[14.5px] text-gray-600">
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">About Us</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Portfolio</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Portfolio - 02</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Portfolio Details</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">FAQ</a></li>
                      </ul>
                    </div>

                    <div class="group/col">
                      <h3 class="mb-3">
                        <a href="#" class="block w-full bg-gray-50 border-b border-dashed border-gray-300 px-3.5 py-2.5 text-[15px] font-medium text-gray-800 group-hover/col:text-pink-500 transition">
                          Inner Pages
                        </a>
                      </h3>
                      <ul class="text-[14.5px] text-gray-600">
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Google Map Locations</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">404</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Contact</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Coming Soon</a></li>
                      </ul>
                    </div>

                    <div class="group/col">
                      <h3 class="mb-3">
                        <a href="/shop.html" class="block w-full bg-gray-50 border-b border-dashed border-gray-300 px-3.5 py-2.5 text-[15px] font-medium text-gray-800 group-hover/col:text-pink-500 transition">
                          Shop Pages
                        </a>
                      </h3>
                      <ul class="text-[14.5px] text-gray-600">
                        <li><a href="/shop.html" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Shop</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Shop Grid</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Shop Left sidebar</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Shop right sidebar</a></li>
                        <li><a href="/product-details.html" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">Shop details</a></li>
                      </ul>
                    </div>

                    <div class="group/col">
                      <h3 class="mb-3">
                        <a href="#" class="block w-full bg-gray-50 border-b border-dashed border-gray-300 px-3.5 py-2.5 text-[15px] font-medium text-gray-800 group-hover/col:text-pink-500 transition">
                          Blog Pages
                        </a>
                      </h3>
                      <ul class="text-[14.5px] text-gray-600">
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">News</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">News Grid</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">News Left sidebar</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">News Right sidebar</a></li>
                        <li><a href="#" class="block w-full px-3.5 py-2 hover:text-pink-500 transition">News details</a></li>
                      </ul>
                    </div>

                  </div>
                </div>
              </li>

              <!-- 3. SHOP WITH DROPDOWN -->
              <li class="relative group h-full flex items-center">
                <a href="/shop.html" class="h-full px-4 flex items-center group-hover:text-pink-500 transition">
                  Shop
                </a>

                <div class="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
                            transition-all duration-200 ease-out
                            absolute top-full left-0 w-[245px]
                            bg-white border-t-2 border-pink-500 shadow-[0_15px_35px_rgba(0,0,0,0.08)]
                            py-4 z-50 normal-case tracking-normal text-left">
                  <ul class="text-[15px] text-gray-600">
                    <li><a href="/shop.html" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Shop</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Shop Grid</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Shop Left sidebar</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Shop right sidebar</a></li>
                    <li><a href="/product-details.html" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Shop details</a></li>
                    
                    <li class="relative group/sub">
                      <a href="#" class="w-full px-7 py-2.5 flex items-center justify-between group-hover/sub:text-pink-500 transition">
                        <span>Other Pages</span>
                        <span>&gt;&gt;</span>
                      </a>
                      <ul class="invisible opacity-0 translate-x-2 group-hover/sub:visible group-hover/sub:opacity-100 group-hover/sub:translate-x-0
                                 transition-all duration-200 ease-out
                                 absolute top-0 left-full w-[210px]
                                 bg-white border-t-2 border-pink-500 shadow-[0_15px_35px_rgba(0,0,0,0.08)]
                                 py-3 z-50 text-[14.5px] text-gray-600">
                        <li><a href="/cart.html" class="block w-full px-6 py-2 hover:text-pink-500 transition">Cart</a></li>
                        <li><a href="#" class="block w-full px-6 py-2 hover:text-pink-500 transition">Wishlist</a></li>
                        <li><a href="#" class="block w-full px-6 py-2 hover:text-pink-500 transition">Checkout</a></li>
                        <li><a href="#" class="block w-full px-6 py-2 hover:text-pink-500 transition">Order Tracking</a></li>
                        <li><a href="/account.html" class="block w-full px-6 py-2 hover:text-pink-500 transition">My Account</a></li>
                        <li><a href="#" class="block w-full px-6 py-2 hover:text-pink-500 transition">Sign in</a></li>
                        <li><a href="#" class="block w-full px-6 py-2 hover:text-pink-500 transition">Registration</a></li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </li>

              <!-- 4. PORTFOLIO WITH DROPDOWN -->
              <li class="relative group h-full flex items-center">
                <a href="#" class="h-full px-4 flex items-center group-hover:text-pink-500 transition">
                  Portfolio
                </a>

                <div class="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
                            transition-all duration-200 ease-out
                            absolute top-full left-0 w-[235px]
                            bg-white border-t-2 border-pink-500 shadow-[0_15px_35px_rgba(0,0,0,0.08)]
                            py-4 z-50 normal-case tracking-normal text-left">
                  <ul class="text-[15px] text-gray-600">
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Portfolio</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Portfolio - 02</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">Portfolio Details</a></li>
                  </ul>
                </div>
              </li>

              <!-- 5. NEWS WITH DROPDOWN -->
              <li class="relative group h-full flex items-center">
                <a href="#" class="h-full px-4 flex items-center group-hover:text-pink-500 transition">
                  News
                </a>

                <div class="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
                            transition-all duration-200 ease-out
                            absolute top-full left-0 w-[245px]
                            bg-white border-t-2 border-pink-500 shadow-[0_15px_35px_rgba(0,0,0,0.08)]
                            py-4 z-50 normal-case tracking-normal text-left">
                  <ul class="text-[15px] text-gray-600">
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">News</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">News Grid</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">News Left sidebar</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">News Right sidebar</a></li>
                    <li><a href="#" class="block w-full px-7 py-2.5 hover:text-pink-500 transition">News details</a></li>
                  </ul>
                </div>
              </li>

              <!-- 6. CONTACT -->
              <li class="h-full flex items-center">
                <a href="#" class="h-full px-4 flex items-center hover:text-pink-500 transition">Contact</a>
              </li>

            </ul>
          </nav>

        </div>
      </div>

      <!-- Spacer to prevent page jump when desktop nav becomes fixed -->
      <div id="sticky-nav-spacer" class="hidden h-[70px]"></div>

      <!-- MOBILE SLIDE-OUT DRAWER BACKDROP -->
      <div id="mobile-menu-backdrop"
           class="lg:hidden fixed inset-0 bg-black/50 z-40 opacity-0 pointer-events-none transition-opacity duration-300 ease-out"></div>

      <!-- MOBILE SLIDE-OUT DRAWER -->
      <aside id="mobile-menu"
             class="lg:hidden fixed top-0 left-0 h-screen w-[310px] max-w-[85vw] bg-white shadow-2xl z-50 overflow-y-auto flex flex-col justify-between py-6 -translate-x-full transition-transform duration-300 ease-out">
        <div>
        
          <!-- Drawer Top: Logo + Close Button -->
          <div class="mt-8 flex items-center justify-between px-6 pb-4 border-b border-gray-100">
            <a href="/index.html" class="shrink-0">
              <img
                src="https://tunatheme.com/tf/html/fiama-preview/fiama/img/logo.png"
                alt="Fiama Logo"
                class="w-[105px] h-auto"
              >
            </a>
            <button
              id="mobile-menu-close"
              type="button"
              aria-label="Close navigation menu"
              class="text-gray-700 hover:text-[#E55472] text-xl leading-none p-1.5 transition cursor-pointer">
              ✕
            </button>
          </div>

          <!-- Search Input -->
          <div class="px-6 mt-5">
            <form class="flex items-center justify-between bg-gray-50 border border-gray-100 h-[46px] px-4 focus-within:border-[#E55472] transition">
              <input
                type="text"
                placeholder="Search..."
                class="w-full outline-none text-[15px] text-gray-600 placeholder:text-gray-400 bg-transparent"
              >
              <button type="submit" aria-label="Search" class="text-gray-600 hover:text-[#E55472] pl-2 cursor-pointer transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" 
                     fill="none" stroke="currentColor" stroke-width="1.6">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
              </button>
            </form>
          </div>

          <!-- Menu Links with Larger Font, Line Spacing & Pink Hover -->
          <ul class="flex flex-col px-6 mt-6 text-[15px] font-medium uppercase tracking-wider text-gray-600 leading-loose divide-y divide-gray-100">
            <li>
              <button type="button" data-acc-btn aria-expanded="false"
                class="w-full py-3.5 flex items-center justify-between uppercase hover:text-[#E55472] transition cursor-pointer">
                <span>Home</span>
                <span data-acc-icon class="text-lg leading-none text-gray-500 hover:text-[#E55472] transition-transform duration-300">+</span>
              </button>
              <div data-acc-panel class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out">
                <div class="overflow-hidden">
                  <ul class="mt-1 pl-4 pb-3 space-y-2.5 normal-case font-normal text-[15px] text-gray-600 border-l border-gray-200 leading-loose">
                    <li><a href="/index.html" class="block w-full py-1 hover:text-[#E55472] transition">Home Style - 01</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Home Style - 02</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Home Style - 03</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Home Style - 04</a></li>
                  </ul>
                </div>
              </div>
            </li>

            <li>
              <a href="#" class="block w-full py-3.5 hover:text-[#E55472] transition">About Us</a>
            </li>

            <li>
              <button type="button" data-acc-btn aria-expanded="false"
                class="w-full py-3.5 flex items-center justify-between uppercase hover:text-[#E55472] transition cursor-pointer">
                <span>Shop</span>
                <span data-acc-icon class="text-lg leading-none text-gray-500 hover:text-[#E55472] transition-transform duration-300">+</span>
              </button>
              <div data-acc-panel class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out">
                <div class="overflow-hidden">
                  <ul class="mt-1 pl-4 pb-3 space-y-2.5 normal-case font-normal text-[15px] text-gray-600 border-l border-gray-200 leading-loose">
                    <li><a href="/shop.html" class="block w-full py-1 hover:text-[#E55472] transition">Shop</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Shop Grid</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Shop Left sidebar</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Shop right sidebar</a></li>
                    <li><a href="/product-details.html" class="block w-full py-1 hover:text-[#E55472] transition">Shop details</a></li>
                    <li><a href="/cart.html" class="block w-full py-1 hover:text-[#E55472] transition">Cart</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Wishlist</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Checkout</a></li>
                    <li><a href="/account.html" class="block w-full py-1 hover:text-[#E55472] transition">My Account</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Sign in</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Registration</a></li>
                  </ul>
                </div>
              </div>
            </li>

            <li>
              <button type="button" data-acc-btn aria-expanded="false"
                class="w-full py-3.5 flex items-center justify-between uppercase hover:text-[#E55472] transition cursor-pointer">
                <span>News</span>
                <span data-acc-icon class="text-lg leading-none text-gray-500 hover:text-[#E55472] transition-transform duration-300">+</span>
              </button>
              <div data-acc-panel class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out">
                <div class="overflow-hidden">
                  <ul class="mt-1 pl-4 pb-3 space-y-2.5 normal-case font-normal text-[15px] text-gray-600 border-l border-gray-200 leading-loose">
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">News</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">News Grid</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">News Left sidebar</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">News Right sidebar</a></li>
                    <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">News details</a></li>
                  </ul>
                </div>
              </div>
            </li>

            <li>
              <button type="button" data-acc-btn aria-expanded="false"
                class="w-full py-3.5 flex items-center justify-between uppercase hover:text-[#E55472] transition cursor-pointer">
                <span>Pages</span>
                <span data-acc-icon class="text-lg leading-none text-gray-500 hover:text-[#E55472] transition-transform duration-300">+</span>
              </button>
              <div data-acc-panel class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out">
                <div class="overflow-hidden">
                  <div class="mt-1 pl-4 pb-3 space-y-2.5 normal-case font-normal text-[15px] text-gray-600 border-l border-gray-200 leading-loose">
                    <p class="pt-1 text-xs font-semibold uppercase text-gray-800 hover:text-[#E55472] transition">Inner Pages</p>
                    <ul class="space-y-2">
                      <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">About Us</a></li>
                      <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Portfolio</a></li>
                      <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Portfolio - 02</a></li>
                      <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Portfolio Details</a></li>
                      <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">FAQ</a></li>
                      <li><a href="#" class="block w-full py-1 hover:text-[#E55472] transition">Contact</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li>
              <a href="#" class="block w-full py-3.5 hover:text-[#E55472] transition">Contact</a>
            </li>
          </ul>

          <!-- Account, Wishlist, Cart Action Boxes -->
          <div class="px-6 mt-6 pt-5 border-t border-gray-100 space-y-3.5">
            <a href="/account.html" class="group flex items-center gap-3.5 text-[15px] leading-relaxed text-gray-600 hover:text-[#E55472] transition">
              <span class="w-10 h-10 border border-gray-200 group-hover:border-[#E55472] group-hover:text-[#E55472] flex items-center justify-center text-gray-600 shrink-0 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" 
                     fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M20 21a8 8 0 0 0-16 0"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <span>My Account</span>
            </a>

            <a href="#" class="group flex items-center gap-3.5 text-[15px] leading-relaxed text-gray-600 hover:text-[#E55472] transition">
              <span class="w-10 h-10 border border-gray-200 group-hover:border-[#E55472] group-hover:text-[#E55472] flex items-center justify-center text-gray-600 shrink-0 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" 
                     fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                <span class="text-[11px] ml-0.5 text-gray-500 group-hover:text-[#E55472] transition">3</span>
              </span>
              <span>Wishlist</span>
            </a>

            <button type="button" data-open-cart class="w-full group flex items-center gap-3.5 text-[15px] leading-relaxed text-gray-600 hover:text-[#E55472] transition cursor-pointer text-left">
              <span class="w-10 h-10 border border-gray-200 group-hover:border-[#E55472] group-hover:text-[#E55472] flex items-center justify-center text-gray-600 shrink-0 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" 
                     fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M5 8h14l1.5 13h-17L5 8z"/>
                  <path d="M9 9V6a3 3 0 0 1 6 0v3"/>
                </svg>
                <span id="mobile-cart-badge" class="text-[11px] ml-0.5 text-gray-500 group-hover:text-[#E55472] transition">2</span>
              </span>
              <span>Shoping Cart</span>
            </button>
          </div>
        </div>

        <!-- Drawer Bottom: Social Icons -->
        <div class="px-6 mt-6 pt-5 border-t border-gray-100 flex items-center gap-2.5 text-gray-600">
          <a href="#" aria-label="Facebook" class="w-9 h-9 bg-gray-50 hover:bg-[#E55472] hover:text-white flex items-center justify-center text-xs font-medium transition">
            f
          </a>
          <a href="#" aria-label="Twitter" class="w-9 h-9 bg-gray-50 hover:bg-[#E55472] hover:text-white flex items-center justify-center transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
            </svg>
          </a>
          <a href="#" aria-label="Pinterest" class="w-9 h-9 bg-gray-50 hover:bg-[#E55472] hover:text-white flex items-center justify-center text-xs font-medium transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="9"/>
              <path d="M9 17c.5-2 1-4 1.5-6-.3-.6-.4-1.3-.2-2 .3-1.1 1.4-1.7 2.5-1.4 1.2.3 1.8 1.5 1.5 2.7-.2.9-.8 1.7-1.7 1.9"/>
            </svg>
          </a>
          <a href="#" aria-label="Instagram" class="w-9 h-9 bg-gray-50 hover:bg-[#E55472] hover:text-white flex items-center justify-center transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1"/>
            </svg>
          </a>
        </div>
      </aside>

      <!-- RESPONSIVE RIGHT SLIDE-OUT CART DRAWER BACKDROP -->
      <div id="cart-drawer-backdrop"
           class="fixed inset-0 bg-black/50 z-[90] opacity-0 pointer-events-none transition-opacity duration-300 ease-out"></div>

      <!-- RESPONSIVE RIGHT SLIDE-OUT CART DRAWER -->
      <aside id="cart-drawer"
             aria-label="Shopping Cart"
             class="fixed top-0 right-0 h-dvh w-[310px] sm:w-[410px] max-w-[85vw] bg-white shadow-2xl z-[100] flex flex-col justify-between translate-x-full transition-transform duration-300 ease-out">

        <!-- Top Bar: CART + Close (X) -->
        <div class="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 shrink-0">
          <h2 class="text-[13px] sm:text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#222222]">
            CART
          </h2>
          <button
            id="cart-drawer-close"
            type="button"
            aria-label="Close cart drawer"
            class="text-[#222222] hover:text-[#E55472] text-xl leading-none p-1 transition-colors cursor-pointer">
            &times;
          </button>
        </div>

        <!-- Static Cart Items List (No Add / No Delete) -->
        <div id="cart-drawer-items" class="flex-1 overflow-y-auto px-4 sm:px-6 divide-y divide-gray-200"></div>

        <!-- Bottom Summary + Actions -->
        <div class="px-4 sm:px-6 pt-3.5 sm:pt-4 pb-5 sm:pb-6 border-t border-gray-200 bg-white shrink-0">
          <div class="flex items-center justify-between py-1.5 sm:py-2">
            <span class="text-[14px] sm:text-[15px] font-semibold text-[#222222]">Subtotal:</span>
            <span id="cart-drawer-subtotal" class="text-[14px] sm:text-[15px] font-semibold text-[#E55472]">$310.00</span>
          </div>

          <div class="mt-3 sm:mt-4 grid grid-cols-2 gap-2.5 sm:gap-3.5">
            <a
              href="/cart.html"
              class="h-[40px] sm:h-[44px] bg-[#E55472] hover:bg-[#222222] text-white text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider flex items-center justify-center transition-colors">
              VIEW CART
            </a>
            <a
              href="/checkout.html"
              class="h-[40px] sm:h-[44px] bg-[#555555] hover:bg-[#E55472] text-white text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider flex items-center justify-center transition-colors">
              CHECKOUT
            </a>
          </div>

          <p class="mt-3 sm:mt-4 text-[12px] sm:text-[13px] text-[#555555] leading-snug">
            Free Shipping on All Orders Over $100!
          </p>
        </div>

      </aside>
    </header>
  `;

  // MOBILE SLIDE-OUT DRAWER FUNCTIONALITY (Left In & Left Out)
  const menuToggle = header.querySelector("#menu-toggle");
  const mobileMenu = header.querySelector("#mobile-menu");
  const mobileBackdrop = header.querySelector("#mobile-menu-backdrop");
  const mobileClose = header.querySelector("#mobile-menu-close");
  let isDrawerOpen = false;
  let closeTimer = null;

  function openMobileDrawer() {
    if (!mobileMenu || !mobileBackdrop || isDrawerOpen) return;
    isDrawerOpen = true;
    clearTimeout(closeTimer);

    mobileBackdrop.classList.remove("pointer-events-none");
    document.body.classList.add("overflow-hidden");
    menuToggle?.setAttribute("aria-expanded", "true");

    requestAnimationFrame(() => {
      mobileBackdrop.classList.remove("opacity-0");
      mobileBackdrop.classList.add("opacity-100");
      mobileMenu.classList.remove("-translate-x-full");
      mobileMenu.classList.add("translate-x-0");
    });
  }

  function closeMobileDrawer() {
    if (!mobileMenu || !mobileBackdrop || !isDrawerOpen) return;
    isDrawerOpen = false;

    mobileBackdrop.classList.remove("opacity-100");
    mobileBackdrop.classList.add("opacity-0", "pointer-events-none");
    mobileMenu.classList.remove("translate-x-0");
    mobileMenu.classList.add("-translate-x-full");
    menuToggle?.setAttribute("aria-expanded", "false");

    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!isDrawerOpen) {
        document.body.classList.remove("overflow-hidden");
      }
    }, 300);
  }

  menuToggle?.addEventListener("click", () => {
    if (isDrawerOpen) {
      closeMobileDrawer();
    } else {
      openMobileDrawer();
    }
  });

  mobileClose?.addEventListener("click", closeMobileDrawer);
  mobileBackdrop?.addEventListener("click", closeMobileDrawer);

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileDrawer();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isDrawerOpen) {
      closeMobileDrawer();
    }
  });

  // MOBILE ACCORDIONS (Smooth Expand Down & Collapse Up)
  header.querySelectorAll("[data-acc-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector("[data-acc-icon]");
      if (!panel || !icon) return;

      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      if (isExpanded) {
        panel.classList.remove("grid-rows-[1fr]");
        panel.classList.add("grid-rows-[0fr]");
        icon.textContent = "+";
        icon.classList.remove("rotate-45");
        btn.setAttribute("aria-expanded", "false");
      } else {
        panel.classList.remove("grid-rows-[0fr]");
        panel.classList.add("grid-rows-[1fr]");
        icon.textContent = "−";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // STICKY HEADER LOCK AT LEFT/RIGHT SLIDER ARROWS LEVEL
  const stickyWrapper = header.querySelector("#sticky-nav-wrapper");
  const stickyInner = header.querySelector("#sticky-nav-inner");
  const stickyLogo = header.querySelector("#sticky-logo");
  const stickySpacer = header.querySelector("#sticky-nav-spacer");

  let isSticky = false;
  let slideRaf = null;

  function handleStickyScroll() {
    if (!stickyWrapper || !stickyInner || !stickyLogo || !stickySpacer) return;

    const arrowBtn = document.querySelector("#prev-slide, #next-slide");
    const triggerPoint = arrowBtn
      ? arrowBtn.getBoundingClientRect().top + window.scrollY
      : 480;

    if (window.scrollY >= triggerPoint) {
      if (!isSticky) {
        isSticky = true;
        cancelAnimationFrame(slideRaf);

        stickyWrapper.style.transition = "none";
        stickyWrapper.style.transform = "translateY(-100%)";

        stickyWrapper.classList.remove("border-gray-100");
        stickyWrapper.classList.add(
          "fixed",
          "top-0",
          "left-0",
          "shadow-[0_1px_6px_rgba(0,0,0,0.2)]",
          "border-transparent"
        );

        stickyInner.classList.remove("justify-center", "max-w-[1360px]");
        stickyInner.classList.add("justify-between", "max-w-[1180px]", "lg:px-20");
        stickyLogo.classList.remove("hidden");
        stickySpacer.classList.remove("hidden");

        void stickyWrapper.offsetHeight;

        slideRaf = requestAnimationFrame(() => {
          slideRaf = requestAnimationFrame(() => {
            stickyWrapper.style.transition = "transform 200ms ease-out";
            stickyWrapper.style.transform = "translateY(0)";
          });
        });
      }
    } else if (isSticky) {
      isSticky = false;
      cancelAnimationFrame(slideRaf);

      stickyWrapper.style.transition = "none";
      stickyWrapper.style.transform = "";

      stickyWrapper.classList.remove(
        "fixed",
        "top-0",
        "left-0",
        "shadow-[0_1px_6px_rgba(0,0,0,0.2)]",
        "border-transparent"
      );
      stickyWrapper.classList.add("border-gray-100");

      stickyInner.classList.remove("justify-between", "max-w-[1180px]", "lg:px-20");
      stickyInner.classList.add("justify-center", "max-w-[1360px]");
      stickyLogo.classList.add("hidden");
      stickySpacer.classList.add("hidden");
    }
  }

  window.addEventListener("scroll", handleStickyScroll, { passive: true });
  handleStickyScroll();
}