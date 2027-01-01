# API Documentation - Hardware Abstraction

## Endpoints

### GET /api/features/Hardware_Abstraction
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Hardware Abstraction",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Hardware_Abstraction/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Hardware_Abstraction.php
Execute PHP handler for this feature.

**Response:** HTML output
