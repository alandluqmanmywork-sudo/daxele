// Restaurant Management System - Express Backend Starter
// Install dependencies: npm install express mysql2 jsonwebtoken bcryptjs cors dotenv

const express = require('express');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection Pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'restaurant_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// JWT Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ success: false, message: 'Access denied' });

    jwt.verify(token, process.env.JWT_SECRET || 'secret_key', (err, user) => {
        if (err) return res.status(403).json({ success: false, message: 'Invalid token' });
        req.user = user;
        next();
    });
};

// Admin check middleware
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Admin access required' });
    }
    next();
};

// ============================================
// AUTH ENDPOINTS
// ============================================

// Login
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    const connection = await pool.getConnection();

    try {
        const [rows] = await connection.query(
            'SELECT * FROM users WHERE username = ? AND is_active = TRUE',
            [username]
        );

        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const user = rows[0];
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Update last login
        await connection.query('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?', [user.id]);

        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            process.env.JWT_SECRET || 'secret_key',
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Logout
app.post('/api/auth/logout', authenticateToken, (req, res) => {
    res.json({ success: true, message: 'Logged out successfully' });
});

// ============================================
// USER ENDPOINTS
// ============================================

// Get all users (Admin only)
app.get('/api/users', authenticateToken, isAdmin, async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const [rows] = await connection.query(
            'SELECT id, username, role, created_date, is_active FROM users'
        );
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Create new user (Admin only)
app.post('/api/users', authenticateToken, isAdmin, async (req, res) => {
    const { username, password, role } = req.body;
    const connection = await pool.getConnection();

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await connection.query(
            'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
            [username, hashedPassword, role || 'user']
        );

        const userId = result.insertId;
        await connection.query(
            'INSERT INTO user_preferences (user_id) VALUES (?)',
            [userId]
        );

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            user_id: userId
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Delete user (Admin only)
app.delete('/api/users/:id', authenticateToken, isAdmin, async (req, res) => {
    const connection = await pool.getConnection();

    try {
        await connection.query(
            'UPDATE users SET is_active = FALSE WHERE id = ?',
            [req.params.id]
        );

        res.json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// ============================================
// ORDER ENDPOINTS
// ============================================

// Get all orders
app.get('/api/orders', authenticateToken, async (req, res) => {
    const connection = await pool.getConnection();

    try {
        let query = 'SELECT o.*, u.username FROM orders o JOIN users u ON o.user_id = u.id';
        let params = [];

        // Regular users only see their orders
        if (req.user.role === 'user') {
            query += ' WHERE o.user_id = ?';
            params.push(req.user.id);
        }

        query += ' ORDER BY o.created_at DESC';

        const [rows] = await connection.query(query, params);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Create order
app.post('/api/orders', authenticateToken, async (req, res) => {
    const { item_name, order_date, amount } = req.body;
    const connection = await pool.getConnection();

    try {
        const [result] = await connection.query(
            'INSERT INTO orders (user_id, item_name, order_date, amount) VALUES (?, ?, ?, ?)',
            [req.user.id, item_name, order_date, amount]
        );

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            order_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Get pending orders (Admin only)
app.get('/api/pending-orders', authenticateToken, isAdmin, async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const [rows] = await connection.query(
            'SELECT o.*, u.username FROM orders o JOIN users u ON o.user_id = u.id WHERE o.status = "pending" ORDER BY o.created_at ASC'
        );
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Complete order (Admin only)
app.post('/api/pending-orders/:orderId/accept', authenticateToken, isAdmin, async (req, res) => {
    const connection = await pool.getConnection();

    try {
        await connection.query(
            'UPDATE orders SET status = "completed", completed_at = CURRENT_TIMESTAMP WHERE id = ?',
            [req.params.orderId]
        );

        res.json({ success: true, message: 'Order accepted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Delete order (Admin only)
app.delete('/api/orders/:id', authenticateToken, isAdmin, async (req, res) => {
    const connection = await pool.getConnection();

    try {
        await connection.query(
            'DELETE FROM orders WHERE id = ?',
            [req.params.id]
        );

        res.json({ success: true, message: 'Order deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// ============================================
// DASHBOARD STATS
// ============================================

// Get dashboard overview
app.get('/api/stats/dashboard', authenticateToken, isAdmin, async (req, res) => {
    const connection = await pool.getConnection();

    try {
        // Total users
        const [userCount] = await connection.query('SELECT COUNT(*) as count FROM users WHERE is_active = TRUE');

        // Pending orders
        const [pendingCount] = await connection.query('SELECT COUNT(*) as count FROM orders WHERE status = "pending"');

        // Completed orders
        const [completedCount] = await connection.query('SELECT COUNT(*) as count FROM orders WHERE status = "completed"');

        // Total revenue
        const [revenue] = await connection.query('SELECT COALESCE(SUM(amount), 0) as total FROM orders WHERE status = "completed"');

        // Average order
        const [avgOrder] = await connection.query('SELECT COALESCE(AVG(amount), 0) as avg FROM orders WHERE status = "completed"');

        res.json({
            success: true,
            data: {
                total_users: userCount[0].count,
                pending_orders: pendingCount[0].count,
                completed_orders: completedCount[0].count,
                total_revenue: revenue[0].total,
                average_order: avgOrder[0].avg
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Get monthly statistics
app.get('/api/stats/monthly/:year/:month', authenticateToken, isAdmin, async (req, res) => {
    const { year, month } = req.params;
    const connection = await pool.getConnection();

    try {
        const [rows] = await connection.query(
            `SELECT 
                COUNT(*) as total_orders,
                COALESCE(SUM(amount), 0) as total_revenue,
                COALESCE(AVG(amount), 0) as average_order,
                MIN(amount) as min_order,
                MAX(amount) as max_order
            FROM orders
            WHERE YEAR(order_date) = ? AND MONTH(order_date) = ? AND status = "completed"`,
            [year, month]
        );

        res.json({
            success: true,
            data: {
                year: parseInt(year),
                month: parseInt(month),
                ...rows[0]
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Get user statistics
app.get('/api/stats/user', authenticateToken, async (req, res) => {
    const connection = await pool.getConnection();
    const userId = req.user.role === 'admin' ? req.query.userId : req.user.id;

    try {
        const [rows] = await connection.query(
            `SELECT 
                u.username,
                COUNT(CASE WHEN o.status = 'pending' THEN 1 END) as pending_orders,
                COUNT(CASE WHEN o.status = 'completed' THEN 1 END) as completed_orders,
                COALESCE(SUM(CASE WHEN o.status = 'completed' THEN o.amount END), 0) as total_spent,
                COALESCE(AVG(CASE WHEN o.status = 'completed' THEN o.amount END), 0) as average_order
            FROM users u
            LEFT JOIN orders o ON u.id = o.user_id
            WHERE u.id = ?
            GROUP BY u.id, u.username`,
            [userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        res.json({ success: true, data: rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// ============================================
// USER PREFERENCES
// ============================================

// Get preferences
app.get('/api/preferences', authenticateToken, async (req, res) => {
    const connection = await pool.getConnection();

    try {
        const [rows] = await connection.query(
            'SELECT preferred_language, preferred_currency, theme, notifications_enabled FROM user_preferences WHERE user_id = ?',
            [req.user.id]
        );

        res.json({
            success: true,
            data: rows[0] || {
                preferred_language: 'en',
                preferred_currency: 'USD',
                theme: 'light',
                notifications_enabled: true
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// Update preferences
app.put('/api/preferences', authenticateToken, async (req, res) => {
    const { preferred_language, preferred_currency, theme, notifications_enabled } = req.body;
    const connection = await pool.getConnection();

    try {
        await connection.query(
            'UPDATE user_preferences SET preferred_language = ?, preferred_currency = ?, theme = ?, notifications_enabled = ? WHERE user_id = ?',
            [preferred_language, preferred_currency, theme, notifications_enabled, req.user.id]
        );

        res.json({ success: true, message: 'Preferences updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    } finally {
        connection.release();
    }
});

// ============================================
// ERROR HANDLING & SERVER START
// ============================================

// 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log('Database connected');
});

module.exports = app;
