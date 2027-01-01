# API Documentation - Compression Engine

## Endpoints

### GET /api/features/Compression_Engine
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Compression Engine",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/Compression_Engine/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Compression_Engine.php
Execute PHP handler for this feature.

**Response:** HTML output
