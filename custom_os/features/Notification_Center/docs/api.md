# API Documentation - Notification Center

## Endpoints

### GET /api/features/Notification_Center
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Notification Center",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Notification_Center/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Notification_Center.php
Execute PHP handler for this feature.

**Response:** HTML output
