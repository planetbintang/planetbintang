# API Documentation - Swap Manager

## Endpoints

### GET /api/features/Swap_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Swap Manager",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Swap_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Swap_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
