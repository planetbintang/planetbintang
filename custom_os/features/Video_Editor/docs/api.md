# API Documentation - Video Editor

## Endpoints

### GET /api/features/Video_Editor
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Video Editor",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Video_Editor/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Video_Editor.php
Execute PHP handler for this feature.

**Response:** HTML output
