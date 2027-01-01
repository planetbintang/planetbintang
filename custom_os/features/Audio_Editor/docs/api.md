# API Documentation - Audio Editor

## Endpoints

### GET /api/features/Audio_Editor
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Audio Editor",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Audio_Editor/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Audio_Editor.php
Execute PHP handler for this feature.

**Response:** HTML output
