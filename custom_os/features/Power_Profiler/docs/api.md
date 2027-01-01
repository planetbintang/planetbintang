# API Documentation - Power Profiler

## Endpoints

### GET /api/features/Power_Profiler
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Power Profiler",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/Power_Profiler/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Power_Profiler.php
Execute PHP handler for this feature.

**Response:** HTML output
