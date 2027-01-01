# API Documentation - Config Manager

## Endpoints

### GET /api/features/Config_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Config Manager",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Config_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Config_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
