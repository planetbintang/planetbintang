# API Documentation - Gesture Control

## Endpoints

### GET /api/features/Gesture_Control
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Gesture Control",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Gesture_Control/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Gesture_Control.php
Execute PHP handler for this feature.

**Response:** HTML output
