# API Documentation - Service Manager

## Endpoints

### GET /api/features/Service_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Service Manager",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Service_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Service_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
