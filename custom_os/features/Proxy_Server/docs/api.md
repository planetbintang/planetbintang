# API Documentation - Proxy Server

## Endpoints

### GET /api/features/Proxy_Server
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Proxy Server",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/Proxy_Server/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Proxy_Server.php
Execute PHP handler for this feature.

**Response:** HTML output
