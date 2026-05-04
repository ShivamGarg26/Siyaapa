// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Form Validation Functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}

function clearErrors(formId) {
    const form = document.getElementById(formId);
    const errorElements = form.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

// Login Form Validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        clearErrors('loginForm');

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        let isValid = true;

        if (!validateEmail(email)) {
            showError('emailError', 'Please enter a valid email address.');
            isValid = false;
        }

        if (password.length === 0) {
            showError('passwordError', 'Please enter your password.');
            isValid = false;
        }

        if (isValid) {
            // Check against stored user data
            const userData = JSON.parse(localStorage.getItem('userData'));
            if (!userData || userData.email !== email || userData.password !== password) {
                showError('passwordError', 'Invalid email or password.');
                return;
            }

            // In a real application, you would send this data to a server
            localStorage.setItem('isLoggedIn', 'true');
            // Remember me functionality
            const rememberMe = document.getElementById('remember').checked;
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
            alert('Welcome back! You have successfully logged in.');
            // Reset form and redirect
            this.reset();
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    });
}

// Register Form Validation
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        clearErrors('registerForm');

        const name = document.getElementById('name').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        let isValid = true;

        if (name.trim().length < 2) {
            showError('nameError', 'Name must be at least 2 characters long.');
            isValid = false;
        }

        if (!validateEmail(email)) {
            showError('regEmailError', 'Please enter a valid email address.');
            isValid = false;
        }

        if (!validatePassword(password)) {
            showError('regPasswordError', 'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.');
            isValid = false;
        }

        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match.');
            isValid = false;
        }

        // Check if email already exists
        const existingUser = JSON.parse(localStorage.getItem('userData'));
        if (existingUser && existingUser.email === email) {
            showError('regEmailError', 'An account with this email already exists.');
            isValid = false;
        }

        if (isValid) {
            // Save user data to localStorage
            const userData = {
                name: name,
                email: email,
                password: password,
                createdDate: new Date().toLocaleDateString(),
                trips: []
            };
            localStorage.setItem('userData', JSON.stringify(userData));
            localStorage.setItem('isLoggedIn', 'true');

            alert('Account created successfully! Welcome to ExploreEase.');
            // Reset form and redirect
            this.reset();
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    });
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        clearErrors('contactForm');

        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('message').value;

        let isValid = true;

        if (name.trim().length < 2) {
            showError('contactNameError', 'Name must be at least 2 characters long.');
            isValid = false;
        }

        if (!validateEmail(email)) {
            showError('contactEmailError', 'Please enter a valid email address.');
            isValid = false;
        }

        if (message.trim().length < 10) {
            showError('messageError', 'Message must be at least 10 characters long.');
            isValid = false;
        }

        if (isValid) {
            // In a real application, you would send this data to a server
            alert('Thank you for your message! We will get back to you soon.');
            // Reset form
            this.reset();
        }
    });
}

// Destinations Data and Filtering
const destinations = [{
        name: "Goa, India",
        type: "beach",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Goa_beach.jpg/400px-Goa_beach.jpg",
        attractions: "Calangute Beach, Fort Aguada, Dudhsagar Falls, Basilica of Bom Jesus",
        food: "Fish Curry, Prawns, Bebinca, Feni, Seafood Thali",
        tips: "Visit during monsoon for waterfalls. Respect local customs at churches. Best time: November to May."
    },
    {
        name: "Kerala, India",
        type: "beach",
        budget: "medium",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Dosa.jpg/400px-Dosa.jpg",
        attractions: "Backwaters of Alleppey, Munnar Tea Gardens, Periyar Wildlife Sanctuary, Kovalam Beach",
        food: "Appam with Stew, Puttu, Avial, Fish Curry, Sadhya",
        tips: "Take a houseboat cruise in backwaters. Visit during Onam festival. Best time: September to March."
    },
    {
        name: "Rajasthan, India",
        type: "historical",
        budget: "medium",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Jaisalmer_Desert.jpg/400px-Jaisalmer_Desert.jpg",
        attractions: "Amber Fort, City Palace Jaipur, Jaisalmer Fort, Udaipur City Palace",
        food: "Dal Baati Churma, Laal Maas, Gatte ki Sabzi, Ker Sangri, Rajasthani Thali",
        tips: "Stay in heritage hotels. Visit during desert festivals. Best time: October to March."
    },
    {
        name: "Himachal Pradesh, India",
        type: "hill",
        budget: "medium",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Manali,_Himachal_Pradesh.jpg/400px-Manali,_Himachal_Pradesh.jpg",
        attractions: "Shimla, Manali, Dharamshala, Rohtang Pass, Solang Valley",
        food: "Dham, Chana Madra, Siddu, Patande, Apple Cider",
        tips: "Carry warm clothes. Get inner line permits for restricted areas. Best time: March to June, September to November."
    },
    {
        name: "Uttarakhand, India",
        type: "hill",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Rishikesh_Ganga.jpg/400px-Rishikesh_Ganga.jpg",
        attractions: "Rishikesh, Haridwar, Nainital, Mussoorie, Valley of Flowers",
        food: "Aloo Ke Gutke, Kafuli, Jhangora, Bal Mithai, Garhwali Cuisine",
        tips: "Visit during Char Dham Yatra. Stay in ashrams for spiritual experience. Best time: March to June."
    },
    {
        name: "Jammu & Kashmir, India",
        type: "hill",
        budget: "medium",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Dal_Lake%2C_Srinagar.jpg/400px-Dal_Lake%2C_Srinagar.jpg",
        attractions: "Dal Lake, Gulmarg, Pahalgam, Srinagar Mughal Gardens, Sonamarg",
        food: "Roganjosh, Yakhni, Dum Aloo, Kashmiri Pulao, Kahwa Tea",
        tips: "Get proper permits. Respect local culture. Best time: April to October."
    },
    {
        name: "Delhi, India",
        type: "city",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Red_Fort%2C_Delhi.jpg/400px-Red_Fort%2C_Delhi.jpg",
        attractions: "Red Fort, India Gate, Qutub Minar, Lotus Temple, Chandni Chowk",
        food: "Butter Chicken, Chole Bhature, Paratha, Kulfi, Street Food",
        tips: "Use metro for transportation. Visit during Republic Day parade. Best time: October to March."
    },
    {
        name: "Mumbai, India",
        type: "city",
        budget: "medium",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Bollywood.jpg/400px-Bollywood.jpg",
        attractions: "Gateway of India, Marine Drive, Elephanta Caves, Bollywood Studios",
        food: "Vada Pav, Pav Bhaji, Bhel Puri, Misal Pav, Seafood",
        tips: "Use local trains. Visit during monsoon for different experience. Best time: November to May."
    },
    {
        name: "Bangalore, India",
        type: "city",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Bangalore_skyline.jpg/400px-Bangalore_skyline.jpg",
        attractions: "Cubbon Park, Bangalore Palace, ISKCON Temple, Lalbagh Botanical Garden",
        food: "Masala Dosa, Bisi Bele Bath, Filter Coffee, Ragi Mudde, Biryani",
        tips: "Explore tech parks. Visit during Dasara festival. Best time: October to March."
    },
    {
        name: "Chennai, India",
        type: "city",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Marina_Beach_Chennai.JPG/400px-Marina_Beach_Chennai.JPG",
        attractions: "Marina Beach, Kapaleeshwarar Temple, Fort St. George, San Thome Basilica",
        food: "Idli Sambar, Dosa, Chettinad Cuisine, Filter Coffee, Pongal",
        tips: "Visit during Pongal festival. Explore colonial architecture. Best time: December to March."
    },
    {
        name: "Kolkata, India",
        type: "city",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Kolkata_tram.jpg/400px-Kolkata_tram.jpg",
        attractions: "Victoria Memorial, Howrah Bridge, Kalighat Temple, South City Mall",
        food: "Rosogolla, Shorshe Ilish, Phuchka, Biryani, Sandesh",
        tips: "Visit during Durga Puja. Take tram rides. Best time: October to March."
    },
    {
        name: "Agra, India",
        type: "historical",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Taj-Mahal.jpg/400px-Taj-Mahal.jpg",
        attractions: "Taj Mahal, Agra Fort, Fatehpur Sikri, Itmad-ud-Daulah",
        food: "Petha, Dal Moth, Bedai, Paratha, Kebabs",
        tips: "Visit at sunrise/sunset. Buy marble crafts. Best time: October to March."
    },
    {
        name: "Jaipur, India",
        type: "historical",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Hawa_Mahal%2C_Jaipur.jpg/400px-Hawa_Mahal%2C_Jaipur.jpg",
        attractions: "Hawa Mahal, Amber Fort, City Palace, Jantar Mantar, Jal Mahal",
        food: "Dal Baati Churma, Laal Maas, Gatte ki Sabzi, Rajasthani Sweets",
        tips: "Stay in havelis. Visit during elephant festival. Best time: October to March."
    },
    {
        name: "Varanasi, India",
        type: "historical",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Varanasi_Ghats.jpg/400px-Varanasi_Ghats.jpg",
        attractions: "Ganges Ghats, Kashi Vishwanath Temple, Sarnath, Ramnagar Fort",
        food: "Kachori, Banarasi Paan, Rabri, Lassi, Street Food",
        tips: "Take boat ride on Ganges. Visit during festivals. Best time: October to March."
    },
    {
        name: "Amritsar, India",
        type: "historical",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Golden_Temple%2C_Amritsar.jpg/400px-Golden_Temple%2C_Amritsar.jpg",
        attractions: "Golden Temple, Jallianwala Bagh, Wagah Border, Partition Museum",
        food: "Sarson da Saag, Makki di Roti, Kulcha, Lassi, Chole Bhature",
        tips: "Visit Golden Temple early morning. Experience border ceremony. Best time: October to March."
    },
    {
        name: "Mysore, India",
        type: "historical",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Mysore_Palace_front_view.jpg/400px-Mysore_Palace_front_view.jpg",
        attractions: "Mysore Palace, Chamundi Hill, Brindavan Gardens, Jaganmohan Palace",
        food: "Mysore Pak, Kosambari, Bisi Bele Bath, Maddur Vada, Filter Coffee",
        tips: "Visit during Dasara festival. Explore sandalwood factories. Best time: October to March."
    },
    {
        name: "Hyderabad, India",
        type: "city",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Hyderabad_Charminar.jpg/400px-Hyderabad_Charminar.jpg",
        attractions: "Charminar, Golconda Fort, Hussain Sagar, Salar Jung Museum",
        food: "Hyderabadi Biryani, Haleem, Irani Chai, Double Ka Meetha, Kebabs",
        tips: "Try pearl shopping. Visit during Ramzan for special atmosphere. Best time: October to March."
    },
    {
        name: "Ahmedabad, India",
        type: "city",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Sabarmati_Ashram_-_View_from_the_main_gate.jpg/400px-Sabarmati_Ashram_-_View_from_the_main_gate.jpg",
        attractions: "Sabarmati Ashram, Kankaria Lake, Sidi Saiyyed Mosque, Calico Museum",
        food: "Dhokla, Khakra, Thepla, Fafda, Undhiyu",
        tips: "Explore textile markets. Visit during Uttarayan festival. Best time: October to March."
    },
    {
        name: "Pune, India",
        type: "city",
        budget: "low",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Shaniwar_Wada_Pune.jpg/400px-Shaniwar_Wada_Pune.jpg",
        attractions: "Aga Khan Palace, Shaniwar Wada, Parvati Hill, Pune Okayama Friendship Garden",
        food: "Misal Pav, Poha, Thalipeeth, Shrikhand, Puran Poli",
        tips: "Visit during Ganesh festival. Explore educational institutions. Best time: October to May."
    },
    {
        name: "Darjeeling, India",
        type: "hill",
        budget: "medium",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Tea_Garden_Darjeeling.JPG/400px-Tea_Garden_Darjeeling.JPG",
        attractions: "Tiger Hill, Batasia Loop, Peace Pagoda, Darjeeling Himalayan Railway",
        food: "Momos, Thukpa, Gundruk, Kinema, Darjeeling Tea",
        tips: "Take toy train ride. Visit during tea festival. Best time: March to May, September to November."
    }
];

// Function to create destination cards
function createDestinationCard(destination) {
    return `
        <div class="destination-card">
            <img src="${destination.image}" alt="${destination.name}" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Unavailable';">
            <h3>${destination.name}</h3>
            <p><strong>Attractions:</strong> ${destination.attractions}</p>
            <p><strong>Local Food:</strong> ${destination.food}</p>
            <p><strong>Budget Category:</strong> ${destination.budget.charAt(0).toUpperCase() + destination.budget.slice(1)}</p>
            <p><strong>Travel Tips:</strong> ${destination.tips}</p>
        </div>
    `;
}

// Function to filter and display destinations
function filterDestinations() {
    const budgetFilter = document.getElementById('budgetFilter').value;
    const typeFilter = document.getElementById('typeFilter').value;

    const filteredDestinations = destinations.filter(destination => {
        const budgetMatch = budgetFilter === 'all' || destination.budget === budgetFilter;
        const typeMatch = typeFilter === 'all' || destination.type === typeFilter;
        return budgetMatch && typeMatch;
    });

    const destinationsGrid = document.getElementById('destinationsGrid');
    destinationsGrid.innerHTML = filteredDestinations.map(createDestinationCard).join('');
}

// Initialize destinations page
if (document.getElementById('destinationsGrid')) {
    // Display all destinations initially
    filterDestinations();

    // Add event listeners for filters
    document.getElementById('budgetFilter').addEventListener('change', filterDestinations);
    document.getElementById('typeFilter').addEventListener('change', filterDestinations);
}

// Budget Planner Functions
let expenses = [];

function addExpense() {
    const expenseName = document.getElementById('expenseName').value.trim();
    const expenseAmount = parseFloat(document.getElementById('expenseAmount').value) || 0;

    if (!expenseName) {
        alert('Please enter expense category');
        return;
    }

    if (expenseAmount <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    expenses.push({
        id: Date.now(),
        name: expenseName,
        amount: expenseAmount
    });

    document.getElementById('expenseName').value = '';
    document.getElementById('expenseAmount').value = '';
    renderExpenses();
    calculateBudget();
}

function removeExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    renderExpenses();
    calculateBudget();
}

function renderExpenses() {
    const container = document.getElementById('expensesContainer');

    if (expenses.length === 0) {
        container.innerHTML = '<p class="no-expenses">No expenses added yet. Add your first expense above!</p>';
        return;
    }

    container.innerHTML = expenses.map(exp => `
        <div class="expense-row">
            <div class="expense-info">
                <span class="expense-name">${exp.name}</span>
                <span class="expense-daily">₹${exp.amount.toLocaleString('en-IN')}/day</span>
            </div>
            <button class="remove-expense-btn" onclick="removeExpense(${exp.id})">Remove</button>
        </div>
    `).join('');
}

function calculateBudget() {
    const duration = parseFloat(document.getElementById('duration').value) || 5;
    const travelers = parseFloat(document.getElementById('travelers').value) || 1;

    if (expenses.length === 0) {
        document.getElementById('dailyCost').textContent = '₹0';
        document.getElementById('totalCost').textContent = '₹0';
        document.getElementById('costPerPerson').textContent = '₹0';
        document.getElementById('breakdownChart').innerHTML = '<p class="no-expenses">No expenses to display</p>';
        return;
    }

    // Calculate daily cost per person (sum of all expenses)
    const dailyCostPerPerson = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Calculate total costs
    const totalCostPerPerson = dailyCostPerPerson * duration;
    const totalCostAllPeople = totalCostPerPerson * travelers;

    // Update summary
    document.getElementById('dailyCost').textContent = '₹' + dailyCostPerPerson.toLocaleString('en-IN');
    document.getElementById('totalCost').textContent = '₹' + totalCostAllPeople.toLocaleString('en-IN');
    document.getElementById('costPerPerson').textContent = '₹' + totalCostPerPerson.toLocaleString('en-IN');

    // Calculate breakdown percentages
    const breakdownChart = document.getElementById('breakdownChart');
    const totalExpense = dailyCostPerPerson * duration;

    const breakdownHTML = expenses.map((exp, index) => {
        const percent = ((exp.amount * duration) / totalExpense * 100).toFixed(1);
        const colors = ['accommodation', 'food', 'transport', 'activities', 'misc'];
        const colorClass = colors[index % colors.length];

        return `
            <div class="breakdown-item">
                <div class="breakdown-label">
                    <span class="dot ${colorClass}"></span>
                    <span>${exp.name}</span>
                </div>
                <span class="breakdown-percent">${percent}%</span>
            </div>
            <div class="breakdown-bar ${colorClass}">
                <div class="breakdown-fill" style="width: ${percent}%"></div>
            </div>
        `;
    }).join('');

    breakdownChart.innerHTML = breakdownHTML;
}

function saveBudgetPlan() {
    const planData = {
        duration: document.getElementById('duration').value,
        travelers: document.getElementById('travelers').value,
        expenses: expenses,
        totalBudget: document.getElementById('totalCost').textContent,
        date: new Date().toLocaleDateString()
    };

    localStorage.setItem('budgetPlan', JSON.stringify(planData));
    alert('Budget plan saved successfully!');
}

// Add event listeners for budget planner inputs
if (document.getElementById('duration')) {
    document.getElementById('duration').addEventListener('change', calculateBudget);
    document.getElementById('travelers').addEventListener('change', calculateBudget);

    // Initialize budget display
}

// Requirements Page Functions
function toggleCategory(categoryId) {
    const categoryItems = document.getElementById(categoryId);
    if (categoryItems) {
        categoryItems.style.display = categoryItems.style.display === 'none' ? 'flex' : 'none';
    }
}

function addCustomItem() {
    const input = document.getElementById('newItemInput');
    const itemText = input.value.trim();

    if (!itemText) {
        alert('Please enter an item name');
        return;
    }

    // Create a new category for custom items if it doesn't exist
    let customCategory = document.getElementById('custom');
    if (!customCategory) {
        const categoriesContainer = document.querySelector('.preset-categories');
        const newCategory = document.createElement('div');
        newCategory.className = 'category';
        newCategory.innerHTML = `
            <button class="category-btn" onclick="toggleCategory('custom')">✨ My Items</button>
            <div class="category-items" id="custom"></div>
        `;
        categoriesContainer.insertBefore(newCategory, categoriesContainer.firstChild);
        customCategory = document.getElementById('custom');
    }

    // Add new item to custom category
    const itemLabel = document.createElement('label');
    itemLabel.className = 'item-checkbox';
    itemLabel.innerHTML = `
        <input type="checkbox" onchange="updateProgress()">
        <span>${itemText}</span>
        <button class="delete-btn" onclick="deleteItem(this)">×</button>
    `;

    customCategory.appendChild(itemLabel);
    input.value = '';
    updateProgress();
}

function deleteItem(button) {
    button.closest('.item-checkbox').remove();
    updateProgress();
}

function updateProgress() {
    const allCheckboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]');
    const checkedCheckboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]:checked');

    const totalItems = allCheckboxes.length;
    const completedItems = checkedCheckboxes.length;
    const remainingItems = totalItems - completedItems;
    const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    // Update stats
    document.getElementById('totalItems').textContent = totalItems;
    document.getElementById('completedItems').textContent = completedItems;
    document.getElementById('remainingItems').textContent = remainingItems;
    document.getElementById('progressPercent').textContent = progressPercent + '%';

    // Update progress circle
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

    const progressCircle = document.getElementById('progressFill');
    if (progressCircle) {
        progressCircle.style.strokeDasharray = circumference;
        progressCircle.style.strokeDashoffset = strokeDashoffset;
    }
}

function resetChecklist() {
    const allCheckboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]');
    allCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    updateProgress();
    alert('Checklist reset successfully!');
}

function downloadChecklist() {
    let checklistContent = 'India Trip Requirements Checklist\n';
    checklistContent += '==================================\n\n';

    const categories = document.querySelectorAll('.category');
    categories.forEach(category => {
        const categoryTitle = category.querySelector('.category-btn').textContent;
        checklistContent += categoryTitle + '\n';
        checklistContent += '-'.repeat(categoryTitle.length) + '\n';

        const items = category.querySelectorAll('.item-checkbox');
        items.forEach(item => {
            const checkbox = item.querySelector('input[type="checkbox"]');
            const itemText = item.querySelector('span').textContent;
            const checked = checkbox.checked ? '[✓]' : '[ ]';
            checklistContent += checked + ' ' + itemText + '\n';
        });

        checklistContent += '\n';
    });

    // Create a blob and download
    const blob = new Blob([checklistContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'India_Trip_Checklist_' + new Date().toLocaleDateString() + '.txt';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}

// Initialize requirements page
if (document.getElementById('progressFill')) {
    updateProgress();
}

// Profile Page Functions
function loadProfile() {
    const userData = JSON.parse(localStorage.getItem('userData'));

    if (!userData) {
        window.location.href = 'login.html';
        return;
    }

    // Display user info
    const userInitial = userData.name.charAt(0).toUpperCase();
    document.getElementById('userInitial').textContent = userInitial;
    document.getElementById('userName').textContent = userData.name;
    document.getElementById('userEmail').textContent = userData.email;

    // Load trip history
    const trips = userData.trips || [];
    displayTripHistory(trips);

    // Calculate and display stats
    updateProfileStats(userData);

    // Generate and display recommendations
    generateRecommendations(trips);
}

function displayTripHistory(trips) {
    const tripHistoryContainer = document.getElementById('tripHistory');

    if (trips.length === 0) {
        tripHistoryContainer.innerHTML = '<p class="no-data">No trips planned yet. Start planning your first adventure!</p>';
        return;
    }

    const tripsHTML = trips.map(trip => `
        <div class="trip-card">
            <div class="trip-header">
                <h4>${trip.destination}</h4>
                <span class="trip-date">${trip.date}</span>
            </div>
            <div class="trip-details">
                <p><strong>Duration:</strong> ${trip.duration} days</p>
                <p><strong>Travelers:</strong> ${trip.travelers}</p>
                <p><strong>Budget:</strong> ${trip.budget}</p>
                <p><strong>Type:</strong> ${trip.type}</p>
            </div>
        </div>
    `).join('');

    tripHistoryContainer.innerHTML = tripsHTML;
}

function updateProfileStats(userData) {
    const trips = userData.trips || [];
    let totalBudget = 0;

    trips.forEach(trip => {
        const budgetValue = parseInt(trip.budget.replace(/[^0-9]/g, ''));
        totalBudget += budgetValue;
    });

    document.getElementById('tripsCount').textContent = trips.length;
    document.getElementById('budgetSpent').textContent = '₹' + totalBudget.toLocaleString('en-IN');

    if (trips.length > 0) {
        const budgets = trips.map(t => t.budgetType);
        const types = trips.map(t => t.type);
        const durations = trips.map(t => parseInt(t.duration));

        const prefBudget = budgets.length > 0 ? getMostCommon(budgets) : '-';
        const prefType = types.length > 0 ? getMostCommon(types) : '-';
        const avgDuration = durations.length > 0 ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : '-';

        document.getElementById('prefBudget').textContent = prefBudget !== '-' ? prefBudget.charAt(0).toUpperCase() + prefBudget.slice(1) : '-';
        document.getElementById('prefType').textContent = prefType !== '-' ? prefType.charAt(0).toUpperCase() + prefType.slice(1) : '-';
        document.getElementById('prefDuration').textContent = avgDuration !== '-' ? avgDuration + ' days' : '-';
    }
}

function getMostCommon(arr) {
    const frequency = {};
    arr.forEach(item => {
        frequency[item] = (frequency[item] || 0) + 1;
    });
    return Object.keys(frequency).reduce((a, b) => frequency[a] > frequency[b] ? a : b);
}

function generateRecommendations(trips) {
    const recommendationsContainer = document.getElementById('recommendations');

    if (trips.length === 0) {
        recommendationsContainer.innerHTML = '<p class="no-data">Plan your first trip to see personalized recommendations!</p>';
        return;
    }

    // Analyze user preferences from trip history
    const preferences = analyzePreferences(trips);

    // Get recommended destinations based on preferences
    const recommended = destinations.filter(dest => {
        return (preferences.budgetType === dest.budget || Math.random() > 0.5) &&
            (preferences.type === dest.type || Math.random() > 0.3) &&
            !trips.some(t => t.destination === dest.name);
    }).slice(0, 3);

    if (recommended.length === 0) {
        recommendationsContainer.innerHTML = '<p class="no-data">Explore more destinations to see personalized recommendations!</p>';
        return;
    }

    const recommendationsHTML = recommended.map(dest => `
        <div class="recommendation-card">
            <img src="${dest.image}" alt="${dest.name}">
            <h4>${dest.name}</h4>
            <p><strong>Type:</strong> ${dest.type.charAt(0).toUpperCase() + dest.type.slice(1)}</p>
            <p><strong>Budget:</strong> ${dest.budget.charAt(0).toUpperCase() + dest.budget.slice(1)}</p>
            <p class="attraction-preview">${dest.attractions.split(',')[0]}...</p>
            <a href="destinations.html" class="btn-explore">Explore</a>
        </div>
    `).join('');

    recommendationsContainer.innerHTML = recommendationsHTML;
}

function analyzePreferences(trips) {
    const budgets = trips.map(t => t.budgetType || 'low');
    const types = trips.map(t => t.type || 'beach');

    return {
        budgetType: getMostCommon(budgets),
        type: getMostCommon(types)
    };
}

function saveTrip(destination, duration, travelers, budgetData = {}) {
    const userData = JSON.parse(localStorage.getItem('userData'));

    if (!userData) {
        alert('Please log in first to save trips');
        return;
    }

    const trip = {
        destination: destination,
        duration: duration,
        travelers: travelers,
        budget: budgetData.totalBudget || '₹0',
        budgetType: determineBudgetType(budgetData),
        type: determineDestinationType(destination),
        date: new Date().toLocaleDateString()
    };

    userData.trips = userData.trips || [];
    userData.trips.push(trip);
    localStorage.setItem('userData', JSON.stringify(userData));
}

function determineBudgetType(budgetData) {
    if (!budgetData.totalBudget) return 'low';

    const amount = parseInt(budgetData.totalBudget.replace(/[^0-9]/g, ''));
    if (amount < 75000) return 'low';
    if (amount < 225000) return 'medium';
    return 'luxury';
}

function determineDestinationType(destination) {
    const dest = destinations.find(d => d.name === destination);
    return dest ? dest.type : 'beach';
}

function editProfile() {
    const modal = document.getElementById('editModal');
    const userData = JSON.parse(localStorage.getItem('userData'));

    if (userData) {
        document.getElementById('editName').value = userData.name;
        document.getElementById('editEmail').value = userData.email;
    }

    modal.style.display = 'block';
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('isLoggedIn');
        window.location.href = 'index.html';
    }
}

// Handle edit profile form
const editProfileForm = document.getElementById('editProfileForm');
if (editProfileForm) {
    editProfileForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const userData = JSON.parse(localStorage.getItem('userData'));
        userData.name = document.getElementById('editName').value;
        userData.email = document.getElementById('editEmail').value;

        localStorage.setItem('userData', JSON.stringify(userData));
        alert('Profile updated successfully!');
        closeEditModal();
        location.reload();
    });
}

// Initialize profile page
if (document.getElementById('userInitial')) {
    loadProfile();
}

// Settings Functions
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const settingsContainer = document.querySelector('.settings-container');
    const loginBtn = document.querySelector('.login-btn');

    if (settingsContainer) {
        settingsContainer.style.display = isLoggedIn ? 'block' : 'none';
    }

    if (loginBtn) {
        loginBtn.style.display = isLoggedIn ? 'none' : 'block';
    }

    // Update user info in dropdown
    if (isLoggedIn) {
        const userData = JSON.parse(localStorage.getItem('userData'));
        if (userData) {
            const userInitial = userData.name.charAt(0).toUpperCase();
            const navUserInitial = document.getElementById('navUserInitial');
            const navUserName = document.getElementById('navUserName');
            const navUserEmail = document.getElementById('navUserEmail');

            if (navUserInitial) navUserInitial.textContent = userInitial;
            if (navUserName) navUserName.textContent = userData.name;
            if (navUserEmail) navUserEmail.textContent = userData.email;
        }
    }
}

function toggleSettings() {
    const dropdown = document.getElementById('settingsDropdown');
    dropdown.classList.toggle('show');
}

function showProfileModal() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    if (!userData) {
        window.location.href = 'login.html';
        return;
    }

    // Populate modal with user data
    const userInitial = userData.name.charAt(0).toUpperCase();
    document.getElementById('modalUserInitial').textContent = userInitial;
    document.getElementById('modalUserName').textContent = userData.name;
    document.getElementById('modalUserEmail').textContent = userData.email;
    document.getElementById('modalUserJoinedDate').textContent = userData.createdDate || 'March 2024';

    // Load trip history for modal
    const trips = userData.trips || [];
    displayModalTripHistory(trips);

    // Calculate and display stats for modal
    updateModalProfileStats(userData);

    // Show modal
    document.getElementById('profileModal').style.display = 'block';
    document.getElementById('settingsDropdown').classList.remove('show');
}

function showHistoryModal() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    if (!userData) {
        window.location.href = 'login.html';
        return;
    }

    const trips = userData.trips || [];
    displayModalTripHistory(trips);

    document.getElementById('historyModal').style.display = 'block';
    document.getElementById('settingsDropdown').classList.remove('show');
}

function showEditProfileModal() {
    const userData = JSON.parse(localStorage.getItem('userData'));
    if (userData) {
        document.getElementById('editName').value = userData.name;
        document.getElementById('editEmail').value = userData.email;
    }

    document.getElementById('editProfileModal').style.display = 'block';
    document.getElementById('profileModal').style.display = 'none';
}

function closeProfileModal() {
    document.getElementById('profileModal').style.display = 'none';
}

function closeHistoryModal() {
    document.getElementById('historyModal').style.display = 'none';
}

function closeEditProfileModal() {
    document.getElementById('editProfileModal').style.display = 'none';
}

function displayModalTripHistory(trips) {
    const modalTripHistoryContainer = document.getElementById('modalTripHistory');

    if (trips.length === 0) {
        modalTripHistoryContainer.innerHTML = '<p class="no-trips-message">No trips planned yet. Start planning your first adventure!</p>';
        return;
    }

    const tripsHTML = trips.map(trip => `
        <div class="modal-trip-card">
            <div class="modal-trip-header">
                <h4>${trip.destination}</h4>
                <span class="modal-trip-date">${trip.date}</span>
            </div>
            <div class="modal-trip-details">
                <p><strong>Duration:</strong> ${trip.duration} days</p>
                <p><strong>Travelers:</strong> ${trip.travelers}</p>
                <p><strong>Budget:</strong> ${trip.budget}</p>
                <p><strong>Type:</strong> ${trip.type}</p>
            </div>
        </div>
    `).join('');

    modalTripHistoryContainer.innerHTML = tripsHTML;
}

function updateModalProfileStats(userData) {
    const trips = userData.trips || [];
    let totalBudget = 0;

    trips.forEach(trip => {
        const budgetValue = parseInt(trip.budget.replace(/[^0-9]/g, ''));
        totalBudget += budgetValue;
    });

    document.getElementById('modalTripsCount').textContent = trips.length;
    document.getElementById('modalBudgetSpent').textContent = '₹' + totalBudget.toLocaleString('en-IN');

    if (trips.length > 0) {
        const budgets = trips.map(t => t.budgetType);
        const types = trips.map(t => t.type);
        const durations = trips.map(t => parseInt(t.duration));

        const prefBudget = budgets.length > 0 ? getMostCommon(budgets) : '-';
        const prefType = types.length > 0 ? getMostCommon(types) : '-';
        const avgDuration = durations.length > 0 ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : '-';

        document.getElementById('modalPrefBudget').textContent = prefBudget !== '-' ? prefBudget.charAt(0).toUpperCase() + prefBudget.slice(1) : '-';
        document.getElementById('modalPrefType').textContent = prefType !== '-' ? prefType.charAt(0).toUpperCase() + prefType.slice(1) : '-';
        document.getElementById('modalPrefDuration').textContent = avgDuration !== '-' ? avgDuration + ' days' : '-';
    }
}

// Handle edit profile form in modal
const editProfileModalForm = document.getElementById('editProfileForm');
if (editProfileModalForm) {
    editProfileModalForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const userData = JSON.parse(localStorage.getItem('userData'));
        userData.name = document.getElementById('editName').value;
        userData.email = document.getElementById('editEmail').value;

        localStorage.setItem('userData', JSON.stringify(userData));
        alert('Profile updated successfully!');
        closeEditProfileModal();
        // Refresh profile modal if open
        if (document.getElementById('profileModal').style.display === 'block') {
            showProfileModal();
        }
    });
}

// Close modals when clicking outside
window.onclick = function(event) {
    const profileModal = document.getElementById('profileModal');
    const historyModal = document.getElementById('historyModal');
    const editProfileModal = document.getElementById('editProfileModal');
    const settingsDropdown = document.getElementById('settingsDropdown');

    if (event.target === profileModal) {
        profileModal.style.display = 'none';
    }
    if (event.target === historyModal) {
        historyModal.style.display = 'none';
    }
    if (event.target === editProfileModal) {
        editProfileModal.style.display = 'none';
    }
    if (!event.target.closest('.settings-container')) {
        settingsDropdown.classList.remove('show');
    }
}

// Check login status on page load
document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
    loadRememberedEmail();
});

// Load remembered email on login page
function loadRememberedEmail() {
    if (document.getElementById('email')) {
        const rememberedEmail = localStorage.getItem('rememberedEmail');
        if (rememberedEmail) {
            document.getElementById('email').value = rememberedEmail;
            document.getElementById('remember').checked = true;
        }
    }
}