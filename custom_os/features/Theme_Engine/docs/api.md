# API Documentation - Theme Engine

## Endpoints

### GET /api/features/Theme_Engine
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Theme Engine",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Theme_Engine/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Theme_Engine.php
Execute PHP handler for this feature.

**Response:** HTML output
