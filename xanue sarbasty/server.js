const express = require('express');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Database connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'restaurant_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Middleware: JWT verification
function verifyToken(req, res, next) {
    const token = req.headers['authorization'];
    if (!token) {
        return res.json({ success: false, message: 'No token provided' });
    }

    const bearerToken = token.startsWith('Bearer ') ? token.slice(7) : token;
    jwt.verify(bearerToken, process.env.JWT_SECRET || 'xanue_sarbasty_secret_key_2025', (err, decoded) => {
        if (err) {
            return res.json({ success: false, message: 'Invalid token' });
        }
        req.user = decoded;
        next();
    });
}

// Middleware: Admin check
function isAdmin(req, res, next) {
    if (req.user.role !== 'admin') {
        return res.json({ success: false, message: 'Admin access required' });
    }
    next();
}

// ===== AUTHENTICATION ENDPOINTS =====

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.json({ success: false, message: 'Username and password required' });
        }

        const conn = await pool.getConnection();
        const [users] = await conn.query('SELECT * FROM users WHERE username = ?', [username]);
        conn.release();

        if (users.length === 0) {
            return res.json({ success: false, message: 'Invalid username or password' });
        }

        const user = users[0];
        const passwordMatch = await bcryptjs.compare(password, user.password);

        if (!passwordMatch) {
            return res.json({ success: false, message: 'Invalid username or password' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            process.env.JWT_SECRET || 'xanue_sarbasty_secret_key_2025',
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            token: token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.json({ success: false, message: 'Server error' });
    }
});

// POST /api/auth/logout
app.post('/api/auth/logout', verifyToken, (req, res) => {
    res.json({ success: true, message: 'Logged out' });
});

// ===== USER ENDPOINTS =====

// GET /api/users
app.get('/api/users', verifyToken, isAdmin, async (req, res) => {
    try {
        const conn = await pool.getConnection();
        const [users] = await conn.query(
            'SELECT id, username, role, created_date, is_active FROM users ORDER BY created_date DESC'
        );
        conn.release();

        res.json({ success: true, users: users });
    } catch (error) {
        console.error('Fetch users error:', error);
        res.json({ success: false, users: [] });
    }
});

// POST /api/users
app.post('/api/users', verifyToken, isAdmin, async (req, res) => {
    try {
        const { username, password, role = 'user' } = req.body;

        if (!username || !password) {
            return res.json({ success: false, message: 'Username and password required' });
        }

        const conn = await pool.getConnection();

        // Check if user exists
        const [existingUsers] = await conn.query('SELECT id FROM users WHERE username = ?', [username]);
        if (existingUsers.length > 0) {
            conn.release();
            return res.json({ success: false, message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcryptjs.hash(password, 10);

        // Create user
        await conn.query(
            'INSERT INTO users (username, password, role, is_active) VALUES (?, ?, ?, ?)',
            [username, hashedPassword, role, true]
        );
        conn.release();

        res.json({ success: true, message: 'User created successfully' });
    } catch (error) {
        console.error('Create user error:', error);
        res.json({ success: false, message: 'Error creating user' });
    }
});

// DELETE /api/users/:id
app.delete('/api/users/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const userId = req.params.id;
        const conn = await pool.getConnection();
        await conn.query('UPDATE users SET is_active = FALSE WHERE id = ?', [userId]);
        conn.release();

        res.json({ success: true, message: 'User deleted' });
    } catch (error) {
        console.error('Delete user error:', error);
        res.json({ success: false, message: 'Error deleting user' });
    }
});

// ===== ORDER ENDPOINTS =====

// GET /api/orders
app.get('/api/orders', verifyToken, async (req, res) => {
    try {
        const conn = await pool.getConnection();
        let query = 'SELECT id, user_id, item_name, order_date, amount, status, (SELECT username FROM users WHERE id = user_id) as username FROM orders';
        let params = [];

        // Filter by status if provided
        const status = req.query.status;
        if (status) {
            query += ' WHERE status = ?';
            params.push(status);
        }

        // Filter by user if not admin
        if (req.user.role !== 'admin') {
            query = query.includes('WHERE') ? query + ' AND' : query + ' WHERE';
            query += ' user_id = ?';
            params.push(req.user.id);
        }

        query += ' ORDER BY order_date DESC';

        const [orders] = await conn.query(query, params);
        conn.release();

        res.json({ success: true, orders: orders });
    } catch (error) {
        console.error('Fetch orders error:', error);
        res.json({ success: false, orders: [] });
    }
});

// POST /api/orders
app.post('/api/orders', verifyToken, async (req, res) => {
    try {
        const { item_name, order_date, amount } = req.body;

        if (!item_name || !order_date || !amount) {
            return res.json({ success: false, message: 'All fields required' });
        }

        const conn = await pool.getConnection();
        await conn.query(
            'INSERT INTO orders (user_id, item_name, order_date, amount, status, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
            [req.user.id, item_name, order_date, parseFloat(amount), 'pending']
        );
        conn.release();

        res.json({ success: true, message: 'Order created' });
    } catch (error) {
        console.error('Create order error:', error);
        res.json({ success: false, message: 'Error creating order' });
    }
});

// POST /api/orders/:id/accept
app.post('/api/orders/:id/accept', verifyToken, isAdmin, async (req, res) => {
    try {
        const orderId = req.params.id;
        const conn = await pool.getConnection();

        // Update order status
        await conn.query('UPDATE orders SET status = ? WHERE id = ?', ['completed', orderId]);

        // Add to monthly revenue
        const [orders] = await conn.query('SELECT amount, order_date FROM orders WHERE id = ?', [orderId]);
        if (orders.length > 0) {
            const order = orders[0];
            const monthYear = new Date(order.order_date).toISOString().slice(0, 7);
            await conn.query(
                'INSERT INTO monthly_revenue (month_year, total_amount) VALUES (?, ?) ON DUPLICATE KEY UPDATE total_amount = total_amount + ?',
                [monthYear, order.amount, order.amount]
            );
        }

        conn.release();
        res.json({ success: true, message: 'Order accepted' });
    } catch (error) {
        console.error('Accept order error:', error);
        res.json({ success: false, message: 'Error accepting order' });
    }
});

// DELETE /api/orders/:id
app.delete('/api/orders/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const orderId = req.params.id;
        const conn = await pool.getConnection();
        await conn.query('DELETE FROM orders WHERE id = ?', [orderId]);
        conn.release();

        res.json({ success: true, message: 'Order deleted' });
    } catch (error) {
        console.error('Delete order error:', error);
        res.json({ success: false, message: 'Error deleting order' });
    }
});

// ===== STATISTICS ENDPOINTS =====

// GET /api/stats/dashboard
app.get('/api/stats/dashboard', verifyToken, isAdmin, async (req, res) => {
    try {
        const conn = await pool.getConnection();

        const [userCount] = await conn.query('SELECT COUNT(*) as count FROM users WHERE is_active = TRUE');
        const [orderCount] = await conn.query('SELECT COUNT(*) as count FROM orders');
        const [completedCount] = await conn.query('SELECT COUNT(*) as count FROM orders WHERE status = "completed"');
        const [revenue] = await conn.query('SELECT COALESCE(SUM(total_amount), 0) as total FROM monthly_revenue');

        conn.release();

        res.json({
            success: true,
            total_users: userCount[0].count,
            total_orders: orderCount[0].count,
            completed_orders: completedCount[0].count,
            total_revenue: parseFloat(revenue[0].total)
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.json({
            success: false,
            total_users: 0,
            total_orders: 0,
            completed_orders: 0,
            total_revenue: 0
        });
    }
});

// GET /api/stats/monthly/:year/:month
app.get('/api/stats/monthly/:year/:month', verifyToken, isAdmin, async (req, res) => {
    try {
        const { year, month } = req.params;
        const monthYear = `${year}-${String(month).padStart(2, '0')}`;

        const conn = await pool.getConnection();
        const [orders] = await conn.query(
            `SELECT o.id, o.item_name, o.order_date, o.amount, u.username
             FROM orders o
             JOIN users u ON o.user_id = u.id
             WHERE o.status = 'completed' AND DATE_FORMAT(o.order_date, '%Y-%m') = ?
             ORDER BY o.order_date DESC`,
            [monthYear]
        );
        conn.release();

        res.json({ success: true, orders: orders });
    } catch (error) {
        console.error('Monthly stats error:', error);
        res.json({ success: false, orders: [] });
    }
});

// GET /api/stats/user
app.get('/api/stats/user', verifyToken, async (req, res) => {
    try {
        const conn = await pool.getConnection();
        const [orders] = await conn.query(
            'SELECT COUNT(*) as total_orders, COALESCE(SUM(amount), 0) as total_spent FROM orders WHERE user_id = ? AND status = "pending"',
            [req.user.id]
        );
        conn.release();

        res.json({
            success: true,
            total_orders: orders[0].total_orders,
            total_spent: parseFloat(orders[0].total_spent)
        });
    } catch (error) {
        console.error('User stats error:', error);
        res.json({ success: false, total_orders: 0, total_spent: 0 });
    }
});

// ===== PREFERENCES ENDPOINTS =====

// GET /api/preferences
app.get('/api/preferences', verifyToken, async (req, res) => {
    try {
        const conn = await pool.getConnection();
        const [prefs] = await conn.query('SELECT language, currency FROM user_preferences WHERE user_id = ?', [req.user.id]);
        conn.release();

        if (prefs.length > 0) {
            res.json({ success: true, language: prefs[0].language, currency: prefs[0].currency });
        } else {
            res.json({ success: true, language: 'en', currency: 'USD' });
        }
    } catch (error) {
        console.error('Get preferences error:', error);
        res.json({ success: false, language: 'en', currency: 'USD' });
    }
});

// PUT /api/preferences
app.put('/api/preferences', verifyToken, async (req, res) => {
    try {
        const { language, currency } = req.body;
        const conn = await pool.getConnection();

        await conn.query(
            'INSERT INTO user_preferences (user_id, language, currency) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE language = ?, currency = ?',
            [req.user.id, language, currency, language, currency]
        );
        conn.release();

        res.json({ success: true, message: 'Preferences saved' });
    } catch (error) {
        console.error('Save preferences error:', error);
        res.json({ success: false, message: 'Error saving preferences' });
    }
});

// ===== ERROR HANDLING =====

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Endpoint not found' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✓ Server running on port ${PORT}`);
    console.log(`✓ Database: ${process.env.DB_NAME || 'restaurant_db'}`);
    console.log(`✓ JWT Secret: ${process.env.JWT_SECRET ? 'Configured' : 'Using default'}`);
});
