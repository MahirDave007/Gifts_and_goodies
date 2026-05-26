document.addEventListener('DOMContentLoaded', () => {

  // ==================== STATE MANAGEMENT ====================
  let cart = [];
  let currentInquiryProduct = '';
  let currentCorporatePackage = '';
  let activePaymentMethod = 'upi';
  
  // ==================== DOM ELEMENTS ====================
  // Header
  const header = document.getElementById('site-header');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  // Cart Drawer
  const openCartBtn = document.getElementById('open-cart-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartCounterBadge = document.getElementById('cart-counter-badge');
  const cartTotalVal = document.getElementById('cart-total-price');
  const cartDrawerFooter = document.getElementById('cart-drawer-footer');
  const cartCheckoutBtn = document.getElementById('cart-checkout-btn');
  
  // Video Modal
  const playVideoBtn = document.getElementById('hero-play-video-btn');
  const closeVideoBtn = document.getElementById('close-video-btn');
  const videoLightbox = document.getElementById('video-lightbox');
  const processVideoPlayer = document.getElementById('process-video-player');
  
  // Inquiry Modal
  const inquiryModal = document.getElementById('inquiry-modal');
  const closeInquiryBtn = document.getElementById('close-inquiry-btn');
  const productInquiryForm = document.getElementById('product-inquiry-form');
  const inquiryProductNameLabel = document.getElementById('inquiry-product-name-label');
  const inquirySuccessView = document.getElementById('inquiry-success-view');
  const successInqProd = document.getElementById('success-inq-prod');
  const btnCloseInqSuccess = document.getElementById('btn-close-inq-success');
  
  // Corporate Bulk Modal
  const corporateModal = document.getElementById('corporate-modal');
  const closeCorporateBtn = document.getElementById('close-corporate-btn');
  const corporateQuoteForm = document.getElementById('corporate-quote-form');
  const corpTierNameLabel = document.getElementById('corp-tier-name-label');
  const corpSuccessView = document.getElementById('corp-success-view');
  const successCorpPkg = document.getElementById('success-corp-pkg');
  const btnCloseCorpSuccess = document.getElementById('btn-close-corp-success');
  const corpQtyInput = document.getElementById('corp-qty');
  
  // Checkout Modal Steps
  const checkoutModal = document.getElementById('checkout-modal');
  const closeCheckoutBtn = document.getElementById('close-checkout-btn');
  const checkoutMultiForm = document.getElementById('checkout-multi-form');
  const btnGotoPayment = document.getElementById('btn-goto-payment');
  const btnBackToShipping = document.getElementById('btn-back-to-shipping');
  const btnCompletePayment = document.getElementById('btn-complete-payment');
  const btnCloseCheckoutSuccess = document.getElementById('btn-close-checkout-success');
  
  const pane1 = document.getElementById('checkout-pane-1');
  const pane2 = document.getElementById('checkout-pane-2');
  const pane3 = document.getElementById('checkout-pane-3');
  
  const chkIndicator1 = document.getElementById('chk-indicator-1');
  const chkIndicator2 = document.getElementById('chk-indicator-2');
  const chkIndicator3 = document.getElementById('chk-indicator-3');
  const checkoutAmountSummary = document.getElementById('checkout-amount-summary');
  
  // Invoice Details
  const invoiceOrderId = document.getElementById('invoice-order-id');
  const invoiceRecipient = document.getElementById('invoice-recipient');
  const invoiceTotalPaid = document.getElementById('invoice-total-paid');
  
  // Payment Options
  const payOptUpi = document.getElementById('pay-opt-upi');
  const payOptCard = document.getElementById('pay-opt-card');
  const payOptNetbank = document.getElementById('pay-opt-netbank');
  
  const payPaneUpi = document.getElementById('payment-pane-upi');
  const payPaneCard = document.getElementById('payment-pane-card');
  const payPaneNetbank = document.getElementById('payment-pane-netbank');
  
  // Toast
  const toastNotification = document.getElementById('toast-notification');
  const toastMessageContent = document.getElementById('toast-message-content');
  
  // Instagram Mockup likes
  const igHeartBtn = document.getElementById('ig-heart-btn');
  const igLikesCount = document.getElementById('ig-likes-count');
  let igLiked = false;
  
  // Testimonials Carousel
  const reviewSlider = document.getElementById('review-slider');
  const sliderDots = document.querySelectorAll('.slider-dot');
  
  // ==================== SCROLL EFFECTS ====================
  // Scrolled navbar style
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  // Scroll reveal intersections
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
  
  // ==================== TOAST MESSAGES ====================
  function showToast(message) {
    toastMessageContent.textContent = message;
    toastNotification.style.transform = 'translateY(0)';
    
    setTimeout(() => {
      toastNotification.style.transform = 'translateY(150px)';
    }, 3000);
  }
  
  // ==================== MOBILE MENU ====================
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('open');
  });
  
  // Close menu on click of nav items
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileMenuToggle.classList.remove('open');
    });
  });

  // ==================== VIDEO LIGHTBOX ====================
  playVideoBtn.addEventListener('click', () => {
    videoLightbox.classList.add('active');
    videoLightbox.setAttribute('aria-hidden', 'false');
    processVideoPlayer.play();
  });
  
  const closeVideoPlayer = () => {
    videoLightbox.classList.remove('active');
    videoLightbox.setAttribute('aria-hidden', 'true');
    processVideoPlayer.pause();
    processVideoPlayer.currentTime = 0;
  };
  
  closeVideoBtn.addEventListener('click', closeVideoPlayer);
  videoLightbox.addEventListener('click', (e) => {
    if (e.target === videoLightbox) closeVideoPlayer();
  });

  // ==================== TESTIMONIAL SLIDER ====================
  let activeSlide = 0;
  
  function goToSlide(slideIdx) {
    reviewSlider.style.transform = `translateX(-${slideIdx * 100}%)`;
    sliderDots.forEach(dot => dot.classList.remove('active'));
    sliderDots[slideIdx].classList.add('active');
    activeSlide = slideIdx;
  }
  
  sliderDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-slide'));
      goToSlide(idx);
    });
  });
  
  // Auto-slide reviews every 7 seconds
  setInterval(() => {
    let nextIdx = activeSlide + 1;
    if (nextIdx >= sliderDots.length) nextIdx = 0;
    goToSlide(nextIdx);
  }, 7000);

  // ==================== SHOPPING CART DRAWER ====================
  const toggleCart = (open) => {
    if (open) {
      cartSidebar.classList.add('active');
      cartSidebar.setAttribute('aria-hidden', 'false');
    } else {
      cartSidebar.classList.remove('active');
      cartSidebar.setAttribute('aria-hidden', 'true');
    }
  };
  
  openCartBtn.addEventListener('click', () => toggleCart(true));
  closeCartBtn.addEventListener('click', () => toggleCart(false));
  
  // Click outside drawer to close
  document.addEventListener('click', (e) => {
    if (cartSidebar.classList.contains('active') && 
        !cartSidebar.contains(e.target) && 
        !openCartBtn.contains(e.target) &&
        !e.target.classList.contains('btn-buy-now') &&
        !e.target.closest('.btn-buy-now')) {
      toggleCart(false);
    }
  });

  // Add Item to Cart
  function addToCart(productId, name, price, img) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({
        id: productId,
        name: name,
        price: parseFloat(price),
        img: img,
        qty: 1
      });
    }
    
    updateCartUI();
    toggleCart(true);
    showToast(`"${name}" added to your threshold basket! 🪔`);
  }
  
  // Handle collection cards "Buy Online" clicks
  document.querySelectorAll('.btn-buy-now').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.btn-buy-now');
      const prodId = card.getAttribute('data-product-id');
      const name = card.getAttribute('data-product-name');
      const price = card.getAttribute('data-product-price');
      const img = card.getAttribute('data-product-img');
      
      addToCart(prodId, name, price, img);
    });
  });
  
  // Update Cart interface
  function updateCartUI() {
    // Counter badge
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCounterBadge.textContent = totalQty;
    
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty-message">
          <i class="fa-solid fa-basket-shopping"></i>
          <p>Your basket is currently empty.</p>
          <p style="font-size: 0.8rem; margin-top: 5px;">Add some blessings to your threshold.</p>
        </div>
      `;
      cartDrawerFooter.style.display = 'none';
      return;
    }
    
    cartDrawerFooter.style.display = 'block';
    
    // Render Items
    cartItemsContainer.innerHTML = '';
    cart.forEach(item => {
      const itemHTML = `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-img">
            <img src="${item.img}" alt="${item.name}">
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-title">${item.name}</h4>
            <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
            
            <div class="cart-item-qty-control">
              <button class="qty-btn qty-minus" data-id="${item.id}">&minus;</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn qty-plus" data-id="${item.id}">&plus;</button>
              
              <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `;
      cartItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
    });
    
    // Set Subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotalVal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    
    // Wire up events for list actions
    document.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', () => adjustQty(btn.getAttribute('data-id'), -1));
    });
    
    document.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', () => adjustQty(btn.getAttribute('data-id'), 1));
    });
    
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => adjustQty(btn.getAttribute('data-id'), -999));
    });
  }
  
  function adjustQty(productId, amount) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.qty += amount;
    
    if (item.qty <= 0) {
      cart = cart.filter(x => x.id !== productId);
    }
    
    updateCartUI();
  }

  // ==================== INQUIRY FORM MODAL ====================
  const toggleInquiryModal = (open, prodName = '') => {
    if (open) {
      currentInquiryProduct = prodName;
      inquiryProductNameLabel.textContent = prodName;
      inquiryModal.classList.add('active');
      inquiryModal.setAttribute('aria-hidden', 'false');
      productInquiryForm.style.display = 'block';
      inquirySuccessView.style.display = 'none';
      productInquiryForm.reset();
    } else {
      inquiryModal.classList.remove('active');
      inquiryModal.setAttribute('aria-hidden', 'true');
    }
  };
  
  document.querySelectorAll('.btn-inquire').forEach(btn => {
    btn.addEventListener('click', () => {
      const prodName = btn.getAttribute('data-product-name');
      toggleInquiryModal(true, prodName);
    });
  });
  
  closeInquiryBtn.addEventListener('click', () => toggleInquiryModal(false));
  btnCloseInqSuccess.addEventListener('click', () => toggleInquiryModal(false));
  
  productInquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate submission loading
    const submitBtn = productInquiryForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Registering Intention...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      
      // Transition to success screen
      successInqProd.textContent = currentInquiryProduct;
      productInquiryForm.style.display = 'none';
      inquirySuccessView.style.display = 'block';
      
      showToast('Custom Inquiry submitted successfully! 🌸');
    }, 1500);
  });

  // ==================== CORPORATE BULK MODAL ====================
  const toggleCorporateModal = (open, pkgName = '', pkgPrice = '') => {
    if (open) {
      currentCorporatePackage = pkgName;
      corpTierNameLabel.textContent = `${pkgName} (starting ₹${parseFloat(pkgPrice).toLocaleString('en-IN')}/unit)`;
      corporateModal.classList.add('active');
      corporateModal.setAttribute('aria-hidden', 'false');
      corporateQuoteForm.style.display = 'block';
      corpSuccessView.style.display = 'none';
      corporateQuoteForm.reset();
      
      // Set min units based on package type
      if (pkgName.includes('Growth')) {
        corpQtyInput.min = 10;
        corpQtyInput.placeholder = 'e.g. 25';
      } else if (pkgName.includes('Premium')) {
        corpQtyInput.min = 50;
        corpQtyInput.placeholder = 'e.g. 75';
      } else {
        corpQtyInput.min = 100;
        corpQtyInput.placeholder = 'e.g. 150';
      }
    } else {
      corporateModal.classList.remove('active');
      corporateModal.setAttribute('aria-hidden', 'true');
    }
  };
  
  document.querySelectorAll('.btn-package').forEach(btn => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-pkg');
      const price = btn.getAttribute('data-price');
      toggleCorporateModal(true, pkg, price);
    });
  });
  
  closeCorporateBtn.addEventListener('click', () => toggleCorporateModal(false));
  btnCloseCorpSuccess.addEventListener('click', () => toggleCorporateModal(false));
  
  corporateQuoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = corporateQuoteForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting Request...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      
      successCorpPkg.textContent = currentCorporatePackage;
      corporateQuoteForm.style.display = 'none';
      corpSuccessView.style.display = 'block';
      
      showToast('Corporate Quote requested successfully! 💼');
    }, 1500);
  });

  // ==================== CHECKOUT SYSTEM ====================
  const toggleCheckoutModal = (open) => {
    if (open) {
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      checkoutAmountSummary.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
      
      checkoutModal.classList.add('active');
      checkoutModal.setAttribute('aria-hidden', 'false');
      
      // Reset checkout wizard step 1
      goToCheckoutStep(1);
      checkoutMultiForm.reset();
    } else {
      checkoutModal.classList.remove('active');
      checkoutModal.setAttribute('aria-hidden', 'true');
    }
  };
  
  cartCheckoutBtn.addEventListener('click', () => {
    toggleCart(false);
    toggleCheckoutModal(true);
  });
  
  closeCheckoutBtn.addEventListener('click', () => toggleCheckoutModal(false));
  btnCloseCheckoutSuccess.addEventListener('click', () => toggleCheckoutModal(false));
  
  function goToCheckoutStep(step) {
    // Hide all panels
    pane1.classList.remove('active');
    pane2.classList.remove('active');
    pane3.classList.remove('active');
    
    chkIndicator1.classList.remove('active', 'completed');
    chkIndicator2.classList.remove('active', 'completed');
    chkIndicator3.classList.remove('active', 'completed');
    
    if (step === 1) {
      pane1.classList.add('active');
      chkIndicator1.classList.add('active');
    } else if (step === 2) {
      pane2.classList.add('active');
      chkIndicator1.classList.add('completed');
      chkIndicator2.classList.add('active');
    } else if (step === 3) {
      pane3.classList.add('active');
      chkIndicator1.classList.add('completed');
      chkIndicator2.classList.add('completed');
      chkIndicator3.classList.add('active');
    }
  }
  
  // Navigation within Checkout steps
  btnGotoPayment.addEventListener('click', () => {
    // Shipping fields validation
    const name = document.getElementById('chk-name').value.trim();
    const email = document.getElementById('chk-email').value.trim();
    const phone = document.getElementById('chk-phone').value.trim();
    const address = document.getElementById('chk-address').value.trim();
    const city = document.getElementById('chk-city').value.trim();
    const state = document.getElementById('chk-state').value.trim();
    const zip = document.getElementById('chk-zip').value.trim();
    
    if (!name || !email || !phone || !address || !city || !state || !zip) {
      showToast('Please fill all shipping details to continue.');
      return;
    }
    
    goToCheckoutStep(2);
  });
  
  btnBackToShipping.addEventListener('click', () => {
    goToCheckoutStep(1);
  });
  
  // Payment Options selectors
  function selectPaymentMethod(method) {
    payOptUpi.classList.remove('active');
    payOptCard.classList.remove('active');
    payOptNetbank.classList.remove('active');
    
    payPaneUpi.style.display = 'none';
    payPaneCard.style.display = 'none';
    payPaneNetbank.style.display = 'none';
    
    activePaymentMethod = method;
    
    if (method === 'upi') {
      payOptUpi.classList.add('active');
      payPaneUpi.style.display = 'block';
    } else if (method === 'card') {
      payOptCard.classList.add('active');
      payPaneCard.style.display = 'block';
    } else if (method === 'netbank') {
      payOptNetbank.classList.add('active');
      payPaneNetbank.style.display = 'block';
    }
  }
  
  payOptUpi.addEventListener('click', () => selectPaymentMethod('upi'));
  payOptCard.addEventListener('click', () => selectPaymentMethod('card'));
  payOptNetbank.addEventListener('click', () => selectPaymentMethod('netbank'));
  
  // Form submission / complete payment authorization
  checkoutMultiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Loading authorization transition
    const originalText = btnCompletePayment.innerHTML;
    btnCompletePayment.innerHTML = 'Connecting Secure Gateway... <i class="fa-solid fa-spinner fa-spin" style="margin-left: 8px;"></i>';
    btnCompletePayment.disabled = true;
    btnBackToShipping.disabled = true;
    
    setTimeout(() => {
      btnCompletePayment.innerHTML = 'Authorizing Funds... <i class="fa-solid fa-spinner fa-spin" style="margin-left: 8px;"></i>';
    }, 1200);
    
    setTimeout(() => {
      // Re-enable controls
      btnCompletePayment.innerHTML = originalText;
      btnCompletePayment.disabled = false;
      btnBackToShipping.disabled = false;
      
      // Gather Invoice elements
      const name = document.getElementById('chk-name').value;
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const randOrderSuffix = Math.floor(10000 + Math.random() * 90000);
      
      invoiceOrderId.textContent = `MDN-${randOrderSuffix}-2026`;
      invoiceRecipient.textContent = name;
      invoiceTotalPaid.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
      
      // Empty the cart
      cart = [];
      updateCartUI();
      
      // Display success panel
      goToCheckoutStep(3);
      showToast('Order Placed Successfully! 🪔');
    }, 2800);
  });

  // ==================== INSTAGRAM INTERACTION ====================
  igHeartBtn.addEventListener('click', () => {
    igLiked = !igLiked;
    
    if (igLiked) {
      igHeartBtn.classList.remove('fa-regular');
      igHeartBtn.classList.add('fa-solid');
      igHeartBtn.style.color = '#bf4343';
      igLikesCount.textContent = '1,848';
      showToast('Liked Manika\'s sacred wisdom post! ❤️');
    } else {
      igHeartBtn.classList.remove('fa-solid');
      igHeartBtn.classList.add('fa-regular');
      igHeartBtn.style.color = '';
      igLikesCount.textContent = '1,847';
    }
  });

  // ==================== NEWSLETTER SUBMISSION ====================
  const newsletterSubForm = document.getElementById('newsletter-sub-form');
  const newsletterBtn = document.getElementById('newsletter-btn');
  
  newsletterSubForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailVal = newsletterSubForm.querySelector('.newsletter-input').value;
    const origText = newsletterBtn.textContent;
    newsletterBtn.textContent = 'Sending Blessings...';
    newsletterBtn.disabled = true;
    
    setTimeout(() => {
      newsletterBtn.textContent = origText;
      newsletterBtn.disabled = false;
      newsletterSubForm.reset();
      
      showToast('Blessings and weekly wisdom sent to your inbox! 🪔✉️');
    }, 1500);
  });

  // ==================== SUPPORT LINKS SIMULATION ====================
  document.querySelectorAll('.btn-support-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`Support desk simulation initiated: Connecting for "${link.textContent}"...`);
    });
  });
});
