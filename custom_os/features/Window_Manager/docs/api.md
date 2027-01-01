# API Documentation - Window Manager

## Endpoints

### GET /api/features/Window_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Window Manager",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Window_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Window_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
