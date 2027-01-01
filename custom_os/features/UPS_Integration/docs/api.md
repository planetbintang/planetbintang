# API Documentation - UPS Integration

## Endpoints

### GET /api/features/UPS_Integration
Returns the current status of the feature.

**Response:**
```json
{
    "name": "UPS Integration",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/UPS_Integration/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/UPS_Integration.php
Execute PHP handler for this feature.

**Response:** HTML output
