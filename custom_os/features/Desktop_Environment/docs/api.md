# API Documentation - Desktop Environment

## Endpoints

### GET /api/features/Desktop_Environment
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Desktop Environment",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Desktop_Environment/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Desktop_Environment.php
Execute PHP handler for this feature.

**Response:** HTML output
