# API Documentation

## Base URL
```
http://localhost:8000/api/
```

## Endpoints

### Dashboard Statistics
- **GET** `/dashboard-stats/`
- **Description**: Get dashboard KPI statistics
- **Response**:
```json
{
  "total_devices": 6,
  "active_devices": 3,
  "maintenance_devices": 1,
  "faulty_devices": 1,
  "decommissioned_devices": 1
}
```

### Devices
- **GET** `/devices/`
- **Description**: List all devices with location information
- **Response**:
```json
[
  {
    "id": 1,
    "name": "Core Router NYC-01",
    "type": "Router",
    "model": "Cisco ASR1001-X",
    "status": "Active",
    "purchase_date": "2022-01-15",
    "eol_date": "2027-01-15",
    "location_id": 1,
    "latitude": 40.7128,
    "longitude": -74.0060,
    "updated_at": "2024-01-01T12:00:00Z",
    "location_name": "Downtown Data Center",
    "location_city": "New York",
    "location_region": "NY",
    "location_latitude": 40.7128,
    "location_longitude": -74.0060
  }
]
```

- **GET** `/devices/{id}/`
- **Description**: Get detailed device information
- **Response**:
```json
{
  "id": 1,
  "name": "Core Router NYC-01",
  "type": "Router",
  "model": "Cisco ASR1001-X",
  "status": "Active",
  "purchase_date": "2022-01-15",
  "eol_date": "2027-01-15",
  "location": {
    "id": 1,
    "name": "Downtown Data Center",
    "city": "New York",
    "region": "NY",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "devices_count": 2
  },
  "latitude": 40.7128,
  "longitude": -74.0060,
  "updated_at": "2024-01-01T12:00:00Z"
}
```

### Locations
- **GET** `/locations/`
- **Description**: List all locations with device counts
- **Response**:
```json
[
  {
    "id": 1,
    "name": "Downtown Data Center",
    "city": "New York",
    "region": "NY",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "devices_count": 2
  }
]
```

- **GET** `/locations/{id}/`
- **Description**: Get location details
- **Response**: Same as above for single location

- **GET** `/locations/{id}/devices/`
- **Description**: Get devices at a specific location
- **Response**: Array of device objects (same format as `/devices/`)

### Utilization Logs
- **GET** `/utilization-logs/`
- **Description**: List all utilization logs
- **Response**:
```json
[
  {
    "id": 1,
    "device_id": 1,
    "device_name": "Core Router NYC-01",
    "device_type": "Router",
    "timestamp": "2024-01-01T12:00:00Z",
    "usage": 75
  }
]
```

### Alerts
- **GET** `/alerts/`
- **Description**: List all alerts
- **Response**:
```json
[
  {
    "id": 1,
    "device_id": 1,
    "device_name": "Core Router NYC-01",
    "device_type": "Router",
    "alert_type": "End-of-Life",
    "status": "Active",
    "created_at": "2024-01-01T12:00:00Z"
  }
]
```

### Users
- **GET** `/users/`
- **Description**: List all users
- **Response**:
```json
[
  {
    "id": 1,
    "full_name": "John Admin",
    "email": "john.admin@lumen.com",
    "role": "Admin",
    "created_at": "2024-01-01T12:00:00Z"
  }
]
```

## Error Responses

All endpoints may return the following error responses:

- **400 Bad Request**: Invalid request data
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

Error response format:
```json
{
  "detail": "Error message"
}
```

## Authentication

Currently, no authentication is required. All endpoints are publicly accessible for demo purposes.

## CORS

The API is configured to accept requests from:
- `http://localhost:3000`
- `http://localhost:5173`
- `http://127.0.0.1:3000`
- `http://127.0.0.1:5173`