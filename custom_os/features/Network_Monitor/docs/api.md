# API Documentation - Network Monitor

## Endpoints

### GET /api/features/Network_Monitor
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Network Monitor",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Network_Monitor/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Network_Monitor.php
Execute PHP handler for this feature.

**Response:** HTML output
