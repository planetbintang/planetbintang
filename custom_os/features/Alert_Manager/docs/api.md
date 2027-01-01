# API Documentation - Alert Manager

## Endpoints

### GET /api/features/Alert_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Alert Manager",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Alert_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Alert_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
