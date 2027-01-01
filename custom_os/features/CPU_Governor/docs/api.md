# API Documentation - CPU Governor

## Endpoints

### GET /api/features/CPU_Governor
Returns the current status of the feature.

**Response:**
```json
{
    "name": "CPU Governor",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/CPU_Governor/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/CPU_Governor.php
Execute PHP handler for this feature.

**Response:** HTML output
