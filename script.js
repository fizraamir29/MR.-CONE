AOS.init({ duration: 800, once: true });

const foodItems = [
    // Popular
    { id: 1, name: "Zinger Burger", category: "Popular", price: 342, oldPrice: 380, rating: 5, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600", popular: true, desc: "Spicy chicken fillet sandwich with lettuce, mayonnaise, and a toasted bun." },
    { id: 2, name: "Regular Breast Broast", category: "Popular", price: 378, oldPrice: 420, rating: 5, img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600", popular: true, desc: "Quarter chicken breast, crispy and golden fried." },
    { id: 3, name: "Chicken Breast Tikka", category: "Popular", price: 378, oldPrice: 420, rating: 5, img: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=600", popular: true, desc: "Grilled marinated chicken served with spices, naan and chutney." },
    { id: 4, name: "Combo 2 (4 Zingers)", category: "Popular", price: 1000, rating: 5, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600", popular: true, desc: "Amazing deal with 4 delicious Zinger Burgers." },
    { id: 5, name: "Chicken Chowmein", category: "Popular", price: 495, oldPrice: 550, rating: 5, img: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=600", popular: true, desc: "Stir-fried noodles with chicken, vegetables, and savory sauce." },
    { id: 6, name: "Zinger Cheese Burger", category: "Popular", price: 387, oldPrice: 430, rating: 5, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600", popular: true, desc: "Spicy chicken patty topped with melted cheese, lettuce, and zesty sauce." },

    // Cricket Deals
    { id: 101, name: "Combo 1", category: "Cricket Deals", price: 1000, rating: 5, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600", desc: "3 Zinger Burgers + 1L Drink" },
    { id: 102, name: "Combo 3", category: "Cricket Deals", price: 1299, rating: 5, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600", desc: "Zinger + Broast + Beef Burger + 2 Chicken Rolls + 1L Drink" },

    // New Arrivals
    { id: 201, name: "Maxi Zinger Burger", category: "New Arrivals", price: 405, oldPrice: 450, rating: 5, img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=600", desc: "Crispy, spicy zinger fillet with fresh lettuce and creamy mayo." },
    { id: 202, name: "Maxi Zinger Cheese Burger", category: "New Arrivals", price: 450, oldPrice: 500, rating: 5, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600", desc: "The iconic zinger fillet topped with melted cheese for an extra indulgent twist." },
    { id: 203, name: "Maxi Chicken Burger", category: "New Arrivals", price: 315, oldPrice: 350, rating: 5, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600", desc: "Juicy grilled or fried chicken patty with fresh veggies and signature sauces." },
    { id: 204, name: "Maxi Beef Burger", category: "New Arrivals", price: 405, oldPrice: 450, rating: 5, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600", desc: "A succulent beef patty, grilled to perfection, with crisp lettuce and tangy dressing." },

    // Appetizers
    { id: 301, name: "Chicken Nuggets (5 Pcs)", category: "Appetizer", price: 400, rating: 5, img: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=600", desc: "Classic crispy chicken nuggets." },
    { id: 302, name: "Chicken Wings (6 Pcs)", category: "Appetizer", price: 450, rating: 5, img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?q=80&w=600", desc: "Spiced and crispy hot wings." },

    // Burgers
    { id: 401, name: "Jumbo Zinger Burger", category: "Burgers", price: 585, oldPrice: 650, rating: 5, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600", desc: "Large spicy chicken sandwich with crispy coating and creamy sauce." },
    { id: 402, name: "Beef Cheese Burger", category: "Burgers", price: 324, oldPrice: 360, rating: 5, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600", desc: "Juicy beef patty topped with melted cheese." },
    { id: 403, name: "Chicken Cheese Burger", category: "Burgers", price: 306, oldPrice: 340, rating: 5, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600", desc: "Juicy chicken patty topped with melted cheese." },
    { id: 404, name: "Zinger Liquid Burger", category: "Burgers", price: 405, oldPrice: 450, rating: 5, img: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=600", desc: "Crispy zinger fillet drenched in our signature liquid cheese." },

    // Broast
    { id: 501, name: "Crispy Breast Broast", category: "Broast", price: 396, oldPrice: 440, rating: 5, img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600", desc: "Extra crispy chicken breast broast." },
    { id: 502, name: "Cheese Broast", category: "Broast", price: 432, oldPrice: 480, rating: 5, img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600", desc: "Golden-brown breaded chicken filled with melted cheese." },
    { id: 503, name: "Mayo Broast", category: "Broast", price: 432, oldPrice: 480, rating: 5, img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600", desc: "Crispy fried chicken served with creamy garlic mayo." },

    // Sandwiches
    { id: 601, name: "Chicken Cheese Sandwich", category: "Sandwiches", price: 360, oldPrice: 400, rating: 5, img: "https://images.unsplash.com/photo-1567234665766-4740a7b4453b?q=80&w=600", desc: "Grilled chicken layered with melted cheese." },
    { id: 602, name: "Club Sandwich", category: "Sandwiches", price: 360, oldPrice: 400, rating: 5, img: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?q=80&w=600", desc: "Layered sandwich with grilled chicken, egg, and mayo." },
    { id: 603, name: "BBQ Cheese Sandwich", category: "Sandwiches", price: 495, oldPrice: 550, rating: 5, img: "https://images.unsplash.com/photo-1528733918455-5a59687cedf0?q=80&w=600", desc: "Smoky BBQ chicken with gooey melted cheese." },

    // BBQ
    { id: 701, name: "Chicken Malai Tikka", category: "Bar BQ", price: 414, oldPrice: 460, rating: 5, img: "https://images.unsplash.com/photo-1632778149975-420e0e75ee6d?q=80&w=600", desc: "Creamy chicken tikka marinated in spices and grilled." },
    { id: 702, name: "Malai Boti", category: "Bar BQ", price: 387, oldPrice: 430, rating: 5, img: "https://images.unsplash.com/photo-1603894527026-113f7ee18434?q=80&w=600", desc: "Tender pieces of chicken marinated in a creamy sauce." },
    { id: 703, name: "Bihari Chicken Tikka", category: "Bar BQ", price: 414, oldPrice: 460, rating: 5, img: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=600", desc: "Spiced grilled chicken marinated in Bihari style." },

    // Karahi
    { id: 801, name: "Regular Chicken Karahi (Half)", category: "Chicken Karahi", price: 900, rating: 5, img: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?q=80&w=600", desc: "Spicy chicken cooked in a wok with tomatoes and chilies." },
    { id: 802, name: "Chicken Black Pepper Karahi", category: "Chicken Karahi", price: 1000, rating: 5, img: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?q=80&w=600", desc: "Tender chicken cooked with a bold black pepper punch." },

    // Handi
    { id: 901, name: "Chicken White Handi", category: "Handi", price: 1200, rating: 5, img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600", desc: "Creamy, spiced chicken curry in a traditional pot." },
    { id: 902, name: "Chicken Makhni Handi", category: "Handi", price: 1200, rating: 5, img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600", desc: "Rich and buttery chicken handi for a royal taste." },

    // Kata Kat
    { id: 950, name: "Boneless Chicken Kata Kat", category: "Kata Kat Items", price: 540, oldPrice: 600, rating: 5, img: "https://images.unsplash.com/photo-1626777553732-48993aba2d7c?q=80&w=600", desc: "Spiced tender chicken cooked on a tawa (Kata Kat style)." },

    // Chinese
    { id: 1001, name: "Chicken Manchurian with Rice", category: "Chinese Food", price: 495, oldPrice: 550, rating: 5, img: "https://images.unsplash.com/photo-1512058560366-cd2429598aee?q=80&w=600", desc: "Spicy chicken stir-fry served with egg fried rice." },
    { id: 1002, name: "Chicken Shaslik with Rice", category: "Chinese Food", price: 495, oldPrice: 550, rating: 5, img: "https://images.unsplash.com/photo-1512058560366-cd2429598aee?q=80&w=600", desc: "Grilled chicken skewers in tangy sauce with rice." },

    // Pasta
    { id: 1101, name: "Chicken Pasta", category: "Pasta", price: 495, oldPrice: 550, rating: 5, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600", desc: "Delicious red sauce pasta with chicken and veggies." },

    // Shawarma
    { id: 1201, name: "Chicken Cheese Shawarma", category: "Shawarma", price: 225, oldPrice: 250, rating: 5, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600", desc: "Spiced chicken wrapped in flatbread with melted cheese." },
    { id: 1202, name: "Zinger Shawarma", category: "Shawarma", price: 261, oldPrice: 290, rating: 5, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600", desc: "Crispy zinger pieces wrapped in a fresh shawarma." },

    // Rolls
    { id: 1301, name: "Shapatar Roll", category: "Rolls", price: 450, oldPrice: 500, rating: 5, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600", desc: "Our massive signature roll filled with meat and sauces." },
    { id: 1302, name: "Chicken Malai Boti Roll", category: "Rolls", price: 234, oldPrice: 260, rating: 5, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600", desc: "Creamy malai boti wrapped in a fresh paratha." },

    // Paratha
    { id: 1350, name: "Puri Paratha", category: "Paratha", price: 120, rating: 5, img: "https://images.unsplash.com/photo-1601050638911-c32219717088?q=80&w=600", desc: "Deep-fried golden crispy paratha." },

    // Ice Cream
    { id: 1401, name: "Special Ice Cream Falooda", category: "Ice Cream Specialty", price: 350, rating: 5, img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600", desc: "Rich and creamy falooda with premium ice cream." }
];

let cart = [];

window.onscroll = function () {
    processScroll();
};

function processScroll() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const scrollBar = document.getElementById("scrollBar");
    if (scrollBar) scrollBar.style.width = scrolled + "%";
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

    document.getElementById(pageId + '-page').classList.add('active');
    document.getElementById('link-' + pageId).classList.add('active');

    // Close mobile menu if open
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
    }

    window.scrollTo(0, 0);
    AOS.refresh();

    if (pageId === 'home') renderPopular();
    if (pageId === 'menu') filterMenu('all', document.querySelector('.filter-btn'));
}

function createFoodCard(item) {
    return `
        <div class="food-card" data-aos="fade-up">
            ${item.popular ? '<span class="badge-sale">HOT SELLING</span>' : ''}
            <img src="${item.img}" class="food-img" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600'">
            <div class="food-info">
                <div class="rating">${'<i class="fas fa-star"></i>'.repeat(item.rating)}</div>
                <span class="category-name">${item.category}</span>
                <h3 style="margin: 5px 0 10px; font-size:1.1rem; height:45px; overflow:hidden;">${item.name}</h3>
                <p style="font-size: 0.8rem; color: #888; margin-bottom: 15px; height: 35px; overflow: hidden;">${item.desc || ''}</p>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <span style="font-weight:800; font-size:1.1rem; color:var(--primary);">Rs. ${item.price}</span>
                        ${item.oldPrice ? `<span style="text-decoration: line-through; color: #666; font-size: 0.8rem; margin-left: 5px;">Rs. ${item.oldPrice}</span>` : ''}
                    </div>
                    <button onclick="addToCart(${item.id})" class="btn btn-primary" style="padding: 8px 12px; font-size:0.75rem;">ADD TO CART</button>
                </div>
            </div>
        </div>
    `;
}

function renderPopular() {
    const container = document.getElementById('popular-container');
    if (!container) return;
    container.innerHTML = foodItems.filter(i => i.popular).map(i => createFoodCard(i)).join('');
}

function filterMenu(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const container = document.getElementById('full-menu-container');
    const filtered = cat === 'all' ? foodItems : foodItems.filter(i => i.category === cat);

    if (filtered.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:50px;">More items coming soon in ${cat}!</p>`;
    } else {
        container.innerHTML = filtered.map(i => createFoodCard(i)).join('');
    }
}

function addToCart(id) {
    const item = foodItems.find(i => i.id === id);
    const exists = cart.find(i => i.id === id);
    if (exists) exists.qty++;
    else cart.push({ ...item, qty: 1 });
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((acc, curr) => acc + curr.qty, 0);
    const total = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

    document.getElementById('cart-badge').innerText = count;
    document.getElementById('cart-total').innerText = total.toLocaleString();

    const list = document.getElementById('cart-items-list');
    list.innerHTML = cart.map(i => `
        <div style="display:flex; gap:12px; margin-bottom:15px; align-items:center; background:rgba(255,255,255,0.05); padding:10px; border-radius:10px;">
            <div style="flex:1;">
                <h4 style="font-size:0.85rem;">${i.name}</h4>
                <p style="color:var(--primary); font-size:0.8rem; font-weight:700;">${i.qty} x Rs. ${i.price}</p>
            </div>
            <i class="fas fa-trash" onclick="removeFromCart(${i.id})" style="color:#666; cursor:pointer; font-size:0.8rem;"></i>
        </div>
    `).join('');
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar.style.right === '0px') {
        sidebar.style.right = '-100%';
        overlay.style.display = 'none';
    } else {
        sidebar.style.right = '0px';
        overlay.style.display = 'block';
    }
}

function openCheckout() {
    if (cart.length === 0) return;
    toggleCart();
    document.getElementById('checkout-modal').style.display = 'flex';
    document.getElementById('form-items').value = cart.map(i => `${i.name} [x${i.qty}]`).join(', ');
    document.getElementById('form-total').value = "Rs. " + document.getElementById('cart-total').innerText;
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

// Logic for smooth submission and confirmation
async function confirmAndSubmit() {
    const form = document.getElementById('orderForm');
    const statusMsg = document.getElementById('order-status-msg');
    const btn = document.getElementById('submitOrderBtn');
    const backBtn = document.getElementById('backBtn');

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // UI feedback
    btn.innerText = "Submitting...";
    btn.disabled = true;
    backBtn.style.display = 'none';
    statusMsg.innerText = "Please wait, sending your order...";
    statusMsg.style.color = "var(--secondary)";

    const formData = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            // Hide checkout and show success overlay
            document.getElementById('checkout-modal').style.display = 'none';
            document.getElementById('success-overlay').style.display = 'flex';
            cart = [];
            updateCartUI();
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        statusMsg.innerText = "Oops! Something went wrong. Please try again.";
        statusMsg.style.color = "var(--primary)";
        btn.innerText = "SUBMIT ORDER";
        btn.disabled = false;
        backBtn.style.display = 'block';
    }
}

function toggleMobileMenu() {
    document.getElementById('mobile-nav').classList.toggle('active');
}

renderPopular();
