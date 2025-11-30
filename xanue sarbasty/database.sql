CREATE DATABASE restaurant_db;
SOURCE C:\Users\m.sidra\Desktop\xanue sarbasty\database.sql;

-- Restaurant Management System Database Schema
-- SQL for MySQL, PostgreSQL, or SQL Server

-- Users Table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL
);

-- Create index on username for faster lookups
CREATE INDEX idx_username ON users(username);
CREATE INDEX idx_role ON users(role);

-- Orders Table
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    order_date DATE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'completed', 'cancelled') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    notes TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_user_id ON orders(user_id);
CREATE INDEX idx_status ON orders(status);
CREATE INDEX idx_order_date ON orders(order_date);
CREATE INDEX idx_created_at ON orders(created_at);

-- Monthly Revenue Summary Table
CREATE TABLE monthly_revenue (
    id INT PRIMARY KEY AUTO_INCREMENT,
    year INT NOT NULL,
    month INT NOT NULL,
    total_orders INT DEFAULT 0,
    total_revenue DECIMAL(12, 2) DEFAULT 0,
    average_order DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_year_month (year, month)
);

-- Currency Settings Table
CREATE TABLE currency_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    currency_code VARCHAR(3) NOT NULL UNIQUE,
    currency_symbol VARCHAR(10) NOT NULL,
    currency_name VARCHAR(100) NOT NULL,
    exchange_rate DECIMAL(10, 4) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Language Settings Table
CREATE TABLE language_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    language_code VARCHAR(5) NOT NULL UNIQUE,
    language_name VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Preferences Table
CREATE TABLE user_preferences (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL UNIQUE,
    preferred_language VARCHAR(5) DEFAULT 'en',
    preferred_currency VARCHAR(3) DEFAULT 'USD',
    theme VARCHAR(20) DEFAULT 'light',
    notifications_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Audit Log Table
CREATE TABLE audit_log (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    action VARCHAR(255) NOT NULL,
    table_name VARCHAR(100),
    record_id INT,
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Create index for audit log
CREATE INDEX idx_audit_user ON audit_log(user_id);
CREATE INDEX idx_audit_action ON audit_log(action);
CREATE INDEX idx_audit_created ON audit_log(created_at);

-- System Settings Table
CREATE TABLE system_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT,
    setting_type VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- VIEWS FOR COMMON QUERIES
-- ============================================

-- View: User with pending orders count
CREATE VIEW user_orders_summary AS
SELECT 
    u.id,
    u.username,
    u.role,
    COUNT(CASE WHEN o.status = 'pending' THEN 1 END) AS pending_orders,
    COUNT(CASE WHEN o.status = 'completed' THEN 1 END) AS completed_orders,
    COUNT(CASE WHEN o.status = 'cancelled' THEN 1 END) AS cancelled_orders,
    COALESCE(SUM(CASE WHEN o.status = 'completed' THEN o.amount END), 0) AS total_spent
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id, u.username, u.role;

-- View: Monthly revenue by month
CREATE VIEW monthly_revenue_summary AS
SELECT 
    YEAR(order_date) AS year,
    MONTH(order_date) AS month,
    COUNT(*) AS total_orders,
    SUM(amount) AS total_revenue,
    AVG(amount) AS average_order,
    MIN(amount) AS min_order,
    MAX(amount) AS max_order
FROM orders
WHERE status = 'completed'
GROUP BY YEAR(order_date), MONTH(order_date)
ORDER BY year DESC, month DESC;

-- View: Daily revenue
CREATE VIEW daily_revenue_summary AS
SELECT 
    order_date,
    COUNT(*) AS total_orders,
    SUM(amount) AS total_revenue,
    AVG(amount) AS average_order
FROM orders
WHERE status = 'completed'
GROUP BY order_date
ORDER BY order_date DESC;

-- View: User order details
CREATE VIEW user_order_details AS
SELECT 
    u.username,
    o.id AS order_id,
    o.item_name,
    o.order_date,
    o.amount,
    o.status,
    o.created_at
FROM orders o
JOIN users u ON o.user_id = u.id
ORDER BY o.created_at DESC;

-- ============================================
-- STORED PROCEDURES
-- ============================================

-- Procedure: Add new order
DELIMITER //
CREATE PROCEDURE AddOrder(
    IN p_user_id INT,
    IN p_item_name VARCHAR(255),
    IN p_order_date DATE,
    IN p_amount DECIMAL(10, 2)
)
BEGIN
    INSERT INTO orders (user_id, item_name, order_date, amount, status)
    VALUES (p_user_id, p_item_name, p_order_date, p_amount, 'pending');
    
    SELECT LAST_INSERT_ID() AS order_id;
END //
DELIMITER ;

-- Procedure: Complete order (move to completed)
DELIMITER //
CREATE PROCEDURE CompleteOrder(
    IN p_order_id INT
)
BEGIN
    UPDATE orders
    SET status = 'completed',
        completed_at = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_order_id;
    
    SELECT 'Order completed successfully' AS message;
END //
DELIMITER ;

-- Procedure: Get monthly statistics
DELIMITER //
CREATE PROCEDURE GetMonthlyStats(
    IN p_year INT,
    IN p_month INT
)
BEGIN
    SELECT 
        COUNT(*) AS total_orders,
        SUM(amount) AS total_revenue,
        AVG(amount) AS average_order,
        MIN(amount) AS min_order,
        MAX(amount) AS max_order
    FROM orders
    WHERE YEAR(order_date) = p_year
        AND MONTH(order_date) = p_month
        AND status = 'completed';
END //
DELIMITER ;

-- Procedure: Get user statistics
DELIMITER //
CREATE PROCEDURE GetUserStats(
    IN p_user_id INT
)
BEGIN
    SELECT 
        u.username,
        COUNT(CASE WHEN o.status = 'pending' THEN 1 END) AS pending_orders,
        COUNT(CASE WHEN o.status = 'completed' THEN 1 END) AS completed_orders,
        SUM(CASE WHEN o.status = 'completed' THEN o.amount END) AS total_spent
    FROM users u
    LEFT JOIN orders o ON u.id = o.user_id
    WHERE u.id = p_user_id
    GROUP BY u.id, u.username;
END //
DELIMITER ;

-- Procedure: Create new user
DELIMITER //
CREATE PROCEDURE CreateUser(
    IN p_username VARCHAR(255),
    IN p_password VARCHAR(255),
    IN p_role ENUM('admin', 'user')
)
BEGIN
    INSERT INTO users (username, password, role)
    VALUES (p_username, p_password, p_role);
    
    INSERT INTO user_preferences (user_id) VALUES (LAST_INSERT_ID());
    
    SELECT LAST_INSERT_ID() AS user_id, 'User created successfully' AS message;
END //
DELIMITER ;

-- Procedure: Delete user (soft delete)
DELIMITER //
CREATE PROCEDURE DeleteUser(
    IN p_user_id INT
)
BEGIN
    UPDATE users
    SET is_active = FALSE
    WHERE id = p_user_id;
    
    SELECT 'User deleted successfully' AS message;
END //
DELIMITER ;

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Insert default currencies
INSERT INTO currency_settings (currency_code, currency_symbol, currency_name, exchange_rate) VALUES
('USD', '$', 'US Dollar', 1.0),
('IQD', 'د.ع', 'Iraqi Dinar', 0.00076),
('EUR', '€', 'Euro', 1.10),
('AED', 'د.إ', 'UAE Dirham', 0.27),
('SAR', '﷼', 'Saudi Riyal', 0.27),
('KWD', 'د.ك', 'Kuwaiti Dinar', 3.26),
('JOD', 'د.ا', 'Jordanian Dinar', 1.41),
('GBP', '£', 'British Pound', 1.27),
('SYP', '£', 'Syrian Pound', 0.0004),
('LBP', '£', 'Lebanese Pound', 0.000015);

-- Insert default languages
INSERT INTO language_settings (language_code, language_name, is_active) VALUES
('en', 'English', TRUE),
('ku', 'Kurdish', TRUE),
('ar', 'Arabic', TRUE);

-- Insert admin user (password should be hashed in production)
INSERT INTO users (username, password, role) VALUES
('admin', 'admin123', 'admin');

-- Insert admin preferences
INSERT INTO user_preferences (user_id, preferred_language, preferred_currency) VALUES
(1, 'en', 'USD');

-- Insert system settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, description) VALUES
('app_name', 'Restaurant Management System', 'string', 'Application name'),
('default_currency', 'USD', 'string', 'Default currency'),
('default_language', 'en', 'string', 'Default language'),
('max_users', '1000', 'integer', 'Maximum number of users'),
('enable_audit_log', 'true', 'boolean', 'Enable audit logging');

-- ============================================
-- DIAGRAM
-- ============================================

-- Browser (Frontend)
--     ↓ HTTP/JSON
-- Express Backend (port 3000)
--     ↓ SQL Queries
-- MySQL Database (restaurant_db)
