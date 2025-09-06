# Lumen Resource Management

A full-stack React + PostgreSQL web application for managing network devices and locations with interactive maps.

## Features

- **Dashboard**: KPI cards showing device statistics
- **Devices**: Table view of all devices with coordinates and status
- **Locations**: Location management with device listings
- **Interactive Maps**: Leaflet-based maps showing device locations
- **Utilization Logs**: Device usage tracking
- **Alerts**: System alerts and notifications
- **Admin Panel**: Placeholder for administrative controls

## Tech Stack

### Frontend
- React 18 with Vite
- React Router for navigation
- Leaflet + OpenStreetMap for maps
- Axios for API calls
- CSS for styling

### Backend
- Django 4.2 with Django REST Framework
- PostgreSQL database
- CORS enabled for frontend communication

## Quick Start

### Option 1: Automated Setup (Recommended)

1. Clone or download this repository
2. Run the setup script:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

3. Start PostgreSQL (if not already running)
4. Start the backend server:
   ```bash
   cd backend
   source venv/bin/activate
   python manage.py runserver
   ```

5. Start the frontend server (in a new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

6. Open http://localhost:5173 in your browser

### Option 2: Docker Setup

1. Make sure Docker and Docker Compose are installed
2. Run:
   ```bash
   docker-compose up
   ```
3. Open http://localhost:5173 in your browser

## Manual Setup

### Backend Setup

1. Create a virtual environment:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Set up PostgreSQL database:
   - Create database: `lumen_resource_management`
   - Update `backend/.env` with your database credentials

4. Run migrations:
   ```bash
   python manage.py migrate
   ```

5. Seed the database:
   ```bash
   python manage.py seed_data
   ```

6. Start the server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

Create a `backend/.env` file with the following variables:

```env
DEBUG=True
SECRET_KEY=your-secret-key-here-change-in-production
DATABASE_NAME=lumen_resource_management
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
ALLOWED_HOSTS=localhost,127.0.0.1
```

## API Endpoints

### Dashboard
- `GET /api/dashboard-stats/` - Get dashboard statistics

### Devices
- `GET /api/devices/` - List all devices
- `GET /api/devices/{id}/` - Get device details

### Locations
- `GET /api/locations/` - List all locations
- `GET /api/locations/{id}/` - Get location details
- `GET /api/locations/{id}/devices/` - Get devices at a location

### Utilization
- `GET /api/utilization-logs/` - List utilization logs

### Alerts
- `GET /api/alerts/` - List alerts

## Database Schema

### Tables
- **user**: User accounts with roles (Admin, Manager, Technician)
- **location**: Physical locations with coordinates
- **device**: Network devices with status and location references
- **alert**: System alerts linked to devices
- **utilization_log**: Device usage logs with timestamps

### Key Features
- Foreign key relationships between devices and locations
- Check constraints for device types and statuses
- Timestamps for audit trails
- Coordinate fields for mapping functionality

## Sample Data

The application includes seeded data with:
- 3 users (Admin, Manager, Technician)
- 3 locations (NYC, San Francisco, Chicago)
- 6 devices across different locations
- Sample alerts and utilization logs

## Map Features

- Interactive Leaflet maps using OpenStreetMap tiles
- Device markers with popups showing device details
- Clickable coordinates that navigate to map views
- Responsive design for mobile and desktop

## Development

### Backend Development
- Django admin available at http://localhost:8000/admin/
- API documentation available at http://localhost:8000/api/
- Database migrations: `python manage.py makemigrations && python manage.py migrate`

### Frontend Development
- Hot reload enabled in development mode
- Vite dev server runs on port 5173
- React Router handles client-side navigation

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check database credentials in `.env` file
   - Verify database exists

2. **CORS Errors**
   - Check that `django-cors-headers` is installed
   - Verify CORS settings in `settings.py`

3. **Map Not Loading**
   - Check browser console for JavaScript errors
   - Ensure Leaflet CSS is loaded
   - Verify device coordinates are valid

4. **API Connection Issues**
   - Ensure backend server is running on port 8000
   - Check API base URL in frontend configuration

## License

This project is for demonstration purposes.