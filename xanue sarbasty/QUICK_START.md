# Database Connection Setup - Quick Start Guide

## ✅ Files Created

All necessary files have been created to connect your system to the database:

1. **server.js** - Express backend server with all API endpoints
2. **.env** - Database credentials and JWT configuration
3. **package.json** - Node.js dependencies
4. **js/api.js** - Frontend API client with fetch functions
5. Updated **auth.js**, **admin.js**, **user-dashboard.js** - Now use API instead of localStorage
6. Updated **index.html**, **admin.html**, **user-dashboard.html** - Include api.js script

---

## 🚀 Next Steps

### Step 1: Set Up MySQL Database

```bash
# Open MySQL command line and run:
mysql -u root -p

# Inside MySQL, run:
CREATE DATABASE restaurant_db;
USE restaurant_db;
SOURCE C:\Users\m.sidra\Desktop\xanue sarbasty\database.sql;

# Verify tables were created:
SHOW TABLES;
```

**Expected tables:**
- users
- orders
- monthly_revenue
- currency_settings
- language_settings
- user_preferences
- audit_log
- system_settings

---

### Step 2: Install Backend Dependencies

**Open PowerShell in your project directory:**

```powershell
cd "C:\Users\m.sidra\Desktop\xanue sarbasty"

# Install npm packages
npm install

# You should see:
# added 80+ packages
```

---

### Step 3: Update .env File (Optional)

Edit `.env` file if your MySQL password is different:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password_here
DB_NAME=restaurant_db
JWT_SECRET=xanue_sarbasty_secret_key_2025
PORT=3000
```

---

### Step 4: Start the Backend Server

**In PowerShell:**

```powershell
cd "C:\Users\m.sidra\Desktop\xanue sarbasty"
npm start
```

**Expected output:**
```
✓ Server running on port 3000
✓ Database: restaurant_db
✓ JWT Secret: Configured
```

---

### Step 5: Test the System

#### Login to the System:

1. **Open `index.html` in your browser**
2. **Use the admin account (created in database.sql):**
   - Username: `admin`
   - Password: `admin123` (or the password you set in database.sql)

#### Create a Test User (Admin):
1. Login as admin
2. Go to **Users** section
3. Create a new user:
   - Username: `testuser`
   - Password: `password123`

#### Login as Regular User:
1. Logout and login with:
   - Username: `testuser`
   - Password: `password123`

#### Create a Test Order:
1. Add an order with:
   - Item: `Pizza`
   - Date: Today's date
   - Amount: `10.00`

#### Review Order as Admin:
1. Logout and login as admin
2. Go to **Orders** section
3. Click "Wasl" to accept the order
4. Check **Dashboard** to see updated stats

---

## 🔍 Troubleshooting

### Error: "Cannot find module 'express'"
```powershell
npm install express mysql2 jsonwebtoken bcryptjs cors dotenv
```

### Error: "Connection refused at localhost:3000"
- Make sure server is running: `npm start`
- Check port 3000 is not used by another program

### Error: "ER_ACCESS_DENIED_FOR_USER"
- Check DB_USER and DB_PASSWORD in `.env` are correct
- Verify MySQL is running: `mysql -u root -p`

### Database tables not found
- Run: `USE restaurant_db; SHOW TABLES;`
- If empty, re-run: `SOURCE database.sql;`

### Frontend not connecting to backend
- Check console (F12) for network errors
- Verify server is running on port 3000
- Check CORS headers in server response

---

## 📋 What Changed

### Frontend (No more localStorage):
- ✅ Login now calls `/api/auth/login`
- ✅ Users page fetches from `/api/users`
- ✅ Orders page fetches from `/api/orders`
- ✅ Admin dashboard stats come from `/api/stats/dashboard`

### Backend (New):
- ✅ Express server listening on port 3000
- ✅ MySQL database connection pooling
- ✅ JWT authentication for all routes
- ✅ 20+ API endpoints
- ✅ Password hashing with bcryptjs

### Database:
- ✅ 8 tables with proper relationships
- ✅ Stored procedures for complex operations
- ✅ Views for common queries
- ✅ Sample data (currencies, languages, admin user)

---

## 🎯 System Flow Now

```
User Opens index.html
        ↓
User Enters Credentials
        ↓
Frontend calls /api/auth/login
        ↓
Backend validates credentials against MySQL users table
        ↓
Backend returns JWT token
        ↓
Frontend saves token to localStorage
        ↓
Frontend can now call other APIs with Bearer token
        ↓
All subsequent requests authenticated by JWT middleware
```

---

## 🛠️ Development Commands

```powershell
# Start server
npm start

# After making changes, restart server (Ctrl+C then npm start)

# View server logs
# Already showing in terminal

# Check database directly
mysql -u root -p restaurant_db
# Then: SELECT * FROM orders;
```

---

## ✨ Features Now Active

- 🔐 JWT-based authentication (24h expiration)
- 🛡️ Password hashing with bcryptjs
- 📊 Real-time database synchronization
- 👤 Admin-only access control
- 🌍 Multi-language support (EN, KU, AR)
- 💱 Multi-currency support (10 currencies)
- 📱 Responsive design (mobile, tablet, desktop)

---

## 📞 Need Help?

1. Check the console (F12) for error messages
2. Check server logs for API errors
3. Verify database connection: `mysql -u root -p -e "SELECT 1";`
4. Check `.env` file has correct database credentials

Your system is now fully connected to the database! 🎉
