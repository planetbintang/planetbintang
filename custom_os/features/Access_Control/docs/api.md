# API Documentation - Access Control

## Endpoints

### GET /api/features/Access_Control
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Access Control",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Access_Control/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Access_Control.php
Execute PHP handler for this feature.

**Response:** HTML output
