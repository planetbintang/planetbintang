# API Documentation - Buffer Manager

## Endpoints

### GET /api/features/Buffer_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Buffer Manager",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Buffer_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Buffer_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
