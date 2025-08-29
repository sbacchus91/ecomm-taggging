document.addEventListener('DOMContentLoaded', () => {
    // --- DATA ---
    const products = [
        { id: 'prod_001', name: 'Retro Bluetooth Speaker', price: 59.99, category: 'Electronics', imageUrl: 'https://placehold.co/600x400/818cf8/ffffff?text=Speaker', description: 'A vintage-inspired speaker with modern sound quality and Bluetooth connectivity. Perfect for any room.' },
        { id: 'prod_002', name: 'Modern Ceramic Vase', price: 34.50, category: 'Home Goods', imageUrl: 'https://placehold.co/600x400/a5b4fc/ffffff?text=Vase', description: 'A sleek and minimalist ceramic vase to hold your favorite flowers and elevate your decor.' },
        { id: 'prod_003', name: 'Leather Bound Journal', price: 25.00, category: 'Stationery', imageUrl: 'https://placehold.co/600x400/c7d2fe/ffffff?text=Journal', description: 'A high-quality, leather-bound journal for your thoughts, sketches, and notes. Includes 200 lined pages.' },
        { id: 'prod_004', name: 'Ergonomic Desk Chair', price: 249.99, category: 'Furniture', imageUrl: 'https://placehold.co/600x400/e0e7ff/4338ca?text=Chair', description: 'Stay comfortable and productive with this fully adjustable ergonomic chair, designed for long hours of work.' },
        { id: 'prod_005', name: 'Smart Water Bottle', price: 45.00, category: 'Gadgets', imageUrl: 'https://placehold.co/600x400/6366f1/ffffff?text=Bottle', description: 'Tracks your water intake and glows to remind you to stay hydrated throughout the day.' },
        { id: 'prod_006', name: 'Gourmet Coffee Beans', price: 19.99, category: 'Food & Drink', imageUrl: 'https://placehold.co/600x400/4f46e5/ffffff?text=Coffee', description: 'A 12oz bag of single-origin, medium-roast coffee beans with notes of chocolate and citrus.' },
        { id: 'prod_007', name: 'Minimalist Wall Clock', price: 79.00, category: 'Home Goods', imageUrl: 'https://placehold.co/600x400/4338ca/ffffff?text=Clock', description: 'A silent, non-ticking wall clock with a beautiful minimalist design. Made from real wood.' },
        { id: 'prod_008', name: 'Wireless Charging Pad', price: 29.99, category: 'Electronics', imageUrl: 'https://placehold.co/600x400/3730a3/ffffff?text=Charger', description: 'A fast and convenient wireless charging pad compatible with all Qi-enabled devices.' }
    ];

    // --- DOM ELEMENTS ---
    const pageContainer = document.querySelector('main');
    const pages = {
        home: document.getElementById('page-home'),
        productDetail: document.getElementById('page-product-detail'),
        checkout: document.getElementById('page-checkout'),
        confirmation: document.getElementById('page-confirmation')
    };
    const productGrid = document.getElementById('product-grid');
    const cartCountElement = document.getElementById('cart-count');
    const notificationElement = document.getElementById('notification');
    const cartButton = document.getElementById('cart-button');
    const checkoutForm = document.getElementById('checkout-form');

    // --- STATE ---
    let cart = []; // Will store { id, name, price, quantity }
    let notificationTimeout;

    // --- PAGE ROUTING ---
    function showPage(pageName) {
        Object.values(pages).forEach(page => page.classList.add('hidden'));
        if (pages[pageName]) {
            pages[pageName].classList.remove('hidden');
        }
        window.scrollTo(0, 0); // Scroll to top on page change
    }

    // --- RENDER FUNCTIONS ---
    function renderProducts() {
        productGrid.innerHTML = '';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg overflow-hidden shadow-lg';
            productCard.dataset.productId = product.id;
            productCard.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}" class="w-full h-56 object-cover pointer-events-none">
                <div class="p-6 pointer-events-none">
                    <h3 class="text-xl font-semibold mb-2">${product.name}</h3>
                    <p class="text-sm text-gray-500 mb-3">${product.category}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-2xl font-bold text-indigo-600">$${product.price.toFixed(2)}</span>
                        <button class="add-to-cart-btn-grid bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 pointer-events-auto" data-product-id="${product.id}">Add to Cart</button>
                    </div>
                </div>`;
            productGrid.appendChild(productCard);
        });
    }

    function renderProductDetail(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        pages.productDetail.innerHTML = `
            <div class="bg-white rounded-lg shadow-xl p-8">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <img src="${product.imageUrl.replace('400', '800')}" alt="${product.name}" class="w-full rounded-lg">
                    </div>
                    <div>
                        <button id="breadcrumb-back" class="text-sm text-indigo-600 hover:underline mb-4">&larr; Back to Products</button>
                        <h1 class="text-4xl font-bold mb-2">${product.name}</h1>
                        <p class="text-lg text-gray-500 mb-4">${product.category}</p>
                        <p class="text-gray-700 mb-6">${product.description}</p>
                        <div class="flex items-center justify-between">
                            <span class="text-4xl font-bold text-indigo-600">$${product.price.toFixed(2)}</span>
                            <button class="add-to-cart-btn-detail bg-indigo-600 text-white py-3 px-8 rounded-lg hover:bg-indigo-700 transition-colors text-lg font-semibold" data-product-id="${product.id}">Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>`;
        showPage('productDetail');
    }

    function renderCheckout() {
        const itemsContainer = document.getElementById('cart-items-container');
        const summaryContainer = document.getElementById('cart-summary');
        
        if (cart.length === 0) {
            itemsContainer.innerHTML = '<p class="text-gray-500">Your cart is empty.</p>';
            summaryContainer.innerHTML = '';
            document.getElementById('checkout-form').classList.add('hidden');
        } else {
            document.getElementById('checkout-form').classList.remove('hidden');
            itemsContainer.innerHTML = cart.map(item => `
                <div class="flex justify-between items-center py-4 border-b">
                    <div>
                        <p class="font-semibold">${item.name}</p>
                        <p class="text-sm text-gray-500">Quantity: ${item.quantity}</p>
                    </div>
                    <p class="font-semibold">$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
            `).join('');

            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.08; // 8% tax
            const total = subtotal + tax;

            summaryContainer.innerHTML = `
                <div class="flex justify-between text-gray-600 mb-2"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
                <div class="flex justify-between text-gray-600 mb-4"><span>Tax (8%)</span><span>$${tax.toFixed(2)}</span></div>
                <div class="flex justify-between font-bold text-xl"><span>Total</span><span>$${total.toFixed(2)}</span></div>
            `;
        }
        showPage('checkout');
    }

    // --- CART LOGIC ---
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
        }
        
        // --- DATA LAYER PUSH ---
        console.log('Add to Cart:', { product });
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'add_to_cart',
            'ecommerce': {
                'currencyCode': 'USD',
                'add': {
                    'products': [{
                        'id': product.id,
                        'name': product.name,
                        'price': product.price,
                        'category': product.category,
                        'quantity': 1
                    }]
                }
            }
        });
        
        updateCartCount();
        showNotification(`Added "${product.name}" to cart!`);
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }

    function showNotification(message) {
        notificationElement.textContent = message;
        clearTimeout(notificationTimeout);
        notificationElement.classList.remove('translate-x-[calc(100%+2rem)]');
        notificationTimeout = setTimeout(() => {
            notificationElement.classList.add('translate-x-[calc(100%+2rem)]');
        }, 3000);
    }
    
    // --- EVENT LISTENERS ---
    pageContainer.addEventListener('click', (e) => {
        // Add to cart from grid
        if (e.target.classList.contains('add-to-cart-btn-grid')) {
            e.stopPropagation();
            addToCart(e.target.dataset.productId);
        }
        // Add to cart from detail page
        else if (e.target.classList.contains('add-to-cart-btn-detail')) {
            addToCart(e.target.dataset.productId);
        }
        // View product detail
        else if (e.target.closest('.product-card')) {
            renderProductDetail(e.target.closest('.product-card').dataset.productId);
        }
        // Back to products breadcrumb
        else if (e.target.id === 'breadcrumb-back') {
            showPage('home');
        }
    });

    // Header Navigation
    document.getElementById('home-link').addEventListener('click', () => showPage('home'));
    document.getElementById('nav-home-link').addEventListener('click', () => showPage('home'));
    document.getElementById('nav-products-link').addEventListener('click', () => showPage('home'));
    cartButton.addEventListener('click', renderCheckout);

    // Confirmation Page Navigation
     document.getElementById('back-to-home').addEventListener('click', () => showPage('home'));

    // Checkout Form Submission
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(checkoutForm);
        const customerData = Object.fromEntries(formData.entries());
        
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.08;
        
        // --- DATA LAYER PUSH for PURCHASE ---
        console.log('Order Placed:', { customer: customerData, cart: cart });
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'purchase',
            'ecommerce': {
                'transaction_id': `T-${Date.now()}`,
                'value': (subtotal + tax).toFixed(2),
                'tax': tax.toFixed(2),
                'currency': 'USD',
                'items': cart.map(item => ({
                    'item_id': item.id,
                    'item_name': item.name,
                    'price': item.price,
                    'quantity': item.quantity
                }))
            }
        });
        
        cart = [];
        updateCartCount();
        checkoutForm.reset();
        showPage('confirmation');
    });

    // --- INITIALIZATION ---
    renderProducts();
    showPage('home');
    lucide.createIcons();
});