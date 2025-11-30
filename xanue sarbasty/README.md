# Restaurant Management Web Application

A modern web application for managing restaurant orders and user data with authentication and admin dashboard.

## Features

- **Login System**: Username/password authentication with role-based access
- **Admin Dashboard**: View statistics, manage orders, and user data
- **User Dashboard**: View personal order history and account information
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Data Persistence**: Uses localStorage for session management

## Project Structure

```
xanue sarbasty/
├── index.html              # Login page
├── admin.html              # Admin dashboard
├── user-dashboard.html     # User dashboard
├── css/
│   └── styles.css          # All styling
├── js/
│   ├── auth.js             # Authentication logic
│   ├── admin.js            # Admin dashboard logic
│   └── user-dashboard.js   # User dashboard logic
└── README.md               # This file
```

## Getting Started

1. Open `index.html` in your web browser
2. Log in with credentials:
   - **Admin**: Username: `admin`, Password: `admin123`
   - **User**: Use any username/password created by admin

## Pages

### Login Page (`index.html`)
- Clean, modern login interface with security
- Admin password protection (admin123)
- User authentication against admin-created credentials
- Form validation

### Admin Dashboard (`admin.html`)
- **Dashboard Overview**: Total users, monthly orders, total revenue
- **Pending Orders Section**: View all pending user orders with options to:
  - **✓ Wasl (Accept)**: Move order to completed orders
  - **✕ Delete**: Remove order
- **Completed Orders**: Table showing accepted orders (user name, item name, date, amount)
- **User Management**: Create users with passwords, view all users, delete users
- Sidebar navigation between sections

### User Dashboard (`user-dashboard.html`)
- **Add New Order Form**: 
  - Item Name
  - Date
  - Amount
  - Submit button
- **Order History**: View all pending orders with status
- Track orders until admin accepts them

### User Dashboard (`user-dashboard.html`)
- Personal profile information
- Order history table
- Order details (date, price, food name)
- Simple navigation

## Technology Stack

- **HTML5**: Structure
- **CSS3**: Styling with modern features (Grid, Flexbox, Gradients)
- **JavaScript (Vanilla)**: Functionality and DOM manipulation
- **localStorage**: Client-side data storage

## Authentication

The application uses a simple client-side authentication system:
- Users can log in with any username
- If username is "admin", they are redirected to the admin dashboard
- Other usernames redirect to the user dashboard
- Session data is stored in localStorage
- Logout clears the session and returns to login page

## Customization

### Adding Real Data
Replace sample data in JavaScript files:
- `loadDashboardData()` in `admin.js` for admin stats
- `loadUserOrders()` in `user-dashboard.js` for user orders

### API Integration
To connect to a backend API:
1. Modify the data-loading functions to use `fetch()` or `axios`
2. Update authentication to validate against your backend
3. Store authentication tokens in localStorage

### Styling
All styles are in `css/styles.css`. Customize colors, fonts, and layouts as needed.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration
- Database storage
- Real user authentication
- Email verification
- Payment processing
- Order tracking
- User profile editing
- Advanced analytics

## License

This project is open source and available for modification.
