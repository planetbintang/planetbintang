# API Documentation - Video Decoder

## Endpoints

### GET /api/features/Video_Decoder
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Video Decoder",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Video_Decoder/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Video_Decoder.php
Execute PHP handler for this feature.

**Response:** HTML output
