
    const images = [
      "./img/image-product-1.jpg",
      "./img/image-product-2.jpg",
      "./img/image-product-3.jpg",
      "./img/image-product-4.jpg",
    ];
    const thumbnails = [
      "./img/image-product-1.jpg",
      "./img/image-product-2.jpg",
      "./img/image-product-3.jpg",
      "./img/image-product-4.jpg",
    ];

    let activeImage = 0;
    let quantity = 0;
    let cart = [];

    const mainImg = document.getElementById("mainImg");
    const qtyNum = document.getElementById("qtyNum");
    const btnMinus = document.getElementById("btnMinus");
    const btnPlus = document.getElementById("btnPlus");
    const addBtn = document.getElementById("addBtn");
    const cartBtn = document.getElementById("cartBtn");
    const cartBadge = document.getElementById("cartBadge");
    const cartDropdown = document.getElementById("cartDropdown");
    const cartBody = document.getElementById("cartBody");
    const menuBtn = document.getElementById("menuBtn");
    const menuOverlay = document.getElementById("menuOverlay");
    const thumbItems = document.querySelectorAll(".thumb");
    const navLinks = document.querySelector(".nav-links");
    const navLinkItems = document.querySelectorAll(".nav-links a");
    const lightboxOverlay = document.getElementById("lightboxOverlay");
    const lbImg = document.getElementById("lbImg");
    const lbClose = document.getElementById("lbClose");
    const lbPrev = document.getElementById("lbPrev");
    const lbNext = document.getElementById("lbNext");
    const lbThumbItems = document.querySelectorAll(".lb-thumb");

    function setActiveImage(index) {
      activeImage = index;
      mainImg.src = images[activeImage];
      lbImg.src = images[activeImage];
      thumbItems.forEach(t => t.classList.toggle("active", t.dataset.index == activeImage));
      lbThumbItems.forEach(t => t.classList.toggle("active", t.dataset.index == activeImage));
    }

    thumbItems.forEach(t => t.addEventListener("click", () => setActiveImage(Number(t.dataset.index))));
    lbThumbItems.forEach(t => t.addEventListener("click", () => setActiveImage(Number(t.dataset.index))));

    function setMenuOpen(isOpen) {
      menuBtn.classList.toggle("open", isOpen);
      navLinks.classList.toggle("open", isOpen);
      menuOverlay.classList.toggle("open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      menuBtn.setAttribute("aria-expanded", isOpen);
      menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    menuBtn.addEventListener("click", () => setMenuOpen(!navLinks.classList.contains("open")));
    menuOverlay.addEventListener("click", () => setMenuOpen(false));
    navLinkItems.forEach(link => link.addEventListener("click", () => setMenuOpen(false)));

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") setMenuOpen(false);
    });

    mainImg.addEventListener("click", () => {
      lbImg.src = images[activeImage];
      lightboxOverlay.classList.add("open");
    });

    lbClose.addEventListener("click", () => lightboxOverlay.classList.remove("open"));
    lightboxOverlay.addEventListener("click", e => { if (e.target === lightboxOverlay) lightboxOverlay.classList.remove("open"); });
    lbPrev.addEventListener("click", () => setActiveImage(activeImage === 0 ? images.length - 1 : activeImage - 1));
    lbNext.addEventListener("click", () => setActiveImage(activeImage === images.length - 1 ? 0 : activeImage + 1));

    btnMinus.addEventListener("click", () => { if (quantity > 0) { quantity--; qtyNum.textContent = quantity; } });
    btnPlus.addEventListener("click", () => { quantity++; qtyNum.textContent = quantity; });

    function renderCart() {
      const total = cart.reduce((s, i) => s + i.qty, 0);
      cartBadge.style.display = total > 0 ? "block" : "none";
      cartBadge.textContent = total;

      if (cart.length === 0) {
        cartBody.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
        return;
      }

      let html = "";
      cart.forEach(item => {
        html += `
          <div class="cart-item">
            <img src="${item.img}" alt="${item.name}"/>
            <div class="cart-item-info">
              <p class="item-name">${item.name}</p>
              <p class="item-price">$${item.price.toFixed(2)} x ${item.qty} <span class="item-total">$${(item.price * item.qty).toFixed(2)}</span></p>
            </div>
            <button class="delete-btn" data-name="${item.name}" aria-label="Remove">
              <svg width="14" height="16" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 2.625V1.75C0 1.334.334 1 .75 1h3.5l.294-.584A.741.741 0 0 1 5.213 0h3.571a.75.75 0 0 1 .672.416L9.75 1h3.5c.416 0 .75.334.75.75v.875a.376.376 0 0 1-.375.375H.375A.376.376 0 0 1 0 2.625Zm13 1.75V14.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 14.5V4.375C1 4.169 1.169 4 1.375 4h11.25c.206 0 .375.169.375.375ZM4.5 6.5c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Z" fill="#C3CAD9"/>
              </svg>
            </button>
          </div>`;
      });
      html += `<button class="checkout-btn">Checkout</button>`;
      cartBody.innerHTML = html;

      cartBody.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          cart = cart.filter(i => i.name !== btn.dataset.name);
          renderCart();
        });
      });
    }

    addBtn.addEventListener("click", () => {
      if (quantity === 0) return;
      const existing = cart.find(i => i.name === "Fall Limited Edition Sneakers");
      if (existing) { existing.qty += quantity; }
      else { cart.push({ name: "Fall Limited Edition Sneakers", price: 125.0, qty: quantity, img: thumbnails[0] }); }
      quantity = 0;
      qtyNum.textContent = 0;
      renderCart();
    });

    cartBtn.addEventListener("click", e => {
      e.stopPropagation();
      cartDropdown.style.display = cartDropdown.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", e => {
      if (!cartDropdown.contains(e.target) && e.target !== cartBtn) cartDropdown.style.display = "none";
    });

    setActiveImage(0);
    renderCart();
