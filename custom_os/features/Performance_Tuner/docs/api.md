# API Documentation - Performance Tuner

## Endpoints

### GET /api/features/Performance_Tuner
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Performance Tuner",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Performance_Tuner/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Performance_Tuner.php
Execute PHP handler for this feature.

**Response:** HTML output
