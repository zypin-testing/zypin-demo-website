// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeAll();
});

function initializeAll() {
    updateTime();
    setupSearch();
    setupInteractiveElements();
    setupForm();
    setupDynamicContent();
    setupDropdown();
    setupAuthentication();
    setupSmoothScroll();
    checkAuthStatus();
}

// ===== Time Display =====
function updateTime() {
    const timeDisplay = document.getElementById('timeDisplay');
    const lastUpdated = document.getElementById('lastUpdated');
    
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
        
        if (timeDisplay) timeDisplay.textContent = timeString;
        if (lastUpdated) lastUpdated.textContent = timeString;
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

// ===== Search Functionality =====
function setupSearch() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const query = searchInput.value.trim();
        
        if (!query) {
            searchResults.innerHTML = '<p>Please enter a search term</p>';
            return;
        }
        
        // Simulate search (mimics Google behavior for "webdriver")
        if (query.toLowerCase() === 'webdriver') {
            document.title = 'webdriver - Google Search';
            searchResults.innerHTML = `
                <h3>Search Results for "${query}"</h3>
                <div class="result-item">
                    <h4>WebDriver - Wikipedia</h4>
                    <p>WebDriver is a remote control interface that enables introspection and control of user agents...</p>
                </div>
                <div class="result-item">
                    <h4>Selenium WebDriver</h4>
                    <p>WebDriver drives a browser natively, as a user would, either locally or on a remote machine...</p>
                </div>
            `;
        } else {
            document.title = `${query} - Search Results`;
            searchResults.innerHTML = `
                <h3>Search Results for "${query}"</h3>
                <p>Found ${Math.floor(Math.random() * 1000)} results</p>
                <div class="result-item">
                    <h4>Result for ${query}</h4>
                    <p>This is a demo search result for testing purposes.</p>
                </div>
            `;
        }
        
        searchResults.classList.add('fade-in');
    });
    
    // Handle Enter key press
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchForm.dispatchEvent(new Event('submit'));
        }
    });
}

// ===== Interactive Elements =====
function setupInteractiveElements() {
    // Click Counter
    const clickButton = document.getElementById('clickButton');
    const doubleClickButton = document.getElementById('doubleClickButton');
    const clickCount = document.getElementById('clickCount');
    let count = 0;
    
    if (clickButton) {
        clickButton.addEventListener('click', function() {
            count++;
            clickCount.textContent = count;
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    }
    
    if (doubleClickButton) {
        doubleClickButton.addEventListener('dblclick', function() {
            count += 2;
            clickCount.textContent = count;
            this.style.background = '#48bb78';
            setTimeout(() => {
                this.style.background = '';
            }, 200);
        });
    }
    
    // Error Trigger (for testing JS error collection)
    const errorButton = document.getElementById('triggerError');
    if (errorButton) {
        errorButton.addEventListener('click', function() {
            throw new Error('Intentional test error');
        });
    }
}

// ===== Form Handling =====
function setupForm() {
    const demoForm = document.getElementById('demoForm');
    const formResult = document.getElementById('formResult');
    
    if (!demoForm) return;
    
    demoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(demoForm);
        const data = {};
        
        // Collect form data
        data.name = formData.get('name');
        data.email = formData.get('email');
        data.frameworks = formData.getAll('framework');
        data.level = formData.get('level');
        data.country = formData.get('country');
        
        // Display result
        formResult.innerHTML = `
            <h3>✓ Form Submitted Successfully</h3>
            <p><strong>Name:</strong> ${data.name || 'Not provided'}</p>
            <p><strong>Email:</strong> ${data.email || 'Not provided'}</p>
            <p><strong>Frameworks:</strong> ${data.frameworks.length > 0 ? data.frameworks.join(', ') : 'None selected'}</p>
            <p><strong>Level:</strong> ${data.level || 'Not selected'}</p>
            <p><strong>Country:</strong> ${data.country || 'Not selected'}</p>
        `;
        formResult.style.display = 'block';
        formResult.classList.add('fade-in');
        
        // Scroll to result
        formResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

// ===== Dynamic Content =====
function setupDynamicContent() {
    const toggleButton = document.getElementById('toggleDynamic');
    const counterValue = document.getElementById('counterValue');
    let counter = 0;
    let intervalId = null;
    let isRunning = false;
    
    if (!toggleButton || !counterValue) return;
    
    function startCounter() {
        intervalId = setInterval(() => {
            counter++;
            counterValue.textContent = counter;
        }, 1000);
        isRunning = true;
        toggleButton.textContent = 'Stop Updates';
        toggleButton.style.background = '#e53e3e';
    }
    
    function stopCounter() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
        isRunning = false;
        toggleButton.textContent = 'Start Updates';
        toggleButton.style.background = '';
    }
    
    toggleButton.addEventListener('click', function() {
        if (isRunning) {
            stopCounter();
        } else {
            startCounter();
        }
    });
    
    // Start by default
    startCounter();
}

// ===== Dropdown Menu =====
function setupDropdown() {
    const dropdownButton = document.getElementById('dropdownButton');
    const dropdownContent = document.getElementById('dropdownContent');
    
    if (!dropdownButton || !dropdownContent) return;
    
    dropdownButton.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdownContent.classList.toggle('show');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.matches('.dropdown-toggle')) {
            dropdownContent.classList.remove('show');
        }
    });
    
    // Close dropdown when clicking on an option
    const dropdownLinks = dropdownContent.querySelectorAll('a');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            dropdownContent.classList.remove('show');
            alert(`Selected: ${this.textContent}`);
        });
    });
}

// ===== Authentication =====
function setupAuthentication() {
    const loginButton = document.getElementById('loginButton');
    const logoutButton = document.getElementById('logoutButton');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginForm = document.getElementById('loginForm');
    const dashboard = document.getElementById('dashboard');
    
    if (!loginButton) return;
    
    loginButton.addEventListener('click', function() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (!username || !password) {
            alert('Please enter username and password');
            return;
        }
        
        // Set authentication cookie
        document.cookie = 'session_token=demo-token-12345; path=/; max-age=3600';
        document.cookie = `username=${username}; path=/; max-age=3600`;
        
        // Show dashboard
        loginForm.style.display = 'none';
        dashboard.style.display = 'block';
        dashboard.classList.add('fade-in');
    });
    
    if (logoutButton) {
        logoutButton.addEventListener('click', function() {
            // Clear cookies
            document.cookie = 'session_token=; path=/; max-age=0';
            document.cookie = 'username=; path=/; max-age=0';
            
            // Show login form
            dashboard.style.display = 'none';
            loginForm.style.display = 'block';
            loginForm.classList.add('fade-in');
            
            // Clear inputs
            usernameInput.value = '';
            passwordInput.value = '';
        });
    }
}

function checkAuthStatus() {
    const cookies = document.cookie.split(';');
    const sessionToken = cookies.find(c => c.trim().startsWith('session_token='));
    
    if (sessionToken && sessionToken.split('=')[1]) {
        const loginForm = document.getElementById('loginForm');
        const dashboard = document.getElementById('dashboard');
        
        if (loginForm && dashboard) {
            loginForm.style.display = 'none';
            dashboard.style.display = 'block';
        }
    }
}

// ===== Smooth Scroll =====
function setupSmoothScroll() {
    // Get all anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or dropdown menu items that we want to prevent default
            if (href === '#' || this.closest('.dropdown-content')) {
                return;
            }
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update URL without page jump
                history.pushState(null, null, href);
            }
        });
    });
}

// ===== Helper Functions =====

// Function to get cookie by name
function getCookie(name) {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        const [cookieName, cookieValue] = cookie.trim().split('=');
        if (cookieName === name) {
            return cookieValue;
        }
    }
    return null;
}

// Function to set cookie
function setCookie(name, value, days = 1) {
    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value}; path=/; max-age=${maxAge}`;
}

// Export for testing purposes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getCookie,
        setCookie,
        updateTime,
        setupSearch
    };
}

