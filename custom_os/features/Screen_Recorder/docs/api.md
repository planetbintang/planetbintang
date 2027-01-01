# API Documentation - Screen Recorder

## Endpoints

### GET /api/features/Screen_Recorder
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Screen Recorder",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Screen_Recorder/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Screen_Recorder.php
Execute PHP handler for this feature.

**Response:** HTML output
