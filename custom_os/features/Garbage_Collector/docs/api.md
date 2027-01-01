# API Documentation - Garbage Collector

## Endpoints

### GET /api/features/Garbage_Collector
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Garbage Collector",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Garbage_Collector/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Garbage_Collector.php
Execute PHP handler for this feature.

**Response:** HTML output
