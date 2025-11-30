// Admin Dashboard Logic
window.addEventListener('DOMContentLoaded', async function() {
    const user = checkAuth();
    if (!user || user.role !== 'admin') {
        window.location.href = 'index.html';
        return;
    }
    
    displayUserInfo();
    await loadDashboardData();
    await loadUsersList();
    setupAddUserForm();
});

// Load dashboard data from API
async function loadDashboardData() {
    const result = await apiFetchDashboardStats();
    
    const totalUsers = result.total_users || 0;
    const monthData = result.completed_orders || 0;
    const totalRevenue = result.total_revenue || 0;
    
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('monthData').textContent = monthData;
    document.getElementById('yearData').textContent = formatCurrency(totalRevenue);
    
    // Load monthly orders table
    await loadMonthlyOrders();
}

// Show different sections
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Update menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    event.target.classList.add('active');
    
    // Load pending orders when Orders section is shown
    if (sectionId === 'orders') {
        loadPendingOrders();
    }
}

// Logout function
function logout() {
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
        userDisplay.textContent = `Admin: ${user.username}`;
    }
}

// Show Users View
async function showUsersView() {
    const result = await apiFetchUsers();
    const users = result.users || [];
    
    const tbody = document.getElementById('usersDetailTable');
    tbody.innerHTML = '';
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align: center; color: #999;">No users created yet</td></tr>';
        return;
    }
    
    users.forEach(user => {
        const createdDate = new Date(user.created_date).toLocaleDateString();
        const statusText = user.is_active ? 'Active' : 'Inactive';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.username}</td>
            <td>${createdDate}</td>
            <td><span class="status-active">${statusText}</span></td>
        `;
        tbody.appendChild(row);
    });
    
    document.getElementById('usersView').style.display = 'block';
}

// Show Monthly Orders View
async function showMonthlyView() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    
    const result = await apiFetchMonthlyStats(year, month);
    const orders = result.orders || [];
    
    const tbody = document.getElementById('monthlyDetailTable');
    tbody.innerHTML = '';
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #999;">No completed orders</td></tr>';
        return;
    }
    
    orders.forEach(order => {
        const orderDate = new Date(order.order_date).toLocaleDateString();
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.username || 'N/A'}</td>
            <td>${order.item_name}</td>
            <td>${orderDate}</td>
            <td>${formatCurrency(order.amount)}</td>
        `;
        tbody.appendChild(row);
    });
    
    document.getElementById('monthlyView').style.display = 'block';
}

// Show Revenue View
async function showRevenueView() {
    const result = await apiFetchDashboardStats();
    
    const tbody = document.getElementById('revenueDetailTable');
    tbody.innerHTML = '';
    
    // Create summary rows
    const summaryData = [
        { label: 'Total Users', value: result.total_users || 0 },
        { label: 'Total Orders', value: result.total_orders || 0 },
        { label: 'Completed Orders', value: result.completed_orders || 0 },
        { label: 'Total Revenue', value: formatCurrency(result.total_revenue || 0) }
    ];
    
    summaryData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${item.label}</strong></td>
            <td>${item.value}</td>
        `;
        tbody.appendChild(row);
    });
    
    document.getElementById('revenueView').style.display = 'block';
}

// Hide detail views
function hideDetailView() {
    document.getElementById('usersView').style.display = 'none';
    document.getElementById('monthlyView').style.display = 'none';
    document.getElementById('revenueView').style.display = 'none';
}

// Load users list from API
async function loadUsersList() {
    const result = await apiFetchUsers();
    const users = result.users || [];
    
    const tbody = document.getElementById('userTable');
    tbody.innerHTML = '';
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #999;">No users created yet</td></tr>';
        return;
    }
    
    users.forEach(user => {
        const createdDate = new Date(user.created_date).toLocaleDateString();
        const statusText = user.is_active ? 'Active' : 'Inactive';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.username}</td>
            <td>${createdDate}</td>
            <td><span class="status-active">${statusText}</span></td>
            <td><button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button></td>
        `;
        tbody.appendChild(row);
    });
}

// Setup Add User Form
function setupAddUserForm() {
    const form = document.getElementById('addUserForm');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = document.getElementById('newUsername').value.trim();
        const password = document.getElementById('newPassword').value.trim();
        const messageDiv = document.getElementById('addUserMessage');
        
        if (!username || !password) {
            messageDiv.textContent = 'Please fill in all fields';
            messageDiv.style.color = '#ff6b6b';
            messageDiv.style.display = 'block';
            return;
        }
        
        const result = await apiCreateUser(username, password, 'user');
        
        if (result.success) {
            messageDiv.textContent = `User "${username}" created successfully!`;
            messageDiv.style.color = '#4caf50';
            messageDiv.style.display = 'block';
            form.reset();
            await loadUsersList();
            await loadDashboardData();
        } else {
            messageDiv.textContent = result.message || 'Error creating user';
            messageDiv.style.color = '#ff6b6b';
            messageDiv.style.display = 'block';
        }
        
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 3000);
    });
}

// Delete user from API
async function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        const result = await apiDeleteUser(userId);
        if (result.success) {
            alert('User deleted successfully');
            await loadUsersList();
            await loadDashboardData();
        } else {
            alert('Error deleting user: ' + result.message);
        }
    }
}

// Load pending orders from API
async function loadPendingOrders() {
    const result = await apiFetchPendingOrders();
    const orders = result.orders || [];
    
    const pendingOrdersContainer = document.getElementById('pendingOrdersList');
    if (!pendingOrdersContainer) return;
    
    pendingOrdersContainer.innerHTML = '';
    
    if (orders.length === 0) {
        pendingOrdersContainer.innerHTML = '<p style="text-align: center; color: #999;">No pending orders</p>';
        return;
    }
    
    orders.forEach(order => {
        const orderDiv = document.createElement('div');
        orderDiv.className = 'order-item-pending';
        const orderDate = new Date(order.order_date).toLocaleDateString();
        
        orderDiv.innerHTML = `
            <div class="order-info">
                <div><strong>${order.username || 'N/A'}</strong></div>
                <div>${order.item_name}</div>
                <div>${orderDate}</div>
                <div>${formatCurrency(order.amount)}</div>
            </div>
            <div class="order-actions">
                <button class="btn-wasl" onclick="acceptOrder(${order.id})">✓ Wasl</button>
                <button class="btn-delete" onclick="deleteOrder(${order.id})">✕ Delete</button>
            </div>
        `;
        pendingOrdersContainer.appendChild(orderDiv);
    });
}

// Load monthly completed orders
async function loadMonthlyOrders() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    
    const result = await apiFetchMonthlyStats(year, month);
    const orders = result.orders || [];
    
    const tbody = document.getElementById('monthlyOrdersTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #999;">No completed orders</td></tr>';
        return;
    }
    
    orders.forEach(order => {
        const orderDate = new Date(order.order_date).toLocaleDateString();
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.username || 'N/A'}</td>
            <td>${order.item_name}</td>
            <td>${orderDate}</td>
            <td>${formatCurrency(order.amount)}</td>
        `;
        tbody.appendChild(row);
    });
}

// Accept order from API
async function acceptOrder(orderId) {
    if (confirm('Accept this order?')) {
        const result = await apiAcceptOrder(orderId);
        if (result.success) {
            alert('Order accepted');
            await loadPendingOrders();
            await loadDashboardData();
        } else {
            alert('Error accepting order: ' + result.message);
        }
    }
}

// Delete pending order from API
async function deleteOrder(orderId) {
    if (confirm('Are you sure you want to delete this order?')) {
        const result = await apiDeleteOrder(orderId);
        if (result.success) {
            alert('Order deleted');
            await loadPendingOrders();
            await loadDashboardData();
        } else {
            alert('Error deleting order: ' + result.message);
        }
    }
}
