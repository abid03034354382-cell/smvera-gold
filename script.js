const translations = {
    en: {
        heroTitle: "Discover Your Golden Glow",
        heroSubtitle: "Premium Skincare for an Unmatched Radiance",
        prodCream: "smvera gold Cream",
        prodBleach: "smvera gold Bleach",
        prodLotion: "smvera gold Lotion",
        prodFacewash: "smvera gold Face Wash",
        prodLogo1: "smvera gold Beauty Cream",
        prodLogo2: "smvera gold Extra Glow",
        prodLogo3: "smvera gold Night Cream",
        prodLogo4: "smvera gold Face Wash",
        price: "Rs. 350",
        shopNow: "Shop Now",
        addToCart: "Add to cart",
        reviewsTitle: "Customer Reviews",
        rev1Text: "\"This cream is absolutely magical! My skin feels so radiant and soft. Highly recommended!\"",
        rev1Name: "- Ayesha Khan",
        rev2Text: "\"The face wash is very gentle and cleanses deeply. I love the golden glow it leaves behind.\"",
        rev2Name: "- Fatima Malik",
        rev3Text: "\"Best body lotion I've ever used. It absorbs quickly and the fragrance is premium and long-lasting.\"",
        rev3Name: "- Zainab Ali",
        rev4Text: "\"smvera gold bleach gave me an instant glow without any irritation. Excellent results!\"",
        rev4Name: "- Hina Rehman",
        contactUs: "Contact Us: +92 302 1193482",
        rights: "&copy; 2026 smvera gold. All rights reserved.",
        added: "Added",
        processing: "Processing...",
        checkoutTitle: "Complete Your Purchase",
        selectPayment: "Select Payment Method",
        placeOrder: "Place Order",
        orderSuccess: "Order placed successfully!",
        acceptedPayments: "Accepted Payment Methods",
        close: "Close",
        searchPlaceholder: "Search products...",
        customerName: "Full Name",
        phoneNumber: "Phone Number",
        shippingAddress: "Shipping Address",
        formError: "Please fill all fields",
        customerInfo: "Customer Details",
        paymentMethods: "Payment Method",
        yourCart: "Your Shopping Cart",
        cartEmpty: "Your cart is currently empty.",
        checkoutBtn: "Check Out",
        clearCart: "Clear Cart",
        total: "Total",
        items: "Items"
    },
    ur: {
        heroTitle: "اپنی سنہری چمک کو دریافت کریں",
        heroSubtitle: "بے مثال نکھار کے لیے بہترین سکن کیئر",
        prodCream: "ایس ایم ویرا گولڈ کریم",
        prodBleach: "ایس ایم ویرا گولڈ بلیچ",
        prodLotion: "ایس ایم ویرا گولڈ لوشن",
        prodFacewash: "ایس ایم ویرا گولڈ فیس واش",
        prodLogo1: "ایس ایم ویرا گولڈ بیوٹی کریم",
        prodLogo2: "ایس ایم ویرا گولڈ ایکسٹرا گلو",
        prodLogo3: "ایس ایم ویرا گولڈ نائٹ کریم",
        prodLogo4: "ایس ایم ویرا گولڈ فیس واش",
        price: "350 روپئے",
        shopNow: "ابھی خریدیں",
        addToCart: "کارٹ میں شامل کریں",
        reviewsTitle: "صارفین کے تبصرے",
        rev1Text: "\"یہ کریم بالکل جادوئی ہے! میری جلد بہت چمکدار اور نرم محسوس ہوتی ہے۔ میں سب کو یہ استعمال کرنے کا مشورہ دوں گی!\"",
        rev1Name: "- عائشہ خان",
        rev2Text: "\"فیس واش بہت نرم ہے اور چہرے کی گہرائی سے صفائی کرتا ہے۔ اس کے استعمال کے بعد چہرے پر سنہری چمک بہت پسند آئی۔\"",
        rev2Name: "- فاطمہ ملک",
        rev3Text: "\"یہ اب تک کا بہترین لوشن ہے جو میں نے استعمال کیا ہے۔ یہ جلدی جذب ہو جاتا ہے اور اس کی خوشبو بہت اعلیٰ ہے۔\"",
        rev3Name: "- زینب علی",
        rev4Text: "\"ایس ایم ویرا گولڈ بلیچ نے بغیر کسی جلن کے مجھے فوری نکھار دیا۔ شاندار نتائج!\"",
        rev4Name: "- حنا رحمان",
        contactUs: "ہم سے رابطہ کریں: 1193482 302 92+",
        rights: "&copy; 2026 ایس ایم ویرا گولڈ۔ جملہ حقوق محفوظ ہیں۔",
        added: "شامل ہو گیا",
        processing: "براہ کرم انتظار کریں...",
        checkoutTitle: "اپنی خریداری مکمل کریں",
        selectPayment: "ادائیگی کا طریقہ منتخب کریں",
        placeOrder: "آرڈر دیں",
        orderSuccess: "آپ کا آرڈر کامیابی سے ہو گیا ہے!",
        acceptedPayments: "ادائیگی کے منظور شدہ طریقے",
        close: "بند کریں",
        searchPlaceholder: "مصنوعات تلاش کریں...",
        customerName: "مکمل نام",
        phoneNumber: "فون نمبر",
        shippingAddress: "ڈیلیوری کا پتہ",
        formError: "براہ کرم تمام خانے پُر کریں",
        customerInfo: "گاہک کی تفصیلات",
        paymentMethods: "ادائیگی کا طریقہ",
        yourCart: "آپ کا شاپنگ کارٹ",
        cartEmpty: "آپ کا کارٹ فی الحال خالی ہے۔",
        checkoutBtn: "چیک آؤٹ",
        clearCart: "کارٹ صاف کریں",
        total: "کل رقم",
        items: "مصنوعات"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // ---- Global State ----
    let currentLang = 'en';
    let cart = [];

    // ---- DOM Elements ----
    const btnEn = document.getElementById('btn-en');
    const btnUr = document.getElementById('btn-ur');
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    const floatingCart = document.getElementById('floating-cart');
    const cartDrawer = document.getElementById('cart-drawer');
    const closeCart = document.querySelector('.close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartCount = document.getElementById('cart-count');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const cartCheckoutBtn = document.getElementById('cart-checkout-btn');

    const modal = document.getElementById('checkout-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductPrice = document.getElementById('modal-product-price');
    const payOptions = document.querySelectorAll('.pay-option');
    const placeOrderBtn = document.getElementById('place-order-btn');
    const toast = document.getElementById('toast');
    
    const custName = document.getElementById('cust-name');
    const custPhone = document.getElementById('cust-phone');
    const custAddress = document.getElementById('cust-address');

    const searchInput = document.getElementById('search-input');
    const productCards = document.querySelectorAll('.product-card');

    // ---- Language Switch Logic ----
    function setLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        document.body.dir = lang === 'ur' ? 'rtl' : 'ltr';

        if (lang === 'en') {
            btnEn.classList.add('active');
            btnUr.classList.remove('active');
        } else {
            btnUr.classList.add('active');
            btnEn.classList.remove('active');
        }

        elementsToTranslate.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
            
            const placeholderKey = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][placeholderKey]) {
                el.setAttribute('placeholder', translations[lang][placeholderKey]);
            }
        });
        
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const placeholderKey = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][placeholderKey]) {
                el.setAttribute('placeholder', translations[lang][placeholderKey]);
            }
        });

        updateCartUI(); // Sync cart text
    }

    btnEn.addEventListener('click', () => setLanguage('en'));
    btnUr.addEventListener('click', () => setLanguage('ur'));

    // ---- Cart Logic ----
    function updateCartUI() {
        if (!cartItemsContainer) return;
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<div class="empty-msg" data-i18n="cartEmpty">${translations[currentLang].cartEmpty}</div>`;
            cartTotalPrice.textContent = 'Rs. 0';
            cartCount.textContent = '0';
            return;
        }

        let total = 0;
        cart.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price}</div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${index})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;
            cartItemsContainer.appendChild(itemEl);
            
            const priceNum = parseInt(item.price.replace(/[^\d]/g, ''));
            total += priceNum;
        });

        cartTotalPrice.textContent = `Rs. ${total}`;
        cartCount.textContent = cart.length;
    }

    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        updateCartUI();
    };

    function addToCart(name, price, image) {
        cart.push({ name, price, image });
        updateCartUI();
        cartDrawer.classList.add('open');
    }

    function clearCart() {
        cart = [];
        updateCartUI();
    }

    floatingCart.addEventListener('click', () => cartDrawer.classList.add('open'));
    closeCart.addEventListener('click', () => cartDrawer.classList.remove('open'));
    clearCartBtn.addEventListener('click', clearCart);

    cartCheckoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        let total = 0;
        cart.forEach(item => {
            const priceNum = parseInt(item.price.replace(/[^\d]/g, ''));
            total += priceNum;
        });
        openModal(translations[currentLang].yourCart, `Rs. ${total}`);
        cartDrawer.classList.remove('open');
    });

    // ---- Checkout Modal Logic ----
    function openModal(name, price) {
        if (!modal) return;
        modalProductName.textContent = name;
        modalProductPrice.textContent = price;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function hideModal() {
        if (!modal) return;
        modal.classList.remove('show');
        document.body.style.overflow = '';
        payOptions.forEach(opt => opt.classList.remove('selected'));
        custName.value = '';
        custPhone.value = '';
        custAddress.value = '';
        placeOrderBtn.disabled = true;
    }
    
    function validateForm() {
        const isSelected = document.querySelector('.pay-option.selected');
        const isFilled = custName.value.trim() !== '' && 
                         custPhone.value.trim() !== '' && 
                         custAddress.value.trim() !== '';
        placeOrderBtn.disabled = !(isSelected && isFilled);
    }

    if (closeModal) closeModal.addEventListener('click', hideModal);
    window.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });

    payOptions.forEach(option => {
        option.addEventListener('click', () => {
            payOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            validateForm();
        });
    });
    
    [custName, custPhone, custAddress].forEach(input => {
        input.addEventListener('input', validateForm);
    });

    placeOrderBtn.addEventListener('click', () => {
        const originalText = placeOrderBtn.innerHTML;
        placeOrderBtn.innerHTML = translations[currentLang].processing;
        placeOrderBtn.disabled = true;
        setTimeout(() => {
            hideModal();
            showToast();
            clearCart();
            placeOrderBtn.innerHTML = originalText;
        }, 1500);
    });

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4000);
    }

    // ---- Search filtering ----
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        productCards.forEach(card => {
            const name = card.querySelector('.product-name').textContent.toLowerCase();
            card.style.display = name.includes(term) ? 'block' : 'none';
        });
    });

    // ---- Cursor Logic ----
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    if (!isTouchDevice) {
        window.addEventListener('mousemove', (e) => {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            cursorOutline.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 500, fill: "forwards" });
        });

        const clickables = document.querySelectorAll('a, button, .product-card, .review-card');
        clickables.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursorDot.classList.add('hovered');
                cursorOutline.classList.add('hovered');
            });
            element.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('hovered');
                cursorOutline.classList.remove('hovered');
            });
        });
    }

    // ---- Product Actions ----
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX ? e.clientX - rect.left : this.offsetWidth / 2;
            const y = e.clientY ? e.clientY - rect.top : this.offsetHeight / 2;
            
            const ripples = document.createElement('span');
            ripples.className = 'ripple';
            ripples.style.left = `${x}px`;
            ripples.style.top = `${y}px`;
            this.appendChild(ripples);
            
            if (this.classList.contains('add-to-cart')) {
                const card = this.closest('.product-card');
                const name = card.querySelector('.product-name').textContent;
                const price = card.querySelector('.product-price').textContent;
                const image = card.querySelector('.main-img').src;
                addToCart(name, price, image);

                const span = this.querySelector('span');
                const icon = this.querySelector('i');
                if (span) {
                    const originalText = span.innerHTML;
                    span.innerHTML = translations[currentLang].added;
                    if(icon) icon.classList.replace('fa-cart-shopping', 'fa-check');
                    setTimeout(() => {
                        span.innerHTML = originalText;
                        if(icon) icon.classList.replace('fa-check', 'fa-cart-shopping');
                    }, 2000);
                }
            } else if (this.classList.contains('shop-now')) {
                 const card = this.closest('.product-card');
                 const name = card.querySelector('.product-name').textContent;
                 const price = card.querySelector('.product-price').textContent;
                 openModal(name, price);
            }
            setTimeout(() => ripples.remove(), 500);
        });
    });
});
