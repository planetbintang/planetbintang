# API Documentation - Voice Assistant

## Endpoints

### GET /api/features/Voice_Assistant
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Voice Assistant",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Voice_Assistant/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Voice_Assistant.php
Execute PHP handler for this feature.

**Response:** HTML output
