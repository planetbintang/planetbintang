# API Documentation - Codec Pack

## Endpoints

### GET /api/features/Codec_Pack
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Codec Pack",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Codec_Pack/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Codec_Pack.php
Execute PHP handler for this feature.

**Response:** HTML output
