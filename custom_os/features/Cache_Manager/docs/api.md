# API Documentation - Cache Manager

## Endpoints

### GET /api/features/Cache_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Cache Manager",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Cache_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Cache_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
