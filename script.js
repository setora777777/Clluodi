// Asosiy ma'lumotlar
const products = [
    {
        id: 1,
        name: "Big Bang Collection",
        description: "Klassik dizayn va zamonaviy texnologiyaning mukammal uyg'unligi",
        price: 450,
        image: "https://www.hublot.com/sites/default/files/styles/global_laptop_1x/public/2025-04/megamenu_big_bang_d.jpg?itok=bZJ8dXQk",
        category: "premium",
        tag: "Yangi Kelgan",
        inStock: true
    },
    {
        id: 2,
        name: "Classic Fusion Collection",
        description: "Sportchi uchun mo'ljallangan, suvga chidamli va bardoshli soatlar",
        price: 320,
        image: "https://www.hublot.com/sites/default/files/styles/global_laptop_1x/public/2025-04/megamenu_classic_fusion_1_d.jpg?itok=N9oM636t",
        category: "sport",
        tag: "Chegirma -20%",
        discountPrice: 256,
        inStock: true
    },
    {
        id: 3,
        name: "Exceptional Timepieces",
        description: "Eng so'ngi texnologiyalar bilan jihozlangan aqlli soatlar",
        price: 680,
        image: "https://www.hublot.com/sites/default/files/styles/global_laptop_1x/public/2025-04/megamenu_exceptional_d.jpg?itok=RmuKX2iz",
        category: "smart",
        tag: "Eksklyuziv",
        inStock: true
    },
    // {
    //     id: 4,
    //     name: "Cloudi Classic",
    //     description: "Abadiy uslub va an'anaviy dizayn",
    //     price: 520,
    //     image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    //     category: "premium",
    //     tag: "Limited Edition",
    //     inStock: false
    // }
];

const features = [
    {
        icon: "fas fa-heartbeat",
        title: "Sog'liqni Kuzatish",
        description: "Yurak urishi, uyqu sifatini kuzatish va sog'liq ma'lumotlari"
    },
    {
        icon: "fas fa-mobile-alt",
        title: "AQlli Ulanish",
        description: "Telefoningiz bilan uzluksiz sinxronlash va bildirishnomalar"
    },
    {
        icon: "fas fa-water",
        title: "Suvga Chidamlilik",
        description: "50m gacha suv ostida ishlash qobiliyati va suv faoliyatlari kuzatish"
    },
    {
        icon: "fas fa-battery-full",
        title: "Uzoq Batareya",
        description: "7 kungacha batareya quvvati va tez quvvatlash imkoniyati"
    }
];

const services = [
    {
        icon: "fas fa-tools",
        title: "Ta'mirlash Xizmati",
        description: "Barcha turdagi soatlarni tez va sifatli ta'mirlash"
    },
    {
        icon: "fas fa-gem",
        title: "Shaxsiylashtirish",
        description: "Soatlarni sizning istagingizga ko'ra shaxsiylashtirish"
    },
    {
        icon: "fas fa-history",
        title: "Kafolat Xizmati",
        description: "2 yillik kafolat va bepul texnik xizmat ko'rsatish"
    },
    {
        icon: "fas fa-shipping-fast",
        title: "Yetkazib Berish",
        description: "O'zbekiston bo'ylab bepul va tez yetkazib berish xizmati"
    }
];

// Savat ma'lumotlari
let cart = [
    { id: 1, name: "Cloudi Elegant", price: 450, quantity: 1, image: products[0].image },
    { id: 2, name: "Cloudi Sport", price: 256, quantity: 2, image: products[1].image }
];

// DOM elementlari
const DOM = {
    menuToggle: document.getElementById('menuToggle'),
    navMenu: document.getElementById('navMenu'),
    collectionGrid: document.getElementById('collectionGrid'),
    featuredGrid: document.getElementById('featuredGrid'),
    servicesGrid: document.getElementById('servicesGrid'),
    cartCount: document.getElementById('cartCount'),
    cartBtn: document.getElementById('cartBtn'),
    cartModal: document.getElementById('cartModal'),
    cartModalBody: document.getElementById('cartModalBody'),
    searchBtn: document.getElementById('searchBtn'),
    subscribeForm: document.getElementById('subscribeForm'),
    emailInput: document.getElementById('emailInput'),
    currentYear: document.getElementById('currentYear'),
    viewCollections: document.getElementById('viewCollections'),
    viewStore: document.getElementById('viewStore'),
    aboutBtn: document.getElementById('aboutBtn'),
    checkoutBtn: document.getElementById('checkoutBtn')
};

// Ilova boshlang'ich sozlamalari
function initApp() {
    // Joriy yilni ko'rsatish
    DOM.currentYear.textContent = new Date().getFullYear();
    
    // Mahsulotlarni yuklash
    loadProducts();
    loadFeatures();
    loadServices();
    
    // Savatni yangilash
    updateCart();
    
    // Event listener'larni o'rnatish
    setupEventListeners();
    
    // Sahifa yuklanganda animatsiya
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
}

// Mahsulotlarni yuklash
function loadProducts() {
    if (!DOM.collectionGrid) return;
    
    DOM.collectionGrid.innerHTML = '';
    
    products.forEach(product => {
        const productElement = createProductCard(product);
        DOM.collectionGrid.appendChild(productElement);
    });
}

// Mahsulot kartasini yaratish
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'collection-card';
    card.dataset.id = product.id;
    
    const price = product.discountPrice || product.price;
    const displayPrice = product.discountPrice 
        ? `<span class="price" style="text-decoration: line-through; color: #888; font-size: 1rem;">$${product.price}</span>
           <span class="price" style="color: var(--accent-color);">$${price}</span>`
        : `<span class="price">$${price}</span>`;
    
    const stockStatus = product.inStock 
        ? '<button class="btn btn-secondary add-to-cart">Sotib Olish</button>'
        : '<button class="btn btn-secondary" disabled>Tugagan</button>';
    
    card.innerHTML = `
        ${product.tag ? `<div class="collection-tag">${product.tag}</div>` : ''}
        <div class="collection-img">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="collection-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="collection-price">
                <div>${displayPrice}</div>
                ${stockStatus}
            </div>
        </div>
    `;
    
    // Sotib olish tugmasi uchun event listener
    const addToCartBtn = card.querySelector('.add-to-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            addToCart(product);
        });
    }
    
    return card;
}

// Xususiyatlarni yuklash
function loadFeatures() {
    if (!DOM.featuredGrid) return;
    
    DOM.featuredGrid.innerHTML = '';
    
    features.forEach(feature => {
        const featureElement = document.createElement('div');
        featureElement.className = 'featured-card';
        featureElement.innerHTML = `
            <div class="featured-icon">
                <i class="${feature.icon}"></i>
            </div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        `;
        DOM.featuredGrid.appendChild(featureElement);
    });
}

// Xizmatlarni yuklash
function loadServices() {
    if (!DOM.servicesGrid) return;
    
    DOM.servicesGrid.innerHTML = '';
    
    services.forEach(service => {
        const serviceElement = document.createElement('div');
        serviceElement.className = 'service-card';
        serviceElement.innerHTML = `
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        DOM.servicesGrid.appendChild(serviceElement);
    });
}

// Savatga mahsulot qo'shish
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const price = product.discountPrice || product.price;
        cart.push({
            id: product.id,
            name: product.name,
            price: price,
            quantity: 1,
            image: product.image
        });
    }
    
    updateCart();
    showNotification(`"${product.name}" savatga qo'shildi!`, 'success');
}

// Savatni yangilash
function updateCart() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    DOM.cartCount.textContent = totalItems;
    
    // Savat modalini yangilash
    updateCartModal();
}

// Savat modalini yangilash
function updateCartModal() {
    if (!DOM.cartModalBody) return;
    
    if (cart.length === 0) {
        DOM.cartModalBody.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <h4>Savat bo'sh</h4>
                <p>Mahsulot qo'shish uchun sotib olish tugmasini bosing</p>
            </div>
        `;
        
        const totalPriceElement = document.querySelector('.total-price');
        if (totalPriceElement) {
            totalPriceElement.textContent = '$0';
        }
        
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">$${item.price} × ${item.quantity} = $${itemTotal}</div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    DOM.cartModalBody.innerHTML = cartHTML;
    
    const totalPriceElement = document.querySelector('.total-price');
    if (totalPriceElement) {
        totalPriceElement.textContent = `$${total}`;
    }
    
    // Olib tashlash tugmalariga event listener qo'shish
    const removeButtons = DOM.cartModalBody.querySelectorAll('.cart-item-remove');
    removeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productId = parseInt(button.dataset.id);
            removeFromCart(productId);
        });
    });
}

// Savatdan mahsulot olib tashlash
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Mahsulot savatdan olib tashlandi', 'info');
}

// Xabarnoma ko'rsatish
function showNotification(message, type = 'success') {
    // Eski xabarnomani olib tashlash
    const oldNotification = document.querySelector('.notification');
    if (oldNotification) {
        oldNotification.remove();
    }
    
    // Yangi xabarnoma yaratish
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animatsiya
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // 3 sekunddan keyin olib tashlash
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Event listener'larni o'rnatish
function setupEventListeners() {
    // Mobil menyu
    if (DOM.menuToggle && DOM.navMenu) {
        DOM.menuToggle.addEventListener('click', () => {
            DOM.navMenu.classList.toggle('active');
        });
        
        // Menyuni yopish uchun linklarga bosilganda
        const navLinks = document.querySelectorAll('nav ul li a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                DOM.navMenu.classList.remove('active');
            });
        });
    }
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Savat modalini ochish/yopish
    if (DOM.cartBtn && DOM.cartModal) {
        DOM.cartBtn.addEventListener('click', () => {
            DOM.cartModal.classList.add('active');
        });
        
        const closeModal = document.querySelector('.close-modal');
        if (closeModal) {
            closeModal.addEventListener('click', () => {
                DOM.cartModal.classList.remove('active');
            });
        }
        
        // Modal tashqarisiga bosilganda yopish
        DOM.cartModal.addEventListener('click', (e) => {
            if (e.target === DOM.cartModal) {
                DOM.cartModal.classList.remove('active');
            }
        });
    }
    
    // Qidiruv tizimi
    if (DOM.searchBtn) {
        DOM.searchBtn.addEventListener('click', () => {
            const searchQuery = prompt("Qanday soat qidiryapsiz? (masalan: smart, sport, premium)");
            if (searchQuery) {
                searchProducts(searchQuery);
            }
        });
    }
    
    // Yangiliklar obunasi
    if (DOM.subscribeForm) {
        DOM.subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = DOM.emailInput.value.trim();
            if (!email) {
                showNotification('Iltimos, email manzilingizni kiriting', 'info');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Iltimos, to\'g\'ri email manzil kiriting', 'info');
                return;
            }
            
            // Bu yerda serverga so'rov yuboriladi
            // Hozircha faqat simulyatsiya
            showNotification(`Tabriklaymiz! ${email} manzili orqali yangiliklardan xabardor bo'lasiz.`, 'success');
            DOM.emailInput.value = '';
            
            // Lokal saqlash
            localStorage.setItem('cloudi_subscriber', email);
        });
    }
    
    // Kolleksiyalarni ko'rish tugmasi
    if (DOM.viewCollections) {
        DOM.viewCollections.addEventListener('click', () => {
            const collectionsSection = document.getElementById('collections');
            if (collectionsSection) {
                window.scrollTo({
                    top: collectionsSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Do'konni ko'rish tugmasi
    if (DOM.viewStore) {
        DOM.viewStore.addEventListener('click', () => {
            // Bu yerda do'kon joylashuvi uchun xarita ochilishi mumkin
            showNotification('Hozirda do\'konimiz ochilish jarayonida. Tez orada xabar beramiz!', 'info');
        });
    }
    
    // Biz haqimizda tugmasi
    if (DOM.aboutBtn) {
        DOM.aboutBtn.addEventListener('click', () => {
            showNotification('Cloudi haqida to\'liq ma\'lumot olish uchun biz bilan bog\'laning!', 'info');
        });
    }
    
    // Buyurtma berish tugmasi
    if (DOM.checkoutBtn) {
        DOM.checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Savat bo\'sh. Iltimos, avval mahsulot qo\'shing.', 'info');
                return;
            }
            
            // Buyurtma berish jarayoni
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const confirmOrder = confirm(`Buyurtma summasi: $${total}\nBuyurtma berishni tasdiqlaysizmi?`);
            
            if (confirmOrder) {
                // Buyurtma ma'lumotlarini saqlash
                const order = {
                    date: new Date().toISOString(),
                    items: [...cart],
                    total: total,
                    status: 'pending'
                };
                
                // Lokal saqlash
                localStorage.setItem('cloudi_last_order', JSON.stringify(order));
                
                // Savatni tozalash
                cart = [];
                updateCart();
                
                // Modalni yopish
                DOM.cartModal.classList.remove('active');
                
                // Xabarnoma
                showNotification('Buyurtmangiz qabul qilindi! Tez orada operator siz bilan bog\'lanadi.', 'success');
            }
        });
    }
    
    // Sahifa yuklanganda tekshirishlar
    window.addEventListener('load', () => {
        // Avvalgi obunachi ma'lumotlari
        const subscriber = localStorage.getItem('cloudi_subscriber');
        if (subscriber && DOM.emailInput) {
            DOM.emailInput.value = subscriber;
            DOM.emailInput.placeholder = 'Siz obuna bo\'lgansiz';
        }
        
        // Avvalgi buyurtma
        const lastOrder = localStorage.getItem('cloudi_last_order');
        if (lastOrder) {
            console.log('Oxirgi buyurtma:', JSON.parse(lastOrder));
        }
    });
    
    // Scroll bilan header effekti
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(10, 26, 45, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.backgroundColor = 'rgba(10, 26, 45, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
}

// Mahsulotlarni qidirish
function searchProducts(query) {
    if (!query) return;
    
    const searchTerm = query.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    if (filteredProducts.length === 0) {
        showNotification(`"${query}" bo'yicha mahsulot topilmadi`, 'info');
        return;
    }
    
    // Filtrlangan mahsulotlarni ko'rsatish
    DOM.collectionGrid.innerHTML = '';
    
    if (filteredProducts.length === 1) {
        DOM.collectionGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                <h3>Qidiruv natijasi: "${query}"</h3>
                <p>1 ta mahsulot topildi</p>
            </div>
        `;
    } else {
        DOM.collectionGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                <h3>Qidiruv natijasi: "${query}"</h3>
                <p>${filteredProducts.length} ta mahsulot topildi</p>
            </div>
        `;
    }
    
    filteredProducts.forEach(product => {
        const productElement = createProductCard(product);
        DOM.collectionGrid.appendChild(productElement);
    });
    
    // Kolleksiyalar bo'limiga scroll qilish
    const collectionsSection = document.getElementById('collections');
    if (collectionsSection) {
        window.scrollTo({
            top: collectionsSection.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Email tekshirish
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Ilovani ishga tushirish
document.addEventListener('DOMContentLoaded', initApp);

