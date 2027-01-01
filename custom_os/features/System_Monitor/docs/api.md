# API Documentation - System Monitor

## Endpoints

### GET /api/features/System_Monitor
Returns the current status of the feature.

**Response:**
```json
{
    "name": "System Monitor",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/System_Monitor/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/System_Monitor.php
Execute PHP handler for this feature.

**Response:** HTML output
