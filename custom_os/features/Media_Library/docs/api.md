# API Documentation - Media Library

## Endpoints

### GET /api/features/Media_Library
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Media Library",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Media_Library/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Media_Library.php
Execute PHP handler for this feature.

**Response:** HTML output
