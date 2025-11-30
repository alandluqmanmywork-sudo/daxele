# SQL Database & Backend Setup Guide

## Files Included

1. **database.sql** - Complete SQL schema with tables, views, and stored procedures
2. **API_DOCUMENTATION.md** - Full API endpoint documentation
3. **backend-server.js** - Express.js backend server starter code

---

## Step 1: Database Setup

### Prerequisites
- MySQL Server 5.7+ or MariaDB 10.3+
- MySQL command line client or MySQL Workbench

### Setup Instructions

#### Option A: Command Line (Recommended)

```bash
# 1. Login to MySQL
mysql -u root -p

# 2. Create database
CREATE DATABASE restaurant_db;
USE restaurant_db;

# 3. Import the SQL file
SOURCE /path/to/database.sql;

# 4. Verify tables were created
SHOW TABLES;
```

#### Option B: MySQL Workbench

1. Open MySQL Workbench
2. Click "File" → "Open SQL Script"
3. Select `database.sql`
4. Click Execute
5. Tables will be created automatically

### Verify Installation

```sql
-- Check if all tables exist
SHOW TABLES;

-- Expected tables:
-- - users
-- - orders
-- - monthly_revenue
-- - currency_settings
-- - language_settings
-- - user_preferences
-- - audit_log
-- - system_settings

-- Check default data
SELECT * FROM currency_settings;
SELECT * FROM language_settings;
SELECT * FROM users;
```

---

## Step 2: Backend Server Setup

### Prerequisites
- Node.js 14+ and npm installed
- MySQL server running

### Installation

```bash
# 1. Create a new directory for backend
mkdir restaurant-backend
cd restaurant-backend

# 2. Initialize npm
npm init -y

# 3. Install dependencies
npm install express mysql2 jsonwebtoken bcryptjs cors dotenv

# 4. Copy backend-server.js to this directory
cp backend-server.js ./server.js

# 5. Create .env file
echo "DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=restaurant_db
JWT_SECRET=your_secret_key_here
PORT=3000" > .env

# 6. Update .env with your MySQL credentials
```

### package.json Script

Add this to your `package.json`:

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Start the Server

```bash
# Production
npm start

# Development (with auto-restart)
npm install -g nodemon
npm run dev
```

Expected output:
```
Server running on port 3000
Database connected
```

---

## Step 3: Update Frontend to Use Backend

### Replace localStorage with API calls

Update `js/auth.js`:

```javascript
// OLD: localStorage-based login
// NEW: API-based login

async function login(username, password) {
    try {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Redirect based on role
            if (data.user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'user-dashboard.html';
            }
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Server error');
    }
}
```

### Fetch API Helper

Add to `js/api.js`:

```javascript
const API_URL = 'http://localhost:3000/api';

// Get authorization header
function getAuthHeaders() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    };
}

// Fetch orders
async function fetchOrders() {
    const response = await fetch(`${API_URL}/orders`, {
        headers: getAuthHeaders()
    });
    return await response.json();
}

// Create order
async function createOrder(itemName, orderDate, amount) {
    const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
            item_name: itemName,
            order_date: orderDate,
            amount: amount
        })
    });
    return await response.json();
}

// Get pending orders (admin)
async function fetchPendingOrders() {
    const response = await fetch(`${API_URL}/pending-orders`, {
        headers: getAuthHeaders()
    });
    return await response.json();
}

// Accept order (admin)
async function acceptOrder(orderId) {
    const response = await fetch(`${API_URL}/pending-orders/${orderId}/accept`, {
        method: 'POST',
        headers: getAuthHeaders()
    });
    return await response.json();
}

// Get dashboard stats (admin)
async function fetchDashboardStats() {
    const response = await fetch(`${API_URL}/stats/dashboard`, {
        headers: getAuthHeaders()
    });
    return await response.json();
}

// Create user (admin)
async function createUser(username, password, role) {
    const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ username, password, role })
    });
    return await response.json();
}

// Get all users (admin)
async function fetchUsers() {
    const response = await fetch(`${API_URL}/users`, {
        headers: getAuthHeaders()
    });
    return await response.json();
}
```

---

## Step 4: Database Backup & Recovery

### Backup Database

```bash
# Backup entire database
mysqldump -u root -p restaurant_db > backup.sql

# Backup with timestamp
mysqldump -u root -p restaurant_db > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Restore Database

```bash
# Restore from backup
mysql -u root -p restaurant_db < backup.sql
```

---

## Step 5: Security Considerations

### Change Default Admin Password

```sql
-- Update admin password (use bcrypt hash in production)
UPDATE users 
SET password = 'hashed_password_here' 
WHERE username = 'admin';
```

### Create Database User (Production)

```bash
# Instead of using root, create dedicated user
CREATE USER 'restaurant_user'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON restaurant_db.* TO 'restaurant_user'@'localhost';
FLUSH PRIVILEGES;
```

Update `.env`:
```
DB_USER=restaurant_user
DB_PASSWORD=strong_password
```

### Enable SSL for MySQL Connection

```javascript
// In backend-server.js
const pool = mysql.createPool({
    // ... other config
    ssl: 'Amazon RDS',  // or provide cert paths
});
```

---

## Step 6: Deployment

### Deploy to Production

#### Heroku Deployment

```bash
# 1. Install Heroku CLI
# 2. Login to Heroku
heroku login

# 3. Create Heroku app
heroku create restaurant-api

# 4. Add MySQL (using JawsDB add-on)
heroku addons:create jawsdb:kitefin

# 5. Set environment variables
heroku config:set JWT_SECRET=your_production_secret

# 6. Deploy
git push heroku main
```

#### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
# Build image
docker build -t restaurant-api .

# Run container
docker run -p 3000:3000 \
  -e DB_HOST=mysql_host \
  -e DB_USER=root \
  -e DB_PASSWORD=password \
  -e DB_NAME=restaurant_db \
  restaurant-api
```

---

## Step 7: Monitoring & Maintenance

### Monitor Database Performance

```sql
-- Check largest tables
SELECT 
    TABLE_NAME, 
    ROUND(((DATA_LENGTH + INDEX_LENGTH) / 1024 / 1024), 2) AS SIZE_MB
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_SCHEMA = 'restaurant_db'
ORDER BY SIZE_MB DESC;

-- Check slow queries
SHOW VARIABLES LIKE 'slow_query_log%';
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 2;
```

### Database Maintenance

```sql
-- Optimize all tables
OPTIMIZE TABLE users;
OPTIMIZE TABLE orders;
OPTIMIZE TABLE audit_log;

-- Check table integrity
CHECK TABLE users;
CHECK TABLE orders;
```

---

## Troubleshooting

### Connection Refused Error

```bash
# Check if MySQL is running
mysql -u root -p -e "SELECT 1"

# Restart MySQL (Linux)
sudo systemctl restart mysql

# Restart MySQL (Mac with Homebrew)
brew services restart mysql
```

### Authentication Failed

```bash
# Reset MySQL root password (Linux)
sudo /usr/sbin/mysqld --skip-grant-tables
mysql -u root
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
```

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=3001 npm start
```

---

## Support

For more information:
- MySQL Documentation: https://dev.mysql.com/doc/
- Express.js: https://expressjs.com/
- JWT: https://jwt.io/
- Node.js: https://nodejs.org/

