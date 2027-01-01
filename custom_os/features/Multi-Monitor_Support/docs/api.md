# API Documentation - Multi-Monitor Support

## Endpoints

### GET /api/features/Multi-Monitor_Support
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Multi-Monitor Support",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Multi-Monitor_Support/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Multi-Monitor_Support.php
Execute PHP handler for this feature.

**Response:** HTML output
