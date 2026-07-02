   <script>
        // Product Data
        const products = [
            {
                id: 1,
                name: "African Print Maxi Dress",
                category: "dresses",
                price: 25000,
                oldPrice: 32000,
                image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
                badge: "Best Seller"
            },
            {
                id: 2,
                name: "Premium Ankara Fabric (6 Yards)",
                category: "fabrics",
                price: 15000,
                oldPrice: null,
                image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop",
                badge: "New"
            },
            {
                id: 3,
                name: "Elegant Lace Blouse",
                category: "tops",
                price: 12000,
                oldPrice: 15000,
                image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop",
                badge: null
            },
            {
                id: 4,
                name: "Statement Necklace Set",
                category: "accessories",
                price: 8000,
                oldPrice: null,
                image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop",
                badge: null
            },
            {
                id: 5,
                name: "Corporate Shift Dress",
                category: "dresses",
                price: 22000,
                oldPrice: null,
                image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
                badge: "Trending"
            },
            {
                id: 6,
                name: "George Wrapper Set",
                category: "fabrics",
                price: 45000,
                oldPrice: 52000,
                image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=500&fit=crop",
                badge: null
            },
            {
                id: 7,
                name: "Silk Crepe Top",
                category: "tops",
                price: 18000,
                oldPrice: null,
                image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop",
                badge: "New"
            },
            {
                id: 8,
                name: "Beaded Handbag",
                category: "accessories",
                price: 15000,
                oldPrice: 18000,
                image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop",
                badge: null
            }
        ];

        // Cart State
        let cart = [];

        // DOM Elements
        const productsGrid = document.getElementById('productsGrid');
        const cartBtn = document.getElementById('cartBtn');
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        const closeCart = document.getElementById('closeCart');
        const cartItems = document.getElementById('cartItems');
        const cartCount = document.getElementById('cartCount');
        const cartTotal = document.getElementById('cartTotal');
        const cartFooter = document.getElementById('cartFooter');
        const toast = document.getElementById('toast');
        const navbar = document.getElementById('navbar');
        const filterBtns = document.querySelectorAll('.filter-btn');

        // Render Products
        function renderProducts(category = 'all') {
            const filtered = category === 'all' ? products : products.filter(p => p.category === category);
            
            productsGrid.innerHTML = filtered.map(product => `
                <div class="product-card" data-category="${product.category}">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                        <div class="product-actions">
                            <button class="action-btn" onclick="addToCart(${product.id})" title="Add to Cart">
                                <i class="fas fa-shopping-bag"></i>
                            </button>
                            <button class="action-btn" onclick="showToast('Added to wishlist!')" title="Add to Wishlist">
                                <i class="fas fa-heart"></i>
                            </button>
                            <button class="action-btn" title="Quick View">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-price">
                            <span class="current-price">₦${product.price.toLocaleString()}</span>
                            ${product.oldPrice ? `<span class="old-price">₦${product.oldPrice.toLocaleString()}</span>` : ''}
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Add to Cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCart();
            showToast(`${product.name} added to cart!`);
            
            // Open cart automatically
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // Update Cart UI
        function updateCart() {
            cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
            
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="cart-empty">
                        <i class="fas fa-shopping-bag"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
                cartFooter.style.display = 'none';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">₦${item.price.toLocaleString()}</div>
                            <div class="cart-item-qty">
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                                <span>${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                            <button class="remove-item" onclick="removeFromCart(${item.id})">
                                <i class="fas fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                `).join('');
                
                const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                cartTotal.textContent = `₦${total.toLocaleString()}`;
                cartFooter.style.display = 'block';
            }
        }

        function updateQuantity(productId, change) {
            const item = cart.find(i => i.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCart();
                }
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
            showToast('Item removed from cart');
        }

        // Cart Toggle
        function openCart() {
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeCartSidebar() {
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        cartBtn.addEventListener('click', openCart);
        closeCart.addEventListener('click', closeCartSidebar);
        cartOverlay.addEventListener('click', closeCartSidebar);

        // Category Filter
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderProducts(btn.dataset.category);
            });
        });

        // Toast
        function showToast(message) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Navbar Scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Scroll Reveal
        const revealElements = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));

        // Checkout
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            if (cart.length > 0) {
                showToast('Redirecting to secure checkout...');
                setTimeout(() => {
                    window.open('https://peeworld.bumpa.shop', '_blank');
                }, 1500);
            }
        });

        // Mobile Menu
        document.getElementById('mobileMenuBtn').addEventListener('click', () => {
            const navLinks = document.getElementById('navLinks');
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });

        // Initialize
        renderProducts();
        updateCart();
    </script>
