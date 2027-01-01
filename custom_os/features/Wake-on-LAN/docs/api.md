# API Documentation - Wake-on-LAN

## Endpoints

### GET /api/features/Wake-on-LAN
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Wake-on-LAN",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/Wake-on-LAN/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Wake-on-LAN.php
Execute PHP handler for this feature.

**Response:** HTML output
