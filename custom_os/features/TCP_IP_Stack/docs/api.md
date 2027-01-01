# API Documentation - TCP/IP Stack

## Endpoints

### GET /api/features/TCP/IP_Stack
Returns the current status of the feature.

**Response:**
```json
{
    "name": "TCP/IP Stack",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/TCP/IP_Stack/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/TCP/IP_Stack.php
Execute PHP handler for this feature.

**Response:** HTML output
