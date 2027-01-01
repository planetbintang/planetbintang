# API Documentation - Monitoring Stack

## Endpoints

### GET /api/features/Monitoring_Stack
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Monitoring Stack",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Monitoring_Stack/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Monitoring_Stack.php
Execute PHP handler for this feature.

**Response:** HTML output
