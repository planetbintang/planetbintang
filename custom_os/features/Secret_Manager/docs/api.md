# API Documentation - Secret Manager

## Endpoints

### GET /api/features/Secret_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Secret Manager",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Secret_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Secret_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
