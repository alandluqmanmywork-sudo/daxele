# Restaurant Management System - API Endpoints & Database Integration

## Database Schema

The system uses the following database tables:

### Core Tables

1. **users** - Stores admin and regular user accounts
2. **orders** - Stores all pending and completed orders
3. **monthly_revenue** - Aggregated monthly revenue data
4. **currency_settings** - Supported currencies
5. **language_settings** - Supported languages
6. **user_preferences** - User language/currency preferences
7. **audit_log** - System audit trail
8. **system_settings** - Global system configuration

---

## API Endpoints to Implement

### Authentication Endpoints

#### POST /api/auth/login
```javascript
Request:
{
    "username": "admin",
    "password": "admin123"
}

Response:
{
    "success": true,
    "user": {
        "id": 1,
        "username": "admin",
        "role": "admin"
    },
    "token": "jwt_token_here"
}
```

#### POST /api/auth/logout
```javascript
Response:
{
    "success": true,
    "message": "Logged out successfully"
}
```

---

### User Management Endpoints

#### GET /api/users
Get all users (Admin only)
```javascript
Response:
{
    "success": true,
    "data": [
        {
            "id": 1,
            "username": "user1",
            "role": "user",
            "created_date": "2025-01-15",
            "is_active": true
        }
    ]
}
```

#### POST /api/users
Create new user (Admin only)
```javascript
Request:
{
    "username": "newuser",
    "password": "password123",
    "role": "user"
}

Response:
{
    "success": true,
    "message": "User created successfully",
    "user_id": 5
}
```

#### GET /api/users/:id
Get user details
```javascript
Response:
{
    "success": true,
    "data": {
        "id": 5,
        "username": "newuser",
        "role": "user",
        "preferences": {
            "language": "en",
            "currency": "USD"
        }
    }
}
```

#### DELETE /api/users/:id
Delete user (Admin only)
```javascript
Response:
{
    "success": true,
    "message": "User deleted successfully"
}
```

---

### Order Management Endpoints

#### GET /api/orders
Get all orders (Admin) or user's orders (User)
```javascript
Response:
{
    "success": true,
    "data": [
        {
            "id": 1,
            "user_id": 2,
            "username": "user1",
            "item_name": "Pizza",
            "order_date": "2025-01-15",
            "amount": 12.99,
            "status": "pending",
            "created_at": "2025-01-15T10:30:00Z"
        }
    ]
}
```

#### POST /api/orders
Create new order
```javascript
Request:
{
    "item_name": "Burger",
    "order_date": "2025-01-15",
    "amount": 8.50
}

Response:
{
    "success": true,
    "message": "Order created successfully",
    "order_id": 15
}
```

#### GET /api/orders/:id
Get order details
```javascript
Response:
{
    "success": true,
    "data": {
        "id": 15,
        "user_id": 2,
        "item_name": "Burger",
        "order_date": "2025-01-15",
        "amount": 8.50,
        "status": "pending"
    }
}
```

#### PUT /api/orders/:id/complete
Mark order as completed
```javascript
Response:
{
    "success": true,
    "message": "Order completed successfully"
}
```

#### DELETE /api/orders/:id
Delete/cancel order (Admin only)
```javascript
Response:
{
    "success": true,
    "message": "Order deleted successfully"
}
```

---

### Dashboard/Statistics Endpoints

#### GET /api/stats/dashboard
Get dashboard overview
```javascript
Response:
{
    "success": true,
    "data": {
        "total_users": 10,
        "pending_orders": 5,
        "completed_orders": 45,
        "total_revenue": 1250.50,
        "average_order": 27.79
    }
}
```

#### GET /api/stats/monthly/:year/:month
Get monthly statistics
```javascript
Response:
{
    "success": true,
    "data": {
        "year": 2025,
        "month": 1,
        "total_orders": 45,
        "total_revenue": 1250.50,
        "average_order": 27.79,
        "min_order": 5.00,
        "max_order": 99.99
    }
}
```

#### GET /api/stats/user/:userId
Get user statistics
```javascript
Response:
{
    "success": true,
    "data": {
        "username": "user1",
        "pending_orders": 3,
        "completed_orders": 12,
        "total_spent": 256.75,
        "average_order": 21.40
    }
}
```

#### GET /api/stats/revenue
Get revenue summary
```javascript
Response:
{
    "success": true,
    "data": [
        {
            "month": "January 2025",
            "total_orders": 45,
            "total_revenue": 1250.50
        },
        {
            "month": "December 2024",
            "total_orders": 38,
            "total_revenue": 980.25
        }
    ]
}
```

---

### User Preferences Endpoints

#### GET /api/preferences
Get current user preferences
```javascript
Response:
{
    "success": true,
    "data": {
        "language": "en",
        "currency": "USD",
        "theme": "light",
        "notifications_enabled": true
    }
}
```

#### PUT /api/preferences
Update user preferences
```javascript
Request:
{
    "language": "ar",
    "currency": "IQD",
    "theme": "dark"
}

Response:
{
    "success": true,
    "message": "Preferences updated successfully"
}
```

---

### Pending Orders (Admin Only)

#### GET /api/pending-orders
Get all pending orders
```javascript
Response:
{
    "success": true,
    "data": [
        {
            "id": 1,
            "username": "user1",
            "item_name": "Pizza",
            "order_date": "2025-01-15",
            "amount": 12.99,
            "created_at": "2025-01-15T10:30:00Z"
        }
    ]
}
```

#### POST /api/pending-orders/:orderId/accept
Accept pending order (move to completed)
```javascript
Response:
{
    "success": true,
    "message": "Order accepted successfully"
}
```

---

### Audit Log Endpoints

#### GET /api/audit-log
Get audit log (Admin only)
```javascript
Response:
{
    "success": true,
    "data": [
        {
            "id": 1,
            "user_id": 1,
            "action": "CREATE",
            "table_name": "orders",
            "record_id": 15,
            "created_at": "2025-01-15T10:30:00Z"
        }
    ]
}
```

---

## Backend Technologies

### Node.js/Express Example

```javascript
// Example: Connect to MySQL and create API
const express = require('express');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'restaurant_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    const connection = await pool.getConnection();
    
    try {
        const [rows] = await connection.query(
            'SELECT * FROM users WHERE username = ? AND password = ?',
            [username, password]
        );
        
        if (rows.length > 0) {
            const user = rows[0];
            const token = jwt.sign({ id: user.id, role: user.role }, 'secret_key');
            res.json({ success: true, token, user });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    } finally {
        connection.release();
    }
});

// Get all orders
app.get('/api/orders', async (req, res) => {
    const connection = await pool.getConnection();
    
    try {
        const [rows] = await connection.query(
            'SELECT o.*, u.username FROM orders o JOIN users u ON o.user_id = u.id'
        );
        res.json({ success: true, data: rows });
    } finally {
        connection.release();
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

---

## Security Best Practices

1. **Hash Passwords** - Use bcrypt for password hashing
2. **JWT Tokens** - Use JWT for API authentication
3. **Input Validation** - Validate all inputs
4. **SQL Injection Prevention** - Use prepared statements
5. **CORS** - Enable CORS for frontend communication
6. **Rate Limiting** - Limit API requests
7. **Audit Logging** - Log all important actions

---

## Database Connection from Frontend

Update your JavaScript to connect to the backend:

```javascript
// Replace localStorage calls with API calls
async function loginUser(username, password) {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
}

async function fetchOrders() {
    const response = await fetch('/api/orders', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    return await response.json();
}
```

---

## Installation Steps

1. Create MySQL database: `CREATE DATABASE restaurant_db;`
2. Run the SQL file: `mysql -u root -p restaurant_db < database.sql`
3. Update backend connection credentials
4. Start the backend server
5. Frontend will automatically use API endpoints

---

## Notes

- All timestamps are in UTC
- Currency codes follow ISO 4217
- Status values: 'pending', 'completed', 'cancelled'
- All amounts are stored as DECIMAL(10, 2)
