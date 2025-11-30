// API Configuration
const API_URL = 'http://localhost:3000/api';

// Get authorization header with JWT token
function getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
    };
}

// ===== AUTHENTICATION =====
async function apiLogin(username, password) {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Login error:', error);
        return { success: false, message: 'Connection error' };
    }
}

async function apiLogout() {
    try {
        await fetch(`${API_URL}/auth/logout`, {
            method: 'POST',
            headers: getAuthHeaders()
        });
    } catch (error) {
        console.error('Logout error:', error);
    }
}

// ===== USERS =====
async function apiCreateUser(username, password, role = 'user') {
    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ username, password, role })
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Create user error:', error);
        return { success: false, message: 'Connection error' };
    }
}

async function apiFetchUsers() {
    try {
        const response = await fetch(`${API_URL}/users`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch users error:', error);
        return { success: false, users: [] };
    }
}

async function apiDeleteUser(userId) {
    try {
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Delete user error:', error);
        return { success: false, message: 'Connection error' };
    }
}

// ===== ORDERS =====
async function apiCreateOrder(itemName, orderDate, amount) {
    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
                item_name: itemName,
                order_date: orderDate,
                amount: parseFloat(amount)
            })
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Create order error:', error);
        return { success: false, message: 'Connection error' };
    }
}

async function apiFetchOrders() {
    try {
        const response = await fetch(`${API_URL}/orders`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch orders error:', error);
        return { success: false, orders: [] };
    }
}

async function apiFetchPendingOrders() {
    try {
        const response = await fetch(`${API_URL}/orders?status=pending`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch pending orders error:', error);
        return { success: false, orders: [] };
    }
}

async function apiAcceptOrder(orderId) {
    try {
        const response = await fetch(`${API_URL}/orders/${orderId}/accept`, {
            method: 'POST',
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Accept order error:', error);
        return { success: false, message: 'Connection error' };
    }
}

async function apiDeleteOrder(orderId) {
    try {
        const response = await fetch(`${API_URL}/orders/${orderId}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Delete order error:', error);
        return { success: false, message: 'Connection error' };
    }
}

// ===== STATISTICS =====
async function apiFetchDashboardStats() {
    try {
        const response = await fetch(`${API_URL}/stats/dashboard`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch stats error:', error);
        return {
            success: false,
            total_users: 0,
            total_orders: 0,
            total_revenue: 0,
            completed_orders: 0
        };
    }
}

async function apiFetchMonthlyStats(year, month) {
    try {
        const response = await fetch(`${API_URL}/stats/monthly/${year}/${month}`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch monthly stats error:', error);
        return { success: false, orders: [] };
    }
}

async function apiFetchUserStats() {
    try {
        const response = await fetch(`${API_URL}/stats/user`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch user stats error:', error);
        return { success: false, total_orders: 0, total_spent: 0 };
    }
}

// ===== PREFERENCES =====
async function apiSavePreferences(language, currency) {
    try {
        const response = await fetch(`${API_URL}/preferences`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({ language, currency })
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Save preferences error:', error);
        return { success: false, message: 'Connection error' };
    }
}

async function apiFetchPreferences() {
    try {
        const response = await fetch(`${API_URL}/preferences`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch preferences error:', error);
        return { success: false, language: 'en', currency: 'USD' };
    }
}
