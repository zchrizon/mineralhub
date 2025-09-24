// Global variables
let currentUser = null;
let mineralListings = [];
let filteredListings = [];

// Sample data for demonstration
const sampleListings = [
    {
        id: 1,
        mineralName: "Premium Gold Ore",
        mineralType: "gold",
        quantity: 50,
        price: 45000,
        location: "Accra, Ghana",
        description: "High-grade gold ore with 95% purity. Extracted from certified mines with proper documentation.",
        seller: {
            name: "Kwame Asante",
            email: "kwame@example.com",
            phone: "+233 24 123 4567",
            country: "ghana"
        },
        datePosted: "2024-01-15"
    },
    {
        id: 2,
        mineralName: "Industrial Diamond",
        mineralType: "diamond",
        quantity: 25,
        price: 120000,
        location: "Johannesburg, South Africa",
        description: "Premium industrial diamonds suitable for cutting and drilling applications. Certified quality.",
        seller: {
            name: "Sarah Mthembu",
            email: "sarah@example.com",
            phone: "+27 11 234 5678",
            country: "south-africa"
        },
        datePosted: "2024-01-12"
    },
    {
        id: 3,
        mineralName: "Copper Concentrate",
        mineralType: "copper",
        quantity: 200,
        price: 8500,
        location: "Lusaka, Zambia",
        description: "High-grade copper concentrate with 85% copper content. Ready for smelting operations.",
        seller: {
            name: "Moses Banda",
            email: "moses@example.com",
            phone: "+260 97 123 4567",
            country: "zambia"
        },
        datePosted: "2024-01-10"
    },
    {
        id: 4,
        mineralName: "Iron Ore Pellets",
        mineralType: "iron-ore",
        quantity: 500,
        price: 150,
        location: "Lagos, Nigeria",
        description: "Premium iron ore pellets with 65% iron content. Suitable for steel production.",
        seller: {
            name: "Adebayo Ogundimu",
            email: "adebayo@example.com",
            phone: "+234 80 123 4567",
            country: "nigeria"
        },
        datePosted: "2024-01-08"
    },
    {
        id: 5,
        mineralName: "Bauxite Ore",
        mineralType: "bauxite",
        quantity: 300,
        price: 85,
        location: "Conakry, Guinea",
        description: "High-quality bauxite ore with low silica content. Perfect for aluminum production.",
        seller: {
            name: "Mamadou Diallo",
            email: "mamadou@example.com",
            phone: "+224 62 123 4567",
            country: "guinea"
        },
        datePosted: "2024-01-05"
    },
    {
        id: 6,
        mineralName: "Platinum Concentrate",
        mineralType: "platinum",
        quantity: 10,
        price: 280000,
        location: "Rustenburg, South Africa",
        description: "Premium platinum concentrate with 92% purity. Ideal for jewelry and industrial applications.",
        seller: {
            name: "Thabo Molefe",
            email: "thabo@example.com",
            phone: "+27 14 567 8901",
            country: "south-africa"
        },
        datePosted: "2024-01-03"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load sample data
    mineralListings = [...sampleListings];
    filteredListings = [...mineralListings];
    
    // Set up event listeners
    setupEventListeners();
    
    // Display initial listings
    displayListings();
    
    // Check for saved user session
    checkUserSession();
}

function setupEventListeners() {
    // Navigation
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Forms
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const sellForm = document.getElementById('sell-form');
    const contactForm = document.getElementById('contact-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    if (sellForm) {
        sellForm.addEventListener('submit', handleSellSubmission);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmission);
    }
    
    // Search and filter
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(filterListings, 300));
    }
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// User Authentication
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        // Simulate login
        currentUser = {
            email: email,
            name: email.split('@')[0],
            isLoggedIn: true
        };
        
        // Save to localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Update UI
        updateAuthUI();
        closeModal('login-modal');
        showMessage('Login successful!', 'success');
    } else {
        showMessage('Please fill in all fields', 'error');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const country = document.getElementById('register-country').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    
    // Validation
    if (!name || !email || !phone || !country || !password || !confirmPassword) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Simulate registration
    currentUser = {
        name: name,
        email: email,
        phone: phone,
        country: country,
        isLoggedIn: true
    };
    
    // Save to localStorage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update UI
    updateAuthUI();
    closeModal('register-modal');
    showMessage('Registration successful! Welcome to MineralHub!', 'success');
}

function checkUserSession() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
}

function updateAuthUI() {
    const navMenu = document.getElementById('nav-menu');
    const loginBtn = navMenu.querySelector('.btn-login');
    const registerBtn = navMenu.querySelector('.btn-register');
    
    if (currentUser && currentUser.isLoggedIn) {
        // Replace login/register buttons with user menu
        loginBtn.style.display = 'none';
        registerBtn.textContent = `Welcome, ${currentUser.name}`;
        registerBtn.onclick = logout;
    } else {
        // Show login/register buttons
        loginBtn.style.display = 'inline-block';
        registerBtn.textContent = 'Register';
        registerBtn.onclick = showRegisterModal;
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showMessage('Logged out successfully', 'success');
}

// Mineral Listings
function displayListings() {
    const listingsGrid = document.getElementById('listings-grid');
    if (!listingsGrid) return;
    
    if (filteredListings.length === 0) {
        listingsGrid.innerHTML = '<p class="text-center">No minerals found matching your criteria.</p>';
        return;
    }
    
    listingsGrid.innerHTML = filteredListings.map(listing => createListingCard(listing)).join('');
}

function createListingCard(listing) {
    return `
        <div class="listing-card">
            <div class="listing-header">
                <div class="mineral-name">${listing.mineralName}</div>
                <div class="mineral-type">${listing.mineralType.replace('-', ' ').toUpperCase()}</div>
            </div>
            <div class="listing-details">
                <div class="detail-item">
                    <span class="detail-label">Quantity:</span>
                    <span class="detail-value">${listing.quantity} tons</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Price per ton:</span>
                    <span class="detail-value price">$${listing.price.toLocaleString()}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Location:</span>
                    <span class="detail-value">${listing.location}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Total Value:</span>
                    <span class="detail-value price">$${(listing.quantity * listing.price).toLocaleString()}</span>
                </div>
            </div>
            <div class="listing-description">
                ${listing.description}
            </div>
            <button class="contact-btn" onclick="showContactModal(${listing.id})">
                <i class="fas fa-envelope"></i> Contact Seller
            </button>
        </div>
    `;
}

function handleSellSubmission(event) {
    event.preventDefault();
    
    if (!currentUser || !currentUser.isLoggedIn) {
        showMessage('Please login to list minerals', 'error');
        showLoginModal();
        return;
    }
    
    const mineralName = document.getElementById('mineral-name').value;
    const mineralType = document.getElementById('mineral-type').value;
    const quantity = parseFloat(document.getElementById('quantity').value);
    const price = parseFloat(document.getElementById('price').value);
    const location = document.getElementById('location').value;
    const description = document.getElementById('description').value;
    
    // Validation
    if (!mineralName || !mineralType || !quantity || !price || !location) {
        showMessage('Please fill in all required fields', 'error');
        return;
    }
    
    if (quantity <= 0 || price <= 0) {
        showMessage('Quantity and price must be positive numbers', 'error');
        return;
    }
    
    // Create new listing
    const newListing = {
        id: Date.now(), // Simple ID generation
        mineralName: mineralName,
        mineralType: mineralType,
        quantity: quantity,
        price: price,
        location: location,
        description: description || 'No description provided',
        seller: {
            name: currentUser.name,
            email: currentUser.email,
            phone: currentUser.phone || 'Not provided',
            country: currentUser.country || 'Not specified'
        },
        datePosted: new Date().toISOString().split('T')[0]
    };
    
    // Add to listings
    mineralListings.unshift(newListing);
    filteredListings = [...mineralListings];
    
    // Update display
    displayListings();
    
    // Reset form
    document.getElementById('sell-form').reset();
    
    // Show success message
    showMessage('Your mineral listing has been posted successfully!', 'success');
    
    // Scroll to listings section
    scrollToSection('listings');
}

// Search and Filter
function filterListings() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const countryFilter = document.getElementById('country-filter').value;
    const mineralFilter = document.getElementById('mineral-filter').value;
    
    filteredListings = mineralListings.filter(listing => {
        const matchesSearch = !searchTerm || 
            listing.mineralName.toLowerCase().includes(searchTerm) ||
            listing.description.toLowerCase().includes(searchTerm) ||
            listing.location.toLowerCase().includes(searchTerm);
        
        const matchesCountry = !countryFilter || 
            listing.seller.country === countryFilter ||
            listing.location.toLowerCase().includes(countryFilter.replace('-', ' '));
        
        const matchesMineral = !mineralFilter || 
            listing.mineralType === mineralFilter;
        
        return matchesSearch && matchesCountry && matchesMineral;
    });
    
    displayListings();
}

// Contact System
function showContactModal(listingId) {
    const listing = mineralListings.find(l => l.id === listingId);
    if (!listing) return;
    
    const modal = document.getElementById('contact-modal');
    const contactDetails = document.getElementById('contact-details');
    
    contactDetails.innerHTML = `
        <div class="contact-listing-info">
            <h3>${listing.mineralName}</h3>
            <p><strong>Seller:</strong> ${listing.seller.name}</p>
            <p><strong>Location:</strong> ${listing.location}</p>
            <p><strong>Quantity:</strong> ${listing.quantity} tons</p>
            <p><strong>Price:</strong> $${listing.price.toLocaleString()} per ton</p>
        </div>
        <div class="seller-contact">
            <h4>Seller Contact Information:</h4>
            <p><i class="fas fa-envelope"></i> ${listing.seller.email}</p>
            <p><i class="fas fa-phone"></i> ${listing.seller.phone}</p>
        </div>
    `;
    
    // Store listing ID for form submission
    modal.dataset.listingId = listingId;
    
    modal.style.display = 'block';
}

function handleContactSubmission(event) {
    event.preventDefault();
    
    const message = document.getElementById('contact-message').value;
    const modal = document.getElementById('contact-modal');
    const listingId = parseInt(modal.dataset.listingId);
    
    if (!message.trim()) {
        showMessage('Please enter a message', 'error');
        return;
    }
    
    // In a real application, this would send an email or save to database
    console.log('Contact message sent:', {
        listingId: listingId,
        message: message,
        from: currentUser ? currentUser.email : 'anonymous'
    });
    
    // Reset form and close modal
    document.getElementById('contact-message').value = '';
    closeModal('contact-modal');
    
    showMessage('Your message has been sent to the seller!', 'success');
}

// Modal Functions
function showLoginModal() {
    document.getElementById('login-modal').style.display = 'block';
}

function showRegisterModal() {
    document.getElementById('register-modal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at top of page
    document.body.insertBefore(messageDiv, document.body.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Close mobile menu if open
            const navMenu = document.getElementById('nav-menu');
            navMenu.classList.remove('active');
        });
    });
});

// Add loading states for better UX
function showLoading(element) {
    const originalContent = element.innerHTML;
    element.innerHTML = '<span class="loading"></span> Loading...';
    element.disabled = true;
    
    return function hideLoading() {
        element.innerHTML = originalContent;
        element.disabled = false;
    };
}

// Export functions for global access
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;
window.closeModal = closeModal;
window.showContactModal = showContactModal;
window.scrollToSection = scrollToSection;
window.filterListings = filterListings;