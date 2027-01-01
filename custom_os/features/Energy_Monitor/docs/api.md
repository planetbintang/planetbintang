# API Documentation - Energy Monitor

## Endpoints

### GET /api/features/Energy_Monitor
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Energy Monitor",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/Energy_Monitor/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Energy_Monitor.php
Execute PHP handler for this feature.

**Response:** HTML output
