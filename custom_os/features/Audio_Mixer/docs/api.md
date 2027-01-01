# API Documentation - Audio Mixer

## Endpoints

### GET /api/features/Audio_Mixer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Audio Mixer",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Audio_Mixer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Audio_Mixer.php
Execute PHP handler for this feature.

**Response:** HTML output
