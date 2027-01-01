# API Documentation - Subtitle Manager

## Endpoints

### GET /api/features/Subtitle_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Subtitle Manager",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Subtitle_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Subtitle_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
