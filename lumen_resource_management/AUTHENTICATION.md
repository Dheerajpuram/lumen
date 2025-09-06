# Authentication System

## Overview
The Lumen Resource Management system now includes a complete authentication system with role-based access control.

## Features

### 🔐 Authentication
- **JWT Token-based authentication** with automatic refresh
- **User registration and login** with form validation
- **Secure password handling** with Django's built-in user system
- **Session management** with HTTP-only cookies

### 👥 User Roles
- **Admin**: Full access to all features including admin dashboard
- **Manager**: Access to view data and basic management
- **Technician**: Access to view data only

### 🛡️ Security Features
- **Protected routes** - users must be logged in to access the application
- **Role-based access** - admin features only available to admin users
- **Token refresh** - automatic token renewal for seamless experience
- **Secure logout** - tokens are blacklisted on logout

## Demo Credentials

### Admin User
- **Username**: `admin`
- **Password**: `admin123`
- **Access**: Full system access including admin dashboard

### Manager User
- **Username**: `sarah_manager`
- **Password**: `manager123`
- **Access**: View all data, basic management features

### Technician User
- **Username**: `mike_tech`
- **Password**: `tech123`
- **Access**: View data only

## How to Use

### 1. Login
1. Go to http://localhost:5173/login
2. Enter your username and password
3. Click "Login"

### 2. Register New User
1. Go to http://localhost:5173/register
2. Fill in the registration form
3. Select your role (Technician or Manager)
4. Click "Register"

### 3. Admin Dashboard
1. Login as admin user
2. Click "Admin" in the navigation
3. View database overview and manage users

## API Endpoints

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/register/` - User registration
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/profile/` - Get user profile
- `GET /api/auth/check-admin/` - Check if user is admin
- `POST /api/auth/token/refresh/` - Refresh access token

### Admin (Admin only)
- `GET /api/admin/dashboard/` - Admin dashboard stats
- `POST /api/admin/devices/` - Create device
- `PUT /api/admin/devices/{id}/` - Update device
- `DELETE /api/admin/devices/{id}/delete/` - Delete device
- `POST /api/admin/locations/` - Create location
- `PUT /api/admin/locations/{id}/` - Update location
- `DELETE /api/admin/locations/{id}/delete/` - Delete location
- `GET /api/admin/users/` - List all users
- `PUT /api/admin/users/{id}/role/` - Update user role

## Database Schema

### UserProfile Model
- `user` - OneToOne relationship with Django User
- `role` - Choice field: Admin, Manager, Technician
- `created_at` - Timestamp

### User Management
- Uses Django's built-in User model
- Extended with UserProfile for role management
- Password hashing handled by Django

## Security Notes

- All API endpoints (except login/register) require authentication
- Admin endpoints require admin role
- Tokens are stored in HTTP-only cookies
- Automatic token refresh prevents session expiration
- Passwords are hashed using Django's secure hashing

## Troubleshooting

### Login Issues
- Check username and password are correct
- Ensure backend server is running on port 8000
- Check browser console for error messages

### Permission Denied
- Verify user has correct role for the action
- Check if user is properly authenticated
- Admin features require admin role

### Token Issues
- Tokens are automatically refreshed
- If issues persist, try logging out and back in
- Check browser cookies are enabled