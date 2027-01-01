# API Documentation - Streaming Server

## Endpoints

### GET /api/features/Streaming_Server
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Streaming Server",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Streaming_Server/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Streaming_Server.php
Execute PHP handler for this feature.

**Response:** HTML output
