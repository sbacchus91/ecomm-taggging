document.addEventListener('DOMContentLoaded', () => {
    // --- DATA ---
    // Product data is stored in a simple array of objects.
    const products = [
        {
            id: 'prod_001',
            name: 'Retro Bluetooth Speaker',
            price: 59.99,
            category: 'Electronics',
            imageUrl: 'https://placehold.co/600x400/818cf8/ffffff?text=Speaker'
        },
        {
            id: 'prod_002',
            name: 'Modern Ceramic Vase',
            price: 34.50,
            category: 'Home Goods',
            imageUrl: 'https://placehold.co/600x400/a5b4fc/ffffff?text=Vase'
        },
        {
            id: 'prod_003',
            name: 'Leather Bound Journal',
            price: 25.00,
            category: 'Stationery',
            imageUrl: 'https://placehold.co/600x400/c7d2fe/ffffff?text=Journal'
        },
        {
            id: 'prod_004',
            name: 'Ergonomic Desk Chair',
            price: 249.99,
            category: 'Furniture',
            imageUrl: 'https://placehold.co/600x400/e0e7ff/4338ca?text=Chair'
        },
        {
            id: 'prod_005',
            name: 'Smart Water Bottle',
            price: 45.00,
            category: 'Gadgets',
            imageUrl: 'https://placehold.co/600x400/6366f1/ffffff?text=Bottle'
        },
        {
            id: 'prod_006',
            name: 'Gourmet Coffee Beans',
            price: 19.99,
            category: 'Food & Drink',
            imageUrl: 'https://placehold.co/600x400/4f46e5/ffffff?text=Coffee'
        },
        {
            id: 'prod_007',
            name: 'Minimalist Wall Clock',
            price: 79.00,
            category: 'Home Goods',
            imageUrl: 'https://placehold.co/600x400/4338ca/ffffff?text=Clock'
        },
        {
            id: 'prod_008',
            name: 'Wireless Charging Pad',
            price: 29.99,
            category: 'Electronics',
            imageUrl: 'https://placehold.co/600x400/3730a3/ffffff?text=Charger'
        }
    ];

    // --- DOM ELEMENTS ---
    const productGrid = document.getElementById('product-grid');
    const cartCountElement = document.getElementById('cart-count');
    const notificationElement = document.getElementById('notification');
    
    // --- STATE ---
    let cartCount = 0;
    let notificationTimeout;

    // --- FUNCTIONS ---

    /**
     * Renders all products to the product grid in the DOM.
     */
    function renderProducts() {
        if (!productGrid) return; // Exit if the grid element doesn't exist
        productGrid.innerHTML = ''; // Clear existing products
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg overflow-hidden shadow-lg';
            productCard.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}" class="w-full h-56 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-semibold mb-2">${product.name}</h3>
                    <p class="text-sm text-gray-500 mb-3">${product.category}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-2xl font-bold text-indigo-600">$${product.price.toFixed(2)}</span>
                        <button
                            class="add-to-cart-btn bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                            data-product-id="${product.id}"
                            data-product-name="${product.name}"
                            data-product-price="${product.price}"
                            data-product-category="${product.category}"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    /**
     * Handles the click event for the "Add to Cart" button.
     * @param {Event} event - The click event object.
     */
    function handleAddToCart(event) {
        if (event.target.classList.contains('add-to-cart-btn')) {
            const button = event.target;
            const productData = {
                id: button.dataset.productId,
                name: button.dataset.productName,
                price: parseFloat(button.dataset.productPrice),
                category: button.dataset.productCategory,
                quantity: 1
            };

            // This is where you would typically push data to a dataLayer
            // for Google Tag Manager or other analytics tools.
            console.log('Add to Cart clicked:', productData);
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
                'event': 'add_to_cart',
                'ecommerce': {
                    'currencyCode': 'USD',
                    'add': {
                        'products': [productData]
                    }
                }
            });

            updateCart();
            showNotification();
        }
    }

    /**
     * Updates the cart count in the UI.
     */
    function updateCart() {
        cartCount++;
        if (cartCountElement) {
            cartCountElement.textContent = cartCount;
        }
    }

    /**
     * Shows a notification pop-up.
     */
    function showNotification() {
        if (!notificationElement) return;
        clearTimeout(notificationTimeout);
        notificationElement.classList.remove('translate-x-[calc(100%+2rem)]');
        notificationTimeout = setTimeout(() => {
            notificationElement.classList.add('translate-x-[calc(100%+2rem)]');
        }, 3000);
    }

    // --- INITIALIZATION ---

    // Set up event listeners
    if (productGrid) {
        productGrid.addEventListener('click', handleAddToCart);
    }
    
    // Initial page load actions
    renderProducts();
    lucide.createIcons();
});