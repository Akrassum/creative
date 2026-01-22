// A simple array of objects to simulate a database of products
const artisanProducts = [
    { id: 1, name: "Indigo Tie-Dye Scarf", artisan: "Mira", category: "Weaving", price: 45.00, material: "Silk", description: "Hand-dyed silk scarf using natural indigo dyes and traditional Shibori techniques. Lightweight and vibrant.", image: "scarf.jpg" },
    { id: 2, name: "Terracotta Clay Pot", artisan: "Ravi", category: "Pottery", price: 25.00, material: "Clay", description: "A beautifully hand-thrown and fired clay pot, perfect for home decor or plants. Unglazed for an authentic finish.", image: "pottery.jpg" },
    { id: 3, name: "Carved Wooden Bird", artisan: "Arjun", category: "Woodwork", price: 60.00, material: "Teak Wood", description: "Intricately carved teak wood figurine. A symbol of peace, finished with natural beeswax.", image: "woodbird.jpg" },
    { id: 4, name: "Silver Filigree Earrings", artisan: "Priya", category: "Jewelry", price: 85.00, material: "Silver", description: "Delicate silver filigree earrings, an ancient craft. Lightweight and elegant for any occasion.", image: "earrings.jpg" },
    { id: 5, name: "Hand-Woven Basket", artisan: "Sunita", category: "Weaving", price: 30.00, material: "Reed", description: "Sturdy and beautiful hand-woven reed basket, ideal for storage or market trips.", image: "basket.jpg" },
    { id: 6, name: "Abstract Ceramic Plate", artisan: "Ravi", category: "Pottery", price: 40.00, material: "Ceramic", description: "Modern abstract design on a glazed ceramic dinner plate. Food-safe and unique.", image: "plate.jpg" },
    // Add more products here to make the page scrollable and dynamic
    { id: 7, name: "Block Print Cotton Quilt", artisan: "Maya", category: "Weaving", price: 120.00, material: "Cotton", description: "Soft cotton quilt featuring traditional hand block prints. Perfect as a bed cover or throw.", image: "quilt.jpg" },
    { id: 8, name: "Brass Miniature Idol", artisan: "Ganesh", category: "Metalwork", price: 55.00, material: "Brass", description: "A finely detailed miniature brass idol, handcrafted and polished to a shine.", image: "idol.jpg" },
];

const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('product-search');
const filterSelect = document.getElementById('category-filter');
const modal = document.getElementById('quick-view-modal');
const closeModal = document.querySelector('.close-btn');

// --- 1. Function to Render Products ---
function renderProducts(products) {
    productGrid.innerHTML = ''; // Clear the current grid

    if (products.length === 0) {
        productGrid.innerHTML = '<p class="no-results">No products found matching your criteria. Try adjusting your search or filter.</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-category', product.category);
        card.setAttribute('data-id', product.id);

        // Here's the important part: using product.image
        card.innerHTML = `
            <img src="${product.image || 'placeholder.jpg'}" alt="${product.name}">
            <div class="product-info">
                <h4>${product.name}</h4>
                <p class="artisan-name">By: ${product.artisan}</p>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="quick-view-btn" data-id="${product.id}">Quick View</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
    
    // Attach event listeners to all newly rendered Quick View buttons
    document.querySelectorAll('.quick-view-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = parseInt(event.target.getAttribute('data-id'));
            openModal(productId);
        });
    });
}

// --- 2. Filtering and Searching Logic (Dynamic Behavior) ---
function filterAndSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = filterSelect.value;

    const filteredProducts = artisanProducts.filter(product => {
        // Filter by Category
        const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;

        // Filter by Search Term (Name, Artisan, or Material)
        const searchMatch = product.name.toLowerCase().includes(searchTerm) ||
                            product.artisan.toLowerCase().includes(searchTerm) ||
                            product.material.toLowerCase().includes(searchTerm);

        return categoryMatch && searchMatch;
    });

    renderProducts(filteredProducts);
}

// Attach event listeners to controls
searchInput.addEventListener('input', filterAndSearch);
filterSelect.addEventListener('change', filterAndSearch);


// --- 3. Modal Functionality (Interactive UI) ---
function openModal(productId) {
    const product = artisanProducts.find(p => p.id === productId);

    if (product) {
        // Ensure the modal image is updated
        document.getElementById('modal-image').src = product.image || 'placeholder.jpg';
        document.getElementById('modal-name').textContent = product.name;
        document.getElementById('modal-description').textContent = product.description;
        document.getElementById('modal-price').textContent = `Price: $${product.price.toFixed(2)}`;
        
        // Simple console message to simulate a dynamic action (e.g., adding to cart/redirecting to inquiry form)
        document.querySelector('.buy-btn').onclick = () => {
            console.log(`Simulating Buy/Inquire for Product ID: ${productId} - ${product.name}`);
            alert(`Thank you for your interest in ${product.name}! In a real application, you would now be taken to a checkout or inquiry page.`);
            modal.style.display = 'none';
        };

        modal.style.display = 'flex'; // Show the modal
    }
}

// Close modal when the close button (x) is clicked
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when the user clicks anywhere outside of the modal content
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// --- Initial Page Load ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(artisanProducts);
});