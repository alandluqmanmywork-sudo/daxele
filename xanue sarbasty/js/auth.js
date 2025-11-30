// Authentication Logic
document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorDiv = document.getElementById('loginError');
    
    // Simple validation
    if (!username || !password) {
        errorDiv.textContent = 'Please enter both username and password';
        errorDiv.style.display = 'block';
        return;
    }
    
    // Show loading state
    errorDiv.textContent = 'Logging in...';
    errorDiv.style.display = 'block';
    errorDiv.style.color = '#333';
    
    // Call API login
    const result = await apiLogin(username, password);
    
    if (result.success) {
        // Save token and user info
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        
        // Redirect based on role
        if (result.user.role === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'user-dashboard.html';
        }
    } else {
        // Show error
        errorDiv.textContent = result.message || 'Invalid username or password';
        errorDiv.style.color = '#d32f2f';
        errorDiv.style.display = 'block';
    }
});

// Logout function
async function logout() {
    try {
        await apiLogout();
    } catch (error) {
        console.error('Logout error:', error);
    }
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = 'index.html';
}

// Check if user is logged in
function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'index.html';
        return null;
    }
    return JSON.parse(user);
}

// Display user info
function displayUserInfo() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userDisplay = document.getElementById('userDisplay');
    if (userDisplay && user.username) {
        userDisplay.textContent = `Welcome, ${user.username}`;
    }
}
