# API Documentation - Sleep Manager

## Endpoints

### GET /api/features/Sleep_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Sleep Manager",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/Sleep_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Sleep_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
