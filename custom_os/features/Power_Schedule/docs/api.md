# API Documentation - Power Schedule

## Endpoints

### GET /api/features/Power_Schedule
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Power Schedule",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/Power_Schedule/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Power_Schedule.php
Execute PHP handler for this feature.

**Response:** HTML output
