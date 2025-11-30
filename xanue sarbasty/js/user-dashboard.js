// User Dashboard Logic
window.addEventListener('DOMContentLoaded', async function() {
    const user = checkAuth();
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    displayUserInfo();
    await loadUserOrders();
    setupAddOrderForm();
});

// Load user orders from API
async function loadUserOrders() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    document.getElementById('userName').textContent = user.username || 'User Name';
    
    // Get user's orders from API
    const result = await apiFetchOrders();
    const userOrders = result.orders || [];
    
    const tbody = document.getElementById('userOrders');
    tbody.innerHTML = '';
    
    if (userOrders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #999;">No orders yet</td></tr>';
        return;
    }
    
    userOrders.forEach(order => {
        const orderDate = new Date(order.order_date).toLocaleDateString();
        const statusText = order.status === 'pending' ? 'Pending' : 'Completed';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${orderDate}</td>
            <td>${order.item_name}</td>
            <td>${formatCurrency(order.amount)}</td>
            <td><span class="status-${order.status}">${statusText}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Setup Add Order Form
function setupAddOrderForm() {
    const form = document.getElementById('addOrderForm');
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const itemName = document.getElementById('itemName').value.trim();
        const orderDate = document.getElementById('orderDate').value;
        const orderAmount = document.getElementById('orderAmount').value.trim();
        const messageDiv = document.getElementById('orderMessage');
        
        if (!itemName || !orderDate || !orderAmount) {
            messageDiv.textContent = 'Please fill in all fields';
            messageDiv.style.color = '#ff6b6b';
            messageDiv.style.display = 'block';
            return;
        }
        
        // Create order via API
        const result = await apiCreateOrder(itemName, orderDate, orderAmount);
        
        if (result.success) {
            messageDiv.textContent = 'Order added successfully!';
            messageDiv.style.color = '#4caf50';
            messageDiv.style.display = 'block';
            form.reset();
            await loadUserOrders();
        } else {
            messageDiv.textContent = result.message || 'Error creating order';
            messageDiv.style.color = '#ff6b6b';
            messageDiv.style.display = 'block';
        }
        
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 3000);
    });
}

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
        userDisplay.textContent = `${user.username}`;
    }
}
