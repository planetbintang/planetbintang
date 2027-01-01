# API Documentation - Process Manager

## Endpoints

### GET /api/features/Process_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Process Manager",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Process_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Process_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
