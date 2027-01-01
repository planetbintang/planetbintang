# API Documentation - Driver Loader

## Endpoints

### GET /api/features/Driver_Loader
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Driver Loader",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Driver_Loader/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Driver_Loader.php
Execute PHP handler for this feature.

**Response:** HTML output
